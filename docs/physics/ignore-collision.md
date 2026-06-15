# Unity Ignore Collision - Tắt Tương Tác Vật Lý

Tắt phát hiện va chạm giữa các collider cụ thể hoặc giữa cả layer.

> Để xử lý sự kiện va chạm/trigger, xem [Collisions & Triggers](collisions.md)

## Physics.IgnoreCollision

Bỏ qua va chạm giữa hai collider cụ thể:

```csharp
// Làm cho hệ thống phát hiện va chạm bỏ qua tất cả va chạm giữa collider1 và collider2.
public static void IgnoreCollision(Collider collider1, Collider collider2, bool ignore = true);

// Ví dụ: Tắt va chạm giữa ally và bullet
Transform bullet;
Transform ally;
Physics.IgnoreCollision(bullet.GetComponent<Collider>(), ally.GetComponent<Collider>());
```

### Ví dụ thực tế: Spawn Projectile

```csharp
public class ProjectileSpawner : MonoBehaviour
{
    public GameObject projectilePrefab;

    void Fire()
    {
        GameObject projectile = Instantiate(projectilePrefab, transform.position, transform.rotation);
        
        // Ngăn đạn va chạm với đối tượng đã sinh ra nó
        Physics.IgnoreCollision(projectile.GetComponent<Collider>(), GetComponent<Collider>());
    }
}
```

## Physics.IgnoreLayerCollision

Bỏ qua va chạm giữa cả layer (hiệu quả hơn cho nhiều đối tượng):

```csharp
// Bỏ qua va chạm giữa layer 8 (ví dụ: "Player") và layer 9 (ví dụ: "PlayerProjectiles")
Physics.IgnoreLayerCollision(8, 9, true);

// Dùng LayerMask cho dễ đọc
int playerLayer = LayerMask.NameToLayer("Player");
int projectileLayer = LayerMask.NameToLayer("PlayerProjectiles");
Physics.IgnoreLayerCollision(playerLayer, projectileLayer, true);
```

### Khôi phục va chạm

```csharp
// Bật lại va chạm giữa hai collider
Physics.IgnoreCollision(collider1, collider2, false);

// Bật lại va chạm giữa các layer
Physics.IgnoreLayerCollision(playerLayer, projectileLayer, false);
```

## Layer Collision Matrix (Editor)

Cho cấu hình layer collision vĩnh viễn, dùng:  
**Edit > Project Settings > Physics > Layer Collision Matrix**

Điều này hiệu quả hơn các lời gọi `IgnoreLayerCollision` lúc runtime cho cấu hình tĩnh.

## Tương đương 2D

```csharp
// Bỏ qua va chạm giữa hai 2D collider
Physics2D.IgnoreCollision(collider2D_1, collider2D_2, true);

// Bỏ qua va chạm giữa các 2D layer
Physics2D.IgnoreLayerCollision(layer1, layer2, true);
```

## Xem thêm

- [Collisions & Triggers](collisions.md) - Xử lý sự kiện va chạm
- [Raycast](raycast.md) - Phát hiện va chạm bằng tia

---

> **Nguồn gốc (bản tiếng Anh):** [https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/physics/ignore-collision.md](https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/physics/ignore-collision.md)  
> Repo gốc: [ozankasikci/unity-cheat-sheet](https://github.com/ozankasikci/unity-cheat-sheet) - Vui lòng tham khảo bản gốc để có thông tin cập nhật nhất.
