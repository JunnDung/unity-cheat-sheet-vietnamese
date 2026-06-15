# Unity Góc Euler - Phép Xoay Tính Bằng Độ

Góc Euler mô tả phép xoay bằng ba phép xoay có thứ tự (thường là yaw, pitch, roll) biểu diễn bằng độ. Unity sử dụng chúng nhiều trong Inspector, nhưng bên dưới nó chuyển mọi thay đổi sang quaternion. Hãy coi góc Euler là lớp vỏ thân thiện với người dùng: dựa vào chúng để dựng và chỉnh sửa nhanh, rồi chuyển sang quaternion cho các tác vụ toán nặng.

## Khi nào góc Euler tỏa sáng

- Chỉnh sửa xoay trong Inspector hoặc tinh chỉnh nhanh bằng script theo độ.
- Hiển thị dữ liệu hướng tới người chơi như la bàn hoặc góc nghiêng camera.
- Ràng buộc chuyển động theo trục cụ thể (ví dụ: turret chỉ xoay yaw, camera pitch có giới hạn).
- Ghi log debug giá trị orientation mà không cần chuyển từ radian sang độ.

## Đọc và Đặt giá trị Euler

```csharp
// Lấy xoay thế giới tính theo độ
Vector3 worldEuler = transform.eulerAngles; // ví dụ: (0, 180, 0)

// Ghi đè yaw trong khi giữ nguyên pitch/roll hiện tại
Vector3 newEuler = worldEuler;
newEuler.y = desiredHeadingDegrees;
transform.eulerAngles = newEuler;

// Xoay cục bộ theo độ, tương đối so với cha
Vector3 localEuler = transform.localEulerAngles;
transform.localEulerAngles = new Vector3(0f, 45f, 0f);
```

Góc Euler được quay về khoảng `[0, 360)` khi đọc từ Unity. Nếu bạn cần giá trị quanh 0, hãy tự chuẩn hóa bằng các hàm như `Mathf.DeltaAngle`.

## Tạo Quaternion từ dữ liệu Euler

```csharp
// Tạo từ thành phần (thứ tự XYZ, đơn vị độ)
Quaternion facing = Quaternion.Euler(0f, 30f, 0f);

// Tạo từ một vector
Vector3 turretAngles = new Vector3(0f, 90f, 0f);
Quaternion turretRotation = Quaternion.Euler(turretAngles);

// Pha trộn: đặt pitch bằng Euler, giữ yaw từ một quaternion
Quaternion baseRotation = transform.rotation;
Vector3 mixedEuler = baseRotation.eulerAngles;
mixedEuler.x = pitchDegrees;
transform.rotation = Quaternion.Euler(mixedEuler);
```

Bên dưới Unity dùng thứ tự Z-X-Y (roll, pitch, yaw) khi chuyển góc Euler sang quaternion. Bạn thường không cần quan tâm, nhưng hãy nhớ rằng đổi thứ tự trục sẽ thay đổi orientation cuối cùng.

## Tránh các cạm bẫy thường gặp

- **Gimbal lock** - Khi hai trục thẳng hàng, bạn mất một bậc tự do. Hiện tượng này xảy ra khi kết hợp trực tiếp các phép xoay Euler; thay vào đó hãy sinh một quaternion qua `Quaternion.Euler` rồi kết hợp trong không gian quaternion.
- **Artefact khi nội suy** - `Vector3.Lerp` trên góc Euler gây hiện tượng lật trục gần 180/360°. Ưu tiên `Quaternion.Slerp` hoặc `Quaternion.Lerp` cho chuyển động mượt.
- **Wrapping góc** - Giá trị nhảy giữa `0` và `360` thay vì đi qua 0 mượt. Dùng `Mathf.DeltaAngle`, hoặc tự tích lũy góc không giới hạn.
- **Thứ tự chỉnh sửa trong Inspector** - Các phép xoay được áp dụng theo thứ tự Z-X-Y. Hoạt ảnh nhiều trục đồng thời có thể tạo đường cong khó đoán; xem trước trong animation window để kiểm chứng.

## Gỡ lỗi & Tiện ích

```csharp
// Chuyển quaternion sang Euler để ghi log
Vector3 display = transform.rotation.eulerAngles;
Debug.Log($"Heading: {display.y:0}° Pitch: {display.x:0}°");

// Kẹp pitch trong khi giữ yaw tự do
Vector3 clamped = transform.localEulerAngles;
clamped.x = Mathf.Clamp(Mathf.DeltaAngle(0f, clamped.x), -45f, 45f);
clamped.x = (clamped.x + 360f) % 360f; // chuyển về khoảng 0-360
transform.localEulerAngles = clamped;

// Dựng quaternion sau khi sửa giá trị Euler
Vector3 offsetEuler = new Vector3(0f, 45f, 0f);
Quaternion offsetRotation = Quaternion.Euler(offsetEuler) * transform.rotation;
```

Dùng góc Euler ở nơi cần khả năng đọc và khóa trục đơn giản, nhưng chuyển sang quaternion cho các phép xoay phức hợp, nội suy, và logic hướng vật lý. Kết hợp cả hai cách nhìn giúp bạn vừa dựng trực quan vừa giữ toán runtime chắc chắn.

---

> **Nguồn gốc (bản tiếng Anh):** [https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/basics/euler-angles.md](https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/basics/euler-angles.md)  
> Repo gốc: [ozankasikci/unity-cheat-sheet](https://github.com/ozankasikci/unity-cheat-sheet) - Vui lòng tham khảo bản gốc để có thông tin cập nhật nhất.
