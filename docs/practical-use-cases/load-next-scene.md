# Unity Load Scene - Hướng Dẫn Quản Lý Scene

Chuyển sang scene tiếp theo trong build index sau khi hoàn thành một màn hoặc kết thúc cutscene. Bảo vệ lời gọi để chỉ tải khi scene khác tồn tại, tránh lỗi index.

## Cách hoạt động

1. Đọc build index của scene đang active.
2. Cộng 1 để lấy index tiếp theo.
3. So sánh với `SceneManager.sceneCountInBuildSettings` để đảm bảo scene tồn tại.
4. Tải scene tiếp theo, đồng bộ (`LoadScene`) hoặc bất đồng bộ (`LoadSceneAsync`).

## Ví dụ

```csharp
using UnityEngine;
using UnityEngine.SceneManagement;

public class LoadNextSceneOnTrigger : MonoBehaviour
{
    [SerializeField] private string loadingScreenScene; // tuỳ chọn scene additive cho chuyển cảnh

    public void LoadNext()
    {
        int currentIndex = SceneManager.GetActiveScene().buildIndex;
        int nextIndex = currentIndex + 1;
        int sceneCount = SceneManager.sceneCountInBuildSettings;

        if (nextIndex >= sceneCount)
        {
            Debug.Log("Không còn scene nào để tải.");
            return;
        }

        if (!string.IsNullOrEmpty(loadingScreenScene))
        {
            SceneManager.LoadScene(loadingScreenScene, LoadSceneMode.Additive);
        }

        SceneManager.LoadScene(nextIndex);
    }
}
```

### Ghi chú

- Dùng `LoadSceneAsync` khi muốn hiển thị UI loading hoặc stream các màn lớn.
- Nếu sắp xếp lại scene, hãy nhớ cập nhật build index qua **File → Build Settings**.
- Với gameplay vòng lặp (ví dụ: endless runner), hãy tự quay vòng index hoặc quay về scene menu thay vì log.
- Trong workflow additive, unload loading screen hoặc scene cũ khi scene mới đã sẵn sàng để tránh trùng lặp.

---

> **Nguồn gốc (bản tiếng Anh):** [https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/practical-use-cases/load-next-scene.md](https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/practical-use-cases/load-next-scene.md)  
> Repo gốc: [ozankasikci/unity-cheat-sheet](https://github.com/ozankasikci/unity-cheat-sheet) - Vui lòng tham khảo bản gốc để có thông tin cập nhật nhất.
