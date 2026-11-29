# Unity ScriptableObjects - Dữ Liệu, Event Channel & Kiến Trúc Mô-đun

`ScriptableObject` là lớp cơ sở dùng để tạo các **asset chứa dữ liệu độc lập** tồn tại trong thư mục Project thay vì gắn vào từng GameObject trong Scene. Học hỏi từ kiến trúc của *Unity Open Project (Chop Chop)* và chuẩn thiết kế mô-đun của Ryan Hipple, `ScriptableObject` giúp giảm trùng lặp bộ nhớ, tách rời phụ thuộc giữa các Scene và cực kỳ thân thiện với Game Designer.

## 1. Data Container (Vùng chứa dữ liệu dùng chung)

Thay vì để 100 enemy prefab tự lưu bản sao chỉ số `maxHealth`, `moveSpeed`, `damage`, tất cả cùng tham chiếu tới **một asset `EnemyStatsSO` duy nhất**:

```csharp
using UnityEngine;

[CreateAssetMenu(fileName = "EnemyStats", menuName = "Game/Stats/Enemy Stats")]
public class EnemyStatsSO : ScriptableObject
{
    [Header("Thông tin cơ bản")]
    public string enemyName = "Goblin";

    [Header("Chỉ số chiến đấu")]
    [Min(1)] public int maxHealth = 100;
    [Range(0.5f, 20f)] public float moveSpeed = 4.5f;
    [Min(0)] public int attackDamage = 15;

    // Tự động kiểm tra tính hợp lệ mỗi khi Designer chỉnh sửa trong Inspector
    private void OnValidate()
    {
        if (string.IsNullOrWhiteSpace(enemyName))
            enemyName = name;
    }
}
```

Sử dụng trong `MonoBehaviour`:

```csharp
public class Enemy : MonoBehaviour
{
    [SerializeField] private EnemyStatsSO stats;
    private int currentHealth; // Trạng thái runtime phải lưu ở MonoBehaviour!

    private void OnEnable()
    {
        currentHealth = stats.maxHealth;
    }
}
```

## 2. ScriptableObject Event Channel (Kênh sự kiện tách rời Scene)

Đây là mẫu kiến trúc cực kỳ mạnh mẽ giúp **UI, Audio và Gameplay giao tiếp với nhau mà không cần tham chiếu trực tiếp lẫn nhau** (và không cần Singleton):

```csharp
using System;
using UnityEngine;

[CreateAssetMenu(fileName = "IntEventChannel", menuName = "Game/Events/Int Event Channel")]
public class IntEventChannelSO : ScriptableObject
{
    public event Action<int> OnEventRaised;

    public void RaiseEvent(int value)
    {
        OnEventRaised?.Invoke(value);
    }
}
```

- **Bên phát (Ví dụ `PlayerHealth`):** kéo asset `OnPlayerHealthChanged.asset` vào Inspector và gọi `healthChangedChannel.RaiseEvent(currentHealth)`.
- **Bên nghe (Ví dụ `HealthBarUI` ở Scene khác hoặc Canvas riêng):** kéo cùng asset đó vào Inspector, đăng ký `+=` trong `OnEnable()` và hủy `-=` trong `OnDisable()`.

👉 [Xem triển khai đầy đủ trong thư mục Patterns/ScriptableObjectEvents](https://github.com/JunnDung/unity-cheat-sheet-vietnamese/blob/main/Patterns/ScriptableObjectEvents/README.md)

## 3. Runtime Set (Quản lý danh sách đối tượng đang hoạt động)

Thay vì gọi `FindObjectsByType<Enemy>()` mỗi frame để biết còn bao nhiêu enemy trong màn chơi, hãy để mỗi enemy tự đăng ký vào một `RuntimeSet`:

```csharp
using System.Collections.Generic;
using UnityEngine;

public abstract class RuntimeSetSO<T> : ScriptableObject
{
    private readonly List<T> items = new();
    public IReadOnlyList<T> Items => items;

    public void Add(T item)
    {
        if (!items.Contains(item)) items.Add(item);
    }

    public void Remove(T item)
    {
        items.Remove(item);
    }

    private void OnEnable() => items.Clear();
}

[CreateAssetMenu(fileName = "ActiveEnemies", menuName = "Game/Runtime Sets/Enemy Set")]
public class EnemyRuntimeSetSO : RuntimeSetSO<Enemy> { }
```

## 4. Tạo instance tạm lúc runtime

```csharp
// Tạo bản sao chỉ sống trong RAM (không lưu ra đĩa)
EnemyStatsSO tempStats = ScriptableObject.CreateInstance<EnemyStatsSO>();
tempStats.maxHealth = 250;

// Hoặc clone từ một asset có sẵn để buff/debuff riêng cho 1 đối tượng
EnemyStatsSO buffedStats = Instantiate(baseStatsAsset);
```

## Cảnh báo quan trọng (Gotchas)

1. **Thay đổi trong Play Mode sẽ LƯU LUÔN vào asset trong Editor!**
   - Khác với `MonoBehaviour`, nếu bạn sửa trực tiếp field trên một `ScriptableObject` asset khi đang chạy Play Mode trong Unity Editor, thay đổi đó **không bị hoàn tác** khi bấm Stop.
   - **Cách tránh:** Giữ dữ liệu tĩnh trong `ScriptableObject` (coi như read-only config) và lưu trạng thái thay đổi (`currentHealth`, `cooldown`) trên `MonoBehaviour` hoặc lớp dữ liệu runtime riêng.
2. **Không dùng `ScriptableObject` để lưu Save Game người chơi:**
   - Trong bản Build thực tế, dữ liệu sửa đổi trên `ScriptableObject` sẽ **mất khi tắt game**. Để lưu tiến trình người chơi lâu dài, xem [Lưu & Tải dữ liệu (Save/Load)](save-and-load.md).
3. **Dọn sạch event khi Enter Play Mode (tắt Domain Reload):**
   - Luôn hủy đăng ký (`-=`) trong `OnDisable()` của listener để tránh rò rỉ tham chiếu giữa các lần Play.

---

> **Nguồn gốc (bản tiếng Anh):** [https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/scripting/scriptable-objects.md](https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/scripting/scriptable-objects.md)  
> Đã mở rộng với mô hình Event Channel và Runtime Set học hỏi từ *Unity Open Project (Chop Chop)* & *Unity Best Practices*.
