# Unity Raycast - Dò Tia Vật Lý

Physics raycast cho phép bạn thăm dò thế giới dọc theo một đường thẳng để tìm hiểu sẽ chạm vào đâu. Chúng là khối xây dựng nền tảng cho nhiều hệ thống - nhắm mục tiêu, tầm nhìn, bắn, prompt tương tác, tri giác AI, và nhiều hơn nữa. Hiểu các overload khác nhau, dữ liệu hit, và ảnh hưởng hiệu năng là chìa khóa để viết code gameplay đáng tin cậy.

## Ví dụ cốt lõi

```csharp
using UnityEngine;

public class ForwardScanner : MonoBehaviour
{
    [SerializeField] private float maxDistance = 10f;
    [SerializeField] private LayerMask obstacleLayers = Physics.DefaultRaycastLayers;

    private void Update()
    {
        var origin = transform.position;
        var direction = transform.forward;

        if (Physics.Raycast(origin, direction, out RaycastHit hitInfo, maxDistance, obstacleLayers))
        {
            Debug.DrawRay(origin, direction * hitInfo.distance, Color.yellow);
            Debug.Log($"Đã chạm {hitInfo.collider.name} tại {hitInfo.point}");
        }
        else
        {
            Debug.DrawRay(origin, direction * maxDistance, Color.green);
        }
    }
}
```

### Các tham số chính
- `origin` - vị trí thế giới mà ray bắt đầu.
- `direction` - hướng chuẩn hóa của ray. Unity sẽ chuẩn hóa vector nội bộ, nhưng truyền giá trị đã chuẩn hóa giúp tránh tính toán thừa.
- `maxDistance` - ray đi được bao xa. Dùng một khoảng cách hợp lý; `Mathf.Infinity` cũng hoạt động nhưng tốn hơn vì Unity kiểm tra xa hơn.
- `layerMask` - quyết định physics layer nào sẽ được xét. Dựng mask bằng field `LayerMask` trong Inspector hoặc dịch bit (`1 << layerIndex`).
- `queryTriggerInteraction` - tham số tùy chọn kiểm soát collider trigger có bị chạm không (`UseGlobal`, `Ignore`, `Collide`).

## Làm việc với Layer Mask

Việc lọc rất quan trọng để raycast chỉ tương tác với collider liên quan.

```csharp
// Chỉ chạm các layer environment và interactable
LayerMask mask = LayerMask.GetMask("Environment", "Interactable");

// Loại trừ layer Player bằng cách đảo một bit đơn
int excludePlayerMask = ~(1 << LayerMask.NameToLayer("Player"));

if (Physics.Raycast(origin, direction, out RaycastHit hit, maxDistance, mask & excludePlayerMask))
{
    // Xử lý hit
}
```

Dùng Inspector để cấu hình mask khi có thể - thuộc tính `LayerMask` được serialize sẽ tự xử lý toán bit và ít sai sót hơn so với hard-code số nguyên.

## Đọc dữ liệu RaycastHit

Khi ray chạm collider, `RaycastHit` cung cấp cho bạn:
- `hit.collider` - component collider bị chạm.
- `hit.point` - điểm chạm trong không gian thế giới.
- `hit.normal` - vector pháp tuyến bề mặt tại điểm chạm (hữu ích để đặt decal hoặc căn chỉnh đối tượng).
- `hit.distance` - khoảng cách từ origin tới điểm chạm.
- `hit.rigidbody` hoặc `hit.transform` - lối tắt tiện lợi tới đối tượng bị chạm.

Ví dụ: đặt indicator tại nơi ray va chạm với thế giới.

```csharp
if (Physics.Raycast(ray, out RaycastHit hit))
{
    indicator.transform.position = hit.point;
    indicator.transform.rotation = Quaternion.LookRotation(hit.normal);
}
```

## Biến thể và Overload

Unity cung cấp một số hàm hỗ trợ raycast:

- `Physics.Raycast(Ray ray, ...)` - bắn bằng struct `Ray`, tiện khi dùng với ray từ screen-point của camera.
- `Physics.RaycastAll` - trả về mọi hit dọc ray. Hữu ích cho đạn xuyên thấu hoặc tự chọn hit gần nhất. Lưu ý cấp phát thêm và phải sắp xếp.
- `Physics.RaycastNonAlloc` - đổ đầy mảng đã cấp phát trước với các hit để tránh garbage collection. Quản lý kích thước mảng theo số hit tối đa dự kiến.
- `Physics.SphereCast`, `Physics.CapsuleCast`, `Physics.BoxCast` - quét theo thể tích mô phỏng hình dạng di chuyển dọc ray. Tốt cho phát hiện hit của đạn to hoặc dự đoán va chạm nhân vật.

