# Unity Fade Phần Tử UI - Hoạt Ảnh Alpha CanvasGroup

Hiển thị hoặc ẩn mượt mà các prompt world-space, panel HUD, hoặc tooltip bằng cách nội suy alpha của `CanvasGroup`. Coroutine hoặc tween kiểm soát thời gian mà không cần animation clip đầy đủ.

## Cách hoạt động

1. Cache component `CanvasGroup` (thêm nếu chưa có).
2. Khởi chạy coroutine khi muốn fade in/out.
3. Nội suy alpha mỗi frame để di chuyển giá trị về phía mục tiêu.
4. Bật/tắt `interactable` và `blocksRaycasts` chỉ khi phần tử đang hiển thị.

## Ví dụ

```csharp
using System.Collections;
using UnityEngine;

public class UIFader : MonoBehaviour
{
    [SerializeField] private CanvasGroup canvasGroup;
    [SerializeField] private float fadeDuration = 0.4f;

    private Coroutine currentFade;

    private void Awake()
    {
        if (!canvasGroup)
        {
            canvasGroup = GetComponent<CanvasGroup>();
        }

        if (!canvasGroup)
        {
            canvasGroup = gameObject.AddComponent<CanvasGroup>();
        }
    }

    public void FadeIn()
    {
        StartFade(1f);
    }

    public void FadeOut()
    {
        StartFade(0f);
    }

    private void StartFade(float targetAlpha)
    {
        if (currentFade != null)
        {
            StopCoroutine(currentFade);
        }

        currentFade = StartCoroutine(FadeRoutine(targetAlpha));
    }

    private IEnumerator FadeRoutine(float targetAlpha)
    {
        float startAlpha = canvasGroup.alpha;
        float time = 0f;

        bool show = targetAlpha > 0.99f;
        canvasGroup.interactable = show;
        canvasGroup.blocksRaycasts = show;

        while (time < fadeDuration)
        {
            time += Time.unscaledDeltaTime;
            float t = Mathf.Clamp01(time / fadeDuration);
            canvasGroup.alpha = Mathf.Lerp(startAlpha, targetAlpha, t);
            yield return null;
        }

        canvasGroup.alpha = targetAlpha;
        canvasGroup.interactable = targetAlpha > 0.99f;
        canvasGroup.blocksRaycasts = targetAlpha > 0.99f;
        currentFade = null;
    }
}
```

### Ghi chú

- Thay `Time.unscaledDeltaTime` bằng `Time.deltaTime` nếu bạn muốn fade tuân theo thay đổi time-scale.
- Để bật/tắt tức thì (ví dụ: trạng thái ban đầu), gán `canvasGroup.alpha` trực tiếp trước khi bắt đầu fade.
- Tích hợp với sự kiện UI: gọi `FadeIn` khi player vào trigger và `FadeOut` sau timeout hoặc thoát.
- Nếu bạn không thích dùng coroutine, hãy điều khiển fade trong `Update` bằng cách nội suy về alpha mục tiêu với timer của riêng bạn.

---

> **Nguồn gốc (bản tiếng Anh):** [https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/practical-use-cases/fade-ui-element.md](https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/practical-use-cases/fade-ui-element.md)  
> Repo gốc: [ozankasikci/unity-cheat-sheet](https://github.com/ozankasikci/unity-cheat-sheet) - Vui lòng tham khảo bản gốc để có thông tin cập nhật nhất.
