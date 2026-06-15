# Unity Collisions và Triggers - OnCollisionEnter và OnTriggerEnter

Unity cung cấp hai kiểu phát hiện va chạm: **Collisions** (dựa trên vật lý) và **Triggers** (phát hiện overlap).

## Collision vs Trigger: Khi nào dùng cái nào

| Trường hợp sử dụng | Kiểu | Ví dụ |
|----------|------|---------|
| Tương tác vật lý | **Collision** | Player đụng tường, bóng nảy |
| Phát hiện overlap không cần vật lý | **Trigger** | Nhặt coin, vào vùng |
| Sát thương khi va chạm | **Collision** | Đạn trúng enemy với knockback |
| Sát thương không va chạm | **Trigger** | Đi qua dung nham, tia laser |

## Yêu cầu

Để sự kiện collision/trigger được kích hoạt, bạn cần:

| Yêu cầu | Collision Events | Trigger Events |
|-------------|------------------|----------------|
| Collider trên cả hai đối tượng | Có | Có |
| Rigidbody trên ít nhất một | Có | Có |
| Tick "Is Trigger" | Không | Có (trên ít nhất một) |

---

## Sự kiện Collision 3D

Được gọi khi collider va chạm vật lý với nhau. Đối tượng sẽ nảy/tương tác theo vật lý.

### OnCollisionEnter

Được gọi một lần khi va chạm bắt đầu.

```csharp
void OnCollisionEnter(Collision collision)
{
    Debug.Log("Đã chạm: " + collision.gameObject.name);
}
```

### OnCollisionStay

Được gọi mỗi frame trong khi va chạm tiếp tục.

```csharp
void OnCollisionStay(Collision collision)
{
    Debug.Log("Vẫn đang chạm: " + collision.gameObject.name);
}
```

### OnCollisionExit

Được gọi một lần khi va chạm kết thúc.

```csharp
void OnCollisionExit(Collision collision)
{
    Debug.Log("Đã hết chạm: " + collision.gameObject.name);
}
```

### Thuộc tính của class Collision

Tham số `Collision` cung cấp thông tin chi tiết về va chạm:

```csharp
void OnCollisionEnter(Collision collision)
{
    // GameObject mà ta va chạm với
    GameObject other = collision.gameObject;
    
    // Rigidbody mà ta va chạm với (có thể null)
    Rigidbody otherRb = collision.rigidbody;
    
    // Collider mà ta va chạm với
    Collider otherCollider = collision.collider;
    
    // Vận tốc tương đối của va chạm
    Vector3 impactVelocity = collision.relativeVelocity;
    float impactForce = impactVelocity.magnitude;
    
    // Tổng xung lực áp dụng trong va chạm
    Vector3 impulse = collision.impulse;
    
    // Số điểm tiếp xúc
    int contactCount = collision.contactCount;
    
    // Điểm tiếp xúc đầu tiên
    if (contactCount > 0)
    {
        ContactPoint contact = collision.GetContact(0);
        Vector3 hitPoint = contact.point;
        Vector3 hitNormal = contact.normal;
    }
}
```

### Ví dụ thực tế: Sát thương khi va chạm

```csharp
public class DamageOnCollision : MonoBehaviour
{
    public float damageMultiplier = 10f;
    public float minImpactForce = 5f;

    void OnCollisionEnter(Collision collision)
    {
        float impactForce = collision.relativeVelocity.magnitude;
        
        if (impactForce > minImpactForce)
        {
            float damage = impactForce * damageMultiplier;
            
            // Thử lấy component Health từ đối tượng va chạm
            Health health = collision.gameObject.GetComponent<Health>();
            if (health != null)
            {
                health.TakeDamage(damage);
            }
        }
    }
}
```

---

## Sự kiện Trigger 3D

Được gọi khi collider overlap. Không có phản ứng vật lý - đối tượng đi xuyên qua nhau.

> **Thiết lập:** Tick "Is Trigger" trên ít nhất một trong các collider trong Inspector.

### OnTriggerEnter

Được gọi một lần khi collider khác vào trigger.

```csharp
void OnTriggerEnter(Collider other)
{
    Debug.Log(other.gameObject.name + " đã vào trigger");
}
```

### OnTriggerStay

Được gọi mỗi frame khi collider khác đang ở bên trong trigger.

```csharp
void OnTriggerStay(Collider other)
{
    Debug.Log(other.gameObject.name + " đang ở trong trigger");
}
```

### OnTriggerExit

Được gọi một lần khi collider khác ra khỏi trigger.

```csharp
void OnTriggerExit(Collider other)
{
    Debug.Log(other.gameObject.name + " đã ra khỏi trigger");
}
```

### Ví dụ thực tế: Vật phẩm nhặt được

