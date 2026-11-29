# Unity Animation & Animator Controller

Hệ thống hoạt ảnh trong Unity xoay quanh `Animator` (component điều khiển máy trạng thái hoạt ảnh) và `AnimationClip`. Viết code điều khiển `Animator` đúng chuẩn giúp chuyển động nhân vật mượt mà và tránh lãng phí CPU do băm chuỗi mỗi frame.

## Luôn dùng `Animator.StringToHash` (Bắt buộc cho hiệu năng!)

Truyền thẳng chuỗi như `animator.SetFloat("Speed", speed)` trong `Update()` khiến Unity phải tính mã băm (hash) cho chuỗi mỗi frame. Hãy cache thành **`static readonly int`** một lần duy nhất:

```csharp
using UnityEngine;

[RequireComponent(typeof(Animator))]
public class CharacterAnimationController : MonoBehaviour
{
    // Cache hash của parameter & state name -> Nhanh và an toàn
    private static readonly int SpeedHash = Animator.StringToHash("Speed");
    private static readonly int IsGroundedHash = Animator.StringToHash("IsGrounded");
    private static readonly int JumpTriggerHash = Animator.StringToHash("Jump");
    private static readonly int AttackStateHash = Animator.StringToHash("Attack");

    [SerializeField] private float speedDampTime = 0.1f;
    private Animator animator;

    private void Awake()
    {
        animator = GetComponent<Animator>();
    }

    public void UpdateLocomotion(float normalizedSpeed, bool isGrounded)
    {
        // Overload có dampTime giúp Blend Tree chuyển tốc độ mượt mà không bị giật
        animator.SetFloat(SpeedHash, normalizedSpeed, speedDampTime, Time.deltaTime);
        animator.SetBool(IsGroundedHash, isGrounded);
    }

    public void TriggerJump()
    {
        animator.SetTrigger(JumpTriggerHash);
    }

    public void PlayAttackImmediately()
    {
        // Chuyển thẳng sang state "Attack" với thời gian hòa trộn 0.1s (không cần nối transition mạng nhện!)
        animator.CrossFadeInFixedTime(AttackStateHash, 0.1f, layer: 0);
    }
}
```

## Mẹo dùng `CrossFadeInFixedTime` thay vì "Mạng nhện Transition"

Học hỏi từ nhiều lập trình viên Unity chuyên nghiệp: khi nhân vật có hơn 10 hành động (Idle, Run, Jump, Dash, Attack1/2/3, Hit, Die), việc nối hàng chục mũi tên `Transition` trong cửa sổ Animator rất rối và khó bảo trì.

- **Cách gọn gàng:** Đặt logic quyết định trạng thái trong **[State Pattern (C#)](../design-patterns/state-pattern.md)**, và chỉ dùng `animator.CrossFadeInFixedTime(stateHash, 0.1f)` khi bước vào `State.Enter()`!
- Giữ **Blend Tree** cho chuyển động liên tục (Idle → Walk → Run, hoặc hướng 8 chiều 2D Freeform Directional).

## Animation Events (Gọi hàm tại đúng khung hình)

Bạn có thể đặt **Animation Event** ngay trên timeline của `AnimationClip` (ví dụ: đúng frame chân chạm đất phát tiếng bước chân, đúng frame vung kiếm bật hitbox):

```csharp
public class CharacterCombatEvents : MonoBehaviour
{
    // Tên hàm khớp chính xác với tên cấu hình trong Animation Event
    public void OnFootstep()
    {
        // Phát AudioRandomContainer bước chân
    }

    public void OnEnableWeaponHitbox()
    {
        // Bật Collider vũ khí
    }

    public void OnDisableWeaponHitbox()
    {
        // Tắt Collider vũ khí
    }
}
```

> **Lưu ý:** Nếu animation bị cắt ngang giữa chừng (ví dụ đang vung kiếm thì bị địch đánh trúng), sự kiện `OnDisableWeaponHitbox` ở cuối clip sẽ **không được gọi**! Hãy luôn tắt hitbox dự phòng trong `OnStateExit` (StateMachineBehaviour) hoặc khi chuyển sang trạng thái bị đánh.

## Animator Layers & Avatar Masks

Dùng **Animator Layers** để chạy song song nhiều hành động trên các vùng cơ thể khác nhau:
- **Layer 0 (Base Layer):** Di chuyển toàn thân (Idle/Walk/Run/Jump).
- **Layer 1 (Upper Body — Weight = 1, Blending = Override):** Gán **Avatar Mask** chỉ bật phần thân trên (tay, vai, đầu) để nhân vật vừa chạy vừa nạp đạn hoặc vung vũ khí.

```csharp
// Điều chỉnh mượt trọng số layer lúc runtime (ví dụ giơ khiên / ngắm bắn)
animator.SetLayerWeight(1, Mathf.MoveTowards(animator.GetLayerWeight(1), targetWeight, Time.deltaTime * 5f));
```

## Thực hành tốt

- **Dùng `ResetTrigger` khi cần:** Một Trigger đã bật nhưng chưa kịp tiêu thụ sẽ tự kích hoạt muộn ở lần chuyển state sau — hãy gọi `animator.ResetTrigger(JumpTriggerHash)` khi trạng thái không còn hợp lệ.
- **Lấy Transform xương nhân vật Humanoid:** Xem [Lấy transform của xương Body](../practical-use-cases/get-the-transform-of-a-body-bone.md) (`animator.GetBoneTransform(...)`).
- **Tối ưu NPC ở xa:** Đặt `Animator.cullingMode = AnimatorCullingMode.CullUpdateTransforms` (hoặc `CullCompletely`) để ngừng tính toán xương khi nhân vật nằm ngoài tầm nhìn Camera.
