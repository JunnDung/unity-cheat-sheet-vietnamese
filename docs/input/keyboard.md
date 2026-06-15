# Unity Input Bàn Phím - Legacy Input Manager

> **Lưu ý:** Trang này đề cập **Legacy Input Manager**. Với dự án Unity 6+, hãy xem [Hệ thống Input mới](new-input-system.md) - đây là tiêu chuẩn hiện tại.

```csharp
// Trả về true trong frame mà người dùng bắt đầu nhấn phím
if (Input.GetKeyDown(KeyCode.Space)) {
    Debug.Log("Phím Space đã được nhấn");
}

// Jump cũng được gán cho Space trong Input Manager
if (Input.GetButtonDown("Jump")) {
    Debug.Log("Thực hiện hành động");
}
```

---

> **Nguồn gốc (bản tiếng Anh):** [https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/input/keyboard.md](https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/input/keyboard.md)  
> Repo gốc: [ozankasikci/unity-cheat-sheet](https://github.com/ozankasikci/unity-cheat-sheet) - Vui lòng tham khảo bản gốc để có thông tin cập nhật nhất.
