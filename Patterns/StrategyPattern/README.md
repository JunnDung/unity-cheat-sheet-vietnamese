# Strategy Pattern - Ví dụ

Một ví dụ Unity minh họa Strategy Pattern với hệ thống chiến đấu.

## Tổng quan

Strategy Pattern định nghĩa một họ các thuật toán, đóng gói từng thuật toán, và làm cho chúng có thể thay thế cho nhau. Trong ví dụ này, ta sử dụng nó để triển khai các chiến lược tấn công khác nhau mà một nhân vật có thể chuyển đổi trong lúc chơi game.

## Triển khai

- [`IAttackStrategy.cs`](IAttackStrategy.cs): Interface cơ sở cho tất cả các chiến lược tấn công
- [`Character.cs`](Character.cs): Class Context sử dụng các chiến lược
- Các chiến lược:
  - [`MeleeAttackStrategy.cs`](Strategies/MeleeAttackStrategy.cs): Tấn công cận chiến
  - [`RangedAttackStrategy.cs`](Strategies/RangedAttackStrategy.cs): Tấn công tầm xa
  - [`AreaAttackStrategy.cs`](Strategies/AreaAttackStrategy.cs): Tấn công diện rộng

## Cách sử dụng

```csharp
// Thêm component Character vào GameObject
Character character = gameObject.AddComponent<Character>();

// Chuyển đổi giữa các chiến lược tấn công khác nhau
character.SetAttackStrategy(new MeleeAttackStrategy());
character.SetAttackStrategy(new RangedAttackStrategy());
character.SetAttackStrategy(new AreaAttackStrategy());

// Thực hiện tấn công với chiến lược hiện tại
character.PerformAttack();
```

## Lợi ích

- Dễ dàng thêm chiến lược tấn công mới
- Chuyển đổi chiến lược lúc runtime
- Tách biệt rõ ràng các thuật toán tấn công
- Hành vi tấn công được đóng gói

---

> **Bản dịch tiếng Việt từ:** [ozankasikci/unity-cheat-sheet](https://github.com/ozankasikci/unity-cheat-sheet)  
> **Nguồn gốc của file này:** [Patterns/StrategyPattern/README.md](https://github.com/ozankasikci/unity-cheat-sheet/blob/master/Patterns/StrategyPattern/README.md)  
> Vui lòng tham khảo bản gốc tiếng Anh để có thông tin cập nhật nhất.
