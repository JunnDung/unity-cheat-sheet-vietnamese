# Unity MonoBehaviour - Vòng đời và Sự kiện

`MonoBehaviour` là lớp cơ sở cung cấp cho các script Unity các hook vòng đời, khả năng hiển thị trong Inspector, và quyền truy cập coroutine. Hầu như mọi script gameplay bạn viết sẽ kế thừa từ nó, vì vậy việc biết khi nào Unity gọi mỗi callback là rất quan trọng.

👉 [Sơ đồ thứ tự thực thi chính thức](https://docs.unity3d.com/uploads/Main/monobehaviour_flowchart.svg)

## Tổng quan vòng đời

| Pha | Callback | Ghi chú |
| --- | --- | --- |
| Khởi tạo | `Awake()` | Được gọi một lần khi thể hiện script được tải. Thiết lập tham chiếu ở đây, kể cả khi đối tượng bị disable. |
| Khởi tạo | `OnEnable()` | Kích hoạt mỗi khi component hoặc GameObject được enable. Đi cặp với `OnDisable()`. |
| Sau khởi tạo | `Start()` | Chạy ở frame đầu tiên khi script được enable. Tất cả component khác đã hoàn thành `Awake()` của chúng. |
| Cập nhật frame | `Update()` | Logic mỗi frame gắn với vòng lặp render. Dùng cho thăm dò input hoặc bộ đếm thời gian. |
| Bước vật lý | `FixedUpdate()` | Chạy theo timestep cố định (mặc định 0.02s). Áp dụng lực vật lý ở đây. |
| Frame muộn | `LateUpdate()` | Thực thi sau tất cả lệnh gọi `Update()`. Tốt cho logic camera theo dõi. |
| GUI | `OnGUI()` | Render IMGUI cũ. Hạn chế dùng; **UI Toolkit** hoặc **Canvas UI (uGUI)** là lựa chọn hiện đại. |
| Disable/Huỷ | `OnDisable()`, `OnDestroy()` | Dọn dẹp listener, giải phóng tài nguyên. `OnDestroy` được gọi kể cả khi đối tượng bị unload lúc đổi scene. |
| Sự kiện ứng dụng | `OnApplicationPause`, `OnApplicationFocus`, `OnApplicationQuit` | Phản hồi các thay đổi trạng thái cấp nền tảng (mobile suspend, OS focus). |

> **Mẹo Unity 6:** Mọi `MonoBehaviour` đều có sẵn thuộc tính **`destroyCancellationToken`** — tự động hủy khi component hoặc GameObject bị destroy, rất hữu ích khi dùng cùng [`Awaitable`](../scripting/asyncawait.md).

### Ví dụ về thứ tự thực thi

```csharp
using UnityEngine;

public class LifecycleLogger : MonoBehaviour
{
    private void Awake() => Debug.Log("Awake");
    private void OnEnable() => Debug.Log("OnEnable");
    private void Start() => Debug.Log("Start");
    private void Update() => Debug.Log("Update");
    private void LateUpdate() => Debug.Log("LateUpdate");
    private void OnDisable() => Debug.Log("OnDisable");
    private void OnDestroy() => Debug.Log("OnDestroy");
}
```

Gắn script lên GameObject và bật/tắt nó trong Play Mode để quan sát thứ tự trong Console. Lưu ý rằng disable rồi enable lại GameObject sẽ gọi `OnDisable()`/`OnEnable()` mà không chạy lại `Awake()` hay `Start()`.

## Coroutine

MonoBehaviour có thể khởi chạy coroutine, là những phương thức trả về `IEnumerator`. Chúng cho phép bạn sắp xếp chuỗi hành động theo thời gian mà không chặn main thread.

```csharp
private void Start()
{
    StartCoroutine(FadeOutRoutine());
}

private IEnumerator FadeOutRoutine()
{
    float elapsed = 0f;
    while (elapsed < 1f)
    {
        elapsed += Time.deltaTime;
        yield return null; // Chờ frame kế tiếp
    }
}
```

Dùng `StopCoroutine` hoặc `StopAllCoroutines` trong `OnDisable()` để đảm bảo tắt gọn khi đối tượng bị tắt.

## Quản lý thứ tự thực thi

- Unity gọi tất cả phương thức `Awake()` trước bất kỳ `Start()` nào. Nếu bạn phụ thuộc vào khởi tạo của script khác, hãy lấy tham chiếu trong `Awake()` nhưng sử dụng chúng trong `Start()`.
- Điều chỉnh thứ tự thực thi script qua **Project Settings > Script Execution Order** khi các hệ thống có phụ thuộc chặt chẽ. Hoặc thêm `[DefaultExecutionOrder(n)]` lên class để đưa thứ tự vào script.
- Tránh làm việc nặng trong `Awake()`/`Start()` khi tải scene; cân nhắc async loading hoặc lazy initialization.

## Thực hành tốt

- Cache tham chiếu component trong `Awake()` (hoặc dùng `TryGetComponent<T>(out var comp)` để tránh cấp phát GC) thay vì gọi `GetComponent` lặp đi lặp lại trong `Update()`.
- Phân chia trách nhiệm: `Update()` cho kiểm tra input/trạng thái, `FixedUpdate()` cho vật lý, `LateUpdate()` cho hậu xử lý camera.
- Bảo vệ đăng ký sự kiện: đăng ký trong `OnEnable()`, hủy đăng ký trong `OnDisable()` để tránh rò rỉ bộ nhớ.
- Ưu tiên dependency injection hoặc `[SerializeField]` thay vì tìm kiếm toàn scene. Nếu bắt buộc phải tìm (Unity 6+), dùng `Object.FindFirstObjectByType<T>()` hoặc `Object.FindAnyObjectByType<T>()` thay cho `FindObjectOfType<T>()` đã bị đánh dấu obsolete.
- Với thao tác bất đồng bộ trên Unity 6+, cân nhắc dùng [`Awaitable`](../scripting/asyncawait.md) kết hợp `destroyCancellationToken` thay cho Coroutine.
- Không dựa vào constructor — Unity bỏ qua constructor thông thường khi khởi tạo `MonoBehaviour`.

## Lỗi thường gặp

- **Thiếu `Start()` trên đối tượng bị disable:** Unity vẫn gọi `Awake()` kể cả khi GameObject không active, nhưng `Start()` chờ cho tới khi nó active.
- **Hủy trong lúc đang duyệt:** Hủy đối tượng bên trong vòng lặp `Update()` có thể gây hành vi bất ngờ; xếp hàng hủy với `Destroy(gameObject)` và để Unity xử lý ở cuối frame.
- **Vật lý trong Update:** Áp lực hoặc đọc thuộc tính Rigidbody trong `Update()` gây giật. Dùng `FixedUpdate()` và `Time.fixedDeltaTime`.
- **Coroutine trên script bị disable:** Khởi chạy coroutine khi đang bị disable sẽ không có tác dụng. Đảm bảo MonoBehaviour đã được enable trước.

Hiểu vòng đời MonoBehaviour giúp bạn viết script có thể dự đoán được, dễ test và hợp tác tốt với các vòng lặp engine của Unity. Kết hợp các callback này một cách hợp lý để xây dựng hệ thống gameplay phản hồi nhanh.

---

> **Nguồn gốc (bản tiếng Anh):** [https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/basics/monobehaviour.md](https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/basics/monobehaviour.md)  
> Repo gốc: [ozankasikci/unity-cheat-sheet](https://github.com/ozankasikci/unity-cheat-sheet) - Vui lòng tham khảo bản gốc để có thông tin cập nhật nhất.
