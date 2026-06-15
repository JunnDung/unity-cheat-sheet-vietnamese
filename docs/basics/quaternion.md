# Unity Quaternion - Giải thích Phép Xoay 3D

Quaternion biểu diễn phép xoay 3D mà không gặp vấn đề gimbal lock của góc Euler. Unity lưu trữ mọi xoay của `Transform` dưới dạng quaternion, vì vậy hiểu các factory method và hàm hỗ trợ phổ biến sẽ giúp bạn ngắm đối tượng, pha trộn chuyển động, và kết hợp các orientation phức tạp một cách an toàn.

## Khi nào nên dùng Quaternion

- Kết hợp nhiều phép xoay mà không tích lũy sai số số học.
- Xoay mượt mà nhân vật, camera, và đạn về phía mục tiêu.
- Pha trộn pose hoạt ảnh hoặc rig camera trong khi giữ chuyển động trên cung ngắn nhất.
- Xoay vector (ví dụ: forward, up) sang orientation mới mà không cần đụng tới góc Euler.

## Tạo phép xoay

```csharp
// Identity (không xoay)
Quaternion idle = Quaternion.identity;

// Từ góc Euler tính bằng độ (yaw, pitch, roll)
Quaternion yaw30 = Quaternion.Euler(0f, 30f, 0f);

// Axis-angle: xoay 45 độ quanh một trục bất kỳ
Quaternion tilt = Quaternion.AngleAxis(45f, new Vector3(1f, 0f, 1f).normalized);

// Hướng vector forward về một hướng (tùy chọn cung cấp trục up)
Vector3 targetDirection = enemy.position - transform.position;
Quaternion aim = Quaternion.LookRotation(targetDirection, Vector3.up);
```

`Quaternion.Euler` nhận đơn vị độ, khớp với Inspector của Unity. Dùng axis-angle hoặc `LookRotation` khi bạn đã có hướng có ý nghĩa trong không gian thế giới/cục bộ.

## Kết hợp và Áp dụng phép xoay

```csharp
// Thứ tự quan trọng: kết quả áp dụng "tilt" trước, rồi mới tới "turn"
Quaternion turn = Quaternion.Euler(0f, 90f, 0f);
Quaternion composed = turn * tilt;

// Áp dụng xoay tăng dần mỗi frame
transform.rotation = transform.rotation * Quaternion.Euler(0f, spinSpeed * Time.deltaTime, 0f);

// Xoay một vector hướng bằng quaternion
Vector3 worldForward = composed * Vector3.forward;
```

Phép nhân quaternion không giao hoán; đổi thứ tự toán hạng sẽ thay đổi thứ tự áp dụng các phép xoay.

## Nội suy và Giới hạn

```csharp
// Xoay mượt về phía rotation mục tiêu theo thời gian
Quaternion desired = Quaternion.LookRotation(targetDirection);
transform.rotation = Quaternion.Slerp(transform.rotation, desired, turnSpeed * Time.deltaTime);

// Giới hạn tốc độ xoay theo độ/giây
transform.rotation = Quaternion.RotateTowards(transform.rotation, desired, maxDegreesPerSecond * Time.deltaTime);

// Góc ngắn nhất giữa hai orientation
double delta = Quaternion.Angle(transform.rotation, desired);
```

Dùng `Slerp` cho vận tốc góc đều, `Lerp` cho chuyển động rẻ hơn nhưng không đều, và `RotateTowards` để đặt trần tốc độ xoay cứng.

## Kiểm tra và Chuyển đổi

```csharp
// Đọc hoặc gán góc Euler thế giới (Unity sẽ chuyển đổi nội bộ)
Vector3 asEuler = transform.rotation.eulerAngles;
transform.eulerAngles = new Vector3(0f, 180f, 0f);

// Trích xuất dạng axis-angle
transform.rotation.ToAngleAxis(out float angle, out Vector3 axis);

// Đảo hoặc chuẩn hóa để dọn dẹp sai số
Quaternion inverse = Quaternion.Inverse(transform.rotation);
Quaternion normalized = Quaternion.Normalize(transform.rotation);
```

Hãy nhớ rằng các giá trị quaternion thô (`x`, `y`, `z`, `w`) hiếm khi được sửa trực tiếp - hãy chuyển sang dạng phù hợp với tác vụ, thực hiện thay đổi, rồi chuyển ngược lại.

## Thực hành tốt & Gỡ lỗi

- Giữ quaternion ở dạng chuẩn hóa; nhiều thao tác số thực có thể gây sai số. Chuẩn hóa lại định kỳ khi kết hợp nhiều phép xoay.
- Ưu tiên toán quaternion khi pha trộn hoặc cộng dồn xoay; chỉ dùng góc Euler cho UI và các chỉnh sửa thân thiện với Inspector.
- Trực quan hóa hướng bằng `Debug.DrawRay(transform.position, transform.rotation * Vector3.forward);`.
- Khi gỡ lỗi trong Inspector, chuột phải nhãn xoay và chọn **Copy** để lấy giá trị Euler hoặc **Reset** về `Quaternion.identity`.
- Cache các orientation dùng lại (ví dụ: `Quaternion.LookRotation(Vector3.forward)`) thay vì tính lại mỗi frame trong hot path.

Nắm vững các factory method cốt lõi và hàm hỗ trợ giúp quaternion trở nên dễ tiếp cận - hãy tận dụng chúng thay vì tự viết toán, và bạn sẽ tránh được những cạm bẫy mà workflow dựa trên Euler hay gặp phải.

---

> **Nguồn gốc (bản tiếng Anh):** [https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/basics/quaternion.md](https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/basics/quaternion.md)  
> Repo gốc: [ozankasikci/unity-cheat-sheet](https://github.com/ozankasikci/unity-cheat-sheet) - Vui lòng tham khảo bản gốc để có thông tin cập nhật nhất.
