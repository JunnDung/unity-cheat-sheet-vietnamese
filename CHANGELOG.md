# Lịch sử thay đổi (Changelog)

Mọi cập nhật quan trọng của **Unity Cheat Sheet (Tiếng Việt)** được ghi lại tại đây.

## [2.0.0] - 2026-12-01

### Tính năng & Nội dung mới (Unity 6 / 6.3 LTS)
- **Bảng chuyển đổi Unity 6 (`6.0 – 6.4 / 6.3 LTS`):** `linearVelocity`, `linearDamping`, `PhysicsMaterial`, `FindFirstObjectByType`/`FindAnyObjectByType`, `Awaitable`, `InstantiateAsync`, `ECS` Core Package & `Project Auditor`.
- **13 chuyên đề hiện đại mới trong `docs/`:**
  - `docs/unity-6/whats-new-and-migration.md`
  - `docs/ai-navigation/navmesh.md` (Unity 6 `Unity.AI.Navigation` `NavMeshSurface`, `NavMeshLink`)
  - `docs/physics/character-controller.md` (FPS/TPS kèm Coyote Time & Jump Buffer)
  - `docs/ui/ui-toolkit.md` (Runtime Data Binding `[CreateProperty]`) & `docs/ui/textmeshpro-and-canvas.md`
  - `docs/animation/animator.md` (`StringToHash`, `CrossFadeInFixedTime`, Avatar Masks)
  - `docs/scripting/addressables-and-assets.md` & `docs/scripting/save-and-load.md` (ghi nguyên tử `.tmp`/`.bak`)
  - `docs/performance/optimization-and-gc.md` & `docs/architecture/project-organization.md` (SOLID, `.asmdef`, Domain Reload)
  - `docs/design-patterns/mvp-mvvm-pattern.md` & `docs/design-patterns/service-locator-and-di.md` (VContainer)
  - `docs/practical-use-cases/cinemachine-3-camera.md` (`Unity.Cinemachine.CinemachineCamera`)
- **2 bộ mã nguồn mẫu C# chuẩn Unity 6 mới trong `Patterns/`:**
  - `Patterns/ObjectPooling/` (`UnityEngine.Pool.ObjectPool<T>` + `Awaitable`)
  - `Patterns/ScriptableObjectEvents/` (Event Channels tách rời Scene)

### Giao diện GitHub Pages & Công cụ
- Thiết kế lại hoàn toàn trang GitHub Pages theo phong cách **tài liệu kỹ thuật biên tập 3 cột** (Sidebar trái dạng accordion đóng/mở, cột đọc chính kèm Breadcrumb & thời gian đọc, cột mục lục **"Trong trang này"** bên phải có Scroll-Spy).
- Chế độ **Light Mode (giấy & mực)** và **Dark Mode (than chì trung tính)** với khối code đồng bộ màu nền, font `Be Vietnam Pro` + `JetBrains Mono`, tìm kiếm nhanh `Ctrl+K`.
- Thêm GitHub Actions deploy tự động (`.github/workflows/pages.yml`), CI kiểm tra PR (`.github/workflows/validate-docs.yml`) và script kiểm định `docs/scripts/validate-docs.mjs`.
- Bổ sung Issue Forms, PR Template và `CODE_OF_CONDUCT.md`.

### Nâng cấp & Sửa lỗi
- Nâng cấp toàn bộ tài liệu hiện có (`MonoBehaviour`, `Rigidbody`, `Vector3`, `Async/Await`, `Coroutine`, `Events`, `ScriptableObjects`, `Custom Editor`, `Audio`, `UI`, `Design Patterns`) lên API chuẩn Unity 6.
- Sửa 42 lỗi liên kết, anchor tiếng Anh bị hỏng trong `_sidebar.md` và các lỗi cú pháp C# (sai chữ hoa/thường ở `Debug.Log`, thiếu từ khóa `new` khi khởi tạo `Vector3`).

## [1.0.0] - 2026-11-29

- Bản dịch tiếng Việt đầu tiên từ `ozankasikci/unity-cheat-sheet`.
- Bổ sung `CONTRIBUTING.md` bằng tiếng Việt.
