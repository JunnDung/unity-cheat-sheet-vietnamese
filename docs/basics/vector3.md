# Unity Vector3 - Vector 3D và Các Phép Toán

`Vector3` biểu diễn vị trí và hướng 3D. Unity dùng nó cho tọa độ, vận tốc, vector pháp tuyến, và gần như mọi phép tính không gian. Nắm vững các hàm hỗ trợ và toán tử để có thể thao tác vector nhanh chóng mà không cần viết lại các phép toán phổ biến.

## Tạo Vector

```csharp
// Theo từng thành phần (x, y, z)
Vector3 origin = new Vector3(0f, 0f, 0f);
Vector3 position = new Vector3(2.5f, 1f, -4f);

// Các constructor tiện lợi
Vector3 zeros = Vector3.zero;
Vector3 ones = Vector3.one;
Vector3 unitX = Vector3.right;   // (1, 0, 0)
Vector3 unitY = Vector3.up;      // (0, 1, 0)
Vector3 unitZ = Vector3.forward; // (0, 0, 1)
```

Unity coi forward là trục Z dương trong không gian cục bộ và up là trục Y dương. Các hằng số hướng này đã được chuẩn hóa; hãy nhân với hệ số để có khoảng cách.

## Các phép toán cơ bản

```csharp
Vector3 a = new Vector3(1f, 2f, 3f);
Vector3 b = new Vector3(-2f, 0f, 5f);

Vector3 sum        = a + b;                // cộng theo từng thành phần
Vector3 difference = a - b;                // trừ theo từng thành phần
Vector3 scaled     = a * 2f;               // nhân với scalar
Vector3 hadamard   = Vector3.Scale(a, b);  // nhân theo từng thành phần
```

Các toán tử này bao phủ phần lớn toán học hằng ngày: cộng/trừ để kết hợp offset, nhân với scalar để phóng to/thu nhỏ vector, và dùng `Vector3.Scale` khi cần co giãn không đồng đều.

### Tích vô hướng (Dot Product) - căn chỉnh và góc

Tích vô hướng trả về một số vô hướng mô tả hai vector "cùng hướng" tới mức nào: `1` là cùng hướng, `0` là vuông góc, `-1` là ngược hướng.

```csharp
Vector3 toTargetDir = (target.position - transform.position).normalized;
float alignment = Vector3.Dot(transform.forward, toTargetDir);
bool facingTarget = alignment > 0.5f; // tinh chỉnh ngưỡng theo ý thích
```

Bạn có thể chuyển giá trị vô hướng đó thành góc khi cần: `float angle = Mathf.Acos(Mathf.Clamp(alignment, -1f, 1f)) * Mathf.Rad2Deg;`.

### Tích có hướng (Cross Product) - dựng hệ trục mặt phẳng

Tích có hướng cho ra một vector vuông góc với cả hai vector đầu vào. Nó hoàn hảo để dựng các trục cục bộ như tangent và binormal từ một vector pháp tuyến mặt phẳng đã biết.

```csharp
Vector3 surfaceNormal = hit.normal.normalized;
Vector3 referenceUp = Mathf.Abs(Vector3.Dot(surfaceNormal, Vector3.up)) > 0.99f ? Vector3.right : Vector3.up;
Vector3 tangent = Vector3.Cross(referenceUp, surfaceNormal).normalized;   // nằm trên mặt phẳng
Vector3 binormal = Vector3.Cross(surfaceNormal, tangent);                 // vuông góc với cả normal và tangent
```

`surfaceNormal` chỉ thẳng ra khỏi mặt phẳng, `tangent` chạy dọc theo mặt phẳng (tuyệt vời cho trượt hoặc UV), và `binormal` hoàn thiện bộ ba trực giao. Cùng nhau chúng mô tả hướng cục bộ của mặt phẳng.

## Độ lớn và Chuẩn hóa

```csharp
// Unity 6+: dùng linearVelocity (các phiên bản cũ hơn dùng rigidbody.velocity)
Vector3 velocity = rigidbody.linearVelocity;
float speed = velocity.magnitude;        // chiều dài
float sqrSpeed = velocity.sqrMagnitude;  // chiều dài bình phương, rẻ hơn

Vector3 direction = velocity.normalized; // bản sao đã chuẩn hóa, an toàn với zero
Vector3 unit = Vector3.Normalize(velocity); // biến thể tĩnh
```

Dùng `sqrMagnitude` để tránh căn bậc hai khi so sánh khoảng cách. Chuẩn hóa trước khi chiếu hoặc xoay để giữ vector hướng có độ dài đơn vị.

## Hàm hỗ trợ di chuyển & nội suy

```csharp
// Di chuyển về phía mục tiêu với tốc độ không đổi
transform.position = Vector3.MoveTowards(transform.position, targetPos, moveSpeed * Time.deltaTime);

// Nội suy có kiểm soát easing
Vector3 mid = Vector3.Lerp(startPos, endPos, t);
Vector3 smooth = Vector3.Slerp(startDir, endDir, t); // nội suy cầu cho hướng

// Giới hạn độ dài tối đa của vector input
Vector3 input = new Vector3(h, 0f, v);
Vector3 limited = Vector3.ClampMagnitude(input, 1f);
```

`Lerp` phù hợp cho vị trí và hướng đã scale; ưu tiên `Slerp` khi cần giữ vận tốc góc không đổi giữa hai vector đơn vị.

## Phép chiếu, phản xạ và thao tác trên mặt phẳng

```csharp
// Chiếu lên mặt phẳng (ví dụ: loại bỏ thành phần thẳng đứng)
Vector3 planar = Vector3.ProjectOnPlane(transform.forward, Vector3.up);

// Phản chiếu hướng tới theo pháp tuyến mặt phẳng
Vector3 bounceDir = Vector3.Reflect(incomingDir, hitNormal);

// Căn forward của camera vào mặt phẳng ngang
Vector3 flatForward = new Vector3(camera.forward.x, 0f, camera.forward.z).normalized;
```

Phép chiếu và phản xạ là trụ cột cho phản hồi vật lý, trượt, và căn chỉnh camera.

## Gỡ lỗi & Thực hành tốt

- Lưu các hướng dùng thường xuyên (`Vector3.up`, `Vector3.forward`) để tránh gọi property lặp đi lặp lại trong vòng lặp chặt.
- Ưu tiên `Vector3.Distance` hoặc `Vector3.SqrMagnitude` cho kiểm tra khoảng cách thay vì tự trừ rồi đo.
- Trực quan hóa vector bằng `Debug.DrawLine` hoặc `Debug.DrawRay` khi tinh chỉnh đường đi AI hay di chuyển.
- Tránh trộn vector cục bộ và thế giới - chuyển đổi bằng `TransformDirection`, `InverseTransformDirection` hoặc các biến thể point tương ứng trước khi kết hợp.
- Giữ input ở dạng chuẩn hóa khi đưa vào hàm lượng giác, constructor quaternion, hoặc code di chuyển yêu cầu vector đơn vị.

Nắm vững các thao tác `Vector3` giúp tăng tốc mọi tính năng gameplay phụ thuộc vào vị trí, hướng, hoặc di chuyển. Hãy tận dụng các hàm hỗ trợ này để viết code rõ ràng, thể hiện đúng ý đồ.

---

> **Nguồn gốc (bản tiếng Anh):** [https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/basics/vector3.md](https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/basics/vector3.md)  
> Repo gốc: [ozankasikci/unity-cheat-sheet](https://github.com/ozankasikci/unity-cheat-sheet) - Vui lòng tham khảo bản gốc để có thông tin cập nhật nhất.
