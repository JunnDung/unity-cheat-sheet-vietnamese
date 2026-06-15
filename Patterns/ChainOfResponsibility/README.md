# Chain of Responsibility Pattern - Ví dụ

Một ví dụ Unity minh họa Chain of Responsibility pattern với hệ thống xử lý input game.

## Tổng quan

Chain of Responsibility pattern quản lý xử lý input qua các trạng thái game khác nhau (gameplay, UI, cutscene, dialog). Mỗi handler xử lý input dựa trên trạng thái game hiện tại, đảm bảo input được xử lý phù hợp trong từng ngữ cảnh.

## Triển khai

- [`InputState.cs`](InputState.cs): Định nghĩa các trạng thái game có thể có
- [`InputData.cs`](InputData.cs): Chứa tất cả thông tin input (di chuyển, nút bấm)
- [`InputHandler.cs`](InputHandler.cs): Lớp handler cơ sở với logic chuỗi
- Các trạng thái game:
  - [`GameplayInputHandler.cs`](Handlers/GameplayInputHandler.cs): Xử lý di chuyển và hành động của player
  - [`UIInputHandler.cs`](Handlers/UIInputHandler.cs): Xử lý điều hướng và lựa chọn trong UI
  - [`CutsceneInputHandler.cs`](Handlers/CutsceneInputHandler.cs): Xử lý điều khiển cutscene
  - [`DialogInputHandler.cs`](Handlers/DialogInputHandler.cs): Xử lý input hệ thống hội thoại
- [`InputManager.cs`](InputManager.cs): Thiết lập chuỗi và quản lý trạng thái game

## Cách sử dụng

```csharp
// Setup diễn ra tự động - chỉ cần thêm vào GameObject
InputManager manager = gameObject.AddComponent<InputManager>();

// Thay đổi trạng thái khi cần
manager.SetGameState(InputState.Dialog);    // Khi vào hội thoại
manager.SetGameState(InputState.Gameplay);  // Khi quay lại gameplay
```

## Lợi ích

- Tách biệt rõ ràng việc xử lý input theo trạng thái game
- Dễ dàng thêm trạng thái input và handler mới
- Ngăn chặn xung đột input giữa các trạng thái
- Quản lý input tập trung

---

> **Bản dịch tiếng Việt từ:** [ozankasikci/unity-cheat-sheet](https://github.com/ozankasikci/unity-cheat-sheet)  
> **Nguồn gốc của file này:** [Patterns/ChainOfResponsibility/README.md](https://github.com/ozankasikci/unity-cheat-sheet/blob/master/Patterns/ChainOfResponsibility/README.md)  
> Vui lòng tham khảo bản gốc tiếng Anh để có thông tin cập nhật nhất.
