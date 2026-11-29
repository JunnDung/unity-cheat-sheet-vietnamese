# Quản Lý Tài Nguyên & Addressables

Quản lý cách tải và giải phóng tài nguyên (Prefab, Texture, Audio, Scene) ảnh hưởng trực tiếp tới thời gian khởi động game, dung lượng RAM và khả năng cập nhật nội dung từ xa (DLC / LiveOps).

## So sánh các cách tải Asset trong Unity

| Cách tiếp cận | Ưu điểm | Nhược điểm | Khi nào dùng |
| --- | --- | --- | --- |
| **Tham chiếu trực tiếp** (`[SerializeField]`) | Đơn giản, không cần load async | Tất cả asset gắn vào Scene bị nạp vào RAM ngay lúc mở Scene | Prototype, game nhỏ, UI dùng xuyên suốt. |
| **`Resources.Load`** | Dễ gọi theo đường dẫn string | **Khuyến cáo tránh dùng ở production:** làm chậm build/khởi động, không tách được gói tải về, khó kiểm soát RAM | Chỉ dùng cho test nhanh hoặc cấu hình nhỏ đặc biệt. |
| **Addressables** *(Khuyến nghị)* | Tải bất đồng bộ theo địa chỉ/nhãn, quản lý bộ đếm tham chiếu, hỗ trợ tải DLC từ CDN | Cần tuân thủ kỷ luật gọi `Release()` | Game quy mô vừa & lớn, mobile giới hạn RAM, game cần cập nhật nội dung. |

## Cài đặt Addressables

```
Window > Package Manager > Unity Registry > Addressables > Install
```

Sau khi cài đặt, chọn bất kỳ Prefab/Asset nào trong Project và tick ô **Addressable** ở góc trên cùng của Inspector để cấp cho nó một địa chỉ (Address).

## 1. Tải Asset bằng `AssetReference` + `async/await` (An toàn kiểu dữ liệu)

Ưu tiên dùng `AssetReferenceGameObject` hoặc `AssetReferenceT<T>` thay vì gõ chuỗi địa chỉ (`string`) để tránh lỗi chính tả khi đổi tên file:

```csharp
using System;
using UnityEngine;
using UnityEngine.AddressableAssets;
using UnityEngine.ResourceManagement.AsyncOperations;

public class AddressableAssetLoader : MonoBehaviour
{
    [SerializeField] private AssetReferenceT<GameObject> enemyPrefabRef;

    private AsyncOperationHandle<GameObject> loadHandle;

    private async void Start()
    {
        try
        {
            // Addressables trả về AsyncOperationHandle hỗ trợ await thông qua .Task
            loadHandle = enemyPrefabRef.LoadAssetAsync();
            GameObject prefab = await loadHandle.Task;

            // Kiểm tra GameObject chưa bị hủy trong lúc chờ tải
            if (destroyCancellationToken.IsCancellationRequested) return;

            if (loadHandle.Status == AsyncOperationStatus.Succeeded)
            {
                Instantiate(prefab, transform.position, Quaternion.identity);
            }
        }
        catch (Exception ex)
        {
            Debug.LogError($"Lỗi tải Addressable: {ex.Message}");
        }
    }

    private void OnDestroy()
    {
        // BẮT BUỘC kiểm tra IsValid() và giải phóng handle để tránh rò rỉ RAM!
        if (loadHandle.IsValid())
        {
            Addressables.Release(loadHandle);
        }
    }
}
```

## 2. Khởi tạo trực tiếp bằng `Addressables.InstantiateAsync`

Nếu bạn chỉ muốn tải và spawn ngay một Prefab, hãy dùng `InstantiateAsync` và giải phóng bằng `ReleaseInstance` (Addressables tự giảm bộ đếm tham chiếu khi instance bị hủy):

```csharp
private GameObject spawnedInstance;

public async Awaitable SpawnBossAsync(string address)
{
    var handle = Addressables.InstantiateAsync(address, Vector3.zero, Quaternion.identity);
    spawnedInstance = await handle.Task;
}

public void DespawnBoss()
{
    if (spawnedInstance != null)
    {
        // Tự động Destroy GameObject VÀ giảm reference count trong Addressables
        Addressables.ReleaseInstance(spawnedInstance);
        spawnedInstance = null;
    }
}
```

## 3. Tải theo Nhãn (Label) & Tải Scene

```csharp
// Tải nhiều asset cùng nhãn (ví dụ tất cả vật phẩm có nhãn "Level1_Items")
var handle = Addressables.LoadAssetsAsync<ScriptableObject>("Level1_Items", item =>
{
    Debug.Log($"Đã nạp: {item.name}");
});
await handle.Task;

// Tải Scene Addressable
var sceneHandle = Addressables.LoadSceneAsync("Level_02");
await sceneHandle.Task;
```

## Thực hành tốt & Lưu ý quan trọng

1. **Quy tắc vàng — Mọi `Load` phải có `Release` tương ứng:** Luôn giữ lại `AsyncOperationHandle` và gọi `Addressables.Release(handle)` trong `OnDestroy()` sau khi kiểm tra `handle.IsValid()`.
2. **Đừng `Destroy()` thủ công object tạo từ `Addressables.InstantiateAsync`:** Hãy dùng `Addressables.ReleaseInstance(instance)` để giải phóng đúng bộ đếm tham chiếu.
3. **Lưu ý nền tảng WebGL:** `handle.Task` có hạn chế trên nền tảng đơn luồng như WebGL; nếu build WebGL, ưu tiên dùng callback `handle.Completed += OnLoaded;` hoặc `yield return handle;` trong Coroutine.
4. **Dùng Event Viewer:** Mở **Window > Asset Management > Addressables > Event Viewer** để quan sát trực quan bộ đếm tham chiếu (RefCount) và phát hiện ngay các asset bị rò rỉ chưa giải phóng.
