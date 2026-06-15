# Unity Transform - Vị trí, Xoay và Tỉ lệ

Mọi GameObject trong Unity đều có component `Transform`. Nó lưu trữ vị trí, xoay và tỉ lệ của đối tượng, đồng thời cũng định nghĩa quan hệ cha - con. Nắm vững toán transform là điều cốt lõi để đặt đối tượng, di chuyển nhân vật và căn chỉnh UI.

## Vị trí (Position)

- `transform.position` - tọa độ trong không gian thế giới.
- `transform.localPosition` - vị trí tương đối so với transform cha.
- `transform.Translate(...)` - dịch chuyển transform theo một vector, tùy chọn trong không gian cục bộ hoặc thế giới.

```csharp
// Di chuyển 2 đơn vị về phía trước trong không gian cục bộ của đối tượng
transform.Translate(Vector3.forward * 2f);

// Position: Vector3 biểu diễn tọa độ không gian thế giới (x, y, z)
transform.position = new Vector3(0f, 2f, 0f);

// Vị trí tương đối so với transform cha
transform.localPosition = Vector3.zero;

// Chuyển từ tọa độ cục bộ sang thế giới với TransformPoint
Vector3 worldSlot = transform.TransformPoint(new Vector3(0f, 1f, 0f));
```

Dùng `TransformPoint` / `InverseTransformPoint` khi làm việc với offset tương đối so với cha hoặc socket (ví dụ: gắn vũ khí).

## Xoay (Rotation)

Unity cung cấp cả góc Euler (độ) lẫn quaternion. Ưu tiên quaternion khi nội suy hoặc kết hợp nhiều phép xoay để tránh gimbal lock.

- `transform.rotation` - quaternion trong không gian thế giới.
- `transform.localRotation` - xoay tương đối so với cha.
- `transform.eulerAngles` - truy cập nhanh góc Euler thế giới; việc thay đổi nó sẽ tính lại quaternion.
- `transform.LookAt(target)` - hàm tiện ích xoay vector forward về phía một điểm.

```csharp
// Xoay 90 độ quanh trục Y trong không gian thế giới
transform.rotation = Quaternion.Euler(0f, 90f, 0f);

// Xoay mượt về phía mục tiêu
Quaternion targetRotation = Quaternion.LookRotation(target.position - transform.position);
transform.rotation = Quaternion.Slerp(transform.rotation, targetRotation, Time.deltaTime * turnSpeed);

// Xoay 45 độ mỗi giây quanh trục X cục bộ
transform.Rotate(Vector3.right * 45f * Time.deltaTime, Space.Self);
```

## Tỉ lệ (Scale)

- `transform.localScale` - tỉ lệ tương đối so với cha; mặc định `(1,1,1)`.
- Tránh tỉ lệ âm hoặc bằng 0 trên đối tượng gameplay; nó có thể làm đảo mặt pháp tuyến và hỏng vật lý.
- Khi hoạt ảnh tỉ lệ hoặc dùng hệ thống phân cấp con, hãy cân nhắc chuẩn hóa tỉ lệ cha về `(1,1,1)` rồi áp dụng điều chỉnh lên các con.

```csharp
// Gấp đôi kích thước đồng đều
transform.localScale = Vector3.one * 2f;

// Phát tỉ lệ theo thời gian (pulse)
float pulse = 1f + Mathf.Sin(Time.time) * 0.2f;
transform.localScale = new Vector3(pulse, pulse, pulse);
```

## Phân cấp & Quan hệ cha - con

- `transform.SetParent(newParent, worldPositionStays)` - tái gán cha, tùy chọn giữ nguyên transform thế giới.
- Truy cập các con qua `transform.GetChild(index)` hoặc duyệt với `foreach (Transform child in transform)`.
- Cẩn thận khi scale cha; transform con thừa hưởng scale/rotation.

```csharp
// Gắn vật phẩm nhặt được vào tay nhưng giữ vị trí thế giới hiện tại
pickupTransform.SetParent(handTransform, worldPositionStays: true);

// Tháo khỏi cha và reset transform cục bộ
transform.SetParent(null);
transform.localPosition = Vector3.zero;
transform.localRotation = Quaternion.identity;
transform.localScale = Vector3.one;
```

## Chuyển đổi không gian (Space Conversions)

- `TransformDirection` - chuyển vector hướng cục bộ sang không gian thế giới mà không ảnh hưởng độ lớn.
- `InverseTransformDirection` - thế giới → cục bộ (hướng).
- `TransformVector` / `InverseTransformVector` - tương tự nhưng có tính tới scale.

```csharp
// Bắn một ray thẳng về phía trước trong không gian thế giới dùng forward cục bộ
Vector3 worldForward = transform.TransformDirection(Vector3.forward);
Physics.Raycast(transform.position, worldForward, out var hit, 10f);

// Căn chỉnh phần tử UI theo forward của camera chiếu lên mặt phẳng ngang
Vector3 cameraForward = cameraTransform.forward;
Vector3 planarForward = Vector3.ProjectOnPlane(cameraForward, Vector3.up).normalized;
transform.rotation = Quaternion.LookRotation(planarForward);
```

## Kiểm tra Transform trong Editor

- Bật/tắt **gizmo local/global** (phím tắt `X` trong các phiên bản Unity mới hoặc biểu tượng trên thanh công cụ) để di chuyển trong không gian tọa độ mong muốn.
- Dùng chuyển đổi **Pivot/Center** để điều chỉnh tâm gizmo khi chọn nhiều đối tượng.
- Để chính xác, nhập trực tiếp giá trị số vào Inspector. Reset về mặc định qua biểu tượng bánh răng > `Reset`.

## Thực hành tốt

- Giữ tỉ lệ GameObject gốc ở `(1,1,1)` và áp dụng tỉ lệ hiển thị cho các mesh con.
- Tránh gán `transform.parent` trực tiếp; ưu tiên `SetParent` với `worldPositionStays` để kiểm soát cách transform thay đổi.
- Có cần cache `transform` trong vòng lặp nóng không? Không cần - Unity đã cache nó nội bộ, nhưng hãy lưu các tham chiếu component khác (`transform.parent`, tra cứu con) nếu truy cập thường xuyên.
- Khi vận hành đối tượng bằng vật lý, sửa `Rigidbody` bằng `MovePosition` / `MoveRotation` thay vì thay đổi transform trực tiếp.

Nắm vững transform sẽ mở ra khả năng định vị chính xác, xoay mượt mà và hệ thống phân cấp gọn gàng xuyên suốt dự án. Kết hợp những công cụ này với các hàm toán học (`Vector3`, `Quaternion`) để xây dựng hành vi gameplay chính xác.

---

> **Nguồn gốc (bản tiếng Anh):** [https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/basics/transform.md](https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/basics/transform.md)  
> Repo gốc: [ozankasikci/unity-cheat-sheet](https://github.com/ozankasikci/unity-cheat-sheet) - Vui lòng tham khảo bản gốc để có thông tin cập nhật nhất.
