# Unity Camera Follow và Orbit - Camera Góc Nhìn Thứ Ba

Theo dõi mượt mà một mục tiêu trong khi cho phép input chuột hoặc tay cầm xoay quanh nó. Kết hợp `Vector3.SmoothDamp` để theo dõi vị trí có giảm chấn với `Quaternion.AngleAxis` để tích lũy góc yaw và pitch.

## Cách hoạt động

1. Đọc input orbit (chuột X/Y, cần analog phải, hoặc custom axis).
2. Tích lũy yaw và pitch, kẹp pitch để tránh lật.
3. Chuyển cặp yaw/pitch thành phép xoay bằng `Quaternion.AngleAxis`.
4. Xoay offset theo dõi bằng phép xoay đó để có vị trí camera mong muốn.
5. Di chuyển camera mượt mà về phía vị trí đó bằng `Vector3.SmoothDamp`.
6. Nhìn ngược lại mục tiêu để camera luôn hướng vào nó.

## Ví dụ

```csharp
using UnityEngine;

public class OrbitFollowCamera : MonoBehaviour
{
    [SerializeField] private Transform target;
    [SerializeField] private Vector3 followOffset = new Vector3(0f, 3f, -6f);
    [SerializeField] private float followSmoothTime = 0.2f;
    [SerializeField] private float orbitSpeed = 120f;
    [SerializeField] private Vector2 pitchLimits = new Vector2(-30f, 60f);

    private Vector3 velocity;    // tái sử dụng bởi SmoothDamp
    private float yaw;           // quanh trục Y toàn cục (xoay trái/phải)
    private float pitch;         // quanh trục X cục bộ (xoay lên/xuống)

    private void Awake()
    {
        if (!target)
        {
            enabled = false;
            Debug.LogWarning("OrbitFollowCamera bị tắt: target chưa được gán.", this);
            return;
        }

        Vector3 toTarget = target.position - transform.position;
        Quaternion initialLook = Quaternion.LookRotation(toTarget, Vector3.up);
        yaw = initialLook.eulerAngles.y;
        pitch = initialLook.eulerAngles.x;
    }

    private void LateUpdate()
    {
        Vector2 orbitInput = new Vector2(
            Input.GetAxis("Mouse X") + Input.GetAxis("CameraHorizontal"),
            Input.GetAxis("Mouse Y") + Input.GetAxis("CameraVertical")
        );

        yaw += orbitInput.x * orbitSpeed * Time.deltaTime;
        pitch -= orbitInput.y * orbitSpeed * Time.deltaTime;
        pitch = Mathf.Clamp(pitch, pitchLimits.x, pitchLimits.y);

        Quaternion orbitRotation = Quaternion.AngleAxis(yaw, Vector3.up) *
                                   Quaternion.AngleAxis(pitch, Vector3.right);

        Vector3 desiredPosition = target.position + orbitRotation * followOffset;
        transform.position = Vector3.SmoothDamp(transform.position, desiredPosition, ref velocity, followSmoothTime);
        transform.rotation = Quaternion.LookRotation(target.position - transform.position, Vector3.up);
    }
}
```

### Ghi chú

- `CameraHorizontal` / `CameraVertical` input axes là tuỳ chọn ánh xạ cần analog phải - bỏ chúng nếu bạn chỉ dùng input chuột.
- Tăng/giảm độ nhạy orbit bằng cách scale `orbitSpeed` và `followSmoothTime`.
- Thay đổi `followOffset` trong play mode giúp bạn cảm nhận các kiểu camera khác nhau hoạt động ra sao (over-the-shoulder vs. top-down).
- Dùng `LateUpdate` để theo dõi các mục tiêu di chuyển trong `Update`, đảm bảo camera phản ứng sau khi nhân vật đã di chuyển.
- Thay `Vector3.SmoothDamp` bằng `Vector3.MoveTowards` nếu bạn thích snap tức thì không có easing.

---

> **Nguồn gốc (bản tiếng Anh):** [https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/practical-use-cases/camera-follow-orbit.md](https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/practical-use-cases/camera-follow-orbit.md)  
> Repo gốc: [ozankasikci/unity-cheat-sheet](https://github.com/ozankasikci/unity-cheat-sheet) - Vui lòng tham khảo bản gốc để có thông tin cập nhật nhất.