```csharp
public class PickupItem : MonoBehaviour
{
    public int coinValue = 10;
    public AudioClip pickupSound;

    void OnTriggerEnter(Collider other)
    {
        // Chỉ phản hồi với player
        if (other.CompareTag("Player"))
        {
            // Thêm coin cho player
            PlayerScore score = other.GetComponent<PlayerScore>();
            if (score != null)
            {
                score.AddCoins(coinValue);
            }
            
            // Phát âm thanh tại vị trí nhặt
            if (pickupSound != null)
            {
                AudioSource.PlayClipAtPoint(pickupSound, transform.position);
            }
            
            // Hủy vật phẩm
            Destroy(gameObject);
        }
    }
}
```

### Ví dụ thực tế: Vùng sát thương

```csharp
public class DamageZone : MonoBehaviour
{
    public float damagePerSecond = 10f;

    void OnTriggerStay(Collider other)
    {
        Health health = other.GetComponent<Health>();
        if (health != null)
        {
            health.TakeDamage(damagePerSecond * Time.deltaTime);
        }
    }
}
```

---

## Sự kiện Collision 2D

Với game 2D, dùng biến thể 2D với kiểu `Collision2D` và `Collider2D`.

### Collision Events (2D)

```csharp
void OnCollisionEnter2D(Collision2D collision)
{
    Debug.Log("Đã chạm: " + collision.gameObject.name);
    
    // Thuộc tính riêng cho 2D
    Vector2 contactPoint = collision.GetContact(0).point;
    Vector2 contactNormal = collision.GetContact(0).normal;
}

void OnCollisionStay2D(Collision2D collision)
{
    Debug.Log("Vẫn đang chạm: " + collision.gameObject.name);
}

void OnCollisionExit2D(Collision2D collision)
{
    Debug.Log("Đã hết chạm: " + collision.gameObject.name);
}
```

### Trigger Events (2D)

```csharp
void OnTriggerEnter2D(Collider2D other)
{
    Debug.Log(other.gameObject.name + " đã vào trigger");
}

void OnTriggerStay2D(Collider2D other)
{
    Debug.Log(other.gameObject.name + " đang ở trong trigger");
}

void OnTriggerExit2D(Collider2D other)
{
    Debug.Log(other.gameObject.name + " đã ra khỏi trigger");
}
```

### Ví dụ Platformer 2D: Kiểm tra mặt đất

```csharp
public class GroundCheck : MonoBehaviour
{
    public bool isGrounded = false;

    void OnTriggerEnter2D(Collider2D other)
    {
        if (other.CompareTag("Ground"))
        {
            isGrounded = true;
        }
    }

    void OnTriggerExit2D(Collider2D other)
    {
        if (other.CompareTag("Ground"))
        {
            isGrounded = false;
        }
    }
}
```

---

## Mẫu thường gặp

### Kiểm tra Tag

Lọc va chạm theo tag bằng `CompareTag()` (nhanh hơn `==`):

```csharp
void OnCollisionEnter(Collision collision)
{
    if (collision.gameObject.CompareTag("Enemy"))
    {
        // Xử lý va chạm enemy
    }
    else if (collision.gameObject.CompareTag("Pickup"))
    {
        // Xử lý va chạm pickup
    }
}
```

### Kiểm tra Layer

Lọc theo layer cho tình huống phức tạp hơn:

```csharp
void OnTriggerEnter(Collider other)
{
    // Kiểm tra đối tượng có ở layer "Interactable" không
    if (other.gameObject.layer == LayerMask.NameToLayer("Interactable"))
    {
        // Xử lý tương tác
    }
}
```

### Lấy Component

Truy cập component trên đối tượng va chạm:

```csharp
void OnCollisionEnter(Collision collision)
{
    // Thử lấy một component (trả về null nếu không tìm thấy)
    Enemy enemy = collision.gameObject.GetComponent<Enemy>();
    if (enemy != null)
    {
        enemy.TakeDamage(10);
    }
    
    // TryGetComponent hiệu quả hơn một chút (Unity 2019.2+)
    if (collision.gameObject.TryGetComponent<Enemy>(out Enemy e))
    {
        e.TakeDamage(10);
    }
}
```

### Hủy khi va chạm

```csharp
void OnCollisionEnter(Collision collision)
{
    if (collision.gameObject.CompareTag("Enemy"))
    {
        // Hủy enemy
        Destroy(collision.gameObject);
        
        // Hủy đối tượng này (ví dụ: viên đạn)
        Destroy(gameObject);
    }
}
```

---

## Ma trận va chạm

Không phải mọi kết hợp collider đều sinh sự kiện. Dưới đây là tham chiếu đơn giản:

### Collision Events (OnCollisionEnter, v.v.)

| Đối tượng A | Đối tượng B | Sự kiện kích hoạt? |
|----------|----------|--------------|
| Rigidbody | Static Collider | Có |
| Rigidbody | Rigidbody | Có |
| Rigidbody | Kinematic Rigidbody | Có |
| Kinematic | Static Collider | Không |
| Kinematic | Kinematic | Không |
| Static | Static | Không |

### Trigger Events (OnTriggerEnter, v.v.)

| Đối tượng A | Đối tượng B | Sự kiện kích hoạt? |
|----------|----------|--------------|
| Rigidbody Trigger | Any Collider | Có |
| Kinematic Trigger | Any Collider | Có |
| Static Trigger | Rigidbody/Kinematic | Có |
| Static Trigger | Static Collider | Không |

