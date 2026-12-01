# Unity CharacterController - Di Chuyển Nhân Vật FPS & TPS

`CharacterController` là component chuyên dụng cho nhân vật người chơi (góc nhìn thứ nhất FPS hoặc thứ ba TPS) với collider hình viên nang tích hợp sẵn, tự động xử lý leo bậc thang (`stepOffset`), giới hạn độ dốc (`slopeLimit`) và trượt dọc theo tường mà không bị lật ngã bởi mô-men vật lý.

## So sánh `CharacterController` vs `Rigidbody`

| Tiêu chí | `CharacterController` | `Rigidbody` |
| --- | --- | --- |
| Cảm giác điều khiển | Rất sắc bén, dừng/đổi hướng tức thì (chuẩn FPS/TPS/Action) | Có quán tính, trượt và tương tác lực vật lý thật |
| Phản ứng với trọng lực & va chạm | **Bạn tự viết trọng lực** trong code; không tự bị đẩy lùi | Unity tự mô phỏng trọng lực, lực nổ và va chạm hai chiều |
| Leo bậc thang & giới hạn dốc | Có sẵn (`stepOffset`, `slopeLimit`) | Phải tự viết raycast xử lý bậc cầu thang |
| Vòng lặp cập nhật | Thường gọi `.Move()` trong `Update()` | Bắt buộc thao tác lực/vận tốc trong `FixedUpdate()` |

## Bộ điều khiển nhân vật hoàn chỉnh (Unity 6 + New Input System)

Ví dụ dưới đây tích hợp hai kỹ thuật **Game Feel** chuẩn công nghiệp mà mọi game platformer/action đều dùng:
- **Coyote Time:** Cho phép vẫn nhảy được trong ~0.12s sau khi vừa rời mép bục.
- **Jump Buffer:** Ghi nhớ thao tác nhấn nhảy sớm ~0.12s trước khi chân kịp chạm đất.

```csharp
using UnityEngine;
using UnityEngine.InputSystem;

[RequireComponent(typeof(CharacterController))]
public class PlayerCharacterController : MonoBehaviour
{
    [Header("Input Actions (Unity 6)")]
    [SerializeField] private InputActionReference moveAction;
    [SerializeField] private InputActionReference jumpAction;
    [SerializeField] private InputActionReference sprintAction;

    [Header("Di chuyển & Nhảy")]
    [SerializeField] private float walkSpeed = 5.5f;
    [SerializeField] private float sprintSpeed = 9f;
    [SerializeField] private float jumpHeight = 1.6f;
    [SerializeField] private float gravity = -24f;

    [Header("Game Feel")]
    [SerializeField] private float coyoteTime = 0.12f;
    [SerializeField] private float jumpBufferTime = 0.12f;

    private CharacterController controller;
    private float verticalVelocity;
    private float coyoteTimer;
    private float jumpBufferTimer;

    private void Awake()
    {
        controller = GetComponent<CharacterController>();
    }

    private void OnEnable()
    {
        moveAction.action.Enable();
        jumpAction.action.Enable();
        sprintAction.action.Enable();
        jumpAction.action.performed += OnJumpPressed;
    }

    private void OnDisable()
    {
        jumpAction.action.performed -= OnJumpPressed;
        moveAction.action.Disable();
        jumpAction.action.Disable();
        sprintAction.action.Disable();
    }

    private void OnJumpPressed(InputAction.CallbackContext ctx)
    {
        jumpBufferTimer = jumpBufferTime;
    }

    private void Update()
    {
        // 1. Kiểm tra chạm đất & cập nhật Coyote Time
        if (controller.isGrounded)
        {
            coyoteTimer = coyoteTime;
            // Giữ lực ép nhẹ xuống đất để isGrounded ổn định khi đi xuống dốc
            if (verticalVelocity < 0f)
            {
                verticalVelocity = -2f;
            }
        }
        else
        {
            coyoteTimer -= Time.deltaTime;
        }

        jumpBufferTimer -= Time.deltaTime;

        // 2. Tính hướng di chuyển ngang theo hướng nhìn của nhân vật
        Vector2 input = moveAction.action.ReadValue<Vector2>();
        float currentSpeed = sprintAction.action.IsPressed() ? sprintSpeed : walkSpeed;
        Vector3 horizontalMove = (transform.right * input.x + transform.forward * input.y);
        if (horizontalMove.sqrMagnitude > 1f)
        {
            horizontalMove.Normalize();
        }
        horizontalMove *= currentSpeed;

        // 3. Xử lý nhảy (v = sqrt(h * -2 * g))
        if (jumpBufferTimer > 0f && coyoteTimer > 0f)
        {
            verticalVelocity = Mathf.Sqrt(jumpHeight * -2f * gravity);
            jumpBufferTimer = 0f;
            coyoteTimer = 0f;
        }

        // 4. Áp dụng trọng lực & di chuyển trong 1 lần gọi Move() duy nhất mỗi frame
        verticalVelocity += gravity * Time.deltaTime;
        Vector3 totalMotion = (horizontalMove + Vector3.up * verticalVelocity) * Time.deltaTime;
        controller.Move(totalMotion);
    }

    // Đẩy nhẹ các vật có Rigidbody động khi nhân vật bước vào
    private void OnControllerColliderHit(ControllerColliderHit hit)
    {
        Rigidbody body = hit.collider.attachedRigidbody;
        if (body == null || body.isKinematic) return;
        if (hit.moveDirection.y < -0.3f) return; // Không đẩy sàn dưới chân

        Vector3 pushDir = new Vector3(hit.moveDirection.x, 0f, hit.moveDirection.z);
        body.linearVelocity = pushDir * 2.5f;
    }
}
```

## Những cạm bẫy cần tránh

1. **Gọi `controller.Move()` nhiều lần trong cùng một frame:** Không gọi `Move()` riêng cho ngang và `Move()` riêng cho dọc — cờ `controller.isGrounded` chỉ phản ánh kết quả của lần gọi `Move()` cuối cùng. Luôn cộng thành 1 vector `totalMotion` rồi gọi `Move()` **duy nhất 1 lần**.
2. **Dịch chuyển tức thời (Teleport / Respawn):** Khi gán thẳng `transform.position = spawnPoint`, hãy tắt tạm `controller.enabled = false`, gán vị trí mới, rồi bật lại `controller.enabled = true` (hoặc bật `Physics.autoSyncTransforms`).
3. **Chiều cao nhảy quá thấp hoặc rơi quá lơ lửng:** Trọng lực thực tế `-9.81` thường tạo cảm giác "trên mặt trăng" trong game — mức `-20` đến `-30` kết hợp công thức `Mathf.Sqrt(jumpHeight * -2f * gravity)` cho cảm giác dứt khoát và kiểm soát chính xác độ cao nhảy theo mét.
