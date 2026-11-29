<section class="ucs-hero" aria-label="Giới thiệu Unity Cheat Sheet">
  <div class="ucs-hero-eyebrow">
    <span class="ucs-hero-dot" aria-hidden="true"></span>
    Unity 6 (6.0–6.4 / 6.3 LTS) · C#
  </div>
  <h1 class="ucs-hero-title">
    Tra cứu nhanh <span class="ucs-gradient-text">Unity 6 &amp; C#</span><br>chuẩn thực tế cho Game Dev
  </h1>
  <p class="ucs-hero-desc">
    Cẩm nang mã nguồn mở bằng tiếng Việt tổng hợp API chuẩn Unity 6, <code>Awaitable</code>, <code>UI Toolkit</code>, tối ưu hiệu năng Zero-GC, kiến trúc dự án sạch và các Design Patterns thực chiến.
  </p>
  <div class="ucs-hero-actions">
    <a class="ucs-btn ucs-btn-primary" href="#/unity-6/whats-new-and-migration">
      Bắt đầu với Unity 6
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
    </a>
    <a class="ucs-btn ucs-btn-secondary" href="#/design-patterns/object-pooling-pattern">
      Khám phá Design Patterns
    </a>
    <a class="ucs-btn ucs-btn-secondary" href="https://github.com/JunnDung/unity-cheat-sheet-vietnamese" target="_blank" rel="noopener">
      Mã nguồn GitHub
    </a>
  </div>
  <div class="ucs-stats-row">
    <div class="ucs-stat">
      <span class="ucs-stat-value">55+</span>
      <span class="ucs-stat-label">Bài hướng dẫn tiếng Việt</span>
    </div>
    <div class="ucs-stat">
      <span class="ucs-stat-value">29</span>
      <span class="ucs-stat-label">Script C# mẫu hoàn chỉnh</span>
    </div>
    <div class="ucs-stat">
      <span class="ucs-stat-value">Unity 6.3</span>
      <span class="ucs-stat-label">Cập nhật đến 6.4 / LTS</span>
    </div>
    <div class="ucs-stat">
      <span class="ucs-stat-value">Ctrl + K</span>
      <span class="ucs-stat-label">Tìm nhanh toàn bộ tài liệu</span>
    </div>
  </div>
</section>

## Chuyên đề nổi bật (Unity 6 &amp; Thực hành hiện đại)

<div class="ucs-bento">
  <a class="ucs-card" href="#/unity-6/whats-new-and-migration">
    <div class="ucs-card-head">
      <span class="ucs-card-icon" aria-hidden="true">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/></svg>
      </span>
      <span class="ucs-card-tag">Unity 6.0 – 6.4</span>
    </div>
    <h3 class="ucs-card-title">Bảng chuyển đổi API Unity 6</h3>
    <p class="ucs-card-desc">Tra cứu nhanh <code>linearVelocity</code>, <code>linearDamping</code>, <code>PhysicsMaterial</code>, <code>FindFirstObjectByType</code>, <code>InstantiateAsync</code> và điểm nhấn 6.3 LTS / 6.4.</p>
  </a>

  <a class="ucs-card" href="#/scripting/asyncawait">
    <div class="ucs-card-head">
      <span class="ucs-card-icon" aria-hidden="true">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
      </span>
      <span class="ucs-card-tag">Async &amp; Threading</span>
    </div>
    <h3 class="ucs-card-title">Unity 6 Awaitable &amp; Async/Await</h3>
    <p class="ucs-card-desc">Lập trình bất đồng bộ chính chủ Unity 6 với <code>destroyCancellationToken</code>, chuyển Background/Main Thread và bảng so sánh với Coroutine/UniTask.</p>
  </a>

  <a class="ucs-card" href="#/ui/ui-toolkit">
    <div class="ucs-card-head">
      <span class="ucs-card-icon" aria-hidden="true">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/></svg>
      </span>
      <span class="ucs-card-tag">UI Toolkit</span>
    </div>
    <h3 class="ucs-card-title">UI Toolkit &amp; Runtime Data Binding</h3>
    <p class="ucs-card-desc">Dựng giao diện hiện đại bằng UXML/USS và đồng bộ dữ liệu hai chiều trực tiếp với <code>[CreateProperty]</code> và <code>root.dataSource</code>.</p>
  </a>

  <a class="ucs-card" href="#/performance/optimization-and-gc">
    <div class="ucs-card-head">
      <span class="ucs-card-icon" aria-hidden="true">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 14l4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/></svg>
      </span>
      <span class="ucs-card-tag">Zero-GC</span>
    </div>
    <h3 class="ucs-card-title">Tối ưu Hiệu năng &amp; Giảm GC</h3>
    <p class="ucs-card-desc">Bộ quy tắc thực chiến: <code>TryGetComponent</code>, <code>StringToHash</code>, <code>Physics.*NonAlloc</code>, cache <code>WaitForSeconds</code>, Profiler &amp; Project Auditor.</p>
  </a>

  <a class="ucs-card" href="#/architecture/project-organization">
    <div class="ucs-card-head">
      <span class="ucs-card-icon" aria-hidden="true">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 2 9 4.9v9.8L12 22l-9-5.3V6.9Z"/><path d="M12 22V12"/><path d="m21 6.9-9 5.1-9-5.1"/></svg>
      </span>
      <span class="ucs-card-tag">Clean Architecture</span>
    </div>
    <h3 class="ucs-card-title">Tổ chức Dự án, SOLID &amp; .asmdef</h3>
    <p class="ucs-card-desc">Cấu trúc thư mục <code>_Project/</code>, quy ước đặt tên C#, tăng tốc compile bằng Assembly Definitions và an toàn khi tắt Domain Reload.</p>
  </a>

  <a class="ucs-card" href="#/design-patterns/object-pooling-pattern">
    <div class="ucs-card-head">
      <span class="ucs-card-icon" aria-hidden="true">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/></svg>
      </span>
      <span class="ucs-card-tag">Design Patterns</span>
    </div>
    <h3 class="ucs-card-title">Mẫu thiết kế &amp; Mã nguồn C# mẫu</h3>
    <p class="ucs-card-desc"><code>UnityEngine.Pool.ObjectPool&lt;T&gt;</code>, ScriptableObject Event Channels, MVP/MVVM, Service Locator/DI (VContainer), Command Undo/Redo, State &amp; Strategy.</p>
  </a>
