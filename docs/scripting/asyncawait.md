# Unity Async/Await & Awaitable (Unity 6) - Lập Trình Bất Đồng Bộ

Lập trình bất đồng bộ (`async`/`await`) giúp code xử lý các tác vụ tốn thời gian (tải tài nguyên, gọi API mạng, tải scene, khởi tạo prefab nặng) trở nên dễ đọc như code đồng bộ mà không chặn main thread.

Từ **Unity 6** (ra mắt thử nghiệm từ 2023.1), Unity tích hợp lớp **`Awaitable`** — giải pháp `async/await` chính chủ, tối ưu bộ nhớ (dùng pooling nội bộ để giảm GC) và gắn chặt với vòng đời của Unity.

## So sánh: Coroutine vs Awaitable vs Task vs UniTask

| Tiêu chí | Coroutine | `Awaitable` (Unity 6+) | `System.Threading.Tasks.Task` | `UniTask` (Cysharp) |
| --- | --- | --- | --- | --- |
| Tích hợp sẵn | Có | **Có (Unity 6+)** | Có (.NET) | Package ngoài |
| Trả về giá trị (`T`) | Không | **Có (`Awaitable<T>`)** | Có (`Task<T>`) | Có (`UniTask<T>`) |
| `try / catch` chuẩn | Không | **Có** | Có | Có |
| GC Allocation | Trung bình | **Rất thấp (pooled)** | Cao | **Zero-allocation (struct)** |
| Chuyển Background Thread | Không | **Có (`BackgroundThreadAsync`)** | Có (`Task.Run`) | Có (`SwitchToThreadPool`) |
| Tự hủy theo GameObject | Khi disable/destroy | Dùng `destroyCancellationToken` | Thủ công | Dùng `destroyCancellationToken` |

## Unity 6 `Awaitable` (Khuyến nghị)

### Các hàm chờ theo vòng đời Unity

```csharp
using System.Threading;
using UnityEngine;

public class AwaitableBasics : MonoBehaviour
{
    private async void Start()
    {
        try
        {
            await RunSequenceAsync(destroyCancellationToken);
        }
        catch (System.OperationCanceledException)
        {
            // Bình thường khi GameObject bị hủy trước khi hoàn tất
        }
    }

    private async Awaitable RunSequenceAsync(CancellationToken ct)
    {
        Debug.Log("Bắt đầu trên Main Thread");

        // Chờ 2 giây (tôn trọng Time.timeScale)
        await Awaitable.WaitForSecondsAsync(2f, ct);

        // Chờ frame Update tiếp theo (tương đương yield return null)
        await Awaitable.NextFrameAsync(ct);

        // Chờ bước vật lý FixedUpdate tiếp theo
        await Awaitable.FixedUpdateAsync(ct);

        // Chờ cuối frame sau khi render xong
        await Awaitable.EndOfFrameAsync(ct);

        Debug.Log("Hoàn tất chuỗi Awaitable!");
    }
}
```

### Chuyển giữa Background Thread và Main Thread

Unity API (`Transform`, `GameObject`, `Instantiate`,...) **chỉ được phép gọi trên Main Thread**. Với tính toán nặng (tìm đường, sinh map, parse JSON lớn), bạn có thể đẩy sang thread nền rồi quay lại Main Thread:

```csharp
private async Awaitable<int> ComputeHeavyPathAsync(CancellationToken ct)
{
    // Đẩy phần thực thi phía sau sang ThreadPool nền
    await Awaitable.BackgroundThreadAsync();
    ct.ThrowIfCancellationRequested();

    // --- CHẠY TRÊN BACKGROUND THREAD (KHÔNG gọi Unity API tại đây!) ---
    int result = 0;
    for (int i = 0; i < 1_000_000; i++)
    {
        result += i % 7;
    }

    // Quay lại Main Thread để cập nhật GameObject / UI
    await Awaitable.MainThreadAsync();
    ct.ThrowIfCancellationRequested();

    // --- ĐÃ QUAY LẠI MAIN THREAD ---
    transform.position = new Vector3(result % 10, 0f, 0f);
    return result;
}
```

> **Lưu ý hiệu năng:** Chuyển từ Background Thread về Main Thread qua `MainThreadAsync()` có độ trễ tối đa 1 frame. Tránh chuyển qua lại giữa hai thread liên tục trong vòng lặp!

