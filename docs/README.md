# Unity Cheat Sheet (Tiếng Việt) — Chuẩn Unity 6 & C#

Tài liệu tra cứu nhanh và hướng dẫn thực hành toàn diện về **Unity 6 (6.0 – 6.4 / 6.3 LTS)**, C#, tối ưu hiệu năng, kiến trúc dự án và các mẫu thiết kế game (Design Patterns) bằng tiếng Việt.

> Dự án được khởi nguồn từ bản dịch tiếng Việt của [ozankasikci/unity-cheat-sheet](https://github.com/ozankasikci/unity-cheat-sheet) và tiếp tục cập nhật, mở rộng kiến thức hiện đại học hỏi từ tài liệu chính thức của Unity 6 cùng các dự án mã nguồn mở tiêu biểu trong cộng đồng.

## Điểm mới nổi bật (Unity 6 & Thực hành hiện đại)

- 🚀 **[Unity 6 (6.0–6.4 / 6.3 LTS) & Bảng chuyển đổi API](unity-6/whats-new-and-migration.md)** – Bảng tra cứu nhanh `linearVelocity`, `linearDamping`, `PhysicsMaterial`, `FindFirstObjectByType`, `Awaitable`, `InstantiateAsync`, `ECS` Core Package & `Project Auditor`.
- ⚡ **[Async/Await & Unity 6 `Awaitable`](scripting/asyncawait.md)** – Lập trình bất đồng bộ chính chủ Unity 6 kèm `destroyCancellationToken` và chuyển đổi thread.
- 🎨 **[UI Toolkit & Runtime Data Binding](ui/ui-toolkit.md)** – Dựng UI hiện đại bằng UXML/USS và `[CreateProperty]` Data Binding.
- 🏎️ **[Tối ưu Hiệu năng & Giảm GC](performance/optimization-and-gc.md)** – `TryGetComponent`, `StringToHash`, `Physics.*NonAlloc`, caching `WaitForSeconds`, `CompareTag`, và Profiler.
- 🏗️ **[Tổ chức Dự án, SOLID & `.asmdef`](architecture/project-organization.md)** – Cấu trúc `_Project/`, quy ước đặt tên, Assembly Definitions và Enter Play Mode (Domain Reload).
- 🧩 **[Object Pooling (`UnityEngine.Pool`)](design-patterns/object-pooling-pattern.md)**, **[MVP / MVVM](design-patterns/mvp-mvvm-pattern.md)** & **[Service Locator / DI](design-patterns/service-locator-and-di.md)**.

## Mục lục đầy đủ

### Unity 6 & Nâng cấp

- [Unity 6 (6.0–6.4 / 6.3 LTS): Tính năng mới & Bảng chuyển đổi API](unity-6/whats-new-and-migration.md)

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

### Đầu vào (Input)

- [Hệ thống Input mới (Khuyến nghị Unity 6)](input/new-input-system.md)
- [Bàn phím (Legacy)](input/keyboard.md)
- [Chuột (Legacy)](input/mouse.md)
- [Cảm ứng (Legacy)](input/touch.md)

### Giao diện (UI)

- [UI Toolkit & Runtime Data Binding (Unity 6)](ui/ui-toolkit.md)
- [TextMeshPro & Tối ưu Canvas (uGUI)](ui/textmeshpro-and-canvas.md)
- [Button (uGUI)](ui/button.md)
- [Slider (uGUI)](ui/slider.md)

### Hoạt ảnh & Âm thanh

- [Animation & Animator Controller](animation/animator.md)
- [Audio, Mixer & AudioRandomContainer (Unity 6)](audio/basic-audio-play.md)

### Lập trình (Scripting)

- [Async/Await & Unity 6 Awaitable](scripting/asyncawait.md)
- [Coroutine](scripting/coroutines.md)
- [Hệ thống sự kiện (UnityEvent & C# Action)](scripting/event-systems.md)
- [ScriptableObjects, Event Channels & Runtime Sets](scripting/scriptable-objects.md)
- [Quản lý Asset & Addressables](scripting/addressables-and-assets.md)
- [Lưu & Tải dữ liệu (Save/Load & Persistence)](scripting/save-and-load.md)
- [Custom Editor & Inspector Attributes](scripting/custom-editor-scripts.md)

### Hiệu năng & Kiến trúc

- [Tối ưu Hiệu năng & Giảm Garbage Collection (GC)](performance/optimization-and-gc.md)
- [Tổ chức Dự án, SOLID, `.asmdef` & Best Practices](architecture/project-organization.md)

### Mẫu thiết kế (Design Patterns)

- [Singleton](design-patterns/singleton.md)
- [Service Locator & Dependency Injection (VContainer)](design-patterns/service-locator-and-di.md)
- [Object Pooling Pattern (`UnityEngine.Pool`)](design-patterns/object-pooling-pattern.md)
- [Observer Pattern](design-patterns/observer-pattern.md)
- [MVP / MVVM Pattern](design-patterns/mvp-mvvm-pattern.md)
- [Factory Pattern](design-patterns/factory-pattern.md)
- [Command Pattern (Undo/Redo)](design-patterns/command-pattern.md)
- [State Pattern](design-patterns/state-pattern.md)
- [Strategy Pattern](design-patterns/strategy-pattern.md)
- [Chain of Responsibility Pattern](design-patterns/chain-of-responsibility-pattern.md)

### Ứng dụng thực tế

- [Cinemachine 3 Camera (Unity 6)](practical-use-cases/cinemachine-3-camera.md) – Điều khiển `CinemachineCamera`, chuyển Priority và Screen Shake.
- [Camera theo dõi & xoay quanh (Custom)](practical-use-cases/camera-follow-orbit.md) – Camera mượt mà dùng `SmoothDamp` + yaw/pitch.
- [Kiểm tra đối tượng có trên mặt đất](practical-use-cases/check-if-object-is-on-the-ground.md) – Raycast có `LayerMask` kiểm tra grounded.
- [Lấy transform của xương Body](practical-use-cases/get-the-transform-of-a-body-bone.md) – Gắn vật phẩm vào xương nhân vật humanoid.
- [Bắt đối tượng nhìn vào camera (Billboard)](practical-use-cases/make-object-look-at-the-camera.md) – Hành vi billboard với tùy chọn khóa trục.
- [Fade phần tử UI](practical-use-cases/fade-ui-element.md) – Fade `CanvasGroup` dùng `unscaledDeltaTime`.
- [Tải scene tiếp theo](practical-use-cases/load-next-scene.md) – Chuyển scene an toàn có kiểm tra index.

### Phím tắt Editor

- [Chỉnh sửa Scene View](shortcuts/scene-view-editing.md)
- [Điều hướng Scene View](shortcuts/scene-view-navigation.md)
- [Quản lý Hierarchy](shortcuts/hierarchy-management.md)
- [Bố cục (Layout)](shortcuts/layout.md)

## Nguồn tham khảo & Các dự án mã nguồn mở

- [ozankasikci/unity-cheat-sheet](https://github.com/ozankasikci/unity-cheat-sheet) — Nền tảng gốc ban đầu của bản dịch tiếng Việt này.
- [Unity-Technologies/game-programming-patterns-demo](https://github.com/Unity-Technologies/game-programming-patterns-demo) — Mã nguồn mẫu chính thức cho e-book *Level up your code with game programming patterns*.
- [Unity-Technologies/open-project-1](https://github.com/Unity-Technologies/open-project-1) — Kiến trúc ScriptableObject Event Channels (*Chop Chop*).
- [jaayap/Unity_Best_Practices](https://github.com/jaayap/Unity_Best_Practices) — Tổ chức dự án, SOLID và quy chuẩn kỹ thuật phần mềm trong Unity.
- [Unity 6 Official Documentation](https://docs.unity3d.com/Manual/index.html) — Tài liệu chính thức Unity 6.0 – 6.4 / 6.3 LTS.
