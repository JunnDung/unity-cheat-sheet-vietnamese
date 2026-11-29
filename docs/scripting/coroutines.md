# Unity Coroutines - Thao Tác và Trì Hoãn Dựa Trên Thời Gian

Coroutine trong Unity cho phép bạn tạm dừng thực thi một phương thức tại lệnh `yield return` và tiếp tục ở frame hoặc mốc thời gian tiếp theo. Coroutine rất tiện cho chuỗi hành động theo thời gian, hiệu ứng mờ (fade), hoặc chờ điều kiện.

> **Ghi chú Unity 6:** Từ Unity 6 trở đi, Unity cung cấp [`Awaitable`](asyncawait.md) như giải pháp bất đồng bộ hiện đại hơn (hỗ trợ giá trị trả về, `try/catch` và ít GC hơn). Tuy nhiên Coroutine vẫn rất phổ biến và dễ dùng cho các luồng đơn giản.

## Ví dụ coroutine cơ bản

```csharp
using System.Collections;
using UnityEngine;

public class CoroutineExample : MonoBehaviour
{
    private void Start()
    {
        StartCoroutine(ExampleCoroutine());
    }

    private IEnumerator ExampleCoroutine()
    {
        Debug.Log("Coroutine bắt đầu");

        // Chờ 2 giây (bị ảnh hưởng bởi Time.timeScale)
        yield return new WaitForSeconds(2f);

        Debug.Log("Coroutine tiếp tục sau 2 giây");
    }
}
```

## Các lệnh Yield thông dụng

| Lệnh `yield return` | Ý nghĩa |
| --- | --- |
| `yield return null;` | Chờ đến frame `Update()` kế tiếp (0 GC). |
| `yield return new WaitForSeconds(t);` | Chờ `t` giây theo `Time.timeScale`. |
| `yield return new WaitForSecondsRealtime(t);` | Chờ `t` giây theo thời gian thực (vẫn chạy khi `Time.timeScale == 0` / đang Pause). |
| `yield return new WaitForFixedUpdate();` | Chờ đến bước vật lý `FixedUpdate()` kế tiếp. |
| `yield return new WaitForEndOfFrame();` | Chờ đến cuối frame sau khi render xong (hay dùng khi chụp màn hình). |
| `yield return new WaitUntil(() => cond);` | Chờ cho tới khi `cond` trả về `true`. |
| `yield return new WaitWhile(() => cond);` | Chờ chừng nào `cond` còn `true`. |
| `yield return StartCoroutine(Other());` | Chờ một coroutine khác chạy xong rồi mới tiếp tục. |

## Dùng coroutine cho hành động lặp lại (Tối ưu GC!)

> **Tối ưu hiệu năng:** Đừng viết `yield return new WaitForSeconds(1f);` bên trong vòng lặp `while`, vì mỗi vòng sẽ cấp phát một object mới trên Heap! Hãy **cache** biến `WaitForSeconds` làm field của class.

```csharp
using System.Collections;
using UnityEngine;

public class PeriodicSpawner : MonoBehaviour
{
    // Cache một lần để tái sử dụng -> Zero GC trong vòng lặp
    private static readonly WaitForSeconds OneSecondWait = new WaitForSeconds(1f);

    private void OnEnable()
    {
        StartCoroutine(RepeatActionCoroutine());
    }

    private IEnumerator RepeatActionCoroutine()
    {
        while (true)
        {
            Debug.Log("Thực hiện hành động định kỳ");
            yield return OneSecondWait;
        }
    }
}
```

## Chờ một điều kiện

```csharp
private IEnumerator WaitForConditionCoroutine()
{
    Debug.Log("Đang chờ điều kiện...");

    // Chờ cho tới khi điều kiện thỏa mãn
    yield return new WaitUntil(() => Time.time > 5f);

    Debug.Log("Điều kiện thỏa mãn, coroutine tiếp tục");
}
```

## Dùng coroutine với hiệu ứng UI

```csharp
private IEnumerator FadeOutCoroutine(CanvasGroup canvasGroup, float duration)
{
    float startAlpha = canvasGroup.alpha;
    float elapsed = 0f;

    while (elapsed < duration)
    {
        elapsed += Time.unscaledDeltaTime; // Vẫn chạy mượt ngay cả khi Pause
        canvasGroup.alpha = Mathf.Lerp(startAlpha, 0f, elapsed / duration);
        yield return null;
    }

    canvasGroup.alpha = 0f;
}
```

## Dừng coroutine

Luôn lưu lại handle `Coroutine` để dừng chính xác thay vì gọi theo tên chuỗi `StopCoroutine("MethodName")`:

```csharp
private Coroutine activeRoutine;

public void Begin()
{
    StopActive();
    activeRoutine = StartCoroutine(ExampleCoroutine());
}

public void StopActive()
{
    if (activeRoutine != null)
    {
        StopCoroutine(activeRoutine);
        activeRoutine = null;
    }
}

private void OnDisable()
{
    // Tự động dừng khi object bị disable
    StopAllCoroutines();
    activeRoutine = null;
}
```

## Lưu ý quan trọng

- **Coroutine không phải là thread:** Chúng chạy hoàn toàn trên Main Thread, nên xử lý nặng bên trong vẫn gây tụt FPS.
- **Tự dừng khi GameObject bị inactive:** Khi `gameObject.SetActive(false)`, mọi coroutine trên GameObject đó bị dừng vĩnh viễn và **không** tự chạy tiếp khi bật lại.
- **Tránh `StartCoroutine("TenHam")` bằng string:** Chậm (dùng reflection), dễ gõ sai tên khi refactor, và chỉ truyền được tối đa 1 tham số.
- **Cache `WaitForSeconds` / `WaitForFixedUpdate`** nếu dùng trong vòng lặp để tránh rác GC.
- Cần giá trị trả về, `try/catch`, hoặc xử lý đa luồng? Chuyển sang [`Awaitable` (Unity 6)](asyncawait.md).

---

> **Nguồn gốc (bản tiếng Anh):** [https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/scripting/coroutines.md](https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/scripting/coroutines.md)  
> Đã bổ sung thực hành tối ưu GC (caching `WaitForSeconds`) và liên kết chuẩn Unity 6 `Awaitable`.
