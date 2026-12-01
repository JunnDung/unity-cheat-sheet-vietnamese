<header class="ucs-lead">
  <p class="ucs-kicker">Sổ tay kỹ thuật · Unity 6 (6.0–6.4 / 6.3 LTS) · Tiếng Việt</p>
  <h1 class="ucs-lead-title">Unity Cheat Sheet</h1>
  <p class="ucs-lead-desc">
    Tài liệu tra cứu nhanh cú pháp C#, API chuẩn Unity 6, tối ưu hiệu năng Zero-GC và các mẫu kiến trúc thực chiến cho lập trình viên làm game. Nhấn <code>Ctrl + K</code> bất cứ lúc nào để tìm nhanh.
  </p>
  <div class="ucs-lead-actions">
    <a class="ucs-btn ucs-btn-ink" href="#/unity-6/whats-new-and-migration">
      Bắt đầu: Bảng chuyển đổi Unity 6 →
    </a>
    <a class="ucs-btn ucs-btn-outline" href="#/basics/monobehaviour">
      Đọc từ cơ bản
    </a>
    <a class="ucs-btn ucs-btn-outline" href="https://github.com/JunnDung/unity-cheat-sheet-vietnamese" target="_blank" rel="noopener">
      GitHub
    </a>
  </div>
</header>

## Chọn lộ trình đọc nhanh

<div class="ucs-paths">
  <a class="ucs-path-row" href="#/unity-6/whats-new-and-migration">
    <span class="ucs-path-main">
      <span class="ucs-path-title">Nâng cấp từ Unity 2022/2023 lên Unity 6?</span>
      <span class="ucs-path-desc">Tra nhanh bảng thay thế <code>linearVelocity</code>, <code>linearDamping</code>, <code>PhysicsMaterial</code>, <code>FindAnyObjectByType</code> và <code>Awaitable</code>.</span>
    </span>
    <span class="ucs-path-meta">Unity 6.0–6.4 →</span>
  </a>

  <a class="ucs-path-row" href="#/scripting/asyncawait">
    <span class="ucs-path-main">
      <span class="ucs-path-title">Làm chủ Async/Await &amp; Awaitable</span>
      <span class="ucs-path-desc">Viết code bất đồng bộ sạch, dùng <code>destroyCancellationToken</code>, chuyển luồng và tránh rò rỉ bộ nhớ.</span>
    </span>
    <span class="ucs-path-meta">Scripting →</span>
  </a>

  <a class="ucs-path-row" href="#/performance/optimization-and-gc">
    <span class="ucs-path-main">
      <span class="ucs-path-title">Giảm giật khung hình &amp; tối ưu GC</span>
      <span class="ucs-path-desc">Áp dụng <code>TryGetComponent</code>, <code>StringToHash</code>, <code>Physics.*NonAlloc</code>, cache <code>WaitForSeconds</code> và <code>ObjectPool&lt;T&gt;</code>.</span>
    </span>
    <span class="ucs-path-meta">Zero-GC →</span>
  </a>

  <a class="ucs-path-row" href="#/architecture/project-organization">
    <span class="ucs-path-main">
      <span class="ucs-path-title">Tổ chức dự án &amp; kiến trúc dễ mở rộng</span>
      <span class="ucs-path-desc">Cấu trúc thư mục <code>_Project/</code>, Assembly Definitions (<code>.asmdef</code>), ScriptableObject Events, MVP/MVVM và DI.</span>
    </span>
    <span class="ucs-path-meta">Architecture →</span>
  </a>
</div>

## Mục lục đầy đủ

