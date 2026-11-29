# Unity Events - UnityEvent, C# Action và Event Channel

Hệ thống sự kiện giúp các thành phần trong game giao tiếp theo hướng **giảm phụ thuộc (decoupled)**: đối tượng phát sự kiện không cần biết ai đang lắng nghe mình.

## So sánh các cơ chế sự kiện trong Unity

| Cơ chế | Hiển thị trong Inspector | Hiệu năng (GC/CPU) | Phù hợp nhất cho |
| --- | --- | --- | --- |
| **C# `event Action<T>`** | Không | **Nhanh nhất, rất ít overhead** | Giao tiếp code-to-code, hệ thống gọi tần suất cao (combat, physics). |
| **`UnityEvent` / `UnityEvent<T>`** | **Có** | Chậm hơn `Action` (dùng reflection cho persistent call) | Kết nối nhanh trong Editor cho Designer (nút UI, trigger mở cửa, cutscene). |
| **[ScriptableObject Event Channel](scriptable-objects.md#2-scriptableobject-event-channel-kênh-sự-kiện-tách-rời-scene)** | **Có (dạng Asset)** | Nhanh (bọc `Action<T>` bên trong) | Giao tiếp xuyên Scene/Prefab mà không cần tham chiếu trực tiếp hay Singleton. |

## UnityEvent

`UnityEvent` có thể serialize, giúp bạn hoặc Designer kéo thả hàm cần gọi ngay trong Inspector mà không cần sửa code.

```csharp
using UnityEngine;
using UnityEngine.Events;

public class ScoreTrigger : MonoBehaviour
{
    // Không cần tạo class con riêng từ Unity 2020+ — UnityEvent<T> đã serialize trực tiếp!
    [SerializeField] private UnityEvent onGameStart;
    [SerializeField] private UnityEvent<int> onScoreChanged;

    private int score;

    private void Start()
    {
        onGameStart?.Invoke();
    }

    public void AddScore(int points)
    {
        score += points;
        onScoreChanged?.Invoke(score);
    }
}
```

## Event và Delegate C# (Action)

Trong C# hiện đại cho Unity, ưu tiên dùng **`event Action`** hoặc **`event Action<T>`** thay vì tự khai báo nhiều `delegate` thủ công:

```csharp
using System;
using UnityEngine;

public class PlayerHealth : MonoBehaviour
{
    // Dùng event Action gọn gàng, an toàn (bên ngoài chỉ được += và -=, không tự Invoke được)
    public event Action<int, int> OnHealthChanged; // (current, max)
    public event Action OnDied;

    [SerializeField] private int maxHealth = 100;
    private int currentHealth;

    private void Awake() => currentHealth = maxHealth;

    public void TakeDamage(int amount)
    {
        currentHealth = Mathf.Max(0, currentHealth - amount);
        OnHealthChanged?.Invoke(currentHealth, maxHealth);

        if (currentHealth == 0)
        {
            OnDied?.Invoke();
        }
    }
}

// Class lắng nghe sự kiện
public class HealthUI : MonoBehaviour
{
    [SerializeField] private PlayerHealth playerHealth;

    private void OnEnable()
    {
        playerHealth.OnHealthChanged += HandleHealthChanged;
        playerHealth.OnDied += HandlePlayerDied;
    }

    private void OnDisable()
    {
        // BẮT BUỘC hủy đăng ký để tránh memory leak hoặc MissingReferenceException
        playerHealth.OnHealthChanged -= HandleHealthChanged;
        playerHealth.OnDied -= HandlePlayerDied;
    }

    private void HandleHealthChanged(int current, int max)
    {
        Debug.Log($"Máu: {current}/{max}");
    }

    private void HandlePlayerDied()
    {
        Debug.Log("Người chơi đã gục ngã!");
    }
}
```

## Static Event & Cảnh báo Domain Reload

Nếu bạn dùng `public static event Action OnGameOver;`:
- Bất kỳ listener nào quên `-=` khi đổi scene sẽ giữ tham chiếu tới GameObject đã bị destroy → gây lỗi `MissingReferenceException` và rò rỉ bộ nhớ.
- Nếu dự án bật **Enter Play Mode Options (tắt Domain Reload)** để vào Play Mode nhanh hơn, biến `static event` **không tự reset về `null`** giữa các lần Play! Hãy reset rõ ràng:

```csharp
public static class GlobalGameEvents
{
    public static event Action OnGamePaused;

    [RuntimeInitializeOnLoadMethod(RuntimeInitializeLoadType.SubsystemRegistration)]
    private static void ResetStaticState()
    {
        OnGamePaused = null;
    }

    public static void RaiseGamePaused() => OnGamePaused?.Invoke();
}
```

---

> **Nguồn gốc (bản tiếng Anh):** [https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/scripting/event-systems.md](https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/scripting/event-systems.md)  
> Đã cập nhật với `UnityEvent<T>` trực tiếp, `event Action<T>`, bảng so sánh và lưu ý Domain Reload.