### Await trực tiếp `AsyncOperation` & `Object.InstantiateAsync` (Unity 6)

Trong Unity 6, các `AsyncOperation` (như `SceneManager.LoadSceneAsync`, `UnityWebRequest.SendWebRequest`, `Resources.LoadAsync`) có thể được `await` trực tiếp mà không cần vòng lặp `while (!op.isDone)`. Ngoài ra, `Object.InstantiateAsync` cho phép spawn hàng loạt prefab trải đều qua nhiều frame để tránh giật hình:

```csharp
using System.Threading;
using UnityEngine;
using UnityEngine.Networking;
using UnityEngine.SceneManagement;

public class Unity6AsyncOperations : MonoBehaviour
{
    [SerializeField] private GameObject enemyPrefab;

    // 1. Tải scene trực tiếp với Awaitable
    public async Awaitable LoadLevelAsync(string sceneName)
    {
        await SceneManager.LoadSceneAsync(sceneName);
        Debug.Log($"Đã tải xong scene {sceneName}");
    }

    // 2. Gọi API mạng bằng UnityWebRequest + Awaitable
    public async Awaitable<string> FetchJsonAsync(string url, CancellationToken ct)
    {
        using var request = UnityWebRequest.Get(url);
        await request.SendWebRequest();
        ct.ThrowIfCancellationRequested();

        if (request.result != UnityWebRequest.Result.Success)
        {
            throw new System.Exception($"Lỗi tải dữ liệu: {request.error}");
        }

        return request.downloadHandler.text;
    }

    // 3. Khởi tạo nhiều prefab bất đồng bộ (Unity 6+) tránh tụt FPS
    public async Awaitable SpawnWaveAsync(int count, CancellationToken ct)
    {
        AsyncInstantiateOperation<GameObject> op = InstantiateAsync(enemyPrefab, count);
        GameObject[] spawnedEnemies = await op;

        if (ct.IsCancellationRequested) return;
        Debug.Log($"Đã spawn {spawnedEnemies.Length} enemy mượt mà!");
    }
}
```

> **Cảnh báo quan trọng về `Awaitable`:** Unity tái sử dụng (pool) đối tượng `Awaitable` nội bộ. **KHÔNG** lưu một `Awaitable` vào biến để `await` nhiều lần hoặc gọi `await` sau khi nó đã hoàn tất. Luôn `await` trực tiếp ngay tại chỗ gọi.

---

## Cấu trúc cơ bản (C# `Task` - Tương thích mọi phiên bản Unity)

Nếu dự án đang dùng Unity 2021/2022 hoặc làm việc với thư viện .NET thuần (`HttpClient`, `Addressables` `.Task`, SDK bên thứ ba), bạn vẫn sử dụng `System.Threading.Tasks.Task`:

```csharp
using System;
using System.Threading;
using System.Threading.Tasks;
using UnityEngine;

public class AsyncAwaitExample : MonoBehaviour
{
    // Cấu trúc async/await cơ bản trong Unity
    private async void Start()
    {
        try
        {
            Debug.Log("Bắt đầu thao tác async");
            await Task.Delay(1000, destroyCancellationToken); // Chờ 1 giây an toàn theo vòng đời
            Debug.Log("Thao tác async hoàn thành");
        }
        catch (OperationCanceledException) { }
    }

    // QUAN TRỌNG: Vòng lặp Update không được là async Task
    private void Update() { }      // Đúng
    // private async Task Update() {} // Sai!
}
```

## Tải tài nguyên

```csharp
// Tải tài nguyên bất đồng bộ với theo dõi tiến trình
private async Task<Texture2D> LoadTextureAsync(string resourcePath, CancellationToken ct)
{
    var request = Resources.LoadAsync<Texture2D>(resourcePath);

    while (!request.isDone)
    {
        ct.ThrowIfCancellationRequested();
        Debug.Log($"Đang tải: {request.progress * 100f:0}%");
        await Task.Yield();
    }

    return request.asset as Texture2D;
}
```

> Với dự án thực tế (production), ưu tiên dùng **[Addressables](addressables-and-assets.md)** thay cho `Resources.LoadAsync`.

## Yêu cầu web