<div class="ucs-index-grid">
  <div class="ucs-index-group">
    <h3 class="ucs-index-heading">1. Cơ bản &amp; Di chuyển</h3>
    <ul class="ucs-index-list">
      <li><a href="#/unity-6/whats-new-and-migration">Unity 6 &amp; Bảng chuyển đổi API</a></li>
      <li><a href="#/basics/monobehaviour">MonoBehaviour <span class="ucs-index-sub">— vòng đời &amp; thứ tự chạy</span></a></li>
      <li><a href="#/basics/transform">Transform <span class="ucs-index-sub">— vị trí, xoay, tỉ lệ</span></a></li>
      <li><a href="#/basics/vector3">Vector3 <span class="ucs-index-sub">— Dot, Cross, chiếu mặt phẳng</span></a></li>
      <li><a href="#/basics/quaternion">Quaternion</a></li>
      <li><a href="#/basics/euler-angles">Góc Euler</a></li>
      <li><a href="#/movement-rotation/move-object">Di chuyển đối tượng</a></li>
      <li><a href="#/movement-rotation/rotate-object">Xoay đối tượng</a></li>
    </ul>
  </div>

  <div class="ucs-index-group">
    <h3 class="ucs-index-heading">2. Vật lý, Điều khiển &amp; AI</h3>
    <ul class="ucs-index-list">
      <li><a href="#/physics/rigidbody">Rigidbody <span class="ucs-index-sub">— linearVelocity &amp; damping</span></a></li>
      <li><a href="#/physics/character-controller">CharacterController <span class="ucs-index-sub">— FPS/TPS, Coyote Time</span></a></li>
      <li><a href="#/physics/collisions">Va chạm &amp; Trigger (2D &amp; 3D)</a></li>
      <li><a href="#/physics/raycast">Raycast &amp; RaycastNonAlloc</a></li>
      <li><a href="#/physics/ignore-collision">Bỏ qua va chạm</a></li>
      <li><a href="#/ai-navigation/navmesh">NavMesh &amp; AI Navigation <span class="ucs-index-sub">— Unity 6 Surface</span></a></li>
      <li><a href="#/input/new-input-system">Hệ thống Input mới (Unity 6)</a></li>
      <li><a href="#/input/keyboard">Input Legacy (Bàn phím)</a></li>
    </ul>
  </div>

  <div class="ucs-index-group">
    <h3 class="ucs-index-heading">3. Lập trình (Scripting)</h3>
    <ul class="ucs-index-list">
      <li><a href="#/scripting/asyncawait">Async/Await &amp; Unity 6 Awaitable</a></li>
      <li><a href="#/scripting/coroutines">Coroutine &amp; tối ưu GC</a></li>
      <li><a href="#/scripting/event-systems">Hệ thống sự kiện (UnityEvent &amp; Action)</a></li>
      <li><a href="#/scripting/scriptable-objects">ScriptableObjects &amp; Event Channels</a></li>
      <li><a href="#/scripting/addressables-and-assets">Quản lý Asset &amp; Addressables</a></li>
      <li><a href="#/scripting/save-and-load">Lưu &amp; Tải dữ liệu (Save/Load)</a></li>
      <li><a href="#/scripting/custom-editor-scripts">Custom Editor &amp; Inspector Attributes</a></li>
    </ul>
  </div>

  <div class="ucs-index-group">
    <h3 class="ucs-index-heading">4. Giao diện, Hoạt ảnh &amp; Âm thanh</h3>
    <ul class="ucs-index-list">
      <li><a href="#/ui/ui-toolkit">UI Toolkit &amp; Runtime Data Binding</a></li>
      <li><a href="#/ui/textmeshpro-and-canvas">TextMeshPro &amp; Tối ưu Canvas</a></li>
      <li><a href="#/ui/button">Button (uGUI)</a></li>
      <li><a href="#/ui/slider">Slider (uGUI)</a></li>
      <li><a href="#/animation/animator">Animation &amp; Animator Controller</a></li>
      <li><a href="#/audio/basic-audio-play">Audio, Mixer &amp; AudioRandomContainer</a></li>
    </ul>
  </div>

  <div class="ucs-index-group">
    <h3 class="ucs-index-heading">5. Hiệu năng, Kiến trúc &amp; Patterns</h3>
    <ul class="ucs-index-list">
      <li><a href="#/performance/optimization-and-gc">Tối ưu Hiệu năng &amp; Giảm GC</a></li>
      <li><a href="#/architecture/project-organization">Tổ chức Dự án, SOLID &amp; .asmdef</a></li>
      <li><a href="#/design-patterns/object-pooling-pattern">Object Pooling (UnityEngine.Pool)</a></li>
      <li><a href="#/design-patterns/observer-pattern">Observer Pattern</a></li>
      <li><a href="#/design-patterns/mvp-mvvm-pattern">MVP / MVVM Pattern</a></li>
      <li><a href="#/design-patterns/service-locator-and-di">Service Locator &amp; Dependency Injection</a></li>
      <li><a href="#/design-patterns/singleton">Singleton</a></li>
      <li><a href="#/design-patterns/command-pattern">Command (Undo/Redo)</a></li>
      <li><a href="#/design-patterns/state-pattern">State Pattern</a></li>
      <li><a href="#/design-patterns/strategy-pattern">Strategy Pattern</a></li>
      <li><a href="#/design-patterns/factory-pattern">Factory Pattern</a></li>
      <li><a href="#/design-patterns/chain-of-responsibility-pattern">Chain of Responsibility</a></li>
    </ul>
  </div>

  <div class="ucs-index-group">
    <h3 class="ucs-index-heading">6. Ứng dụng thực tế &amp; Phím tắt</h3>
    <ul class="ucs-index-list">
      <li><a href="#/practical-use-cases/cinemachine-3-camera">Cinemachine 3 Camera (Unity 6)</a></li>
      <li><a href="#/practical-use-cases/camera-follow-orbit">Camera theo dõi &amp; xoay quanh</a></li>
      <li><a href="#/practical-use-cases/check-if-object-is-on-the-ground">Kiểm tra Ground Check</a></li>
      <li><a href="#/practical-use-cases/get-the-transform-of-a-body-bone">Lấy Transform xương nhân vật</a></li>
      <li><a href="#/practical-use-cases/make-object-look-at-the-camera">Billboard (nhìn về camera)</a></li>
      <li><a href="#/practical-use-cases/fade-ui-element">Fade phần tử UI</a></li>
      <li><a href="#/practical-use-cases/load-next-scene">Tải scene tiếp theo</a></li>
      <li><a href="#/shortcuts/scene-view-editing">Phím tắt: Chỉnh sửa Scene View</a></li>
      <li><a href="#/shortcuts/scene-view-navigation">Phím tắt: Điều hướng Scene View</a></li>
      <li><a href="#/shortcuts/hierarchy-management">Phím tắt: Quản lý Hierarchy</a></li>
      <li><a href="#/shortcuts/layout">Phím tắt: Bố cục (Layout)</a></li>
    </ul>
  </div>
</div>

## Nguồn tham khảo

- [ozankasikci/unity-cheat-sheet](https://github.com/ozankasikci/unity-cheat-sheet) — Nền tảng gốc của bản dịch tiếng Việt.
- [Unity-Technologies/game-programming-patterns-demo](https://github.com/Unity-Technologies/game-programming-patterns-demo) — Mã nguồn mẫu chính thức *Level up your code with game programming patterns*.
- [Unity-Technologies/open-project-1](https://github.com/Unity-Technologies/open-project-1) — Kiến trúc ScriptableObject Event Channels (*Chop Chop*).
- [jaayap/Unity_Best_Practices](https://github.com/jaayap/Unity_Best_Practices) — Tổ chức dự án, SOLID và quy chuẩn kỹ thuật Unity.
- [Unity 6 Official Documentation](https://docs.unity3d.com/Manual/index.html) — Tài liệu chính thức Unity 6.0 – 6.4 / 6.3 LTS.
