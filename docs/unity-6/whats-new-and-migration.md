# Unity 6 (6.0 – 6.4 / 6.3 LTS) - Tính Năng Mới & Bảng Chuyển Đổi API

Unity 6 đánh dấu sự chuyển dịch từ cách đặt tên theo năm (`2022.3 LTS`) sang mô hình **Unity 6** kết hợp giữa các bản **LTS** ổn định dài hạn (**6.0 LTS**, **6.3 LTS** — hỗ trợ đến tháng 12/2027) và các bản **Update** (**6.1**, **6.2**, **6.4**) liên tục cập nhật hiệu năng và công cụ mới.

Trang này tổng hợp nhanh **bảng tra cứu chuyển đổi API** khi nâng cấp dự án lên Unity 6 và các điểm nổi bật đáng chú ý nhất cho lập trình viên.

## Bảng chuyển đổi API nhanh (Unity 2022/2023 → Unity 6+)

| API cũ (Legacy / Obsolete) | API chuẩn Unity 6+ | Ghi chú |
| --- | --- | --- |
| `rb.velocity` (`Rigidbody` / `Rigidbody2D`) | **`rb.linearVelocity`** | 2D có thêm `linearVelocityX`, `linearVelocityY`. |
| `rb.drag` / `rb.angularDrag` | **`rb.linearDamping`** / **`rb.angularDamping`** | Chuẩn hóa thuật ngữ vật lý giảm chấn. |
| `PhysicMaterial` / `PhysicMaterialCombine` | **`PhysicsMaterial`** / **`PhysicsMaterialCombine`** | Sửa lỗi thiếu chữ `s`, đồng nhất với `PhysicsMaterial2D`. |
| `FindObjectOfType<T>()` | **`FindFirstObjectByType<T>()`** hoặc **`FindAnyObjectByType<T>()`** | `FindAnyObjectByType<T>()` nhanh nhất nếu không cần thứ tự. |
| `FindObjectsOfType<T>()` | **`FindObjectsByType<T>(FindObjectsSortMode.None)`** | Tránh chi phí sắp xếp không cần thiết. |
| `Coroutine` / `Task.Delay` thủ công | **`Awaitable`** (`WaitForSecondsAsync`, `NextFrameAsync`,...) | Tích hợp sẵn, ít GC, hỗ trợ `destroyCancellationToken`. |
| `Instantiate` hàng loạt gây giật hình | **`Object.InstantiateAsync<T>()`** | Trải đều việc khởi tạo qua nhiều frame. |
| `UnityEngine.Input` (Legacy) | **`UnityEngine.InputSystem`** | Tiêu chuẩn mặc định trên Unity 6. |
| `AudioClip` rời rạc tự random bằng mảng | **`AudioRandomContainer`** + **`AudioSource.resource`** | Kế thừa từ `AudioResource` (`UnityEngine.Audio`). |
| `CinemachineVirtualCamera` (`using Cinemachine;`) | **`CinemachineCamera`** (`using Unity.Cinemachine;`) | Cinemachine 3 tách Body/Aim thành component độc lập. |
| `VisualElement.transform` (UI Toolkit) | **`element.style.translate` / `rotate` / `scale`** | `VisualElement.transform` bị đánh dấu deprecated từ Unity 6.2. |
| URP `SetupRenderPasses` | **RenderGraph** (`RecordRenderGraph` / `AddRenderPasses`) | Tối ưu băng thông bộ nhớ GPU trong URP. |

## Đoạn code minh họa chuyển đổi thường gặp

```csharp
using UnityEngine;

public class Unity6MigrationSample : MonoBehaviour
{
    private Rigidbody rb;

    private void Awake()
    {
        rb = GetComponent<Rigidbody>();

        // Tìm đối tượng nhanh nhất (thay cho FindObjectOfType đã lỗi thời)
        var cameraFound = Object.FindAnyObjectByType<Camera>();
        if (cameraFound != null)
        {
            Debug.Log($"Camera: {cameraFound.name}");
        }
    }

    private void FixedUpdate()
    {
        // Thay cho rb.drag và rb.velocity
        rb.linearDamping = 0.5f;
        rb.linearVelocity = new Vector3(0f, rb.linearVelocity.y, 5f);
    }

    private async void Start()
    {
        // Thay cho Coroutine đơn giản — tự hủy khi GameObject bị destroy
        await Awaitable.WaitForSecondsAsync(1.5f, destroyCancellationToken);
        Debug.Log("Hoàn tất chờ 1.5s bằng Unity 6 Awaitable!");
    }
}
```

## Điểm nhấn qua từng phiên bản Unity 6.x

### Unity 6.0 LTS (6000.0)
- **`Awaitable`**, **`Object.InstantiateAsync`**, **`Rigidbody.linearVelocity` / `linearDamping`**, **`PhysicsMaterial`**.
- **UI Toolkit Runtime Data Binding** (`[CreateProperty]`, `root.dataSource`).
- **AudioRandomContainer** & `AudioSource.resource`.
- **URP RenderGraph**, GPU Resident Drawer và GPU Occlusion Culling.
- **Multiplayer Center** & **Netcode for GameObjects / Entities**.

### Unity 6.1 (6000.1)
- **URP Deferred+ Rendering Path** & **Variable Rate Shading (VRS)** tối ưu GPU mobile/desktop.
- Mở rộng **Build Profiles** (`BuildProfile.GetComponent`) giúp quản lý cấu hình build đa nền tảng sạch sẽ.
- Đánh dấu deprecated định dạng nén texture cũ PVRTC.

### Unity 6.2 (6000.2)
- **Unity AI (Beta)** tích hợp trực tiếp vào Editor (Assistant, Generators cho sprite/texture/audio/animation và Inference Engine chạy model neural network cục bộ).
- **Engine Diagnostics** theo dõi crash và Android ANR tích hợp sẵn.
- Hỗ trợ **Android XR** chính thức (verified).
- UI Toolkit: đánh dấu deprecated `VisualElement.transform` để chuyển sang `style.translate` / `rotate` / `scale`.

### Unity 6.3 LTS (6000.3)
- Bản **Long-Term Support** ổn định dài hạn (hỗ trợ đến tháng 12/2027), phù hợp cho dự án production.
- Củng cố độ ổn định, hoàn thiện hỗ trợ **Accessibility (Screen Reader)** bản địa và mở rộng công cụ nền tảng.

### Unity 6.4 (6000.4)
- **ECS (Entities, Mathematics, Collections, Entities Graphics)** trở thành **Core Package** đi kèm trực tiếp trong bộ cài Unity Editor.
- **Project Auditor** được tích hợp mặc định ngay trên thanh công cụ Unity Editor để quét lỗi code, GC allocation và tối ưu asset.
- **Input System** bổ sung wrapper `OnMouse` bản địa giúp chuyển đổi các script dùng `OnMouseDown`/`OnMouseEnter` cũ sang hệ thống Input mới dễ dàng hơn.

## Xem thêm trong tài liệu này

- [Async/Await & Unity 6 Awaitable](../scripting/asyncawait.md)
- [UI Toolkit & Runtime Data Binding](../ui/ui-toolkit.md)
- [Hệ thống Input mới](../input/new-input-system.md)
- [Cinemachine 3 Camera](../practical-use-cases/cinemachine-3-camera.md)
- [Tối ưu Hiệu năng & Giảm GC](../performance/optimization-and-gc.md)
