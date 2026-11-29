# Unity Rigidbody - Hướng Dẫn Component Vật Lý

Rigidbody cung cấp cho GameObject khối lượng, trọng lực và phản ứng va chạm trong engine vật lý 3D của Unity. Chúng là xương sống của mọi mô phỏng mà lực, xung lực và chuyển động chân thực quan trọng - từ vật rơi cho tới nhân vật mô phỏng hoàn toàn. Hiểu cách cấu hình và vận hành chúng giữ cho gameplay phản hồi nhanh và ổn định.

## Thêm Rigidbody

1. Chọn GameObject có collider và chọn `Add Component > Rigidbody`.
2. Unity lập tức nâng collider thành **dynamic** body: nó bị ảnh hưởng bởi trọng lực và các lực khác.
3. Cấu hình mass, drag và collision detection trong Inspector trước khi vào play mode để tránh snap bất ngờ.

Mẹo thiết lập thường gặp:
- Dùng **uniform scale** (1,1,1) trên đối tượng vật lý; tỉ lệ không đều có thể dẫn tới va chạm không ổn định.
- Ghép MeshCollider với mesh lồi (convex) khi đối tượng cần là dynamic; mesh collider không lồi chỉ dành cho static.

## Thuộc tính chính

> **Cập nhật Unity 6:** Unity 6 đổi tên một số thuộc tính vật lý để thống nhất chuẩn thuật ngữ:
> - `velocity` → **`linearVelocity`** (cả 3D `Rigidbody` và 2D `Rigidbody2D`, riêng 2D còn có thêm `linearVelocityX` / `linearVelocityY`)
> - `drag` / `angularDrag` → **`linearDamping` / `angularDamping`**
> - `PhysicMaterial` → **`PhysicsMaterial`**

- **Mass** - ảnh hưởng tới quán tính và phản ứng xung lực. Đơn vị tuyệt đối là tùy ý; tập trung vào giá trị tương đối (ví dụ: thùng hàng 20 vs. player 60). Để ổn định, giữ mass trong khoảng 0.1 đến 10 trừ khi có lý do đặc biệt.
- **Linear Damping / Angular Damping** *(trước Unity 6 là Drag / Angular Drag)* - làm chậm vận tốc tuyến tính/góc mỗi bước vật lý. Giá trị cao giống như lực cản không khí; để mặc định trừ khi cần giảm chấn mạnh.
- **Use Gravity** - bật/tắt vector trọng lực toàn cục. Tắt cho đối tượng bay lơ lửng hoặc hệ trọng lực tùy chỉnh.
- **Is Kinematic** - khi bật, lực vật lý không còn tác động lên body. Bạn tự điều khiển chuyển động (qua `MovePosition`, `MoveRotation`, hoặc transform) nhưng va chạm vẫn sinh trigger message.
- **Interpolate** - làm mượt chuyển động hiển thị giữa các tick vật lý. `Interpolate` cho body chuyển động mà người chơi nhìn thấy, `Extrapolate` hiếm khi cần, `None` cho hình ảnh tĩnh.
- **Collision Detection** - chọn `Discrete` cho body chậm, `Continuous` cho collider di chuyển nhanh, và `Continuous Dynamic` cho đối tượng hit-scan quan trọng (đạn). Tùy chọn Continuous tốn hơn nhưng ngăn chui qua vật thể.
- **Constraints** - khóa trục vị trí/xoay để ngăn trượt hoặc lật.

## Di chuyển Rigidbody

Vật lý chạy theo bước thời gian cố định. Đọc input trong `Update` (hoặc callback từ [Hệ thống Input mới](../input/new-input-system.md)) và áp dụng lực trong `FixedUpdate` để khớp với mô phỏng.

```csharp
using UnityEngine;
using UnityEngine.InputSystem;

[RequireComponent(typeof(Rigidbody))]
public class ForceMover : MonoBehaviour
{
    [SerializeField] private InputActionReference moveAction;
    [SerializeField] private float thrust = 15f;

    private Rigidbody body;
    private Vector2 moveInput;

    private void Awake() => body = GetComponent<Rigidbody>();
    private void OnEnable() => moveAction.action.Enable();
    private void OnDisable() => moveAction.action.Disable();

    private void Update()
    {
        moveInput = moveAction.action.ReadValue<Vector2>();
    }

    private void FixedUpdate()
    {
        var input = new Vector3(moveInput.x, 0f, moveInput.y);
        var force = transform.TransformDirection(input.normalized) * thrust;
        body.AddForce(force, ForceMode.Acceleration);
    }
}
```

Các tùy chọn di chuyển:
- **Lực & Mô-men** - `AddForce`, `AddTorque`, `AddExplosionForce`. Dùng `ForceMode.Acceleration` để điều khiển độc lập với khối lượng, `Impulse` cho đẩy tức thì.
- **Thay đổi vận tốc** - gán `body.linearVelocity` / `body.angularVelocity` *(Unity < 6 dùng `body.velocity`)* để điều chỉnh ngay; hữu ích cho controller tùy chỉnh.
- **Vị trí/Xoay** - `MovePosition` và `MoveRotation` tôn trọng collision detection trong khi hướng tới transform cụ thể. Phù hợp với body kinematic được animation điều khiển.

## Chế độ mô phỏng

