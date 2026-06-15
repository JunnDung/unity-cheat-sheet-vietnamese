# Unity Billboard - Bắt Đối Tượng Nhìn Vào Camera

Giữ cho các phần tử UI hoặc billboard luôn hướng về camera đang hoạt động để chúng dễ đọc và luôn hiển thị. `Quaternion.LookRotation` định hướng lại vector forward về phía camera, đồng thời có thể khoá một trục cụ thể.

## Cách hoạt động

1. Cache tham chiếu tới transform của camera mà bạn muốn hướng vào.
2. Tính hướng từ đối tượng tới camera.
3. Đặt về 0 các trục bạn muốn khoá (ví dụ: giữ billboard thẳng đứng).
4. Dùng `Quaternion.LookRotation` để định hướng đối tượng theo hướng đó.
5. Cập nhật trong `LateUpdate` để việc xoay diễn ra sau khi camera di chuyển.

## Ví dụ

```csharp
using UnityEngine;

public class BillboardToCamera : MonoBehaviour
{
    [SerializeField] private Transform cameraTransform;
    [SerializeField] private bool lockY = true; // giữ thẳng đứng cho UI world-space

    private void Awake()
    {
        if (!cameraTransform)
        {
            Camera mainCam = Camera.main;
            cameraTransform = mainCam ? mainCam.transform : null;
        }
    }

    private void LateUpdate()
    {
        if (!cameraTransform) return;

        Vector3 direction = cameraTransform.position - transform.position;

        if (lockY)
        {
            direction.y = 0f;
            if (direction.sqrMagnitude < 0.0001f)
            {
                return; // tránh LookRotation không hợp lệ
            }
        }

        transform.rotation = Quaternion.LookRotation(direction, Vector3.up);
    }
}
```

### Ghi chú

- Với UI canvas, đảm bảo render mode là **World Space** hoặc **Camera** để thấy hiệu ứng.
- Khoá Y ngăn đối tượng nghiêng theo góc camera dốc - tắt nếu bạn muốn hiệu ứng theo dõi camera hoàn toàn.
- Nếu có nhiều billboard, hãy cache camera transform trong một manager dùng chung để tránh gọi `Camera.main` lặp đi lặp lại.
- Dùng `transform.LookAt(cameraTransform)` như cách viết tắt khi bạn không cần khoá trục.

---

> **Nguồn gốc (bản tiếng Anh):** [https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/practical-use-cases/make-object-look-at-the-camera.md](https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/practical-use-cases/make-object-look-at-the-camera.md)  
> Repo gốc: [ozankasikci/unity-cheat-sheet](https://github.com/ozankasikci/unity-cheat-sheet) - Vui lòng tham khảo bản gốc để có thông tin cập nhật nhất.
