# Unity Object Pooling - Tối Ưu Hiệu Năng & Giảm GC

`Instantiate()` và `Destroy()` liên tục (ví dụ: bắn đạn, hiệu ứng hạt, quái sinh liên tục) tạo ra rác bộ nhớ **Garbage Collection (GC)** và gây giật khung hình (FPS spike). **Object Pooling** tái sử dụng lại các đối tượng đã tắt thay vì hủy và tạo mới.

## Cách chuẩn Unity hiện đại: `UnityEngine.Pool.ObjectPool<T>` (Khuyến nghị)

Từ Unity 2021 trở lên và tiêu chuẩn trên **Unity 6**, Unity đã tích hợp sẵn namespace **`UnityEngine.Pool`** (dùng cấu trúc Stack LIFO cực nhanh, có sẵn cơ chế kiểm tra trả trùng `collectionCheck` và giới hạn `maxSize`).

```csharp
using UnityEngine;
using UnityEngine.Pool;

public class BulletPoolManager : MonoBehaviour
{
    [SerializeField] private Bullet bulletPrefab;
    [SerializeField] private int defaultCapacity = 20;
    [SerializeField] private int maxSize = 100;

    private IObjectPool<Bullet> pool;

    private void Awake()
    {
        pool = new ObjectPool<Bullet>(
            createFunc: CreateBullet,
            actionOnGet: OnTakeFromPool,
            actionOnRelease: OnReturnedToPool,
            actionOnDestroy: OnDestroyPoolObject,
            collectionCheck: true,   // Báo lỗi ở Editor nếu vô tình Release cùng 1 object 2 lần
            defaultCapacity: defaultCapacity,
            maxSize: maxSize
        );
    }

    private Bullet CreateBullet()
    {
        Bullet bullet = Instantiate(bulletPrefab);
        bullet.SetPool(pool);
        return bullet;
    }

    private void OnTakeFromPool(Bullet bullet)
    {
        bullet.gameObject.SetActive(true);
    }

    private void OnReturnedToPool(Bullet bullet)
    {
        bullet.gameObject.SetActive(false);
    }

    private void OnDestroyPoolObject(Bullet bullet)
    {
        Destroy(bullet.gameObject);
    }

    public Bullet Spawn(Vector3 position, Quaternion rotation)
    {
        Bullet bullet = pool.Get();
        bullet.transform.SetPositionAndRotation(position, rotation);
        return bullet;
    }
}

public class Bullet : MonoBehaviour
{
    private IObjectPool<Bullet> pool;
    private bool isReleased;

    public void SetPool(IObjectPool<Bullet> ownerPool) => pool = ownerPool;

    private void OnEnable()
    {
        isReleased = false;
    }

    public void Despawn()
    {
        // Chống gọi Release 2 lần trong cùng frame (ví dụ vừa trúng đạn vừa hết thời gian sống)
        if (isReleased) return;
        isReleased = true;
        pool.Release(this);
    }
}
```

> **Lưu ý quan trọng:**
> - **`UnityEngine.Pool.ObjectPool<T>` không thread-safe** — chỉ sử dụng trên Main Thread.
> - **Luôn reset trạng thái đối tượng** (vận tốc `Rigidbody.linearVelocity = Vector3.zero`, `TrailRenderer.Clear()`, HP, timer) khi lấy ra hoặc trả về pool!
> - Đặt `collectionCheck: true` lúc phát triển để bắt sớm bug trả trùng object về pool.

## Ví dụ chi tiết - Hệ thống bắn đạn với `ObjectPool<T>` (Unity 6)

Xem bộ script hoàn chỉnh gồm `IPoolable`, `PooledProjectile`, `ProjectilePoolManager` và `WeaponShooter` (tương thích Unity 6 `linearVelocity` & `Awaitable`):

👉 [Xem triển khai đầy đủ](https://github.com/JunnDung/unity-cheat-sheet-vietnamese/blob/main/Patterns/ObjectPooling/README.md)

## Cạm bẫy của Pool tự viết bằng `Queue` đơn giản

Nhiều hướng dẫn cũ thường lấy `Dequeue()` rồi lập tức `Enqueue()` lại vào hàng đợi. Cách đó có nhược điểm lớn: **nếu toàn bộ pool đang bận, viên đạn mới sẽ cướp và dịch chuyển một viên đạn đang bay giữa màn hình!** Dùng `UnityEngine.Pool.ObjectPool<T>` với `Get()` / `Release()` rõ ràng sẽ giải quyết triệt để lỗi này và tự mở rộng khi cần (tới giới hạn `maxSize`).

---

> **Nguồn gốc (bản tiếng Anh):** [https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/design-patterns/object-pooling-pattern.md](https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/design-patterns/object-pooling-pattern.md)  
> Đã nâng cấp lên `UnityEngine.Pool.ObjectPool<T>` theo chuẩn *Unity 6* và *Unity Game Programming Patterns*.
