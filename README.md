# Unity Cheat Sheet (Tiếng Việt) — Chuẩn Unity 6 & C#

[![GitHub Pages](https://github.com/JunnDung/unity-cheat-sheet-vietnamese/actions/workflows/pages.yml/badge.svg)](https://junndung.github.io/unity-cheat-sheet-vietnamese/)
[![Validate Docs](https://github.com/JunnDung/unity-cheat-sheet-vietnamese/actions/workflows/validate-docs.yml/badge.svg)](https://github.com/JunnDung/unity-cheat-sheet-vietnamese/actions/workflows/validate-docs.yml)
[![Unity 6](https://img.shields.io/badge/Unity-6.0--6.4%20%7C%206.3%20LTS-171717?style=flat)](docs/unity-6/whats-new-and-migration.md)
[![Latest Release](https://img.shields.io/github/v/release/JunnDung/unity-cheat-sheet-vietnamese?style=flat&color=1d4ed8)](https://github.com/JunnDung/unity-cheat-sheet-vietnamese/releases)
[![Language](https://img.shields.io/badge/Ng%C3%B4n%20ng%E1%BB%AF-Ti%E1%BA%BFng%20Vi%E1%BB%87t-3f3f46?style=flat)](https://junndung.github.io/unity-cheat-sheet-vietnamese/)

> **Đọc bản Web (GitHub Pages — Light/Dark Mode, Tìm kiếm `Ctrl+K`, Mục lục 3 cột):** [junndung.github.io/unity-cheat-sheet-vietnamese](https://junndung.github.io/unity-cheat-sheet-vietnamese/)  
> **Liên kết nhanh:** [Bảng chuyển đổi Unity 6](docs/unity-6/whats-new-and-migration.md) · [Mã nguồn mẫu Patterns](Patterns/ObjectPooling/README.md) · [Đóng góp](CONTRIBUTING.md) · [Changelog](CHANGELOG.md)  
> *Khởi nguồn từ bản dịch tiếng Việt của [ozankasikci/unity-cheat-sheet](https://github.com/ozankasikci/unity-cheat-sheet), mở rộng theo chuẩn **Unity 6 (6.0–6.4 / 6.3 LTS)** và các dự án mã nguồn mở tiêu biểu.*

---

## Mục lục

- [Unity 6: Bảng chuyển đổi API nhanh](#unity-6-bảng-chuyển-đổi-api-nhanh)
- [Cơ bản](#cơ-bản)
  - [MonoBehaviour](#monobehaviour)
  - [Transform](#transform)
  - [Vector3](#vector3)
  - [Quaternion](#quaternion)
  - [Góc Euler (Euler Angles)](#góc-euler-euler-angles)
- [Di chuyển & Xoay](#di-chuyển--xoay)
  - [Di chuyển đối tượng](#di-chuyển-đối-tượng)
  - [Xoay đối tượng](#xoay-đối-tượng)
- [Vật lý (Physics)](#vật-lý-physics)
  - [Rigidbody (Unity 6)](#rigidbody-unity-6)
  - [CharacterController (FPS/TPS)](#charactercontroller-fpstps)
  - [Raycast](#raycast)
  - [Va chạm & Kích hoạt (Collisions & Triggers)](#va-chạm--kích-hoạt-collisions--triggers)
  - [Bỏ qua va chạm (Ignore Collision)](#bỏ-qua-va-chạm-ignore-collision)
- [AI & Điều hướng (NavMesh)](#ai--điều-hướng-navmesh)
- [Đầu vào (Input)](#đầu-vào-input)
  - [Hệ thống Input mới (Unity 6)](#hệ-thống-input-mới-unity-6)
  - [Legacy Input (Bàn phím, Chuột, Cảm ứng)](#legacy-input-bàn-phím-chuột-cảm-ứng)
- [Giao diện người dùng (UI)](#giao-diện-người-dùng-ui)
  - [UI Toolkit & Runtime Data Binding (Unity 6)](#ui-toolkit--runtime-data-binding-unity-6)
  - [uGUI: Button, Slider & TextMeshPro](#ugui-button-slider--textmeshpro)
- [Hoạt ảnh & Âm thanh](#hoạt-ảnh--âm-thanh)
  - [Animation & Animator.StringToHash](#animation--animatorstringtohash)
  - [Audio, Mixer & AudioRandomContainer (Unity 6)](#audio-mixer--audiorandomcontainer-unity-6)
- [Lập trình (Scripting)](#lập-trình-scripting)
  - [Async/Await & Unity 6 Awaitable](#asyncawait--unity-6-awaitable)
  - [Coroutine (Tối ưu GC)](#coroutine-tối-ưu-gc)
  - [Hệ thống sự kiện (Event Systems)](#hệ-thống-sự-kiện-event-systems)
  - [ScriptableObjects & Event Channels](#scriptableobjects--event-channels)
  - [Quản lý Asset (Addressables) & Save/Load](#quản-lý-asset-addressables--saveload)
  - [Custom Editor & Inspector Attributes](#custom-editor--inspector-attributes)
- [Hiệu năng & Kiến trúc](#hiệu-năng--kiến-trúc)
  - [Tối ưu Hiệu năng & Giảm GC](#tối-ưu-hiệu-năng--giảm-gc)
  - [Tổ chức Dự án, SOLID & Best Practices](#tổ-chức-dự-án-solid--best-practices)
- [Các mẫu thiết kế (Design Patterns)](#các-mẫu-thiết-kế-design-patterns)
  - [Singleton](#singleton)
  - [Service Locator & Dependency Injection](#service-locator--dependency-injection)
  - [Object Pooling (`UnityEngine.Pool`)](#object-pooling-unityenginepool)
  - [Observer Pattern](#observer-pattern)
  - [MVP / MVVM Pattern](#mvp--mvvm-pattern)
  - [Factory Pattern](#factory-pattern)
  - [Command Pattern (Undo/Redo)](#command-pattern-undoredo)
  - [State Pattern](#state-pattern)
  - [Strategy Pattern](#strategy-pattern)
  - [Chain of Responsibility Pattern](#chain-of-responsibility-pattern)
- [Ứng dụng thực tế (Practical Use Cases)](#ứng-dụng-thực-tế-practical-use-cases)
  - [Cinemachine 3 Camera (Unity 6)](#cinemachine-3-camera-unity-6)
  - [Kiểm tra đối tượng có ở trên mặt đất không](#kiểm-tra-đối-tượng-có-ở-trên-mặt-đất-không)
  - [Lấy transform của một Bone trên cơ thể](#lấy-transform-của-một-bone-trên-cơ-thể)
  - [Làm cho đối tượng hướng về camera](#làm-cho-đối-tượng-hướng-về-camera)
  - [Camera theo dõi & xoay quanh (Custom Script)](#camera-theo-dõi--xoay-quanh-custom-script)
  - [Làm mờ phần tử UI (Fade UI element)](#làm-mờ-phần-tử-ui-fade-ui-element)
  - [Tải scene tiếp theo](#tải-scene-tiếp-theo)
- [Phím tắt Editor (Shortcuts)](#phím-tắt-editor-shortcuts)
- [Nguồn tham khảo & Dự án mã nguồn mở](#nguồn-tham-khảo--dự-án-mã-nguồn-mở)

---

## Unity 6: Bảng chuyển đổi API nhanh

> Xem hướng dẫn đầy đủ về Unity 6.0 – 6.4 / 6.3 LTS tại [docs/unity-6/whats-new-and-migration.md](docs/unity-6/whats-new-and-migration.md).

| API cũ (Unity < 6) | API chuẩn Unity 6+ | Ghi chú |
| --- | --- | --- |
| `rb.velocity` | **`rb.linearVelocity`** | Áp dụng cho cả `Rigidbody` & `Rigidbody2D`. |
| `rb.drag` / `rb.angularDrag` | **`rb.linearDamping` / `rb.angularDamping`** | Đổi tên chuẩn hóa lực cản. |
| `PhysicMaterial` | **`PhysicsMaterial`** | Sửa thiếu chữ `s`, đồng nhất với `PhysicsMaterial2D`. |
| `FindObjectOfType<T>()` | **`FindFirstObjectByType<T>()`** / **`FindAnyObjectByType<T>()`** | `FindAnyObjectByType<T>()` nhanh nhất. |
| `Coroutine` / `Task.Delay` | **`Awaitable`** (`WaitForSecondsAsync`, `NextFrameAsync`,...) | Tích hợp sẵn, ít GC, dùng kèm `destroyCancellationToken`. |
| `Instantiate` số lượng lớn | **`Object.InstantiateAsync<T>()`** | Trải đều quá trình khởi tạo qua nhiều frame. |
| `CinemachineVirtualCamera` | **`CinemachineCamera`** (`using Unity.Cinemachine;`) | Cinemachine 3 tách Body/Aim thành component riêng. |
| `AudioClip` mảng random tự code | **`AudioRandomContainer`** + **`AudioSource.resource`** | Kế thừa từ `AudioResource`. |
| `VisualElement.transform` | **`element.style.translate` / `rotate` / `scale`** | Chuẩn UI Toolkit từ Unity 6.2+. |

---

## Cơ bản

### [MonoBehaviour](https://docs.unity3d.com/ScriptReference/MonoBehaviour.html)
> Chi tiết vòng đời & thực hành tốt: [docs/basics/monobehaviour.md](docs/basics/monobehaviour.md) · [Sơ đồ vòng đời chính thức](https://docs.unity3d.com/uploads/Main/monobehaviour_flowchart.svg)

```csharp
// MonoBehaviour là lớp cơ sở mà mọi script gắn lên GameObject trong Unity đều kế thừa.
Awake()       // Gọi một lần khi script được tải (kể cả khi script bị disable) - cache GetComponent ở đây
OnEnable()    // Gọi mỗi khi component/GameObject được bật - đăng ký sự kiện (+=) ở đây
Start()       // Gọi một lần trước frame đầu tiên, sau toàn bộ Awake()
Update()      // Gọi mỗi frame - đọc input, logic thông thường
FixedUpdate() // Gọi theo bước thời gian cố định - dùng cho vật lý (Rigidbody)
LateUpdate()  // Gọi sau toàn bộ Update() mỗi frame - dùng cho camera theo dõi
OnDisable()   // Gọi khi bị tắt - hủy đăng ký sự kiện (-=) ở đây
OnDestroy()   // Gọi khi bị hủy - tự động kích hoạt destroyCancellationToken (Unity 6)
```

### [Transform](https://docs.unity3d.com/ScriptReference/Transform.html)
> Chi tiết: [docs/basics/transform.md](docs/basics/transform.md)

```csharp
// Position: tọa độ trong không gian thế giới hoặc cục bộ
transform.position = new Vector3(0, 2, 0);
transform.localPosition = Vector3.zero;

// Rotation: Quaternion hoặc góc Euler (độ)
transform.rotation = Quaternion.identity;
transform.eulerAngles = new Vector3(0, 90, 0);
transform.localRotation = Quaternion.identity;

// Đặt cả Position và Rotation trong 1 lần gọi (nhanh hơn gán riêng từng cái)
transform.SetPositionAndRotation(new Vector3(0, 2, 0), Quaternion.identity);

// Scale & Quan hệ cha - con
transform.localScale = Vector3.one;
transform.SetParent(anotherObject.transform, worldPositionStays: true);
transform.SetParent(null); // Bỏ cha (thành root)
```

### [Vector3](https://docs.unity3d.com/ScriptReference/Vector3.html)
> Chi tiết Dot/Cross product, chiếu mặt phẳng: [docs/basics/vector3.md](docs/basics/vector3.md)

```csharp
Vector3 pos = new Vector3(1f, 2f, 3f);
Vector3 dir = (target.position - transform.position).normalized;

// Dùng sqrMagnitude thay vì Vector3.Distance khi chỉ cần so sánh khoảng cách (tránh căn bậc hai)
bool isWithinRange = (target.position - transform.position).sqrMagnitude <= range * range;
```

### [Quaternion](https://docs.unity3d.com/ScriptReference/Quaternion.html)
> Chi tiết: [docs/basics/quaternion.md](docs/basics/quaternion.md)

```csharp
// Unity lưu trữ mọi phép xoay nội bộ dưới dạng Quaternion (không bị gimbal lock).
Quaternion rotation = Quaternion.Euler(0f, 30f, 0f);
transform.rotation = Quaternion.Slerp(transform.rotation, targetRotation, Time.deltaTime * 5f);
```

### Góc Euler (Euler Angles)
> Chi tiết: [docs/basics/euler-angles.md](docs/basics/euler-angles.md)

```csharp
// Tạo Quaternion từ góc độ (X, Y, Z)
Quaternion rotation = Quaternion.Euler(30f, 10f, 0f);

// Đọc lại góc Euler từ Quaternion
Vector3 eulerAngles = transform.rotation.eulerAngles;
```

---

## Di chuyển & Xoay

### Di chuyển đối tượng
> Chi tiết: [docs/movement-rotation/move-object.md](docs/movement-rotation/move-object.md)

```csharp
// 1. Transform.Translate() - Dịch chuyển theo không gian cục bộ (mặc định Space.Self)
transform.Translate(Vector3.forward * (moveSpeed * Time.deltaTime));

// 2. Vector3.MoveTowards() - Di chuyển tốc độ không đổi về phía đích
transform.position = Vector3.MoveTowards(transform.position, targetPos, moveSpeed * Time.deltaTime);

// 3. Vector3.Lerp() - Nội suy tuyến tính giữa hai điểm (t trong [0, 1])
transform.position = Vector3.Lerp(startPos, endPos, t);

// 4. Vector3.SmoothDamp() - Làm mượt kiểu lò xo giảm chấn (tốt nhất cho camera follow)
transform.position = Vector3.SmoothDamp(transform.position, targetPos, ref smoothVelocity, smoothTime);
```

### Xoay đối tượng
> Chi tiết: [docs/movement-rotation/rotate-object.md](docs/movement-rotation/rotate-object.md)

```csharp
// Đặt trực tiếp bằng góc Euler (lưu ý phải có từ khóa 'new')
transform.eulerAngles = new Vector3(0f, 90f, 0f);

// Xoay cộng dồn mỗi frame
transform.Rotate(0f, 90f * Time.deltaTime, 0f, Space.Self);

// Xoay quanh một điểm trong không gian thế giới
transform.RotateAround(target.position, Vector3.up, 20f * Time.deltaTime);

// Hướng trục forward (+Z) về phía mục tiêu
transform.LookAt(target, Vector3.up);

// Tạo Quaternion nhìn theo một vector hướng
Vector3 direction = target.position - transform.position;
if (direction.sqrMagnitude > 0.0001f)
{
    transform.rotation = Quaternion.LookRotation(direction);
}

// Xoay từ hướng này sang hướng khác
transform.rotation = Quaternion.FromToRotation(Vector3.up, hit.normal);

// Trích xuất góc và trục xoay
transform.rotation.ToAngleAxis(out float angle, out Vector3 axis);
```

---

## Vật lý (Physics)

### Rigidbody (Unity 6)
> Hướng dẫn đầy đủ về Dynamic/Kinematic, Damping, `PhysicsMaterial` và Profiling: [docs/physics/rigidbody.md](docs/physics/rigidbody.md)

```csharp
// Luôn thao tác vật lý trong FixedUpdate()
private void FixedUpdate()
{
    // Unity 6+: dùng linearVelocity & linearDamping (Unity < 6 dùng velocity & drag)
    rb.linearVelocity = new Vector3(moveInput.x * speed, rb.linearVelocity.y, moveInput.y * speed);

    // Đẩy tức thì (nhảy, vụ nổ)
    if (jumpRequested)
    {
        rb.AddForce(Vector3.up * jumpImpulse, ForceMode.Impulse);
        jumpRequested = false;
    }
}
```

### CharacterController (FPS/TPS)
> Hướng dẫn đầy đủ kèm **Coyote Time**, **Jump Buffer** và so sánh với `Rigidbody`: [docs/physics/character-controller.md](docs/physics/character-controller.md)

```csharp
// Luôn gộp di chuyển ngang + trọng lực vào 1 lần gọi Move() duy nhất mỗi frame
Vector3 motion = (horizontalMove + Vector3.up * verticalVelocity) * Time.deltaTime;
controller.Move(motion);
```

### Raycast
> Chi tiết LayerMask, `RaycastNonAlloc`, SphereCast & Physics2D: [docs/physics/raycast.md](docs/physics/raycast.md)

```csharp
// Loại trừ layer 8 bằng toán tử đảo bit (~)
int layerMask = ~(1 << 8);

if (Physics.Raycast(transform.position, transform.forward, out RaycastHit hit, 50f, layerMask))
{
    Debug.DrawRay(transform.position, transform.forward * hit.distance, Color.yellow);
    Debug.Log($"Chạm {hit.collider.name} tại {hit.point}");
}
```

### Va chạm & Kích hoạt (Collisions & Triggers)
> Hướng dẫn đầy đủ kèm ma trận va chạm & sự kiện 2D: [docs/physics/collisions.md](docs/physics/collisions.md)

```csharp
// Va chạm vật lý (yêu cầu cả 2 có Collider và ít nhất 1 có Rigidbody)
private void OnCollisionEnter(Collision collision)
{
    ContactPoint contact = collision.GetContact(0);
    Debug.Log($"Va chạm với {collision.gameObject.name} tại {contact.point}");
}

// Trigger (không đẩy vật lý; ít nhất 1 Collider tick "Is Trigger")
private void OnTriggerEnter(Collider other)
{
    if (other.CompareTag("Player"))
    {
        Destroy(gameObject);
    }
}

// Tương đương 2D: OnCollisionEnter2D(Collision2D) / OnTriggerEnter2D(Collider2D)
```

### Bỏ qua va chạm (Ignore Collision)
> Chi tiết `Physics.IgnoreLayerCollision` & 2D: [docs/physics/ignore-collision.md](docs/physics/ignore-collision.md)

```csharp
Physics.IgnoreCollision(bulletCollider, ownerCollider, ignore: true);
```

---

## AI & Điều hướng (NavMesh)
> Hướng dẫn đầy đủ Unity 6 `NavMeshSurface`, `NavMeshAgent`, `NavMesh.SamplePosition` & `NavMeshLink`: [docs/ai-navigation/navmesh.md](docs/ai-navigation/navmesh.md)

```csharp
using Unity.AI.Navigation;
using UnityEngine.AI;

// Rebuild NavMesh lúc runtime (Unity 6 AI Navigation 2.0+)
navMeshSurface.BuildNavMesh();

// Đặt mục tiêu định kỳ (không gọi SetDestination mỗi frame cho hàng chục AI!)
agent.SetDestination(target.position);
```

---

## Đầu vào (Input)

### Hệ thống Input mới (Unity 6)
> Hướng dẫn đầy đủ (Input Actions, Rebinding runtime, Gamepad, Touch): [docs/input/new-input-system.md](docs/input/new-input-system.md)

```csharp
using UnityEngine;
using UnityEngine.InputSystem;

public class PlayerInputExample : MonoBehaviour
{
    [SerializeField] private InputActionReference moveAction;
    [SerializeField] private InputActionReference jumpAction;

    private void OnEnable()
    {
        moveAction.action.Enable();
        jumpAction.action.Enable();
        jumpAction.action.performed += OnJump;
    }

    private void OnDisable()
    {
        jumpAction.action.performed -= OnJump;
        moveAction.action.Disable();
        jumpAction.action.Disable();
    }

    private void Update()
    {
        Vector2 move = moveAction.action.ReadValue<Vector2>();
        transform.Translate(move.x * Time.deltaTime, 0f, move.y * Time.deltaTime);
    }

    private void OnJump(InputAction.CallbackContext ctx) => Debug.Log("Nhảy!");
}
```

### Legacy Input (Bàn phím, Chuột, Cảm ứng)
Xem chi tiết cho dự án cũ tại: [Bàn phím](docs/input/keyboard.md) · [Chuột](docs/input/mouse.md) · [Cảm ứng](docs/input/touch.md).

---

## Giao diện người dùng (UI)

### UI Toolkit & Runtime Data Binding (Unity 6)
> Hướng dẫn đầy đủ UXML, USS & Data Binding hai chiều: [docs/ui/ui-toolkit.md](docs/ui/ui-toolkit.md)

```csharp
using Unity.Properties;
using UnityEngine;
using UnityEngine.UIElements;

public class PlayerHudData : MonoBehaviour
{
    [SerializeField] private int health = 100;

    [CreateProperty]
    public int Health
    {
        get => health;
        set => health = value;
    }
}

// Gắn vào GameObject có UIDocument -> mọi phần tử con tự kế thừa dataSource
// GetComponent<UIDocument>().rootVisualElement.dataSource = playerHudData;
```

### uGUI: Button, Slider & TextMeshPro
Xem chi tiết: [TextMeshPro & Tối ưu Canvas](docs/ui/textmeshpro-and-canvas.md) · [Button](docs/ui/button.md) · [Slider](docs/ui/slider.md).

```csharp
using TMPro;
using UnityEngine.UI;

// Đăng ký nút bấm sạch sẽ (hủy trong OnDisable)
myButton.onClick.AddListener(OnButtonClicked);

// Cập nhật Slider không kích hoạt sự kiện và cập nhật TMP không tạo rác GC
volumeSlider.SetValueWithoutNotify(savedVolume);
scoreText.SetText("Điểm: {0}", currentScore);
```

---

## Hoạt ảnh & Âm thanh

### Animation & Animator.StringToHash
> Hướng dẫn đầy đủ Blend Tree, CrossFade, Animation Events & Avatar Mask: [docs/animation/animator.md](docs/animation/animator.md)

```csharp
private static readonly int SpeedHash = Animator.StringToHash("Speed");
private static readonly int AttackStateHash = Animator.StringToHash("Attack");

animator.SetFloat(SpeedHash, currentSpeed, 0.1f, Time.deltaTime);
animator.CrossFadeInFixedTime(AttackStateHash, 0.1f);
```

### Audio, Mixer & AudioRandomContainer (Unity 6)
> Hướng dẫn đầy đủ `PlayOneShot`, `AudioMixer` (dB) & `AudioRandomContainer`: [docs/audio/basic-audio-play.md](docs/audio/basic-audio-play.md)

```csharp
using UnityEngine;
using UnityEngine.Audio;

// Unity 6: AudioSource.resource nhận cả AudioClip lẫn AudioRandomContainer
audioSource.resource = footstepRandomContainer;
audioSource.Play();

// Chuyển đổi Slider [0.0001..1] sang Decibel cho AudioMixer
mainMixer.SetFloat("MusicVolume", Mathf.Log10(Mathf.Clamp(sliderVal, 0.0001f, 1f)) * 20f);
```

---

## Lập trình (Scripting)

### Async/Await & Unity 6 Awaitable
> Hướng dẫn đầy đủ `Awaitable`, chuyển Background/Main Thread, `InstantiateAsync` & so sánh với `Task`/`UniTask`: [docs/scripting/asyncawait.md](docs/scripting/asyncawait.md)

```csharp
using UnityEngine;

public class Unity6AwaitableSample : MonoBehaviour
{
    private async void Start()
    {
        try
        {
            // Tự hủy an toàn khi GameObject bị destroy nhờ destroyCancellationToken
            await Awaitable.WaitForSecondsAsync(2f, destroyCancellationToken);

            // Chuyển tính toán nặng sang Background Thread (không gọi Unity API ở đây!)
            await Awaitable.BackgroundThreadAsync();
            int total = 42 * 100;

            // Quay lại Main Thread để cập nhật Unity API
            await Awaitable.MainThreadAsync();
            Debug.Log($"Kết quả: {total}");
        }
        catch (System.OperationCanceledException) { }
    }
}
```

### Coroutine (Tối ưu GC)
> Hướng dẫn đầy đủ các lệnh `yield` & quản lý vòng đời: [docs/scripting/coroutines.md](docs/scripting/coroutines.md)

```csharp
// Cache WaitForSeconds làm field để tránh tạo rác GC trong vòng lặp
private static readonly WaitForSeconds WaitOneSec = new(1f);

private IEnumerator RepeatActionCoroutine()
{
    while (true)
    {
        Debug.Log("Thực hiện định kỳ");
        yield return WaitOneSec;
    }
}
```

### Hệ thống sự kiện (Event Systems)
> Chi tiết `UnityEvent<T>`, `event Action<T>` và lưu ý Domain Reload: [docs/scripting/event-systems.md](docs/scripting/event-systems.md)

```csharp
public event System.Action<int> OnScoreChanged; // Nhanh, gọn, type-safe
[SerializeField] private UnityEngine.Events.UnityEvent<int> onScoreChangedInspector;
```

### ScriptableObjects & Event Channels
> Hướng dẫn đầy đủ Data Container, Event Channel & Runtime Set: [docs/scripting/scriptable-objects.md](docs/scripting/scriptable-objects.md) · 👉 [Mã nguồn mẫu Event Channel](Patterns/ScriptableObjectEvents/README.md)

```csharp
[CreateAssetMenu(fileName = "EnemyStats", menuName = "Game/Stats/Enemy Stats")]
public class EnemyStatsSO : ScriptableObject
{
    [Min(1)] public int maxHealth = 100;
    [Range(0.5f, 20f)] public float moveSpeed = 4.5f;
}
```

### Quản lý Asset (Addressables) & Save/Load
- 📦 **[Quản lý Asset & Addressables](docs/scripting/addressables-and-assets.md)** – `AssetReferenceT<T>`, `LoadAssetAsync`, `InstantiateAsync` và quy tắc bắt buộc `Addressables.Release(handle)`.
- 💾 **[Lưu & Tải dữ liệu (Save/Load)](docs/scripting/save-and-load.md)** – `PlayerPrefs`, JSON + `Application.persistentDataPath`, ghi nguyên tử (`.tmp` + `.bak`) và di trú `version`.

### Custom Editor & Inspector Attributes
> Chi tiết Attributes (`[Header]`, `[Range]`, `[RequireComponent]`, `[ContextMenu]`), `SerializedProperty` và **UI Toolkit `CreateInspectorGUI()`**: [docs/scripting/custom-editor-scripts.md](docs/scripting/custom-editor-scripts.md)

---

## Hiệu năng & Kiến trúc

### Tối ưu Hiệu năng & Giảm GC
> Hướng dẫn đầy đủ kèm Profiler & Unity 6.4 Project Auditor: [docs/performance/optimization-and-gc.md](docs/performance/optimization-and-gc.md)

- Dùng **`TryGetComponent<T>(out var c)`** và cache trong `Awake()` thay vì gọi `GetComponent` trong `Update()`.
- Dùng **`CompareTag("Player")`** thay vì `gameObject.tag == "Player"`.
- Cache **`Animator.StringToHash()`** và **`Shader.PropertyToID()`**.
- Dùng **`Physics.RaycastNonAlloc` / `OverlapSphereNonAlloc`** với mảng cấp phát sẵn.
- Cache **`WaitForSeconds`** (hoặc chuyển sang Unity 6 **`Awaitable`**) và tránh **LINQ / nối chuỗi** trong `Update()`.
- Bọc log bằng **`[Conditional("UNITY_EDITOR")]`** để tự động xóa khỏi bản Release.

### Tổ chức Dự án, SOLID & Best Practices
> Hướng dẫn đầy đủ cấu trúc `_Project/`, quy ước đặt tên C#, Assembly Definitions (`.asmdef`), Domain Reload & Git: [docs/architecture/project-organization.md](docs/architecture/project-organization.md)

---

## Các mẫu thiết kế (Design Patterns)

### Singleton
> Chi tiết Generic `Singleton<T>`, `DontDestroyOnLoad`, Domain Reload và khi nào KHÔNG nên dùng Singleton: [docs/design-patterns/singleton.md](docs/design-patterns/singleton.md)

### Service Locator & Dependency Injection
> Thay thế "God Singleton" bằng `ServiceLocator`, tiêm phụ thuộc thuần C# và giới thiệu **VContainer**: [docs/design-patterns/service-locator-and-di.md](docs/design-patterns/service-locator-and-di.md)

### Object Pooling (`UnityEngine.Pool`)
> Hướng dẫn đầy đủ **`UnityEngine.Pool.ObjectPool<T>`**: [docs/design-patterns/object-pooling-pattern.md](docs/design-patterns/object-pooling-pattern.md) · 👉 [Xem triển khai đầy đủ (Unity 6)](Patterns/ObjectPooling/README.md)

```csharp
using UnityEngine;
using UnityEngine.Pool;

var pool = new ObjectPool<GameObject>(
    createFunc: () => Instantiate(bulletPrefab),
    actionOnGet: obj => obj.SetActive(true),
    actionOnRelease: obj => obj.SetActive(false),
    actionOnDestroy: obj => Destroy(obj),
    collectionCheck: true,
    defaultCapacity: 20,
    maxSize: 100
);
```

### Observer Pattern
> Chi tiết C# `event Action<T>`, `IObserver` và SO Event Channel: [docs/design-patterns/observer-pattern.md](docs/design-patterns/observer-pattern.md) · 👉 [Triển khai SO Event Channels](Patterns/ScriptableObjectEvents/README.md)

### MVP / MVVM Pattern
> Tách biệt Model C# thuần khỏi View UI để dễ Unit Test & kết hợp UI Toolkit Data Binding: [docs/design-patterns/mvp-mvvm-pattern.md](docs/design-patterns/mvp-mvvm-pattern.md)

### Factory Pattern
> Đóng gói logic khởi tạo đối tượng theo nguyên tắc Open/Closed: [docs/design-patterns/factory-pattern.md](docs/design-patterns/factory-pattern.md)

### Command Pattern (Undo/Redo)
> Triển khai đầy đủ `ICommand` với `Execute()`, `Undo()` và `Redo()`: [docs/design-patterns/command-pattern.md](docs/design-patterns/command-pattern.md)

### State Pattern
> Quản lý máy trạng thái hữu hạn (FSM): [docs/design-patterns/state-pattern.md](docs/design-patterns/state-pattern.md) · 👉 [Xem triển khai đầy đủ - Hệ thống Onboarding](Patterns/StatePattern/README.md)

### Strategy Pattern
> Hoán đổi thuật toán chiến đấu/AI lúc runtime: [docs/design-patterns/strategy-pattern.md](docs/design-patterns/strategy-pattern.md) · 👉 [Xem triển khai đầy đủ - Hệ thống chiến đấu](Patterns/StrategyPattern/README.md)

### Chain of Responsibility Pattern
> Xử lý yêu cầu/input theo chuỗi ưu tiên: [docs/design-patterns/chain-of-responsibility-pattern.md](docs/design-patterns/chain-of-responsibility-pattern.md) · 👉 [Xem triển khai đầy đủ - Hệ thống xử lý đầu vào](Patterns/ChainOfResponsibility/README.md)

---

## Ứng dụng thực tế (Practical Use Cases)

### Cinemachine 3 Camera (Unity 6)
> Hướng dẫn nâng cấp từ Cinemachine 2, điều khiển `CinemachineCamera`, chuyển Priority & Screen Shake: [docs/practical-use-cases/cinemachine-3-camera.md](docs/practical-use-cases/cinemachine-3-camera.md)

### Kiểm tra đối tượng có ở trên mặt đất không
> [Ví dụ đầy đủ](docs/practical-use-cases/check-if-object-is-on-the-ground.md)

```csharp
if (Physics.Raycast(transform.position + Vector3.up * 0.1f, Vector3.down, out RaycastHit hit, 0.6f, groundMask))
{
    Debug.Log("Đang đứng trên mặt đất!");
}
```

### Lấy transform của một Bone trên cơ thể
> [Ví dụ đầy đủ](docs/practical-use-cases/get-the-transform-of-a-body-bone.md)

```csharp
Transform headBone = animator.GetBoneTransform(HumanBodyBones.Head);
```

### Làm cho đối tượng hướng về camera
> [Ví dụ đầy đủ](docs/practical-use-cases/make-object-look-at-the-camera.md)

```csharp
Vector3 camPosition = Camera.main.transform.position;
transform.rotation = Quaternion.LookRotation(transform.position - camPosition);
```

### Camera theo dõi & xoay quanh (Custom Script)
> [Ví dụ đầy đủ](docs/practical-use-cases/camera-follow-orbit.md)

```csharp
yaw += lookInput.x * orbitSpeed * Time.deltaTime;
pitch = Mathf.Clamp(pitch - lookInput.y * orbitSpeed * Time.deltaTime, pitchLimits.x, pitchLimits.y);

Quaternion rotation = Quaternion.AngleAxis(yaw, Vector3.up) * Quaternion.AngleAxis(pitch, Vector3.right);
Vector3 desiredPosition = target.position + rotation * followOffset;
transform.position = Vector3.SmoothDamp(transform.position, desiredPosition, ref velocity, followSmoothTime);
transform.rotation = Quaternion.LookRotation(target.position - transform.position, Vector3.up);
```

### Làm mờ phần tử UI (Fade UI element)
> [Ví dụ đầy đủ](docs/practical-use-cases/fade-ui-element.md)

```csharp
private IEnumerator Fade(CanvasGroup group, float targetAlpha, float duration)
{
    float start = group.alpha;
    float time = 0f;
    while (time < duration)
    {
        time += Time.unscaledDeltaTime;
        group.alpha = Mathf.Lerp(start, targetAlpha, time / duration);
        yield return null;
    }
    group.alpha = targetAlpha;
}
```

### Tải scene tiếp theo
> [Ví dụ đầy đủ](docs/practical-use-cases/load-next-scene.md)

```csharp
int nextSceneIndex = SceneManager.GetActiveScene().buildIndex + 1;
if (nextSceneIndex < SceneManager.sceneCountInBuildSettings)
{
    SceneManager.LoadScene(nextSceneIndex);
}
```

---

## Phím tắt Editor (Shortcuts)

Xem bảng đầy đủ tại: [Chỉnh sửa Scene View](docs/shortcuts/scene-view-editing.md) · [Điều hướng Scene View](docs/shortcuts/scene-view-navigation.md) · [Quản lý Hierarchy](docs/shortcuts/hierarchy-management.md) · [Bố cục (Layout)](docs/shortcuts/layout.md).

```text
Q / W / E / R / T / Y     - Pan / Move / Rotate / Scale / Rect / Transform
CTRL/CMD + P              - Play / Stop
CTRL/CMD + SHIFT + P      - Pause
F                         - Focus đối tượng đang chọn
Hold Right Click + WASD   - Bay tự do kiểu FPS trong Scene View
CTRL/CMD + SHIFT + N      - Tạo GameObject rỗng
CTRL/CMD + D              - Nhân bản đối tượng đang chọn
SHIFT + Space             - Phóng to / thu nhỏ cửa sổ hiện tại
```

---

## Nguồn tham khảo & Dự án mã nguồn mở

Dự án này được biên dịch, đối chiếu và học hỏi từ:

- [ozankasikci/unity-cheat-sheet](https://github.com/ozankasikci/unity-cheat-sheet) — Tài liệu gốc ban đầu của bản dịch tiếng Việt.
- [Unity-Technologies/game-programming-patterns-demo](https://github.com/Unity-Technologies/game-programming-patterns-demo) — Mã nguồn mẫu chính thức *Level up your code with game programming patterns* (`ObjectPool<T>`, MVP, Command Undo/Redo, Observer).
- [Unity-Technologies/open-project-1](https://github.com/Unity-Technologies/open-project-1) — Kiến trúc ScriptableObject Event Channels (*Chop Chop*).
- [jaayap/Unity_Best_Practices](https://github.com/jaayap/Unity_Best_Practices) — Thực hành tốt về tổ chức thư mục, SOLID, Assembly Definitions và kiến trúc Unity.
- [Unity 6 Official Documentation](https://docs.unity3d.com/Manual/index.html) — Tài liệu kỹ thuật chính thức Unity 6.0 – 6.4 / 6.3 LTS.

---

<div align="center">
  <p><em>Muốn đóng góp hoặc đề xuất chủ đề mới? Xem <a href="CONTRIBUTING.md">Hướng dẫn đóng góp</a> · <a href="CODE_OF_CONDUCT.md">Quy tắc ứng xử</a> · <a href="CHANGELOG.md">Lịch sử thay đổi</a></em></p>
</div>
