# Unity Coroutines - Thao Tác và Trì Hoãn Dựa Trên Thời Gian

Coroutine trong Unity là một tính năng mạnh mẽ cho phép bạn tạm dừng thực thi một hàm và tiếp tục nó sau đó. Điều này đặc biệt hữu ích cho các tác vụ cần trải rộng trên nhiều frame, ví dụ như hoạt ảnh, chờ một điều kiện được thỏa mãn, hay xử lý các thao tác bất đồng bộ.

#### Ví dụ coroutine cơ bản
```csharp
using UnityEngine;
using System.Collections;

public class CoroutineExample : MonoBehaviour {
    void Start() {
        // Khởi chạy coroutine
        StartCoroutine(ExampleCoroutine());
    }

    IEnumerator ExampleCoroutine() {
        Debug.Log("Coroutine bắt đầu");

        // Chờ 2 giây
        yield return new WaitForSeconds(2);

        Debug.Log("Coroutine tiếp tục sau 2 giây");
    }
}
```

#### Dùng coroutine cho hành động lặp lại
Coroutine có thể dùng để thực hiện hành động lặp lại với độ trễ giữa mỗi lần lặp.

```csharp
IEnumerator RepeatActionCoroutine() {
    while (true) {
        Debug.Log("Hành động được thực hiện");
        
        // Chờ 1 giây trước khi lặp lại
        yield return new WaitForSeconds(1);
    }
}

// Khởi chạy coroutine
StartCoroutine(RepeatActionCoroutine());
```

#### Chờ một điều kiện
Coroutine cũng có thể chờ một điều kiện đúng rồi mới tiếp tục thực thi.

```csharp
IEnumerator WaitForConditionCoroutine() {
    Debug.Log("Đang chờ điều kiện...");

    // Chờ cho tới khi điều kiện thỏa mãn
    yield return new WaitUntil(() => SomeConditionIsTrue());

    Debug.Log("Điều kiện thỏa mãn, coroutine tiếp tục");
}

bool SomeConditionIsTrue() {
    // Thay bằng điều kiện thực tế của bạn
    return Time.time > 5;
}

// Khởi chạy coroutine
StartCoroutine(WaitForConditionCoroutine());
```

#### Dùng coroutine với Unity Events
Coroutine có thể được dùng để xử lý sự kiện theo thời gian, ví dụ như fade out một phần tử UI.

```csharp
IEnumerator FadeOutCoroutine(CanvasGroup canvasGroup, float duration) {
    float startAlpha = canvasGroup.alpha;
    float rate = 1.0f / duration;
    float progress = 0.0f;

    while (progress < 1.0f) {
        canvasGroup.alpha = Mathf.Lerp(startAlpha, 0, progress);
        progress += rate * Time.deltaTime;

        yield return null; // Chờ frame tiếp theo
    }

    canvasGroup.alpha = 0;
}

// Sử dụng
CanvasGroup myCanvasGroup = GetComponent<CanvasGroup>();
StartCoroutine(FadeOutCoroutine(myCanvasGroup, 2.0f));
```

#### Dừng coroutine
Bạn có thể dừng một coroutine bằng `StopCoroutine()` hoặc `StopAllCoroutines()`.

```csharp
Coroutine myCoroutine;

void Start() {
    myCoroutine = StartCoroutine(ExampleCoroutine());
}

void StopMyCoroutine() {
    if (myCoroutine != null) {
        StopCoroutine(myCoroutine);
    }
}

void StopAllMyCoroutines() {
    StopAllCoroutines();
}
```

#### Lưu ý quan trọng
- Coroutine không phải là thread. Chúng chạy trên main thread và chịu cùng các giới hạn về hiệu năng.
- Dùng `yield return null;` để chờ frame kế tiếp.
- Dùng `yield return new WaitForSeconds(seconds);` để chờ một khoảng thời gian cụ thể.
- Dùng `yield return new WaitUntil(() => condition);` để chờ cho tới khi điều kiện đúng.
- Coroutine có thể lồng nhau, và bạn có thể `yield return` một coroutine khác.

---

> **Nguồn gốc (bản tiếng Anh):** [https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/scripting/coroutines.md](https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/scripting/coroutines.md)  
> Repo gốc: [ozankasikci/unity-cheat-sheet](https://github.com/ozankasikci/unity-cheat-sheet) - Vui lòng tham khảo bản gốc để có thông tin cập nhật nhất.
