# Xoay Đối Tượng trong Unity - Hướng Dẫn Các Phương Thức Xoay

#### Transform.rotation
```csharp
// Một Quaternion lưu trữ phép xoay của Transform trong không gian thế giới.
// Quaternion dựa trên số phức và không gặp phải hiện tượng gimbal lock.
// Unity sử dụng Quaternion nội bộ để biểu diễn mọi phép xoay.

transform.rotation = new Quaternion(rotx, roty, rotz, rotw);
```

#### Transform.eulerAngles
```csharp
// Transform.eulerAngles biểu diễn phép xoay trong không gian thế giới.
// Điều quan trọng cần hiểu: mặc dù bạn cung cấp các giá trị xoay X, Y, Z để mô tả phép xoay,
// những giá trị đó KHÔNG được lưu trữ trong rotation. Thay vào đó, X, Y & Z sẽ được chuyển
// đổi sang định dạng nội bộ của Quaternion.

transform.eulerAngles = new Vector3(rotx, roty, rotz);
```

#### Transform.Rotate()
```csharp
// Áp dụng phép xoay quanh tất cả các trục được chỉ định.
// Mặc định xoay theo không gian cục bộ (Space.Self).
public void Rotate(Vector3 eulers, Space relativeTo = Space.Self);
public void Rotate(float xAngle, float yAngle, float zAngle, Space relativeTo = Space.Self);

transform.Rotate(rotx, roty, rotz);
```

#### Transform.RotateAround()
```csharp
// Xoay transform quanh một trục đi qua điểm point trong tọa độ thế giới, với góc angle (độ).
public void RotateAround(Vector3 point, Vector3 axis, float angle);

// Làm cho đối tượng xoay quanh target với tốc độ 20 độ/giây.
Transform target;
transform.RotateAround(target.position, Vector3.up, 20 * Time.deltaTime);
```

#### Transform.LookAt()
```csharp
// Hướng trục Z dương (forward) của đối tượng vào một vị trí trong không gian thế giới.
public void LookAt(Transform target);
public void LookAt(Transform target, Vector3 worldUp = Vector3.up);

// Xoay vector forward của đối tượng để trỏ vào Transform target.
Transform target;
transform.LookAt(target);

// Tương tự như trên, nhưng đặt tham số worldUp là Vector3.left trong ví dụ này sẽ làm
// cho đối tượng xoay nghiêng sang một bên.
transform.LookAt(target, Vector3.left);
```

#### Quaternion.LookRotation()
```csharp
// Tạo một phép xoay với hướng forward và upwards được chỉ định.
// Hữu ích để xoay đối tượng luôn hướng về phía mục tiêu.
public static Quaternion LookRotation(Vector3 forward, Vector3 upwards = Vector3.up);

// Đoạn code sau xoay đối tượng hướng về phía target.
Vector3 direction = target.position - transform.position;
Quaternion rotation = Quaternion.LookRotation(direction);
transform.rotation = rotation;
```

#### Quaternion.FromToRotation()
```csharp
// Tạo một phép xoay (Quaternion) mà xoay từ fromDirection sang toDirection.
public static Quaternion FromToRotation(Vector3 fromDirection, Vector3 toDirection);

// Đặt rotation sao cho trục y của transform nằm dọc theo trục z.
transform.rotation = Quaternion.FromToRotation(Vector3.up, transform.forward);
```

#### Quaternion.ToAngleAxis()
```csharp
// Chuyển đổi một phép xoay sang dạng angle-axis (góc tính bằng độ).
// Nói cách khác, trích xuất cả góc lẫn trục mà quaternion này đại diện.
public void ToAngleAxis(out float angle, out Vector3 axis);

// Trích xuất phép xoay angle-axis từ rotation của transform
float angle = 0.0f;
Vector3 axis = Vector3.zero;
transform.rotation.ToAngleAxis(out angle, out axis);
```

---

> **Nguồn gốc (bản tiếng Anh):** [https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/movement-rotation/rotate-object.md](https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/movement-rotation/rotate-object.md)  
> Repo gốc: [ozankasikci/unity-cheat-sheet](https://github.com/ozankasikci/unity-cheat-sheet) - Vui lòng tham khảo bản gốc để có thông tin cập nhật nhất.
