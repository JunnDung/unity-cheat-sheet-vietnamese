# Unity Ground Check - Phát Hiện IsGrounded

Xác định nhân vật hoặc vật thể có đang ở trên mặt đất không để bật nhảy, phát hiệu ứng hạ cánh, hoặc chuyển chế độ di chuyển. Raycast hướng xuống từ đối tượng là cách tiếp cận mạnh mẽ khi kết hợp với lọc layer.

## Cách hoạt động

1. Bắn ray hướng xuống từ vị trí đối tượng (hoặc hơi cao hơn chân một chút).
2. Giới hạn chiều dài ray bằng khoảng cách từ origin tới mặt đất, cộng thêm một buffer nhỏ.
3. Dùng layer mask để chỉ chạm các bề mặt đi được và bỏ qua trigger.
4. Coi hit thành công là "đang ở trên mặt đất" và tuỳ chọn lưu thông tin hit cho hiệu ứng bề mặt.

## Ví dụ

```csharp
using UnityEngine;

public class GroundedCheck : MonoBehaviour
{
    [SerializeField] private float groundCheckDistance = 0.6f;
    [SerializeField] private LayerMask groundLayers;

    public bool IsGrounded { get; private set; }
    public RaycastHit GroundHit { get; private set; }

    private void Update()
    {
        Vector3 origin = transform.position + Vector3.up * 0.1f; // nâng nhẹ để tránh tự cắt
        IsGrounded = Physics.Raycast(origin, Vector3.down, out RaycastHit hit, groundCheckDistance, groundLayers, QueryTriggerInteraction.Ignore);

        if (IsGrounded)
        {
            GroundHit = hit;
        }
    }
}
```

### Ghi chú

- Điều chỉnh `groundCheckDistance` cho khớp với chiều cao collider hoặc offset chân; quá ngắn có thể bỏ sót dốc, quá dài có thể phát hiện nhầm platform thấp hơn.
- Với nhân vật dùng capsule, kết hợp raycast này với `CharacterController.isGrounded` để tăng độ tin cậy.
- Dùng `GroundHit.normal` để căn chỉnh bước chân hoặc phát hiện dốc dựng đứng trước khi cho phép nhảy.
- Thay `Physics.Raycast` bằng `Physics.SphereCast` nếu cần vùng phát hiện rộng hơn cho địa hình không bằng phẳng.

---

> **Nguồn gốc (bản tiếng Anh):** [https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/practical-use-cases/check-if-object-is-on-the-ground.md](https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/practical-use-cases/check-if-object-is-on-the-ground.md)  
> Repo gốc: [ozankasikci/unity-cheat-sheet](https://github.com/ozankasikci/unity-cheat-sheet) - Vui lòng tham khảo bản gốc để có thông tin cập nhật nhất.
