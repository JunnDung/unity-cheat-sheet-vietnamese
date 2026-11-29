# Unity State Pattern - Máy Trạng Thái Hữu Hạn

State Pattern cho phép một đối tượng thay đổi hành vi khi trạng thái bên trong thay đổi. Nó đóng gói hành vi riêng cho từng trạng thái và làm cho các chuyển đổi trạng thái trở nên tường minh.

#### Ví dụ cơ bản
```csharp
// Interface State
public interface IState {
    void Enter();
    void Update();
    void Exit();
}

// Ví dụ triển khai state
public class IdleState : IState {
    public void Enter() => Debug.Log("Đã vào Idle State");
    public void Update() => Debug.Log("Đang cập nhật Idle State");
    public void Exit() => Debug.Log("Đã thoát Idle State");
}

// State machine quản lý chuyển đổi trạng thái
public class StateMachine : MonoBehaviour {
    private IState currentState;

    public void ChangeState(IState newState) {
        currentState?.Exit();
        currentState = newState;
        currentState?.Enter();
    }

    private void Update() {
        currentState?.Update();
    }
}
```

#### Ví dụ chi tiết - Hệ thống hướng dẫn game
Một ví dụ hoàn chỉnh cho thấy cách triển khai hệ thống hướng dẫn/tutorial game bằng State Pattern. Triển khai này minh họa cách:
- Quản lý các trạng thái tutorial khác nhau (di chuyển, chiến đấu, túi đồ)
- Xử lý chuyển đổi trạng thái
- Theo dõi tiến trình của người chơi qua tutorial

👉 [Xem triển khai đầy đủ](https://github.com/JunnDung/unity-cheat-sheet-vietnamese/blob/main/Patterns/StatePattern/README.md)

---

> **Nguồn gốc (bản tiếng Anh):** [https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/design-patterns/state-pattern.md](https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/design-patterns/state-pattern.md)  
> Repo gốc: [ozankasikci/unity-cheat-sheet](https://github.com/ozankasikci/unity-cheat-sheet) - Vui lòng tham khảo bản gốc để có thông tin cập nhật nhất.
