# Unity Strategy Pattern - Thuật Toán Có Thể Thay Thế

Strategy Pattern định nghĩa một họ các thuật toán, đóng gói từng thuật toán, và làm cho chúng có thể thay thế cho nhau. Mẫu này cho phép thuật toán thay đổi độc lập với các client sử dụng nó.

#### Ví dụ cơ bản
```csharp
// Interface Strategy
public interface IStrategy {
    void Execute();
}

// Ví dụ triển khai strategy
public class AttackStrategy : IStrategy {
    public void Execute() => Debug.Log("Đang thực hiện tấn công!");
}

// Class Context sử dụng strategy
public class Character : MonoBehaviour {
    private IStrategy strategy;

    public void SetStrategy(IStrategy newStrategy) {
        strategy = newStrategy;
    }

    public void ExecuteStrategy() {
        strategy?.Execute();
    }
}
```

#### Ví dụ chi tiết - Hệ thống chiến đấu
Một ví dụ hoàn chỉnh cho thấy cách triển khai hệ thống chiến đấu linh hoạt bằng Strategy Pattern. Triển khai này minh họa cách:
- Định nghĩa các chiến lược tấn công khác nhau (cận chiến, tầm xa, diện rộng)
- Chuyển đổi giữa các chiến lược lúc runtime
- Đóng gói các thuật toán chiến đấu

👉 [Xem triển khai đầy đủ](https://github.com/JunnDung/unity-cheat-sheet-vietnamese/blob/main/Patterns/StrategyPattern/README.md)

---

> **Nguồn gốc (bản tiếng Anh):** [https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/design-patterns/strategy-pattern.md](https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/design-patterns/strategy-pattern.md)  
> Repo gốc: [ozankasikci/unity-cheat-sheet](https://github.com/ozankasikci/unity-cheat-sheet) - Vui lòng tham khảo bản gốc để có thông tin cập nhật nhất.