</div>

## Xem nhanh cú pháp Unity 6 hiện đại

```csharp
using UnityEngine;

public class Unity6QuickLook : MonoBehaviour
{
    private Rigidbody rb;

    private void Awake()
    {
        TryGetComponent(out rb);
    }

    private async void Start()
    {
        // Chờ an toàn theo vòng đời GameObject với Unity 6 Awaitable
        await Awaitable.WaitForSecondsAsync(1f, destroyCancellationToken);
        rb.linearVelocity = transform.forward * 8f; // Thay cho rb.velocity (Unity < 6)
    }
}
```

## Khám phá theo danh mục

<div class="ucs-dir-grid">
  <div class="ucs-dir-box">
    <h3 class="ucs-dir-title">Cơ bản &amp; Di chuyển</h3>
    <ul class="ucs-dir-list">
      <li><a href="#/basics/monobehaviour">MonoBehaviour &amp; Vòng đời</a></li>
      <li><a href="#/basics/transform">Transform</a></li>
      <li><a href="#/basics/vector3">Vector3 &amp; Toán học 3D</a></li>
      <li><a href="#/basics/quaternion">Quaternion</a></li>
      <li><a href="#/basics/euler-angles">Góc Euler</a></li>
      <li><a href="#/movement-rotation/move-object">Di chuyển đối tượng</a></li>
      <li><a href="#/movement-rotation/rotate-object">Xoay đối tượng</a></li>
    </ul>
  </div>

  <div class="ucs-dir-box">
    <h3 class="ucs-dir-title">Vật lý &amp; Đầu vào (Input)</h3>
    <ul class="ucs-dir-list">
      <li><a href="#/physics/rigidbody">Rigidbody (linearVelocity / Damping)</a></li>
      <li><a href="#/physics/collisions">Va chạm &amp; Trigger (2D &amp; 3D)</a></li>
      <li><a href="#/physics/raycast">Raycast &amp; RaycastNonAlloc</a></li>
      <li><a href="#/physics/ignore-collision">Bỏ qua va chạm</a></li>
      <li><a href="#/input/new-input-system">Hệ thống Input mới (Unity 6)</a></li>
      <li class="ucs-dir-inline"><a href="#/input/keyboard">Bàn phím (Legacy)</a><a href="#/input/mouse">Chuột</a><a href="#/input/touch">Cảm ứng</a></li>
    </ul>
  </div>

  <div class="ucs-dir-box">
    <h3 class="ucs-dir-title">Giao diện, Hoạt ảnh &amp; Âm thanh</h3>
    <ul class="ucs-dir-list">
      <li><a href="#/ui/ui-toolkit">UI Toolkit &amp; Runtime Data Binding</a></li>
      <li><a href="#/ui/textmeshpro-and-canvas">TextMeshPro &amp; Tối ưu Canvas</a></li>
      <li><a href="#/ui/button">Button (uGUI)</a></li>
      <li><a href="#/ui/slider">Slider (uGUI)</a></li>
      <li><a href="#/animation/animator">Animation &amp; Animator Controller</a></li>
      <li><a href="#/audio/basic-audio-play">Audio, Mixer &amp; AudioRandomContainer</a></li>
    </ul>
  </div>

  <div class="ucs-dir-box">
    <h3 class="ucs-dir-title">Lập trình nâng cao (Scripting)</h3>
    <ul class="ucs-dir-list">
      <li><a href="#/scripting/asyncawait">Async/Await &amp; Unity 6 Awaitable</a></li>
      <li><a href="#/scripting/coroutines">Coroutine (Tối ưu GC)</a></li>
      <li><a href="#/scripting/event-systems">Hệ thống sự kiện (UnityEvent &amp; Action)</a></li>
      <li><a href="#/scripting/scriptable-objects">ScriptableObjects &amp; Event Channels</a></li>
      <li><a href="#/scripting/addressables-and-assets">Quản lý Asset &amp; Addressables</a></li>
      <li><a href="#/scripting/save-and-load">Lưu &amp; Tải dữ liệu (Save/Load)</a></li>
      <li><a href="#/scripting/custom-editor-scripts">Custom Editor &amp; Inspector Attributes</a></li>
    </ul>
  </div>

  <div class="ucs-dir-box">
    <h3 class="ucs-dir-title">Mẫu thiết kế (Design Patterns)</h3>
    <ul class="ucs-dir-list">
      <li><a href="#/design-patterns/singleton">Singleton</a></li>
      <li><a href="#/design-patterns/service-locator-and-di">Service Locator &amp; Dependency Injection</a></li>
      <li><a href="#/design-patterns/object-pooling-pattern">Object Pooling (UnityEngine.Pool)</a></li>
      <li><a href="#/design-patterns/observer-pattern">Observer Pattern</a></li>
      <li><a href="#/design-patterns/mvp-mvvm-pattern">MVP / MVVM Pattern</a></li>
      <li><a href="#/design-patterns/factory-pattern">Factory Pattern</a></li>
      <li><a href="#/design-patterns/command-pattern">Command Pattern (Undo/Redo)</a></li>
      <li class="ucs-dir-inline"><a href="#/design-patterns/state-pattern">State</a><a href="#/design-patterns/strategy-pattern">Strategy</a><a href="#/design-patterns/chain-of-responsibility-pattern">Chain of Responsibility</a></li>
    </ul>
  </div>

  <div class="ucs-dir-box">
    <h3 class="ucs-dir-title">Ứng dụng thực tế &amp; Phím tắt</h3>
    <ul class="ucs-dir-list">
      <li><a href="#/practical-use-cases/cinemachine-3-camera">Cinemachine 3 Camera (Unity 6)</a></li>
      <li><a href="#/practical-use-cases/camera-follow-orbit">Camera theo dõi &amp; xoay quanh</a></li>
      <li><a href="#/practical-use-cases/check-if-object-is-on-the-ground">Kiểm tra Ground Check</a></li>
      <li><a href="#/practical-use-cases/make-object-look-at-the-camera">Billboard (nhìn về camera)</a></li>
      <li><a href="#/practical-use-cases/fade-ui-element">Fade phần tử UI</a></li>
      <li class="ucs-dir-inline"><a href="#/practical-use-cases/load-next-scene">Tải scene tiếp theo</a><a href="#/practical-use-cases/get-the-transform-of-a-body-bone">Lấy xương Body</a></li>
      <li class="ucs-dir-inline"><a href="#/shortcuts/scene-view-editing">Scene Edit</a><a href="#/shortcuts/scene-view-navigation">Navigation</a><a href="#/shortcuts/hierarchy-management">Hierarchy</a><a href="#/shortcuts/layout">Layout</a></li>
    </ul>
  </div>
</div>

## Nguồn tham khảo &amp; Cộng đồng mã nguồn mở

- [ozankasikci/unity-cheat-sheet](https://github.com/ozankasikci/unity-cheat-sheet) — Nền tảng gốc ban đầu của bản dịch tiếng Việt này.
- [Unity-Technologies/game-programming-patterns-demo](https://github.com/Unity-Technologies/game-programming-patterns-demo) — Mã nguồn mẫu chính thức *Level up your code with game programming patterns*.
- [Unity-Technologies/open-project-1](https://github.com/Unity-Technologies/open-project-1) — Kiến trúc ScriptableObject Event Channels (*Chop Chop*).
- [jaayap/Unity_Best_Practices](https://github.com/jaayap/Unity_Best_Practices) — Tổ chức dự án, SOLID và chuẩn kỹ thuật phần mềm cho Unity.
- [Unity 6 Official Documentation](https://docs.unity3d.com/Manual/index.html) — Tài liệu kỹ thuật chính thức Unity 6.0 – 6.4 / 6.3 LTS.