```csharp
using UnityEngine.Networking;

private async Task<string> FetchDataAsync(string url, CancellationToken ct)
{
    using var request = UnityWebRequest.Get(url);
    var operation = request.SendWebRequest();

    while (!operation.isDone)
    {
        if (ct.IsCancellationRequested)
        {
            request.Abort();
            ct.ThrowIfCancellationRequested();
        }
        Debug.Log($"Đang tải xuống: {request.downloadProgress * 100f:0}%");
        await Task.Yield();
    }

    if (request.result != UnityWebRequest.Result.Success)
        throw new Exception($"Tải dữ liệu thất bại: {request.error}");

    return request.downloadHandler.text;
}
```

## Tải scene

```csharp
using UnityEngine.SceneManagement;

private async Task LoadSceneWithProgressAsync(string sceneName, CancellationToken ct)
{
    var operation = SceneManager.LoadSceneAsync(sceneName);
    operation.allowSceneActivation = false; // Không kích hoạt ngay để hiển thị màn hình loading

    while (operation.progress < 0.9f) // 0.9 là mốc tải xong trước khi kích hoạt
    {
        ct.ThrowIfCancellationRequested();
        Debug.Log($"Đang tải scene: {operation.progress / 0.9f * 100f:0}%");
        await Task.Yield();
    }

    Debug.Log("Scene đã sẵn sàng để kích hoạt");
    operation.allowSceneActivation = true;
}
```

## Thao tác song song

```csharp
private async Task LoadGameAssetsAsync(CancellationToken ct)
{
    try
    {
        // Bắt đầu nhiều thao tác đồng thời
        var textureTask = LoadTextureAsync("Textures/MyTexture", ct);
        var dataTask = FetchDataAsync("https://api.example.com/gamedata", ct);

        // Chờ tất cả task hoàn thành
        await Task.WhenAll(textureTask, dataTask);

        Debug.Log("Tất cả asset đã được tải thành công");
    }
    catch (OperationCanceledException)
    {
        Debug.Log("Quá trình tải đã bị hủy.");
    }
    catch (Exception e)
    {
        Debug.LogError($"Tải asset thất bại: {e.Message}");
    }
}
```

## Xử lý hết giờ (Timeout)

```csharp
private async Task<T> WithTimeout<T>(Task<T> task, TimeSpan timeout, CancellationToken ct = default)
{
    using var timeoutCts = CancellationTokenSource.CreateLinkedTokenSource(ct);
    var timeoutTask = Task.Delay(timeout, timeoutCts.Token);
    var completedTask = await Task.WhenAny(task, timeoutTask);

    if (completedTask == timeoutTask)
    {
        ct.ThrowIfCancellationRequested();
        throw new TimeoutException("Thao tác đã hết giờ");
    }

    timeoutCts.Cancel(); // Hủy timer để tránh giữ tài nguyên
    return await task;
}
```

## Thực hành tốt

1. **Ưu tiên `Awaitable` trên Unity 6+** thay cho `Task.Delay` / `Task.Yield` để bám sát vòng đời game loop và giảm GC.
2. **Luôn truyền `destroyCancellationToken`** (có sẵn trên mọi `MonoBehaviour`) để tự động dừng tác vụ khi GameObject bị hủy hoặc thoát Play Mode.
3. **Bọc `try / catch`** trong mọi hàm `async void` (như `async void Start()` hoặc event handler), vì exception chưa được bắt trong `async void` sẽ bị nuốt hoặc làm crash ngầm.
4. **Không bao giờ chặn Main Thread** bằng `.Result` hoặc `.Wait()` — rất dễ gây deadlock trên Unity.
5. **Không `await` cùng một instance `Awaitable` nhiều lần** vì Unity pool đối tượng này nội bộ.
6. **Chú ý nền tảng WebGL:** WebGL không hỗ trợ đa luồng (multithreading), do đó không dùng `Awaitable.BackgroundThreadAsync()` hoặc `Task.Run()` trên bản build WebGL.

---

> **Nguồn gốc (bản tiếng Anh):** [https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/scripting/asyncawait.md](https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/scripting/asyncawait.md)  
> Đã cập nhật toàn diện với Unity 6 `Awaitable`, `destroyCancellationToken` và `Object.InstantiateAsync`.
