# Unity Observer Pattern - Kiến Trúc Hướng Sự Kiện

Observer Pattern cho phép một đối tượng (**Subject**) thông báo tự động tới nhiều đối tượng lắng nghe (**Observers**) mỗi khi trạng thái của nó thay đổi, mà không cần phụ thuộc trực tiếp vào từng lớp cụ thể.

## Cách 1: C# `event Action<T>` (Khuyến nghị trong Unity)

Trong thực tế lập trình Unity/C#, bạn hiếm khi cần tự viết thủ công danh sách `List<IObserver>`. Ngôn ngữ C# đã tích hợp sẵn cơ chế Observer cực nhanh và an toàn thông qua `event Action`:

```csharp
using System;
using UnityEngine;

// Subject: Hệ thống thành tựu / điểm số
public class ScoreSystem : MonoBehaviour
{
    public event Action<int> OnScoreChanged;
    private int currentScore;

    public void AddPoints(int points)
    {
        currentScore += points;
        OnScoreChanged?.Invoke(currentScore);
    }
}

// Observer: Giao diện hiển thị điểm
public class ScoreObserverUI : MonoBehaviour
{
    [SerializeField] private ScoreSystem scoreSystem;

    private void OnEnable()
    {
        scoreSystem.OnScoreChanged += HandleScoreChanged;
    }

    private void OnDisable()
    {
        // Luôn hủy đăng ký khi tắt/hủy object để tránh rò rỉ bộ nhớ!
        scoreSystem.OnScoreChanged -= HandleScoreChanged;
    }

    private void HandleScoreChanged(int newScore)
    {
        Debug.Log($"UI cập nhật điểm mới: {newScore}");
    }
}
```

## Cách 2: ScriptableObject Event Channel (Tách rời hoàn toàn Scene)

Khi Subject và Observer nằm ở các Prefab hoặc Scene khác nhau, hãy dùng **ScriptableObject Event Channel** làm cầu nối thay vì kéo tham chiếu trực tiếp:

👉 [Xem triển khai đầy đủ Patterns/ScriptableObjectEvents](https://github.com/JunnDung/unity-cheat-sheet-vietnamese/blob/main/Patterns/ScriptableObjectEvents/README.md)

## Cách 3: Triển khai cổ điển (Gang of Four - Interface `IObserver`)

Hữu ích khi bạn muốn hiểu rõ nguyên lý gốc của mẫu thiết kế hoặc cần quản lý thứ tự ưu tiên thông báo tùy chỉnh:

```csharp
using System.Collections.Generic;
using UnityEngine;

public interface IObserver
{
    void OnNotify(string message);
}

public class ConcreteObserver : IObserver
{
    private readonly string observerName;

    public ConcreteObserver(string name) => observerName = name;

    public void OnNotify(string message)
    {
        Debug.Log($"{observerName} nhận thông báo: {message}");
    }
}

public class Subject
{
    private readonly List<IObserver> observers = new();

    public void AddObserver(IObserver observer) => observers.Add(observer);
    public void RemoveObserver(IObserver observer) => observers.Remove(observer);

    public void NotifyObservers(string message)
    {
        // Duyệt ngược để an toàn nếu observer tự RemoveObserver trong callback
        for (int i = observers.Count - 1; i >= 0; i--)
        {
            observers[i].OnNotify(message);
        }
    }
}
```

## Xem thêm

- [Hệ thống sự kiện: UnityEvent vs C# Action](../scripting/event-systems.md)
- [ScriptableObject Event Channel](../scripting/scriptable-objects.md)

---

> **Nguồn gốc (bản tiếng Anh):** [https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/design-patterns/observer-pattern.md](https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/design-patterns/observer-pattern.md)  
> Đã mở rộng với C# `event Action<T>`, ScriptableObject Event Channel và bảo vệ duyệt danh sách an toàn.
