# Unity Async/Await - Hướng Dẫn Lập Trình Bất Đồng Bộ

Async/await là mẫu lập trình giúp đơn giản hóa lập trình bất đồng bộ. Nó cho phép bạn viết code bất đồng bộ trông và hoạt động giống code đồng bộ. Điều này đặc biệt hữu ích cho các thao tác tốn thời gian như:
- Tải tài nguyên
- Yêu cầu mạng
- Thao tác với file
- Tải scene

#### Cấu trúc cơ bản
```csharp
using UnityEngine;
using System.Threading.Tasks;
using System;

public class AsyncAwaitExample : MonoBehaviour
{
    // Cấu trúc async/await cơ bản trong Unity
    private async void Start()
    {
        Debug.Log("Bắt đầu thao tác async");
        await Task.Delay(1000); // Chờ 1 giây
        Debug.Log("Thao tác async hoàn thành");
    }

    // QUAN TRỌNG: Vòng lặp Update và các phương thức MonoBehaviour phải là void
    // Chúng không thể là async Task
    private void Update() { }      // Đúng
    // private async Task Update() {} // Sai!
}
```

#### Tải tài nguyên
```csharp
// Tải tài nguyên bất đồng bộ với theo dõi tiến trình
private async Task<Texture2D> LoadTextureAsync()
{
    var resourcePath = "Textures/MyTexture";
    var request = Resources.LoadAsync<Texture2D>(resourcePath);
    
    while (!request.isDone)
    {
        // Báo cáo tiến trình
        Debug.Log($"Đang tải: {request.progress * 100}%");
        await Task.Yield(); // Để các thao tác khác tiếp tục
    }

    return request.asset as Texture2D;
}
```

#### Yêu cầu web
```csharp
// Thực hiện yêu cầu web với theo dõi tiến trình
private async Task<string> FetchDataAsync(string url)
{
    using var request = UnityWebRequest.Get(url);
    var operation = request.SendWebRequest();

    while (!operation.isDone)
    {
        Debug.Log($"Đang tải xuống: {request.downloadProgress * 100}%");
        await Task.Yield();
    }

    if (request.result != UnityWebRequest.Result.Success)
        throw new Exception($"Tải dữ liệu thất bại: {request.error}");

    return request.downloadHandler.text;
}
```

#### Tải scene
```csharp
// Tải scene bất đồng bộ với theo dõi tiến trình
private async Task LoadSceneAsync(string sceneName)
{
    var operation = SceneManager.LoadSceneAsync(sceneName);
    operation.allowSceneActivation = false; // Không kích hoạt ngay

    while (operation.progress < 0.9f) // 0.9 là tiến trình trước khi kích hoạt
    {
        Debug.Log($"Đang tải scene: {operation.progress * 100}%");
        await Task.Yield();
    }

    Debug.Log("Scene đã sẵn sàng để kích hoạt");
    operation.allowSceneActivation = true;
}
```

#### Thao tác song song
```csharp
// Chạy nhiều thao tác async song song
private async Task LoadGameAssetsAsync()
{
    try
    {
        // Bắt đầu nhiều thao tác đồng thời
        var textureTask = LoadTextureAsync();
        var dataTask = FetchDataAsync("https://api.example.com/gamedata");
        var sceneTask = LoadSceneAsync("Level1");

        // Chờ tất cả task hoàn thành
        await Task.WhenAll(textureTask, dataTask, sceneTask);
        
        // Tất cả asset đã được tải
        Debug.Log("Tất cả asset đã được tải thành công");
    }
    catch (Exception e)
    {
        Debug.LogError($"Tải asset thất bại: {e.Message}");
    }
}
```

#### Xử lý hết giờ
```csharp
// Triển khai timeout cho thao tác async
private async Task<T> WithTimeout<T>(Task<T> task, TimeSpan timeout)
{
    var timeoutTask = Task.Delay(timeout);
    var completedTask = await Task.WhenAny(task, timeoutTask);
    
    if (completedTask == timeoutTask)
        throw new TimeoutException("Thao tác đã hết giờ");
            
    return await task; // Trích kết quả hoặc truyền tiếp exception
}

// Ví dụ hoàn chỉnh sử dụng xử lý timeout
private async Task InitializeGameAsync()
{
    try
    {
        // Hiển thị màn hình loading
        ShowLoadingUI();

        // Bắt đầu nhiều thao tác tải với timeout
        var loadingTask = Task.WhenAll(
            LoadTextureAsync(),
            FetchDataAsync("https://api.example.com/gamedata"),
            LoadSceneAsync("MainLevel")
        );

        // Chờ tất cả thao tác với timeout 30 giây
        await WithTimeout(loadingTask, TimeSpan.FromSeconds(30));

        // Ẩn màn hình loading
        HideLoadingUI();
        Debug.Log("Khởi tạo game thành công");
    }
    catch (TimeoutException)
    {
        Debug.LogError("Khởi tạo game đã hết giờ");
        ShowRetryButton();
    }
    catch (Exception e)
    {
        Debug.LogError($"Khởi tạo game thất bại: {e.Message}");
        ShowErrorUI();
    }
}
```

#### Thực hành tốt
Khi sử dụng async/await trong Unity, hãy tuân theo các thực hành tốt sau:

1. Luôn xử lý exception trong các phương thức async
2. Dùng `Task.Yield()` thay vì `Task.Delay()` cho các thao tác theo từng frame
3. Lưu ý rằng `async void` chỉ nên dùng cho event handler và phương thức MonoBehaviour
4. Dùng `CancellationToken` khi có thể để hỗ trợ hủy bỏ
5. Triển khai xử lý timeout cho các thao tác mạng
6. Không chặn main thread bằng `.Result` hoặc `.Wait()`
7. Dùng `Task.WhenAll` cho các thao tác song song

---

> **Nguồn gốc (bản tiếng Anh):** [https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/scripting/asyncawait.md](https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/scripting/asyncawait.md)  
> Repo gốc: [ozankasikci/unity-cheat-sheet](https://github.com/ozankasikci/unity-cheat-sheet) - Vui lòng tham khảo bản gốc để có thông tin cập nhật nhất.