Unity phân loại body vật lý thành:
- **Dynamic** - Rigidbody mặc định. Phản ứng với lực, va chạm và trọng lực.
- **Kinematic** - Rigidbody bật `Is Kinematic`. Bỏ qua lực; bạn tự điều khiển transform. Va chạm hoạt động như trigger trừ khi bạn di chuyển nó bằng `MovePosition/MoveRotation` mỗi FixedUpdate.
- **Static** - Collider không có Rigidbody. Không di chuyển; engine vật lý coi như hình học thế giới không thể dịch chuyển.

Chuyển đổi giữa các chế độ lúc runtime là hợp lệ, nhưng hãy làm điều độ để tránh giật vật lý (ví dụ: bật kinematic khi grab).

## Ngủ và Kích hoạt

Để tiết kiệm CPU, body vật lý "ngủ" khi vận tốc gần bằng 0. Khi ngủ, chúng bỏ qua lực cho tới khi bị tác động.

- `Rigidbody.IsSleeping()` / `Rigidbody.WakeUp()` cho phép kiểm tra hoặc đánh thức thủ công.
- Gọi `AddForce` tự động đánh thức body đang ngủ.
- Tắt `sleeping` chỉ khi dự án của bạn cần mô phỏng liên tục; nếu không, giữ mặc định để có hiệu năng.

## Tinh chỉnh va chạm

- Khớp loại collider với hành vi: `BoxCollider` cho thùng, `CapsuleCollider` cho nhân vật, `SphereCollider` cho kiểm tra nhanh. Hình phức tạp dùng `MeshCollider` (lồi cho dynamic, không lồi cho static).
- Cấu hình **`PhysicsMaterial`** *(trước Unity 6 là `PhysicMaterial`)* để tinh chỉnh ma sát và độ nảy. Ma sát cao + khóa xoay ngăn platform trượt.
- Dùng **layer-based collision matrix** (`Edit > Project Settings > Physics`) để tắt sớm các va chạm không cần thiết.
- Theo dõi **contact offset** (mặc định 0.01). Giá trị thấp tăng chính xác nhưng có thể gây rung.

## Rigidbody vs Rigidbody2D

Unity duy trì hai engine vật lý 3D và 2D riêng biệt. Nếu làm dự án 2D:

- Thay component bằng `Rigidbody2D` và ghép với collider 2D.
- Lời gọi API phản chiếu tên 3D (`AddForce`, `linearVelocity`, `linearDamping`,...) nhưng nằm trong `UnityEngine.Physics2D`.
- 2D dùng Box2D bên dưới; kỳ vọng các giá trị mặc định tinh chỉnh khác (trọng lực, damping, khoảng mass).

## Gỡ lỗi & Profiling

- Bật **Gizmos** và bật collider trong Scene view để kiểm tra biên Rigidbody.
- Dùng **Physics Debugger** (`Window > Analysis > Physics Debugger`) để trực quan hóa contact, body ngủ, và sự kiện va chạm.
- Ghi với **Profiler** (`FixedUpdate.Physics`) để bắt spike từ quá nhiều rigidbody hoặc continuous collision trên quá nhiều đối tượng.
- `Debug.DrawRay`/`DrawLine` giúp truy vết lực áp dụng hoặc quỹ đạo di chuyển dự kiến.

## Thực hành tốt

- Điều khiển vật lý từ `FixedUpdate` và đọc input trong `Update`, rồi cache giá trị cho bước vật lý kế tiếp.
- Tránh di chuyển body vật lý qua `transform.position = ...` trừ khi Rigidbody là kinematic.
- Giới hạn vận tốc (`body.linearVelocity = Vector3.ClampMagnitude(body.linearVelocity, maxSpeed)`) để chống chui qua vật thể hoặc mô phỏng không ổn định.
- Giữ số lượng Rigidbody ở mức hợp lý; hàng nghìn body active mỗi frame có thể áp đảo solver.
- Kết hợp cấu trúc phức tạp với joint và hệ thống phân cấp cha-con một cách cẩn thận; đóng băng các trục không cần để giảm rung.

## Trường hợp sử dụng thường gặp

- **Character controller** - di chuyển bằng lực hoặc thay đổi vận tốc cho nhân vật grounded.
- **Mô phỏng xe** - wheel collider tương tác với chassis Rigidbody để mô phỏng hệ thống treo và lực kéo.
- **Đạo cụ vật lý** - thùng, mảnh vỡ, cover động phản ứng với nổ hoặc đẩy của player.
- **Hệ thống nhặt & ném** - bật `Is Kinematic` khi cầm, bật lại dynamic khi thả.
- **Ragdoll** - nhiều rigidbody nối với nhau bằng joint cho hoạt ảnh chết chân thực hoặc scene điều khiển bằng vật lý.

Nắm vững cấu hình Rigidbody giúp bạn có chuyển động ổn định, đáng tin trong toàn dự án. Ghép chúng với collider, lực và joint được tinh chỉnh tốt để xây dựng hệ thống gameplay phản hồi nhanh.

---

> **Nguồn gốc (bản tiếng Anh):** [https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/physics/rigidbody.md](https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/physics/rigidbody.md)  
> Repo gốc: [ozankasikci/unity-cheat-sheet](https://github.com/ozankasikci/unity-cheat-sheet) - Vui lòng tham khảo bản gốc để có thông tin cập nhật nhất.
