# Tối Ưu Hiệu Năng & Giảm Garbage Collection (GC)

Giật khung hình (FPS stutter) trong Unity thường không đến từ đồ họa mà đến từ **Garbage Collection (GC) Spike** — khi code C# tạo quá nhiều đối tượng tạm trên Heap mỗi frame. Dưới đây là bộ quy tắc tối ưu quan trọng nhất tổng hợp từ tài liệu chính thức của Unity và các dự án mã nguồn mở hàng đầu.

## 1. Dùng `TryGetComponent<T>` thay vì `GetComponent<T>`

Khi component không tồn tại, `TryGetComponent` nhanh hơn, gọn hơn và không phát sinh rác bộ nhớ ở Editor:

```csharp
// ❌ Chậm hơn & dễ thừa biến
var damageable = other.GetComponent<IDamageable>();
if (damageable != null) { damageable.TakeDamage(10); }

// ✅ Nhanh, gọn, Zero GC
if (other.TryGetComponent(out IDamageable target))
{
    target.TakeDamage(10);
}
```

> **Quy tắc:** Luôn **cache** `GetComponent` trong `Awake()`, tuyệt đối không gọi lặp trong `Update()` / `FixedUpdate()`.

## 2. Dùng `CompareTag()` thay vì `.tag ==`

Thuộc tính `gameObject.tag` cấp phát một chuỗi mới mỗi lần đọc qua tầng C++ → C#:

```csharp
// ❌ Tạo rác chuỗi mỗi lần kiểm tra
if (other.gameObject.tag == "Player") { }

// ✅ Zero GC
if (other.CompareTag("Player")) { }
```

## 3. Băm sẵn ID cho `Animator` và `Shader`

Đừng truyền chuỗi literal trong vòng lặp `Update()`:

```csharp
private static readonly int SpeedHash = Animator.StringToHash("Speed");
private static readonly int BaseColorId = Shader.PropertyToID("_BaseColor");

private void Update()
{
    animator.SetFloat(SpeedHash, currentSpeed);
    material.SetColor(BaseColorId, tintColor);
}
```

## 4. Dùng các hàm Vật lý `*NonAlloc`

Các hàm `Physics.RaycastAll`, `Physics.OverlapSphere`, `Physics.SphereCastAll` tạo mảng mới trên Heap **mỗi lần gọi**. Hãy cấp phát trước bộ đệm cố định và tái sử dụng:

```csharp
private readonly Collider[] hitBuffer = new Collider[16];

private void CheckNearbyEnemies()
{
    // ✅ Đổ kết quả vào mảng có sẵn, 0 bytes GC
    int count = Physics.OverlapSphereNonAlloc(transform.position, 5f, hitBuffer, enemyMask);
    for (int i = 0; i < count; i++)
    {
        ProcessEnemy(hitBuffer[i]);
    }
}
```

## 5. Cache `WaitForSeconds` trong Coroutine (hoặc chuyển sang `Awaitable`)

```csharp
// ❌ Tạo object mới mỗi giây
IEnumerator BadLoop()
{
    while (true) { yield return new WaitForSeconds(1f); }
}

// ✅ Tái sử dụng 1 instance duy nhất
private static readonly WaitForSeconds WaitOneSec = new(1f);
IEnumerator GoodLoop()
{
    while (true) { yield return WaitOneSec; }
}
```

## 6. Tránh nối chuỗi, LINQ và Boxing trong Hot Path (`Update`)

- **Text UI:** Dùng `tmpText.SetText("HP: {0}", hp)` hoặc `StringBuilder` thay vì `text = "HP: " + hp;`.
- **LINQ (`.Where()`, `.Select()`, `.OrderBy()`, `.ToList()`):** Tạo enumerator, closure và collection tạm trên Heap. Dùng vòng lặp `for` thông thường trong `Update()` / `FixedUpdate()`.
- **So sánh khoảng cách:** Dùng `(a - b).sqrMagnitude < range * range` thay vì `Vector3.Distance(a, b) < range` để bỏ qua phép căn bậc hai.
- **Debug Log có điều kiện:** `Debug.Log` vẫn tốn CPU & RAM tạo chuỗi ngay cả trong bản build Release! Hãy bọc log bằng `[Conditional]`:

```csharp
using System.Diagnostics;

public static class GameLog
{
    // Tự động bị trình biên dịch lược bỏ HOÀN TOÀN trong bản Release build!
    [Conditional("UNITY_EDITOR"), Conditional("DEVELOPMENT_BUILD")]
    public static void Info(string message)
    {
        UnityEngine.Debug.Log(message);
    }
}
```

## 7. Tránh `Camera.main` lặp nhiều lần (và hiểu thay đổi ở Unity hiện đại)

Dù từ Unity 2020.2+ `Camera.main` đã được cache nội bộ nhanh hơn trước rất nhiều, việc lưu `private Camera mainCam;` trong `Awake()` vẫn giúp loại bỏ hoàn toàn lời gọi qua ranh giới native C++ mỗi frame.

## 8. Object Pooling & `InstantiateAsync`

- Với đạn, VFX, số sát thương (damage popup): dùng **[`UnityEngine.Pool.ObjectPool<T>`](../design-patterns/object-pooling-pattern.md)**.
- Khi cần sinh hàng chục/trăm đối tượng cùng lúc khi vào màn: dùng **`Object.InstantiateAsync<T>()`** (Unity 6+) để trải đều tải qua nhiều frame.

## 9. Bộ công cụ đo đạc (Đừng đoán mò — hãy Profile!)

| Công cụ | Cách mở trong Unity | Dùng để kiểm tra |
| --- | --- | --- |
| **Unity Profiler** | `Window > Analysis > Profiler` | Xem CPU time từng hàm, cột **GC Alloc** từng frame. |
| **Memory Profiler** | Package `com.unity.memoryprofiler` | Chụp snapshot RAM, bắt rò rỉ Texture / Mesh / Addressables. |
| **Frame Debugger** | `Window > Analysis > Frame Debugger` | Kiểm tra Draw Call, SRP Batcher và lý do batching bị gãy. |
| **Project Auditor** *(tích hợp sẵn từ Unity 6.4)* | `Window > Analysis > Project Auditor` | Quét tĩnh toàn dự án tìm code sinh GC, cài đặt Texture/Audio/Shader chưa tối ưu. |
| **Physics Debugger** | `Window > Analysis > Physics Debugger` | Quan sát collider, body đang ngủ và điểm tiếp xúc vật lý. |
