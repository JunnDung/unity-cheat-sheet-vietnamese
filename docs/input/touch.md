# Unity Input Cảm Ứng - Legacy Input Manager

> **Lưu ý:** Trang này đề cập **Legacy Input Manager**. Với dự án Unity 6+, hãy xem [Hệ thống Input mới](new-input-system.md) - đây là tiêu chuẩn hiện tại.

```csharp
if (Input.touchCount > 0) {
    touch = Input.GetTouch(0);

    if (touch.phase == TouchPhase.Began) {
        Debug.Log("Bắt đầu chạm");
    }

    if (touch.phase == TouchPhase.Moved) {
        Debug.Log("Đang di chuyển ngón tay");
    }

    if (touch.phase == TouchPhase.Ended) {
        Debug.Log("Kết thúc chạm");
    }
}
```

---

> **Nguồn gốc (bản tiếng Anh):** [https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/input/touch.md](https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/input/touch.md)  
> Repo gốc: [ozankasikci/unity-cheat-sheet](https://github.com/ozankasikci/unity-cheat-sheet) - Vui lòng tham khảo bản gốc để có thông tin cập nhật nhất.