```csharp
RaycastHit[] hits = new RaycastHit[8];
int count = Physics.RaycastNonAlloc(origin, direction, hits, maxDistance, obstacleLayers);
for (int i = 0; i < count; i++)
{
    // Xử lý hits[i]
}
```

## Tương đương Vật lý 2D

Với dự án dùng engine vật lý 2D, dùng API Physics2D:

```csharp
RaycastHit2D hit = Physics2D.Raycast(origin2D, direction2D, maxDistance, obstacleLayers);
if (hit.collider != null)
{
    Debug.Log($"Đã chạm {hit.collider.name} tại {hit.point}");
}
```

Truy vấn vật lý 2D nằm trong `Physics2D`, trả về `RaycastHit2D`, và cũng dựa trên `LayerMask` giống bản 3D.

## Gỡ lỗi Raycast

- `Debug.DrawRay` và `Debug.DrawLine` trực quan hóa ray trong Scene view.
- `Physics.Debug.DrawRay` (Unity 2022.2+) vẽ với duration và tùy chọn depth-testing.
- Bật Gizmos trong Scene/Game view khi play mode để thấy các đường debug.
- Trong Physics Debug window (`Window > Analysis > Physics Debugger`), bật "Contacts" và "Queries" để kiểm tra tương tác theo thời gian thực.

## Thực hành tốt

- **Dùng FixedUpdate cho logic vật lý.** Nếu một ray gây phản ứng vật lý (lực, di chuyển Rigidbody), hãy đặt nó trong `FixedUpdate`. Bắn ray từ input có thể làm trong `Update`, nhưng áp dụng phản ứng vật lý ở bước sau.
- **Chuẩn hóa vector hướng** và tái sử dụng khi có thể.
- **Giới hạn khoảng cách truy vấn** ở phạm vi ngắn nhất có ý nghĩa để có hiệu năng tốt hơn và ít hit ngoài ý muốn.
- **Cache layer mask hay dùng** để tránh dựng lại mỗi frame.
- **Tránh RaycastAll mỗi frame trừ khi cần.** Nó cấp phát mảng và sắp xếp nội bộ; ưu tiên `Raycast` hoặc `RaycastNonAlloc` trong hot path.
- **Chú ý trigger.** Đặt `queryTriggerInteraction` tường minh khi bạn dựa vào trigger; hành vi mặc định theo project settings.
- **Kiểm thử từ nhiều origin.** Mắt nhân vật, đầu nòng vũ khí, hoặc vị trí camera có thể cho kết quả khác nhau - dựng prototype với gizmos để xác nhận căn chỉnh.

## Trường hợp sử dụng thường gặp

- **Tầm nhìn:** Bắn ray từ AI tới mục tiêu để xác nhận khả năng nhìn thấy.
- **Vũ khí hit-scan:** Raycast từ đầu nòng để xác định điểm chạm và sinh decal hoặc hiệu ứng hạt.
- **Prompt tương tác:** Bắn ray từ tâm camera để làm nổi bật đối tượng có thể chọn trong tầm với.
- **Căn chỉnh bề mặt:** Lấy mẫu pháp tuyến để định hướng decal, bước chân, hoặc đối tượng đặt theo thủ tục.
- **Kiểm tra mặt đất:** Bắn ray xuống dưới để xác nhận nhân vật đang grounded khi logic nhảy cần sự chắc chắn.

Dùng raycast làm điểm khởi đầu cho logic vật lý phức tạp hơn, và xếp chúng với các kiểm tra bổ sung (dot product, so sánh tag, ngưỡng khoảng cách) để xây dựng hệ thống gameplay mạnh mẽ.

---

> **Nguồn gốc (bản tiếng Anh):** [https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/physics/raycast.md](https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/physics/raycast.md)  
> Repo gốc: [ozankasikci/unity-cheat-sheet](https://github.com/ozankasikci/unity-cheat-sheet) - Vui lòng tham khảo bản gốc để có thông tin cập nhật nhất.
