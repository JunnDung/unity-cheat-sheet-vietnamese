# Unity Command Pattern - Hệ Thống Lệnh & Undo/Redo

Command Pattern đóng gói một hành động thành một đối tượng độc lập (`ICommand`). Nhờ đó bạn có thể xếp hàng lệnh, ghi lại lịch sử để **Undo/Redo**, tạo hệ thống **Replay**, hoặc xây dựng game chiến thuật theo lượt (turn-based).

## Ví dụ hoàn chỉnh hỗ trợ Undo và Redo

Học hỏi từ *Unity Game Programming Patterns*, việc triển khai chuẩn gồm hai ngăn xếp `undoStack` và `redoStack`:

```csharp
using System.Collections.Generic;
using UnityEngine;
using UnityEngine.InputSystem;

// 1. Interface Command có cả Execute và Undo
public interface ICommand
{
    void Execute();
    void Undo();
}

// 2. Command cụ thể: Di chuyển đối tượng trên lưới
public class MoveCommand : ICommand
{
    private readonly Transform target;
    private readonly Vector3 displacement;

    public MoveCommand(Transform target, Vector3 displacement)
    {
        this.target = target;
        this.displacement = displacement;
    }

    public void Execute()
    {
        target.position += displacement;
    }

    public void Undo()
    {
        target.position -= displacement;
    }
}

// 3. Invoker quản lý lịch sử Undo / Redo
public class CommandInvoker
{
    private readonly Stack<ICommand> undoStack = new();
    private readonly Stack<ICommand> redoStack = new();

    public void ExecuteCommand(ICommand command)
    {
        command.Execute();
        undoStack.Push(command);
        redoStack.Clear(); // Thực hiện lệnh mới sẽ xóa nhánh redo cũ
    }

    public void Undo()
    {
        if (undoStack.Count == 0) return;

        ICommand command = undoStack.Pop();
        command.Undo();
        redoStack.Push(command);
    }

    public void Redo()
    {
        if (redoStack.Count == 0) return;

        ICommand command = redoStack.Pop();
        command.Execute();
        undoStack.Push(command);
    }
}

// 4. Sử dụng với New Input System (Unity 6)
public class GridMover : MonoBehaviour
{
    private readonly CommandInvoker invoker = new();

    private void Update()
    {
        if (Keyboard.current == null) return;

        if (Keyboard.current.wKey.wasPressedThisFrame)
            invoker.ExecuteCommand(new MoveCommand(transform, Vector3.forward));
        else if (Keyboard.current.sKey.wasPressedThisFrame)
            invoker.ExecuteCommand(new MoveCommand(transform, Vector3.back));
        else if (Keyboard.current.aKey.wasPressedThisFrame)
            invoker.ExecuteCommand(new MoveCommand(transform, Vector3.left));
        else if (Keyboard.current.dKey.wasPressedThisFrame)
            invoker.ExecuteCommand(new MoveCommand(transform, Vector3.right));
        else if (Keyboard.current.zKey.wasPressedThisFrame)
            invoker.Undo();
        else if (Keyboard.current.yKey.wasPressedThisFrame)
            invoker.Redo();
    }
}
```

## Ứng dụng thực tế trong game

- **Puzzle / Level Editor:** Hoàn tác từng bước đẩy hộp (Sokoban) hoặc đặt gạch xây nhà.
- **Game chiến thuật / Đánh theo lượt:** Lên hàng đợi kỹ năng của nhân vật rồi thực thi tuần tự.
- **Input Buffer & Replay:** Lưu lại chuỗi lệnh kèm mốc thời gian (`timestamp`) để phát lại trận đấu.

---

> **Nguồn gốc (bản tiếng Anh):** [https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/design-patterns/command-pattern.md](https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/design-patterns/command-pattern.md)  
> Đã bổ sung cơ chế `Undo()` / `Redo()` hoàn chỉnh và cập nhật Input System cho Unity 6.
