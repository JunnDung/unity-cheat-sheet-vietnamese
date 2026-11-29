# Service Locator & Dependency Injection (DI)

Khi dự án lớn dần, việc gọi `Singleton.Instance` khắp nơi tạo ra **phụ thuộc ngầm (hidden dependencies)**, khó thay thế khi test và dễ phát sinh lỗi thứ tự `Awake()`. Hai mẫu kiến trúc phổ biến trong cộng đồng mã nguồn mở Unity để thay thế "rừng Singleton" là **Service Locator** và **Dependency Injection (DI)**.

## So sánh nhanh

| Kiến trúc | Độ phức tạp | Khả năng Unit Test | Phù hợp cho |
| --- | --- | --- | --- |
| **Singleton** | Rất thấp | Khó (phụ thuộc trạng thái static cứng) | Prototype, game jam, hệ thống cực nhỏ. |
| **Service Locator** | Thấp – Trung bình | Khá tốt (dễ đăng ký Mock Service) | Game Indie vừa và nhỏ muốn gọn, không cần framework ngoài. |
| **Dependency Injection (VContainer / Zenject)** | Trung bình – Cao | **Xuất sắc** (phụ thuộc tường minh qua constructor/method) | Dự án Production, làm việc theo team nhiều người. |

## 1. Service Locator gọn nhẹ (Hỗ trợ Domain Reload)

Thay vì tạo 10 class Singleton khác nhau, ta chỉ có một điểm đăng ký dịch vụ theo **Interface**:

```csharp
using System;
using System.Collections.Generic;
using UnityEngine;

public static class ServiceLocator
{
    private static readonly Dictionary<Type, object> Services = new();

    // Quan trọng: Tự dọn sạch khi tắt Domain Reload trong Unity Editor
    [RuntimeInitializeOnLoadMethod(RuntimeInitializeLoadType.SubsystemRegistration)]
    private static void Reset() => Services.Clear();

    public static void Register<T>(T service) where T : class
    {
        Services[typeof(T)] = service;
    }

    public static void Unregister<T>() where T : class
    {
        Services.Remove(typeof(T));
    }

    public static T Get<T>() where T : class
    {
        if (Services.TryGetValue(typeof(T), out object service))
        {
            return (T)service;
        }
        throw new InvalidOperationException($"Chưa đăng ký service kiểu {typeof(T).Name}!");
    }

    public static bool TryGet<T>(out T service) where T : class
    {
        if (Services.TryGetValue(typeof(T), out object found))
        {
            service = (T)found;
            return true;
        }
        service = null;
        return false;
    }
}
```

### Sử dụng Service Locator

```csharp
public interface IAudioService
{
    void PlaySfx(string clipId);
}

// Đăng ký tại Bootstrapper / Scene khởi đầu
public class GameBootstrapper : MonoBehaviour
{
    [SerializeField] private UnityAudioService audioService;

    private void Awake()
    {
        ServiceLocator.Register<IAudioService>(audioService);
    }

    private void OnDestroy()
    {
        ServiceLocator.Unregister<IAudioService>();
    }
}

// Tiêu thụ ở bất kỳ script nào thông qua interface (không gắn cứng vào class cụ thể)
public class ChestOpener : MonoBehaviour
{
    public void Open()
    {
        if (ServiceLocator.TryGet(out IAudioService audio))
        {
            audio.PlaySfx("chest_open");
        }
    }
}
```

## 2. Dependency Injection thuần C# (Không cần thư viện)

Cách sạch sẽ nhất mà không cần cài thêm package: **tiêm phụ thuộc trực tiếp** từ một lớp điều phối (`Composition Root`) vào `Init(...)` hoặc Constructor:

```csharp
public class EnemySpawner : MonoBehaviour
{
    private IAudioService audioService;

    // Phụ thuộc được khai báo tường minh — nhìn vào chữ ký hàm là biết ngay class này cần gì!
    public void Initialize(IAudioService audioService)
    {
        this.audioService = audioService;
    }

    public void Spawn()
    {
        audioService?.PlaySfx("enemy_spawn");
    }
}
```

## 3. DI Container phổ biến trong hệ sinh thái mã nguồn mở Unity

Khi dự án có hàng chục service liên kết phức tạp, cộng đồng Unity thường dùng **VContainer** (rất nhanh, tối ưu zero-GC, nhẹ hơn Zenject/Extenject truyền thống):

```csharp
// Minh họa đăng ký bằng VContainer (https://github.com/hadashiA/VContainer)
using VContainer;
using VContainer.Unity;

public class GameLifetimeScope : LifetimeScope
{
    protected override void Configure(IContainerBuilder builder)
    {
        // Đăng ký class C# thuần làm Singleton trong Scope này
        builder.Register<ISaveService, JsonSaveService>(Lifetime.Singleton);

        // Đăng ký MonoBehaviour có sẵn trên Hierarchy
        builder.RegisterComponentInHierarchy<PlayerHUD>();

        // Tự động chạy vòng đời (IStartable / ITickable) mà không cần MonoBehaviour
        builder.RegisterEntryPoint<GameLoopPresenter>();
    }
}
```

## Thực hành tốt

- **Ưu tiên phụ thuộc vào Interface (`ISaveService`, `IAudioService`)** để dễ thay thế implementation (ví dụ: Local Save vs Cloud Save, hoặc Mock Service khi chạy EditMode Unit Test).
- **Tránh biến Service Locator thành nơi giấu phụ thuộc bừa bãi:** Chỉ đăng ký các dịch vụ dùng chung toàn cục (Audio, Save, Analytics, Scene Loader); với các component cùng 1 nhân vật, cứ dùng `[SerializeField]` hoặc `Initialize(...)` trực tiếp.
