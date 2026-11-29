# Object Pooling Pattern (Unity 6) - Ví dụ

Ví dụ hoàn chỉnh minh họa **Object Pooling Pattern** bằng API chính chủ **`UnityEngine.Pool.ObjectPool<T>`**, kết hợp chuẩn **Unity 6** (`Rigidbody.linearVelocity`, `Awaitable`, `destroyCancellationToken` và `UnityEngine.InputSystem`).

## Tổng quan

Thay vì liên tục gọi `Instantiate()` và `Destroy()` cho mỗi viên đạn bắn ra (gây rác bộ nhớ GC và giật FPS), hệ thống quản lý một bể đối tượng (Pool) để tái sử dụng lại các viên đạn đã va chạm hoặc hết thời gian tồn tại.

## Triển khai

- [`IPoolable.cs`](IPoolable.cs): Interface vòng đời `OnSpawnedFromPool()` / `OnReturnedToPool()` giúp reset trạng thái sạch sẽ.
- [`PooledProjectile.cs`](PooledProjectile.cs): Viên đạn tự thu hồi sau `lifetimeSeconds` (dùng Unity 6 `Awaitable`) hoặc khi va chạm, có cờ chống `Release` trùng lặp.
- [`ProjectilePoolManager.cs`](ProjectilePoolManager.cs): Bao bọc `UnityEngine.Pool.ObjectPool<PooledProjectile>` với `defaultCapacity`, `maxSize` và `collectionCheck`.
- [`WeaponShooter.cs`](WeaponShooter.cs): Ví dụ bắn đạn dùng New Input System (`InputActionReference`).

## Cách sử dụng

1. Tạo Prefab đạn có gắn `Rigidbody`, `Collider` và [`PooledProjectile.cs`](PooledProjectile.cs).
2. Tạo một GameObject quản lý trong Scene, gắn [`ProjectilePoolManager.cs`](ProjectilePoolManager.cs) và kéo Prefab đạn vào trường `projectilePrefab`.
3. Gắn [`WeaponShooter.cs`](WeaponShooter.cs) lên vũ khí, gán `poolManager`, `muzzlePoint` và `fireAction`.

## Lợi ích

- Loại bỏ gần như hoàn toàn GC allocation trong quá trình bắn liên tục.
- Không gặp lỗi cướp đạn đang bay như cách dùng `Queue` tự viết đơn giản.
- Tận dụng `collectionCheck` để phát hiện ngay bug trả trùng object trong Editor.
- Tương thích hoàn toàn với Unity 6 (`linearVelocity` + `Awaitable`).

---

> Xem thêm bài hướng dẫn chi tiết tại [docs/design-patterns/object-pooling-pattern.md](../../docs/design-patterns/object-pooling-pattern.md).
