# Unity Input Chuột - Legacy Input Manager

> **Lưu ý:** Trang này đề cập **Legacy Input Manager**. Với dự án Unity 6+, hãy xem [Hệ thống Input mới](new-input-system.md) - đây là tiêu chuẩn hiện tại.

```csharp
if (Input.GetAxis("Mouse X") < 0) {
    Debug.Log("Chuột di chuyển sang trái");
}

if (Input.GetAxis("Mouse Y") > 0) {
    Debug.Log("Chuột di chuyển lên trên");
}

if (Input.GetMouseButtonDown(0)) {
    Debug.Log("Đã nhấn nút chuột chính (trái).");
}

if (Input.GetMouseButtonDown(1)) {
    Debug.Log("Đã nhấn nút chuột phụ (phải).");
}

if (Input.GetMouseButtonDown(2)) {
    Debug.Log("Đã nhấn nút chuột giữa.");
}
```

---

> **Nguồn gốc (bản tiếng Anh):** [https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/input/mouse.md](https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/input/mouse.md)  
> Repo gốc: [ozankasikci/unity-cheat-sheet](https://github.com/ozankasikci/unity-cheat-sheet) - Vui lòng tham khảo bản gốc để có thông tin cập nhật nhất.
