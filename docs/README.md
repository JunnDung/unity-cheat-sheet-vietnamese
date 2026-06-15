# Unity Cheat Sheet

Hướng dẫn toàn diện về các mẫu thiết kế và thực hành phát triển trong Unity.

## Mục lục

### Cơ bản

- [MonoBehaviour](basics/monobehaviour.md)
- [Transform](basics/transform.md)
- [Vector3](basics/vector3.md)
- [Quaternion](basics/quaternion.md)
- [Góc Euler](basics/euler-angles.md)

### Di chuyển & Xoay

- [Di chuyển đối tượng](movement-rotation/move-object.md)
- [Xoay đối tượng](movement-rotation/rotate-object.md)

### Vật lý

- [Rigidbody](physics/rigidbody.md)
- [Va chạm & Trigger](physics/collisions.md)
- [Raycast](physics/raycast.md)
- [Bỏ qua va chạm](physics/ignore-collision.md)

### Đầu vào

- [Bàn phím](input/keyboard.md)
- [Chuột](input/mouse.md)
- [Cảm ứng](input/touch.md)
- [Hệ thống Input mới](input/new-input-system.md)

### Giao diện

- [Button](ui/button.md)
- [Slider](ui/slider.md)

### Âm thanh

- [Phát âm thanh cơ bản](audio/basic-audio-play.md)

### Lập trình

- [Coroutine](scripting/coroutines.md)
- [Async/Await](scripting/asyncawait.md)
- [Hệ thống sự kiện](scripting/event-systems.md)
- [Scriptable Object](scripting/scriptable-objects.md)
- [Script Editor tùy chỉnh](scripting/custom-editor-scripts.md)

### Mẫu thiết kế

- [Singleton](design-patterns/singleton.md)
- [Factory Pattern](design-patterns/factory-pattern.md)
- [Observer Pattern](design-patterns/observer-pattern.md)
- [Command Pattern](design-patterns/command-pattern.md)
- [State Pattern](design-patterns/state-pattern.md)
- [Strategy Pattern](design-patterns/strategy-pattern.md)
- [Object Pooling Pattern](design-patterns/object-pooling-pattern.md)
- [Chain of Responsibility Pattern](design-patterns/chain-of-responsibility-pattern.md)

### Phím tắt

- [Chỉnh sửa Scene View](shortcuts/scene-view-editing.md)
- [Điều hướng Scene View](shortcuts/scene-view-navigation.md)
- [Quản lý Hierarchy](shortcuts/hierarchy-management.md)
- [Bố cục](shortcuts/layout.md)

### Ứng dụng thực tế

- [Kiểm tra đối tượng có trên mặt đất](practical-use-cases/check-if-object-is-on-the-ground.md)
- [Lấy transform của xương Body](practical-use-cases/get-the-transform-of-a-body-bone.md)
- [Bắt đối tượng nhìn vào camera](practical-use-cases/make-object-look-at-the-camera.md)
- [Camera theo dõi & xoay quanh](practical-use-cases/camera-follow-orbit.md)
- [Fade phần tử UI](practical-use-cases/fade-ui-element.md)
- [Tải scene tiếp theo](practical-use-cases/load-next-scene.md)

### Cần bổ sung tài liệu

- [Input](tbd-to-be-documented/input.md)
- [Scripting](tbd-to-be-documented/scripting.md)

## Nổi bật về Ứng dụng thực tế

- [`Kiểm tra đối tượng có trên mặt đất`](practical-use-cases/check-if-object-is-on-the-ground.md) – Raycast có dùng layer mask để kiểm tra grounded.
- [`Camera theo dõi & xoay quanh`](practical-use-cases/camera-follow-orbit.md) – Camera theo dõi mượt mà với input xoay quanh.
- [`Fade phần tử UI`](practical-use-cases/fade-ui-element.md) – Fade `CanvasGroup` được điều khiển bằng coroutine.
- [`Bắt đối tượng nhìn vào camera`](practical-use-cases/make-object-look-at-the-camera.md) – Hành vi billboard với tùy chọn khóa trục.
- [`Tải scene tiếp theo`](practical-use-cases/load-next-scene.md) – Bộ tải scene tiếp theo an toàn có kiểm tra index.
- [`Lấy transform của xương Body`](practical-use-cases/get-the-transform-of-a-body-bone.md) – Gắn vật phẩm vào xương của nhân vật humanoid.

---

> **Nguồn gốc (bản tiếng Anh):** [https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/README.md](https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/README.md)  
> Repo gốc: [ozankasikci/unity-cheat-sheet](https://github.com/ozankasikci/unity-cheat-sheet) - Vui lòng tham khảo bản gốc để có thông tin cập nhật nhất.
