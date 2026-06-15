# Unity Factory Pattern - Tạo Đối Tượng

```csharp
// Interface cho enemy
public interface IEnemy {
    void Attack();
    void TakeDamage(int damage);
}

// Triển khai cụ thể của enemy: Goblin
public class Goblin : IEnemy {
    public void Attack() => Debug.Log("Goblin đang tấn công!");
    public void TakeDamage(int damage) => Debug.Log($"Goblin nhận {damage} sát thương.");
}

// Triển khai cụ thể của enemy: Orc
public class Orc : IEnemy {
    public void Attack() => Debug.Log("Orc đang tấn công!");
    public void TakeDamage(int damage) => Debug.Log($"Orc nhận {damage} sát thương.");
}

// Interface factory để tạo enemy
public interface IEnemyFactory {
    IEnemy CreateEnemy();
}

// Triển khai factory cụ thể: GoblinFactory
public class GoblinFactory : IEnemyFactory {
    public IEnemy CreateEnemy() => new Goblin();
}

// Triển khai factory cụ thể: OrcFactory
public class OrcFactory : IEnemyFactory {
    public IEnemy CreateEnemy() => new Orc();
}

// Class khách hàng dùng factory để tạo và tương tác với enemy
public class GameManager : MonoBehaviour {
    private void Start() {
        InteractWithEnemy(new GoblinFactory());
        InteractWithEnemy(new OrcFactory());

        // Bạn có thể bổ sung triển khai IEnemy mới
        // mà không cần sửa code khách hàng hiện tại
        // tuân theo nguyên tắc open/closed của thiết kế SOLID
    }

    private void InteractWithEnemy(IEnemyFactory factory) {
        IEnemy enemy = factory.CreateEnemy();

        // Tương tác nhất quán bất kể loại enemy
        enemy.Attack();
        enemy.TakeDamage(20);
    }
}
```

---

> **Nguồn gốc (bản tiếng Anh):** [https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/design-patterns/factory-pattern.md](https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/design-patterns/factory-pattern.md)  
> Repo gốc: [ozankasikci/unity-cheat-sheet](https://github.com/ozankasikci/unity-cheat-sheet) - Vui lòng tham khảo bản gốc để có thông tin cập nhật nhất.
