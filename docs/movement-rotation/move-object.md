# Di Chuyển Đối Tượng trong Unity - Các Phương Thức Transform và Vật Lý

#### Transform.Translate()
```csharp
// Dịch chuyển transform theo hướng và khoảng cách được chỉ định.
// Mặc định di chuyển theo không gian cục bộ (local space) của transform.
public void Translate(Vector3 translation);
public void Translate(Vector3 translation, Space relativeTo = Space.Self);

// Di chuyển đối tượng sang phải với tốc độ movementSpeed mỗi frame
transform.Translate(Vector3.right * movementSpeed);
```

#### Vector3.MoveTowards()
```csharp
// Tính toán vị trí nằm giữa điểm hiện tại và điểm đích,
// nhưng không vượt quá khoảng cách maxDistanceDelta.
// Thường dùng để di chuyển với tốc độ không đổi (ví dụ: enemy đuổi theo player).
public static Vector3 MoveTowards(Vector3 current, Vector3 target, float maxDistanceDelta);

Vector3 targetPosition;
transform.position = Vector3.MoveTowards(transform.position, targetPosition, Time.deltaTime);
```

#### Vector3.Lerp()
```csharp
// Nội suy tuyến tính giữa hai điểm. Tạo ra sự chuyển đổi mượt mà.
// Lưu ý: tỉ lệ nội suy tăng tuyến tính theo thời gian nên vật sẽ chậm dần khi gần đích.
public static Vector3 Lerp(Vector3 startValue, Vector3 endValue, float interpolationRatio);

Vector3 targetPosition;
float t = 0;
t += Time.deltaTime * speed;
transform.position = Vector3.Lerp(transform.position, targetPosition, t);
```

#### Vector3.SmoothDamp()
```csharp
// Thay đổi vector dần dần hướng tới mục tiêu theo thời gian.
// Vector được làm mượt bằng hàm giống lò xo - giảm chấn, sẽ không bao giờ vượt quá đích.
// Ứng dụng phổ biến nhất là làm mượt chuyển động của camera theo dõi (follow camera).
public static Vector3 SmoothDamp(Vector3 current, Vector3 target, ref Vector3 currentVelocity, float smoothTime, float maxSpeed = Mathf.Infinity, float deltaTime = Time.deltaTime);

float smoothTime = 1f;
Vector3 velocity; // Vector vận tốc được SmoothDamp sử dụng nội bộ, cần truyền vào bằng ref
Vector3 targetPosition = target.TransformPoint(new Vector3(0, 5, -10));
// Di chuyển camera mượt mà tới vị trí mục tiêu
transform.position = Vector3.SmoothDamp(transform.position, targetPosition, ref velocity, smoothTime);
```

---

> **Nguồn gốc (bản tiếng Anh):** [https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/movement-rotation/move-object.md](https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/movement-rotation/move-object.md)  
> Repo gốc: [ozankasikci/unity-cheat-sheet](https://github.com/ozankasikci/unity-cheat-sheet) - Vui lòng tham khảo bản gốc để có thông tin cập nhật nhất.
