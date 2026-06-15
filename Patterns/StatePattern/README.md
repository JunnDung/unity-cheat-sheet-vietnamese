# State Pattern - Ví dụ

Một ví dụ Unity minh họa State Pattern với hệ thống hướng dẫn (onboarding) game.

## Tổng quan

State Pattern cho phép một đối tượng thay đổi hành vi khi trạng thái bên trong thay đổi. Trong ví dụ này, ta sử dụng nó để quản lý các trạng thái khác nhau của hệ thống hướng dẫn game, trong đó mỗi trạng thái đại diện cho một giai đoạn tutorial khác nhau.

## Triển khai

- [`IOnboardingState.cs`](IOnboardingState.cs): Interface cơ sở cho tất cả các trạng thái
- [`StateMachine.cs`](StateMachine.cs): Quản lý các chuyển đổi trạng thái
- [`OnboardingManager.cs`](OnboardingManager.cs): Xử lý logic onboarding
- Các trạng thái:
  - [`MovementTutorialState.cs`](States/MovementTutorialState.cs): Hướng dẫn di chuyển cơ bản
  - [`CombatTutorialState.cs`](States/CombatTutorialState.cs): Hướng dẫn cơ chế chiến đấu
  - [`InventoryTutorialState.cs`](States/InventoryTutorialState.cs): Hướng dẫn sử dụng túi đồ

## Cách sử dụng

```csharp
// Setup diễn ra tự động - chỉ cần thêm vào GameObject
OnboardingManager manager = gameObject.AddComponent<OnboardingManager>();

// Các trạng thái sẽ chuyển đổi tự động khi người chơi hoàn thành mỗi giai đoạn tutorial
// Bạn cũng có thể chuyển trạng thái thủ công nếu cần:
manager.ChangeState(new CombatTutorialState());
```

## Lợi ích

- Tách biệt rõ ràng giữa các giai đoạn tutorial
- Dễ dàng thêm trạng thái tutorial mới
- Các chuyển đổi trạng thái rõ ràng
- Quản lý tutorial tập trung

---

> **Bản dịch tiếng Việt từ:** [ozankasikci/unity-cheat-sheet](https://github.com/ozankasikci/unity-cheat-sheet)  
> **Nguồn gốc của file này:** [Patterns/StatePattern/README.md](https://github.com/ozankasikci/unity-cheat-sheet/blob/master/Patterns/StatePattern/README.md)  
> Vui lòng tham khảo bản gốc tiếng Anh để có thông tin cập nhật nhất.
