# Unity Events - UnityEvent và Delegate C#

Unity cung cấp nhiều cách để xử lý sự kiện trong game. Dưới đây là những cách tiếp cận chính:

#### UnityEvent
UnityEvent là các sự kiện có thể serialize, có thể cấu hình trong Inspector và sử dụng trong script.

```csharp
using UnityEngine;
using UnityEngine.Events;

// UnityEvent cơ bản
public class BasicEventExample : MonoBehaviour {
    // Sự kiện này sẽ hiện trong inspector
    public UnityEvent onGameStart;
    
    void Start() {
        // Phát sự kiện
        onGameStart?.Invoke();
    }
}

// UnityEvent có tham số
[System.Serializable]
public class ScoreEvent : UnityEvent<int> { }

public class ParameterizedEventExample : MonoBehaviour {
    public ScoreEvent onScoreChanged;
    private int score = 0;

    public void AddScore(int points) {
        score += points;
        onScoreChanged?.Invoke(score);
    }
}
```

#### Event và Delegate C#
Các sự kiện truyền thống của C# cung cấp cách tiếp cận dựa trên code nhiều hơn để xử lý sự kiện.

Delegate là con trỏ hàm type-safe, và event là cách phát tín hiệu tới nhiều listener.

```csharp
public class GameEvents : MonoBehaviour {
    // Định nghĩa delegate
    public delegate void GameStateHandler();
    public delegate void ScoreHandler(int newScore);

    // Khai báo sự kiện
    public static event GameStateHandler OnGameStart;
    public static event GameStateHandler OnGameOver;
    public static event ScoreHandler OnScoreChanged;

    // Phương thức để kích hoạt sự kiện
    public static void TriggerGameStart() {
        OnGameStart?.Invoke();
    }

    public static void TriggerGameOver() {
        OnGameOver?.Invoke();
    }

    public static void TriggerScoreChanged(int newScore) {
        OnScoreChanged?.Invoke(newScore);
    }
}

// Ví dụ sử dụng trong class khác
public class Player : MonoBehaviour {
    void OnEnable() {
        // Đăng ký sự kiện
        GameEvents.OnGameStart += HandleGameStart;
        GameEvents.OnGameOver += HandleGameOver;
    }

    void OnDisable() {
        // Hủy đăng ký sự kiện
        GameEvents.OnGameStart -= HandleGameStart;
        GameEvents.OnGameOver -= HandleGameOver;
    }

    private void HandleGameStart() {
        Debug.Log("Game đã bắt đầu!");
    }

    private void HandleGameOver() {
        Debug.Log("Game đã kết thúc!");
    }
}
```

---

> **Nguồn gốc (bản tiếng Anh):** [https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/scripting/event-systems.md](https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/scripting/event-systems.md)  
> Repo gốc: [ozankasikci/unity-cheat-sheet](https://github.com/ozankasikci/unity-cheat-sheet) - Vui lòng tham khảo bản gốc để có thông tin cập nhật nhất.