### Tham chiếu loại Collider

| Loại | Rigidbody | Is Kinematic | Is Trigger |
|------|-----------|--------------|------------|
| Static Collider | None | - | Off |
| Rigidbody Collider | Có | Off | Off |
| Kinematic Collider | Có | On | Off |
| Static Trigger | None | - | On |
| Rigidbody Trigger | Có | Off | On |
| Kinematic Trigger | Có | On | On |

---

## Lỗi thường gặp

### 1. Thiếu Rigidbody

**Vấn đề:** Không có sự kiện va chạm nào kích hoạt.

**Giải pháp:** Ít nhất một đối tượng cần có Rigidbody (hoặc Rigidbody2D cho 2D).

```csharp
// Script này sẽ không nhận sự kiện va chạm nếu cả đối tượng này
// và đối tượng va chạm đều không có Rigidbody
void OnCollisionEnter(Collision collision) { } // Không bao giờ được gọi!
```

### 2. Cả hai đối tượng đều là Kinematic

**Vấn đề:** Hai kinematic rigidbody không sinh sự kiện va chạm.

**Giải pháp:** Làm ít nhất một cái không kinematic, hoặc dùng trigger thay thế.

### 3. Trigger chưa được bật

**Vấn đề:** `OnTriggerEnter` không được gọi.

**Giải pháp:** Tick "Is Trigger" trên ít nhất một collider trong Inspector.

### 4. Sai phương thức 2D/3D

**Vấn đề:** Dùng `OnCollisionEnter` trong game 2D.

**Giải pháp:** Dùng `OnCollisionEnter2D` với collider 2D.

```csharp
// SAI cho game 2D
void OnCollisionEnter(Collision collision) { }

// ĐÚNG cho game 2D  
void OnCollisionEnter2D(Collision2D collision) { }
```

### 5. Layer Collision Matrix

**Vấn đề:** Đối tượng ở một số layer không va chạm.

**Giải pháp:** Kiểm tra **Edit > Project Settings > Physics > Layer Collision Matrix**.

### 6. Tỉ lệ ảnh hưởng tới Collider

**Vấn đề:** Collider không khớp với mesh hiển thị sau khi scale.

**Giải pháp:** Áp dụng scale trong phần mềm dựng hình, hoặc tự điều chỉnh kích thước collider.

### 7. Sai chữ ký phương thức

**Vấn đề:** Phương thức va chạm không được gọi.

**Giải pháp:** Đảm bảo đúng chữ ký phương thức. Lỗi thường gặp:

```csharp
// SAI - chữ 'c' thường
void onCollisionEnter(Collision collision) { }

// SAI - thiếu tham số
void OnCollisionEnter() { }

// SAI - sai kiểu tham số
void OnCollisionEnter(Collider other) { } // Nên là Collision

// ĐÚNG
void OnCollisionEnter(Collision collision) { }
```

---

## Tham chiếu nhanh

### Phương thức 3D

| Phương thức | Tham số | Khi nào được gọi |
|--------|-----------|-------------|
| `OnCollisionEnter(Collision)` | `Collision` | Va chạm bắt đầu |
| `OnCollisionStay(Collision)` | `Collision` | Mỗi frame trong va chạm |
| `OnCollisionExit(Collision)` | `Collision` | Va chạm kết thúc |
| `OnTriggerEnter(Collider)` | `Collider` | Vào trigger |
| `OnTriggerStay(Collider)` | `Collider` | Mỗi frame bên trong trigger |
| `OnTriggerExit(Collider)` | `Collider` | Ra khỏi trigger |

### Phương thức 2D

| Phương thức | Tham số | Khi nào được gọi |
|--------|-----------|-------------|
| `OnCollisionEnter2D(Collision2D)` | `Collision2D` | Va chạm bắt đầu |
| `OnCollisionStay2D(Collision2D)` | `Collision2D` | Mỗi frame trong va chạm |
| `OnCollisionExit2D(Collision2D)` | `Collision2D` | Va chạm kết thúc |
| `OnTriggerEnter2D(Collider2D)` | `Collider2D` | Vào trigger |
| `OnTriggerStay2D(Collider2D)` | `Collider2D` | Mỗi frame bên trong trigger |
| `OnTriggerExit2D(Collider2D)` | `Collider2D` | Ra khỏi trigger |

---

## Xem thêm

- [Rigidbody](rigidbody.md) - Cấu hình body vật lý
- [Raycast](raycast.md) - Phát hiện va chạm bằng tia
- [Ignore Collision](ignore-collision.md) - Tắt va chạm cụ thể

---

> **Nguồn gốc (bản tiếng Anh):** [https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/physics/collisions.md](https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/physics/collisions.md)  
> Repo gốc: [ozankasikci/unity-cheat-sheet](https://github.com/ozankasikci/unity-cheat-sheet) - Vui lòng tham khảo bản gốc để có thông tin cập nhật nhất.
