# Unity Singleton Pattern - Truy Cập Thể Hiện Toàn Cục

Singleton đảm bảo một lớp chỉ có **duy nhất một thể hiện (instance)** tồn tại và cung cấp điểm truy cập toàn cục tới nó (ví dụ: `AudioManager`, `GameManager`).

## Generic Singleton chuẩn cho Unity

Thay vì lặp lại code kiểm tra `instance` trong mọi manager, bạn có thể tạo lớp cơ sở Generic `Singleton<T>`:

```csharp
using UnityEngine;

public abstract class Singleton<T> : MonoBehaviour where T : MonoBehaviour
{
    public static T Instance { get; private set; }

    [SerializeField] private bool dontDestroyOnLoad = false;

    protected virtual void Awake()
    {
        if (Instance != null && Instance != this)
        {
            Destroy(gameObject);
            return;
        }

        Instance = this as T;

        if (dontDestroyOnLoad)
        {
            // DontDestroyOnLoad chỉ hoạt động trên root GameObject
            transform.SetParent(null);
            DontDestroyOnLoad(gameObject);
        }
    }

    protected virtual void OnDestroy()
    {
        if (Instance == this)
        {
            Instance = null;
        }
    }
}
```

## Cách sử dụng

```csharp
public class AudioManager : Singleton<AudioManager>
{
    public void PlayClick()
    {
        Debug.Log("Phát âm thanh click!");
    }
}

// Gọi từ script khác (nên gọi trong Start() thay vì Awake() để tránh lỗi thứ tự khởi tạo)
public class MenuButton : MonoBehaviour
{
    private void Start()
    {
        AudioManager.Instance?.PlayClick();
    }
}
```

## Lưu ý về Domain Reload (Enter Play Mode nhanh)

Nếu bạn tắt **Reload Domain** trong *Project Settings > Editor > Enter Play Mode Settings*, biến `static Instance` không tự xóa khi vào Play Mode lần tiếp theo. Đảm bảo `OnDestroy()` gán `Instance = null` (như code trên) hoặc reset trong `[RuntimeInitializeOnLoadMethod(RuntimeInitializeLoadType.SubsystemRegistration)]`.

## Khi nào KHÔNG nên dùng Singleton?

Học hỏi từ các dự án mã nguồn mở như *Unity Best Practices* và *Unity Game Programming Patterns*:
- **Tránh lạm dụng thành "God Object"**: Đừng nhồi mọi logic (UI, Inventory, Audio, Save, Enemy) vào một `GameManager.Instance` duy nhất — rất khó test và dễ sinh phụ thuộc vòng tròn.
- **Thứ tự `Awake()` khó đoán**: Gọi `Singleton.Instance` trong `Awake()` của class khác dễ gây `NullReferenceException` nếu Singleton chưa kịp chạy `Awake()`.
- **Giải pháp thay thế tốt hơn cho dự án lớn:**
  - Dùng **[ScriptableObject Event Channel](../scripting/scriptable-objects.md#2-scriptableobject-event-channel-kênh-sự-kiện-tách-rời-scene)** cho giao tiếp giữa các hệ thống.
  - Dùng **[Service Locator hoặc Dependency Injection (VContainer)](service-locator-and-di.md)** để kiểm soát vòng đời và dễ viết Unit Test.

---

> **Nguồn gốc (bản tiếng Anh):** [https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/design-patterns/singleton.md](https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/design-patterns/singleton.md)  
> Đã nâng cấp với Generic `Singleton<T>`, hỗ trợ `DontDestroyOnLoad`, lưu ý Domain Reload và thực hành kiến trúc hiện đại.
