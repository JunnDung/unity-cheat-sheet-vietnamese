# Unity Cheat Sheet

> **Bản dịch tiếng Việt từ:** [ozankasikci/unity-cheat-sheet](https://github.com/ozankasikci/unity-cheat-sheet)  
> Mọi nội dung trong repo này được dịch từ bản gốc tiếng Anh ở GitHub trên. Vui lòng tham khảo bản gốc để có thông tin cập nhật nhất.

## Mục lục

- [Cơ bản](#cơ-bản)
  - [MonoBehaviour](#monobehaviour)
  - [Transform](#transform)
  - [Vector3](#vector3)
  - [Quaternion](#quaternion)
  - [Góc Euler (Euler Angles)](#góc-euler-euler-angles)
- [Di chuyển & Xoay](#di-chuyển--xoay)
  - [Di chuyển đối tượng](#di-chuyển-đối-tượng)
    - [Transform.Translate()](#transformtranslate)
    - [Vector3.MoveTowards()](#vector3movetowards)
    - [Vector3.Lerp()](#vector3lerp)
    - [Vector3.SmoothDamp()](#vector3smoothdamp)
  - [Xoay đối tượng](#xoay-đối-tượng)
    - [Transform.rotation](#transformrotation)
    - [Transform.eulerAngles](#transformeulerangles)
    - [Transform.Rotate()](#transformrotate)
    - [Transform.RotateAround()](#transformrotatearound)
    - [Transform.LookAt()](#transformlookat)
    - [Quaternion.LookRotation()](#quaternionlookrotation)
    - [Quaternion.FromToRotation()](#quaternionfromtorotation)
    - [Quaternion.ToAngleAxis()](#quaterniontoangleaxis)
- [Vật lý (Physics)](#vật-lý-physics)
  - [Raycast](#raycast)
  - [Va chạm & Kích hoạt (Collisions & Triggers)](#va-chạm--kích-hoạt-collisions--triggers)
  - [Bỏ qua va chạm (Ignore Collision)](#bỏ-qua-va-chạm-ignore-collision)
- [Đầu vào (Input)](#đầu-vào-input)
  - [Bàn phím (Keyboard)](#bàn-phím-keyboard)
  - [Chuột (Mouse)](#chuột-mouse)
  - [Cảm ứng (Touch)](#cảm-ứng-touch)
  - [Hệ thống Input mới (New Input System)](#hệ-thống-input-mới-new-input-system)
- [Giao diện người dùng (UI)](#giao-diện-người-dùng-ui)
  - [Nút bấm (Button)](#nút-bấm-button)
  - [Thanh trượt (Slider)](#thanh-trượt-slider)
- [Âm thanh (Audio)](#âm-thanh-audio)
  - [Phát âm thanh cơ bản (Basic Audio Play)](#phát-âm-thanh-cơ-bản-basic-audio-play)
- [Lập trình (Scripting)](#lập-trình-scripting)
  - [Coroutine](#coroutine)
  - [Async/Await](#asyncawait)
    - [Cấu trúc cơ bản](#cấu-trúc-cơ-bản)
    - [Tải tài nguyên (Loading Resources)](#tải-tài-nguyên-loading-resources)
    - [Yêu cầu web (Web Requests)](#yêu-cầu-web-web-requests)
    - [Tải scene (Scene Loading)](#tải-scene-scene-loading)
    - [Thao tác song song (Parallel Operations)](#thao-tác-song-song-parallel-operations)
    - [Xử lý hết giờ (Timeout Handling)](#xử-lý-hết-giờ-timeout-handling)
    - [Thực hành tốt (Best Practices)](#thực-hành-tốt-best-practices)
  - [Hệ thống sự kiện (Event Systems)](#hệ-thống-sự-kiện-event-systems)
  - [Scriptable Objects](#scriptable-objects)
  - [Script Editor tùy chỉnh (Custom Editor Scripts)](#script-editor-tùy-chỉnh-custom-editor-scripts)
- [Các mẫu thiết kế (Design Patterns)](#các-mẫu-thiết-kế-design-patterns)
  - [Singleton](#singleton)
  - [Factory Pattern (Mẫu Factory)](#factory-pattern-mẫu-factory)
  - [Observer Pattern (Mẫu quan sát)](#observer-pattern-mẫu-quan-sát)
  - [Command Pattern (Mẫu lệnh)](#command-pattern-mẫu-lệnh)
  - [State Pattern (Mẫu trạng thái)](#state-pattern-mẫu-trạng-thái)
    - [Ví dụ cơ bản](#ví-dụ-cơ-bản-1)
    - [Ví dụ chi tiết - Hệ thống hướng dẫn game](#ví-dụ-chi-tiết---hệ-thống-hướng-dẫn-game-game-onboarding-system)
  - [Strategy Pattern (Mẫu chiến lược)](#strategy-pattern-mẫu-chiến-lược)
    - [Ví dụ cơ bản](#ví-dụ-cơ-bản-2)
    - [Ví dụ chi tiết - Hệ thống chiến đấu](#ví-dụ-chi-tiết---hệ-thống-chiến-đấu-combat-system)
  - [Object Pooling Pattern (Mẫu pooling đối tượng)](#object-pooling-pattern-mẫu-pooling-đối-tượng)
  - [Chain of Responsibility Pattern (Mẫu chuỗi trách nhiệm)](#chain-of-responsibility-pattern-mẫu-chuỗi-trách-nhiệm)
    - [Ví dụ cơ bản](#ví-dụ-cơ-bản-3)
    - [Ví dụ chi tiết - Hệ thống xử lý đầu vào](#ví-dụ-chi-tiết---hệ-thống-xử-lý-đầu-vào-input-handling-system)
- [Phím tắt (Shortcuts)](#phím-tắt-shortcuts)
  - [Chỉnh sửa Scene View](#chỉnh-sửa-scene-view)
  - [Điều hướng Scene View](#điều-hướng-scene-view)
  - [Quản lý Hierarchy](#quản-lý-hierarchy)
  - [Bố cục (Layout)](#bố-cục-layout)
- [Các trường hợp sử dụng thực tế (Practical Use Cases)](#các-trường-hợp-sử-dụng-thực-tế-practical-use-cases)
  - [Kiểm tra đối tượng có ở trên mặt đất không](#kiểm-tra-đối-tượng-có-ở-trên-mặt-đất-không)
  - [Lấy transform của một Bone trên cơ thể](#lấy-transform-của-một-bone-trên-cơ-thể)
  - [Làm cho đối tượng hướng về camera](#làm-cho-đối-tượng-hướng-về-camera)
  - [Camera theo dõi & xoay quanh (follow & orbit)](#camera-theo-dõi--xoay-quanh-follow--orbit)
  - [Làm mờ phần tử UI (Fade UI element)](#làm-mờ-phần-tử-ui-fade-ui-element)
  - [Tải scene tiếp theo](#tải-scene-tiếp-theo)
- [Sắp tới (TBD - To Be Documented)](#sắp-tới-tbd---to-be-documented)
  - [Lập trình](#lập-trình)

---

## Cơ bản

### [MonoBehaviour](https://docs.unity3d.com/ScriptReference/MonoBehaviour.html)
[Sơ đồ vòng đời MonoBehaviour](https://docs.unity3d.com/uploads/Main/monobehaviour_flowchart.svg)
```csharp
// MonoBehaviour là lớp cơ sở (base class) mà mọi script trong Unity đều kế thừa từ nó.
// Nó cung cấp các hàm vòng đời (life cycle functions) giúp bạn dễ dàng phát triển game hơn.

// Một số hàm được sử dụng phổ biến nhất:
Awake()       // Gọi một lần khi script được khởi tạo (ngay cả khi script bị disable)
Start()       // Gọi một lần trước frame đầu tiên, sau Awake(), khi script được enable
Update()      // Gọi mỗi frame - dùng cho logic game thông thường
FixedUpdate() // Gọi theo khoảng thời gian cố định - dùng cho vật lý (physics)
LateUpdate()  // Gọi sau Update mỗi frame - dùng cho camera theo dõi
OnGUI()       // Gọi nhiều lần mỗi frame để xử lý sự kiện GUI
OnEnable()    // Gọi khi script được enable
OnDisable()   // Gọi khi script bị disable
```

### [Transform](https://docs.unity3d.com/ScriptReference/Transform.html)
```csharp
// Transform là một component nền tảng trong Unity mà mọi GameObject đều có.
// Nó xác định vị trí (Position), xoay (Rotation) và tỉ lệ (Scale) của đối tượng trong thế giới game.

// Truy cập component transform
Transform transform = gameObject.transform;

// Position: Vector3 biểu diễn tọa độ trong không gian thế giới (x, y, z)
transform.position = new Vector3(0, 2, 0);      // Đặt vị trí tuyệt đối
transform.localPosition = Vector3.zero;         // Vị trí tương đối so với cha

// Rotation: Có thể đặt bằng góc Euler (độ) hoặc Quaternion
transform.rotation = Quaternion.identity;       // Không xoay
transform.eulerAngles = new Vector3(0, 90, 0);  // Xoay 90 độ quanh trục Y
transform.localRotation = Quaternion.identity;  // Xoay tương đối so với cha

// Scale: Vector3 biểu diễn tỉ lệ theo từng trục
transform.localScale = Vector3.one;             // Tỉ lệ bình thường (1, 1, 1)
transform.localScale = new Vector3(2, 2, 2);    // Gấp đôi kích thước theo mọi trục

// Quan hệ cha - con
transform.parent = anotherObject.transform;     // Đặt cha
transform.SetParent(null);                      // Bỏ cha (thành root)
```

### [Vector3](https://docs.unity3d.com/ScriptReference/Vector3.html)
```csharp
// Vector3 là biểu diễn của vector và điểm 3D
// Nó được dùng để biểu diễn vị trí 3D, xét theo 3 trục x, y & z.

Vector3 v = new Vector3(0f, 0f, 0f);
```

### [Quaternion](https://docs.unity3d.com/ScriptReference/Quaternion.html)
```csharp
// Quaternion lưu trữ phép xoay của Transform trong không gian thế giới.
// Quaternion dựa trên số phức và không gặp phải hiện tượng gimbal lock.
// Unity sử dụng Quaternion nội bộ để biểu diễn mọi phép xoay.
// Bạn hầu như không bao giờ truy cập hay sửa trực tiếp các thành phần (x, y, z, w) của Quaternion.

// Tạo phép xoay 30 độ quanh trục y
Quaternion rotation = Quaternion.Euler(0, 30, 0);
```

### Góc Euler (Euler Angles)
```csharp
// Góc Euler là "góc tính theo độ" như 90, 180, 45, 30 độ.
// Quaternion khác với góc Euler ở chỗ chúng biểu diễn một điểm trên mặt cầu đơn vị (bán kính 1 đơn vị).

// Tạo một quaternion biểu diễn 30 độ quanh X, 10 độ quanh Y
Quaternion rotation = Quaternion.Euler(30, 10, 0);

// Dùng Vector
Vector3 EulerRotation = new Vector3(30, 10, 0);
Quaternion rotation = Quaternion.Euler(EulerRotation);

// Chuyển Quaternion của transform sang góc Euler
Quaternion quaternionAngles = transform.rotation;
Vector3 eulerAngles = quaternionAngles.eulerAngles;
```

## Di chuyển & Xoay

### Di chuyển đối tượng
#### Transform.Translate()
```csharp
// Dịch chuyển transform theo hướng và khoảng cách được chỉ định.
// Mặc định di chuyển theo không gian cục bộ (local space) của transform.
public void Translate(Vector3 translation);
public void Translate(Vector3 translation, Space relativeTo = Space.Self);

transform.Translate(Vector3.right * movementSpeed);
```

#### Vector3.MoveTowards()
```csharp
// Tính toán vị trí nằm giữa điểm hiện tại và điểm đích,
// nhưng không vượt quá khoảng cách maxDistanceDelta.
// Thường dùng để di chuyển với tốc độ không đổi (ví dụ: enemy đuổi theo player).
public static Vector3 MoveTowards(Vector3 current, Vector3 target, float maxDistanceDelta);

Vector3 targetPosition;
transform.position = Vector3.MoveTowards(transform.position, targetPosition, Time.deltaTime);
```

#### Vector3.Lerp()
```csharp
// Nội suy tuyến tính giữa hai điểm. Tạo ra sự chuyển đổi mượt mà.
// Lưu ý: tỉ lệ nội suy tăng tuyến tính theo thời gian nên vật sẽ chậm dần khi gần đích.
public static Vector3 Lerp(Vector3 startValue, Vector3 endValue, float interpolationRatio);

Vector3 targetPosition;
float t = 0;
t += Time.deltaTime * speed;
transform.position = Vector3.Lerp(transform.position, targetPosition, t);
```

#### Vector3.SmoothDamp()
```csharp
// Thay đổi vector dần dần hướng tới mục tiêu theo thời gian.
// Vector được làm mượt bằng hàm giống lò xo - giảm chấn, sẽ không bao giờ vượt quá đích.
// Ứng dụng phổ biến nhất là làm mượt chuyển động của camera theo dõi (follow camera).
public static Vector3 SmoothDamp(Vector3 current, Vector3 target, ref Vector3 currentVelocity, float smoothTime, float maxSpeed = Mathf.Infinity, float deltaTime = Time.deltaTime);

float smoothTime = 1f;
Vector3 velocity; // Vector vận tốc được SmoothDamp sử dụng nội bộ, cần truyền vào bằng ref
Vector3 targetPosition = target.TransformPoint(new Vector3(0, 5, -10));
// Di chuyển camera mượt mà tới vị trí mục tiêu
transform.position = Vector3.SmoothDamp(transform.position, targetPosition, ref velocity, smoothTime);
```

### Xoay đối tượng
#### Transform.rotation
```csharp
// Một Quaternion lưu trữ phép xoay của Transform trong không gian thế giới.
// Quaternion dựa trên số phức và không gặp phải hiện tượng gimbal lock.
// Unity sử dụng Quaternion nội bộ để biểu diễn mọi phép xoay.

transform.rotation = new Quaternion(rotx, roty, rotz, rotw);
```

#### Transform.eulerAngles
```csharp
// Transform.eulerAngles biểu diễn phép xoay trong không gian thế giới.
// Điều quan trọng cần hiểu: mặc dù bạn cung cấp các giá trị xoay X, Y, Z để mô tả phép xoay,
// những giá trị đó KHÔNG được lưu trữ trong rotation. Thay vào đó, X, Y & Z sẽ được chuyển
// đổi sang định dạng nội bộ của Quaternion.

transform.eulerAngles = Vector3(rotx, roty, rotz);
```

#### Transform.Rotate()
```csharp
// Áp dụng phép xoay quanh tất cả các trục được chỉ định.
// Mặc định xoay theo không gian cục bộ (Space.Self).
public void Rotate(Vector3 eulers, Space relativeTo = Space.Self);
public void Rotate(float xAngle, float yAngle, float zAngle, Space relativeTo = Space.Self);

transform.Rotate(rotx, roty, rotz);
```

#### Transform.RotateAround()
```csharp
// Xoay transform quanh một trục đi qua điểm point trong tọa độ thế giới, với góc angle (độ).
public void RotateAround(Vector3 point, Vector3 axis, float angle);

// Làm cho đối tượng xoay quanh target với tốc độ 20 độ/giây.
Transform target;
transform.RotateAround(target.position, Vector3.up, 20 * Time.deltaTime);
```

#### Transform.LookAt()
```csharp
// Hướng trục Z dương (forward) của đối tượng vào một vị trí trong không gian thế giới.
public void LookAt(Transform target);
public void LookAt(Transform target, Vector3 worldUp = Vector3.up);

// Xoay vector forward của đối tượng để trỏ vào Transform target.
Transform target;
transform.LookAt(target);

// Tương tự như trên, nhưng đặt tham số worldUp là Vector3.left trong ví dụ này sẽ làm
// cho đối tượng xoay nghiêng sang một bên.
transform.LookAt(target, Vector3.left);
```

#### Quaternion.LookRotation()
```csharp
// Tạo một phép xoay với hướng forward và upwards được chỉ định.
// Hữu ích để xoay đối tượng luôn hướng về phía mục tiêu.
public static Quaternion LookRotation(Vector3 forward, Vector3 upwards = Vector3.up);

// Đoạn code sau xoay đối tượng hướng về phía target.
Vector3 direction = target.position - transform.position;
Quaternion rotation = Quaternion.LookRotation(direction);
transform.rotation = rotation;
```

#### Quaternion.FromToRotation()
```csharp
// Tạo một phép xoay (Quaternion) mà xoay từ fromDirection sang toDirection.
public static Quaternion FromToRotation(Vector3 fromDirection, Vector3 toDirection);

// Đặt rotation sao cho trục y của transform nằm dọc theo trục z.
transform.rotation = Quaternion.FromToRotation(Vector3.up, transform.forward);
```

#### Quaternion.ToAngleAxis()
```csharp
// Chuyển đổi một phép xoay sang dạng angle-axis (góc tính bằng độ).
// Nói cách khác, trích xuất cả góc lẫn trục mà quaternion này đại diện.
public void ToAngleAxis(out float angle, out Vector3 axis);

// Trích xuất phép xoay angle-axis từ rotation của transform
float angle = 0.0f;
Vector3 axis = Vector3.zero;
transform.rotation.ToAngleAxis(out angle, out axis);
```

## Vật lý (Physics)
### Raycast

```csharp
void FixedUpdate() {
    // Dịch trái bit index của layer (8) để lấy bit mask
    int layerMask = 1 << 8;

    // Đoạn này sẽ chỉ bắn ray đối với collider ở layer 8.
    // Nhưng thay vào đó ta muốn va chạm với mọi thứ NGOẠI TRỪ layer 8.
    // Toán tử ~ sẽ đảo bitmask, tức là "không phải layer 8".
    layerMask = ~layerMask;

    RaycastHit hit;
    // Kiểm tra ray có giao với bất kỳ đối tượng nào không, loại trừ layer của player
    if (Physics.Raycast(transform.position, transform.TransformDirection(Vector3.forward), out hit, Mathf.Infinity, layerMask)) {
        Debug.DrawRay(transform.position, transform.TransformDirection(Vector3.forward) * hit.distance, Color.yellow);
        Debug.Log("Did Hit");
    }
}
```

### Va chạm & Kích hoạt (Collisions & Triggers)

> Để có hướng dẫn đầy đủ về ma trận va chạm, sự kiện 2D và các mẫu thường gặp, xem [Collisions & Triggers](docs/physics/collisions.md)

#### Sự kiện va chạm (Phản hồi vật lý)

```csharp
// Được gọi khi va chạm bắt đầu
void OnCollisionEnter(Collision collision)
{
    Debug.Log("Hit: " + collision.gameObject.name);
    
    // Truy cập chi tiết va chạm
    Vector3 impactVelocity = collision.relativeVelocity;
    ContactPoint contact = collision.GetContact(0);
    Vector3 hitPoint = contact.point;
}

// Được gọi mỗi frame trong khi va chạm
void OnCollisionStay(Collision collision) { }

// Được gọi khi va chạm kết thúc
void OnCollisionExit(Collision collision) { }
```

#### Sự kiện trigger (Không phản hồi vật lý)

```csharp
// Được gọi khi vào trigger (yêu cầu collider có tick "Is Trigger")
void OnTriggerEnter(Collider other)
{
    if (other.CompareTag("Player"))
    {
        // Nhặt vật phẩm, vào vùng, v.v.
        Destroy(gameObject);
    }
}

// Được gọi mỗi frame trong khi ở trong trigger
void OnTriggerStay(Collider other) { }

// Được gọi khi ra khỏi trigger
void OnTriggerExit(Collider other) { }
```

#### Tương đương 2D
```csharp
void OnCollisionEnter2D(Collision2D collision) { }
void OnTriggerEnter2D(Collider2D other) { }
// Cũng có: OnCollisionStay2D, OnCollisionExit2D, OnTriggerStay2D, OnTriggerExit2D
```

#### Yêu cầu
- Cả hai đối tượng cần có **Collider** (hoặc Collider2D)
- Ít nhất một đối tượng cần có **Rigidbody** (hoặc Rigidbody2D)
- Với trigger: Tick **"Is Trigger"** trên ít nhất một collider

### Bỏ qua va chạm (Ignore Collision)
```csharp
// Làm cho hệ thống phát hiện va chạm bỏ qua tất cả va chạm giữa collider1 và collider2.
public static void IgnoreCollision(Collider collider1, Collider collider2, bool ignore = true);

// Ở đây ta tắt phát hiện va chạm giữa collider của đạn (bullet) và đồng minh (ally).
Transform bullet;
Transform ally;
Physics.IgnoreCollision(bullet.GetComponent<Collider>(), ally.GetComponent<Collider>());
```

## Đầu vào (Input)

### Bàn phím (Keyboard)

```csharp
// Trả về true trong frame mà người dùng bắt đầu nhấn phím
if (Input.GetKeyDown(KeyCode.Space)) {
    Debug.Log("Phím Space đã được nhấn");
}

// Jump cũng được gán cho Space trong Input Manager
if (Input.GetButtonDown("Jump")) {
    Debug.Log("Thực hiện hành động");
}
```

### Chuột (Mouse)

```csharp
if (Input.GetAxis("Mouse X") < 0) {
    Debug.Log("Chuột di chuyển sang trái");
}

if (Input.GetAxis("Mouse Y") > 0) {
    Debug.Log("Chuột di chuyển lên trên");
}

if (Input.GetMouseButtonDown(0)) {
    Debug.Log("Đã nhấn nút chuột chính (trái).");
}

if (Input.GetMouseButtonDown(1)) {
    Debug.Log("Đã nhấn nút chuột phụ (phải).");
}

if (Input.GetMouseButtonDown(2)) {
    Debug.Log("Đã nhấn nút chuột giữa.");
}
```

### Cảm ứng (Touch)
```csharp
if (Input.touchCount > 0) {
    touch = Input.GetTouch(0);

    if (touch.phase == TouchPhase.Began) {
        Debug.Log("Bắt đầu chạm");
    }

    if (touch.phase == TouchPhase.Moved) {
        Debug.Log("Đang di chuyển ngón tay");
    }

    if (touch.phase == TouchPhase.Ended) {
        Debug.Log("Kết thúc chạm");
    }
}
```

### Hệ thống Input mới (New Input System)

Package Input System là **tiêu chuẩn cho Unity 6** và được khuyến nghị cho mọi dự án mới. Nó cung cấp khả năng xử lý input linh hoạt, đa thiết bị với hỗ trợ rebinding lúc runtime.

> Để có hướng dẫn đầy đủ với mọi ví dụ, xem [New Input System](docs/input/new-input-system.md)

#### Cài đặt nhanh
```
Window > Package Manager > Unity Registry > Input System > Install
Edit > Project Settings > Player > Active Input Handling > Input System Package (New)
```

#### Truy cập thiết bị trực tiếp
```csharp
using UnityEngine.InputSystem;

// Bàn phím
if (Keyboard.current.spaceKey.wasPressedThisFrame) {
    Debug.Log("Space được nhấn");
}

// Chuột
Vector2 mousePos = Mouse.current.position.ReadValue();
if (Mouse.current.leftButton.wasPressedThisFrame) {
    Debug.Log("Click chuột trái tại " + mousePos);
}

// Tay cầm (luôn kiểm tra null!)
if (Gamepad.current != null) {
    Vector2 leftStick = Gamepad.current.leftStick.ReadValue();
    if (Gamepad.current.buttonSouth.wasPressedThisFrame) {
        Debug.Log("Đã nhấn nút A/Cross");
    }
}
```

#### Sử dụng Input Actions (Khuyến nghị)
```csharp
using UnityEngine;
using UnityEngine.InputSystem;

public class PlayerController : MonoBehaviour
{
    [SerializeField] private InputActionReference moveAction;
    [SerializeField] private InputActionReference jumpAction;

    void OnEnable()
    {
        moveAction.action.Enable();
        jumpAction.action.Enable();
        jumpAction.action.performed += OnJump;
    }

    void OnDisable()
    {
        jumpAction.action.performed -= OnJump;
        moveAction.action.Disable();
        jumpAction.action.Disable();
    }

    void Update()
    {
        Vector2 move = moveAction.action.ReadValue<Vector2>();
        transform.Translate(move.x * Time.deltaTime, 0, move.y * Time.deltaTime);
    }

    void OnJump(InputAction.CallbackContext context)
    {
        Debug.Log("Nhảy!");
    }
}
```

## Giao diện người dùng (UI)

### Nút bấm (Button)

```csharp
// Button được dùng để xử lý các click và tương tác của người dùng.
// Gắn script này vào component Button để phản hồi khi button được nhấn.

using UnityEngine.UI;

Button myButton = GetComponent<Button>();
myButton.onClick.AddListener(MyButtonClickHandler);

void MyButtonClickHandler() {
    Debug.Log("Button đã được nhấn!");
}
```

### Thanh trượt (Slider)
```csharp
// Slider được dùng để chọn một giá trị trong một khoảng.
// Gắn script này vào component Slider để phản hồi khi giá trị thay đổi.

using UnityEngine.UI;

Slider mySlider = GetComponent<Slider>();
mySlider.onValueChanged.AddListener(MySliderValueChangedHandler);

void MySliderValueChangedHandler(float value) {
    Debug.Log("Giá trị Slider: " + value);
}
```

## Âm thanh (Audio)

### Phát âm thanh cơ bản (Basic Audio Play)

```csharp
public class PlayAudio : MonoBehaviour {
    public AudioSource audioSource;

    void Start() {
        // Gọi Play trên một AudioSource đang phát sẽ khiến nó phát lại từ đầu
        audioSource.Play();
    }
}
```

## Lập trình (Scripting)

### Coroutine
Coroutine trong Unity là một tính năng mạnh mẽ cho phép bạn tạm dừng thực thi một hàm và tiếp tục nó sau đó. Điều này đặc biệt hữu ích cho các tác vụ cần trải rộng trên nhiều frame, ví dụ như hoạt ảnh, chờ một điều kiện được thỏa mãn, hay xử lý các thao tác bất đồng bộ.

#### Ví dụ coroutine cơ bản
```csharp
using UnityEngine;
using System.Collections;

public class CoroutineExample : MonoBehaviour {
    void Start() {
        // Khởi chạy coroutine
        StartCoroutine(ExampleCoroutine());
    }

    IEnumerator ExampleCoroutine() {
        Debug.Log("Coroutine bắt đầu");

        // Chờ 2 giây
        yield return new WaitForSeconds(2);

        Debug.Log("Coroutine tiếp tục sau 2 giây");
    }
}
```

#### Dùng coroutine cho hành động lặp lại
Coroutine có thể dùng để thực hiện hành động lặp lại với độ trễ giữa mỗi lần lặp.

```csharp
IEnumerator RepeatActionCoroutine() {
    while (true) {
        Debug.Log("Hành động được thực hiện");
        
        // Chờ 1 giây trước khi lặp lại
        yield return new WaitForSeconds(1);
    }
}

// Khởi chạy coroutine
StartCoroutine(RepeatActionCoroutine());
```

#### Chờ một điều kiện
Coroutine cũng có thể chờ một điều kiện đúng rồi mới tiếp tục thực thi.

```csharp
IEnumerator WaitForConditionCoroutine() {
    Debug.Log("Đang chờ điều kiện...");

    // Chờ cho tới khi điều kiện thỏa mãn
    yield return new WaitUntil(() => SomeConditionIsTrue());

    Debug.Log("Điều kiện thỏa mãn, coroutine tiếp tục");
}

bool SomeConditionIsTrue() {
    // Thay bằng điều kiện thực tế của bạn
    return Time.time > 5;
}

// Khởi chạy coroutine
StartCoroutine(WaitForConditionCoroutine());
```

#### Dùng coroutine với Unity Events
Coroutine có thể được dùng để xử lý sự kiện theo thời gian, ví dụ như fade out một phần tử UI.

```csharp
IEnumerator FadeOutCoroutine(CanvasGroup canvasGroup, float duration) {
    float startAlpha = canvasGroup.alpha;
    float rate = 1.0f / duration;
    float progress = 0.0f;

    while (progress < 1.0f) {
        canvasGroup.alpha = Mathf.Lerp(startAlpha, 0, progress);
        progress += rate * Time.deltaTime;

        yield return null; // Chờ frame tiếp theo
    }

    canvasGroup.alpha = 0;
}

// Sử dụng
CanvasGroup myCanvasGroup = GetComponent<CanvasGroup>();
StartCoroutine(FadeOutCoroutine(myCanvasGroup, 2.0f));
```

#### Dừng coroutine
Bạn có thể dừng một coroutine bằng `StopCoroutine()` hoặc `StopAllCoroutines()`.

```csharp
Coroutine myCoroutine;

void Start() {
    myCoroutine = StartCoroutine(ExampleCoroutine());
}

void StopMyCoroutine() {
    if (myCoroutine != null) {
        StopCoroutine(myCoroutine);
    }
}

void StopAllMyCoroutines() {
    StopAllCoroutines();
}
```

#### Lưu ý quan trọng
- Coroutine không phải là thread. Chúng chạy trên main thread và chịu cùng các giới hạn về hiệu năng.
- Dùng `yield return null;` để chờ frame kế tiếp.
- Dùng `yield return new WaitForSeconds(seconds);` để chờ một khoảng thời gian cụ thể.
- Dùng `yield return new WaitUntil(() => condition);` để chờ cho tới khi điều kiện đúng.
- Coroutine có thể lồng nhau, và bạn có thể `yield return` một coroutine khác.

### Hệ thống sự kiện (Event Systems)
Unity cung cấp nhiều cách để xử lý sự kiện trong game. Dưới đây là những cách tiếp cận chính:

#### UnityEvent
UnityEvent là các sự kiện có thể serialize, có thể cấu hình trong Inspector và sử dụng trong script.

```csharp
using UnityEngine;
using UnityEngine.Events;

// UnityEvent cơ bản
public class BasicEventExample : MonoBehaviour {
    // Sự kiện này sẽ hiện trong inspector
    public UnityEvent onGameStart;
    
    void Start() {
        // Phát sự kiện
        onGameStart?.Invoke();
    }
}

// UnityEvent có tham số
[System.Serializable]
public class ScoreEvent : UnityEvent<int> { }

public class ParameterizedEventExample : MonoBehaviour {
    public ScoreEvent onScoreChanged;
    private int score = 0;

    public void AddScore(int points) {
        score += points;
        onScoreChanged?.Invoke(score);
    }
}
```

#### Event và Delegate C#
Các sự kiện truyền thống của C# cung cấp cách tiếp cận dựa trên code nhiều hơn để xử lý sự kiện.

Delegate là con trỏ hàm type-safe, và event là cách phát tín hiệu tới nhiều listener.

```csharp
public class GameEvents : MonoBehaviour {
    // Định nghĩa delegate
    public delegate void GameStateHandler();
    public delegate void ScoreHandler(int newScore);

    // Khai báo sự kiện
    public static event GameStateHandler OnGameStart;
    public static event GameStateHandler OnGameOver;
    public static event ScoreHandler OnScoreChanged;

    // Phương thức để kích hoạt sự kiện
    public static void TriggerGameStart() {
        OnGameStart?.Invoke();
    }

    public static void TriggerGameOver() {
        OnGameOver?.Invoke();
    }

    public static void TriggerScoreChanged(int newScore) {
        OnScoreChanged?.Invoke(newScore);
    }
}

// Ví dụ sử dụng trong class khác
public class Player : MonoBehaviour {
    void OnEnable() {
        // Đăng ký sự kiện
        GameEvents.OnGameStart += HandleGameStart;
        GameEvents.OnGameOver += HandleGameOver;
    }

    void OnDisable() {
        // Hủy đăng ký sự kiện
        GameEvents.OnGameStart -= HandleGameStart;
        GameEvents.OnGameOver -= HandleGameOver;
    }

    private void HandleGameStart() {
        Debug.Log("Game bắt đầu!");
    }

    private void HandleGameOver() {
        Debug.Log("Game kết thúc!");
    }
}
```

### Scriptable Objects
```csharp
// ScriptableObjects là các vùng chứa dữ liệu, dùng để lưu trữ lượng lớn dữ liệu
// độc lập với các thể hiện (instance) của class.
[CreateAssetMenu(fileName = "NewData", menuName = "ScriptableObjects/Data")]
public class Data : ScriptableObject {
    public string dataName;
    public int dataValue;
}

// Sử dụng
Data myData = ScriptableObject.CreateInstance<Data>();
```

### Script Editor tùy chỉnh (Custom Editor Scripts)
```csharp
// Script Custom Editor cho phép bạn tạo inspector và cửa sổ tùy chỉnh trong Unity Editor.
using UnityEditor;
using UnityEngine;

[CustomEditor(typeof(MyComponent))]
public class MyComponentEditor : Editor {
    public override void OnInspectorGUI() {
        DrawDefaultInspector();

        MyComponent myComponent = (MyComponent)target;
        if (GUILayout.Button("Do Something")) {
            myComponent.DoSomething();
        }
    }
}
```

### Async/Await
Async/await là mẫu lập trình giúp đơn giản hóa lập trình bất đồng bộ. Nó cho phép bạn viết code bất đồng bộ trông và hoạt động giống code đồng bộ. Điều này đặc biệt hữu ích cho các thao tác tốn thời gian như:
- Tải tài nguyên
- Yêu cầu mạng
- Thao tác với file
- Tải scene

#### Cấu trúc cơ bản
```csharp
using UnityEngine;
using System.Threading.Tasks;
using System;

public class AsyncAwaitExample : MonoBehaviour
{
    // Cấu trúc async/await cơ bản trong Unity
    private async void Start()
    {
        Debug.Log("Bắt đầu thao tác async");
        await Task.Delay(1000); // Chờ 1 giây
        Debug.Log("Thao tác async hoàn thành");
    }

    // QUAN TRỌNG: Vòng lặp Update và các phương thức MonoBehaviour phải là void
    // Chúng không thể là async Task
    private void Update() { }      // Đúng
    // private async Task Update() {} // Sai!
}
```

#### Tải tài nguyên (Loading Resources)
```csharp
// Tải tài nguyên bất đồng bộ với theo dõi tiến trình
private async Task<Texture2D> LoadTextureAsync()
{
    var resourcePath = "Textures/MyTexture";
    var request = Resources.LoadAsync<Texture2D>(resourcePath);
    
    while (!request.isDone)
    {
        // Báo cáo tiến trình
        Debug.Log($"Đang tải: {request.progress * 100}%");
        await Task.Yield(); // Để các thao tác khác tiếp tục
    }

    return request.asset as Texture2D;
}
```

#### Yêu cầu web (Web Requests)
```csharp
// Thực hiện yêu cầu web với theo dõi tiến trình
private async Task<string> FetchDataAsync(string url)
{
    using var request = UnityWebRequest.Get(url);
    var operation = request.SendWebRequest();

    while (!operation.isDone)
    {
        Debug.Log($"Đang tải xuống: {request.downloadProgress * 100}%");
        await Task.Yield();
    }

    if (request.result != UnityWebRequest.Result.Success)
        throw new Exception($"Tải dữ liệu thất bại: {request.error}");

    return request.downloadHandler.text;
}
```

#### Tải scene (Scene Loading)
```csharp
// Tải scene bất đồng bộ với theo dõi tiến trình
private async Task LoadSceneAsync(string sceneName)
{
    var operation = SceneManager.LoadSceneAsync(sceneName);
    operation.allowSceneActivation = false; // Không kích hoạt ngay

    while (operation.progress < 0.9f) // 0.9 là tiến trình trước khi kích hoạt
    {
        Debug.Log($"Đang tải scene: {operation.progress * 100}%");
        await Task.Yield();
    }

    Debug.Log("Scene đã sẵn sàng để kích hoạt");
    operation.allowSceneActivation = true;
}
```

#### Thao tác song song (Parallel Operations)
```csharp
// Chạy nhiều thao tác async song song
private async Task LoadGameAssetsAsync()
{
    try
    {
        // Bắt đầu nhiều thao tác đồng thời
        var textureTask = LoadTextureAsync();
        var dataTask = FetchDataAsync("https://api.example.com/gamedata");
        var sceneTask = LoadSceneAsync("Level1");

        // Chờ tất cả task hoàn thành
        await Task.WhenAll(textureTask, dataTask, sceneTask);
        
        // Tất cả asset đã được tải
        Debug.Log("Tất cả asset đã được tải thành công");
    }
    catch (Exception e)
    {
        Debug.LogError($"Tải asset thất bại: {e.Message}");
    }
}
```

#### Xử lý hết giờ (Timeout Handling)
```csharp
// Triển khai timeout cho thao tác async
private async Task<T> WithTimeout<T>(Task<T> task, TimeSpan timeout)
{
    var timeoutTask = Task.Delay(timeout);
    var completedTask = await Task.WhenAny(task, timeoutTask);
    
    if (completedTask == timeoutTask)
        throw new TimeoutException("Thao tác đã hết giờ");
            
    return await task; // Trích kết quả hoặc truyền tiếp exception
}

// Ví dụ hoàn chỉnh sử dụng xử lý timeout
private async Task InitializeGameAsync()
{
    try
    {
        // Hiển thị màn hình loading
        ShowLoadingUI();

        // Bắt đầu nhiều thao tác tải với timeout
        var loadingTask = Task.WhenAll(
            LoadTextureAsync(),
            FetchDataAsync("https://api.example.com/gamedata"),
            LoadSceneAsync("MainLevel")
        );

        // Chờ tất cả thao tác với timeout 30 giây
        await WithTimeout(loadingTask, TimeSpan.FromSeconds(30));

        // Ẩn màn hình loading
        HideLoadingUI();
        Debug.Log("Khởi tạo game thành công");
    }
    catch (TimeoutException)
    {
        Debug.LogError("Khởi tạo game đã hết giờ");
        ShowRetryButton();
    }
    catch (Exception e)
    {
        Debug.LogError($"Khởi tạo game thất bại: {e.Message}");
        ShowErrorUI();
    }
}
```

#### Thực hành tốt (Best Practices)
Khi sử dụng async/await trong Unity, hãy tuân theo các thực hành tốt sau:

1. Luôn xử lý exception trong các phương thức async
2. Dùng `Task.Yield()` thay vì `Task.Delay()` cho các thao tác theo từng frame
3. Lưu ý rằng `async void` chỉ nên dùng cho event handler và phương thức MonoBehaviour
4. Dùng `CancellationToken` khi có thể để hỗ trợ hủy bỏ
5. Triển khai xử lý timeout cho các thao tác mạng
6. Không chặn main thread bằng `.Result` hoặc `.Wait()`
7. Dùng `Task.WhenAll` cho các thao tác song song

## Các mẫu thiết kế (Design Patterns)
### Singleton

```csharp
// Định nghĩa class singleton
public class SingletonClass: MonoBehaviour {
    private static SingletonClass instance;

    public static SingletonClass Instance { get { return instance; } }

    private void Awake() {
        if (instance != null && instance != this) {
            Destroy(this.gameObject);
        } else {
            instance = this;
        }
    }

    public void SomeFunction() {
    }
}

// Sử dụng trong class khác
public class AnotherClass: MonoBehaviour {

    private void Awake() {
       SingletonClass.Instance.SomeFunction();
    }
}
```

### Factory Pattern (Mẫu Factory)
```csharp
// Interface cho enemy
public interface IEnemy {
    void Attack();
    void TakeDamage(int damage);
}

// Triển khai cụ thể của enemy: Goblin
public class Goblin : IEnemy {
    public void Attack() => Debug.Log("Goblin đang tấn công!");
    public void TakeDamage(int damage) => Debug.Log($"Goblin nhận {damage} sát thương.");
}

// Triển khai cụ thể của enemy: Orc
public class Orc : IEnemy {
    public void Attack() => Debug.Log("Orc đang tấn công!");
    public void TakeDamage(int damage) => Debug.Log($"Orc nhận {damage} sát thương.");
}

// Interface factory để tạo enemy
public interface IEnemyFactory {
    IEnemy CreateEnemy();
}

// Triển khai factory cụ thể: GoblinFactory
public class GoblinFactory : IEnemyFactory {
    public IEnemy CreateEnemy() => new Goblin();
}

// Triển khai factory cụ thể: OrcFactory
public class OrcFactory : IEnemyFactory {
    public IEnemy CreateEnemy() => new Orc();
}

// Class khách hàng dùng factory để tạo và tương tác với enemy
public class GameManager : MonoBehaviour {
    private void Start() {
        InteractWithEnemy(new GoblinFactory());
        InteractWithEnemy(new OrcFactory());

        // Bạn có thể bổ sung triển khai IEnemy mới
        // mà không cần sửa code khách hàng hiện tại
        // tuân theo nguyên tắc open/closed của thiết kế SOLID
    }

    private void InteractWithEnemy(IEnemyFactory factory) {
        IEnemy enemy = factory.CreateEnemy();

        // Tương tác nhất quán bất kể loại enemy
        enemy.Attack();
        enemy.TakeDamage(20);
    }
}
```

### Observer Pattern (Mẫu quan sát)
```csharp
// Interface observer
public interface IObserver {
    void UpdateObserver(string message);
}

// Triển khai cụ thể của observer
public class ConcreteObserver : IObserver {
    private string name;

    public ConcreteObserver(string name) {
        this.name = name;
    }

    public void UpdateObserver(string message) {
        Debug.Log($"{name} nhận tin nhắn: {message}");
    }
}

// Class Subject
public class Subject {
    private List<IObserver> observers = new List<IObserver>();

    public void AddObserver(IObserver observer) {
        observers.Add(observer);
    }

    public void RemoveObserver(IObserver observer) {
        observers.Remove(observer);
    }

    public void NotifyObservers(string message) {
        foreach (var observer in observers) {
            observer.UpdateObserver(message);
        }
    }
}

// Ví dụ sử dụng
public class ObserverExample : MonoBehaviour {
    private void Start() {
        Subject subject = new Subject();

        ConcreteObserver observer1 = new ConcreteObserver("Observer 1");
        ConcreteObserver observer2 = new ConcreteObserver("Observer 2");

        subject.AddObserver(observer1);
        subject.AddObserver(observer2);

        // Thông báo tới tất cả observer
        subject.NotifyObservers("Xin chào các Observer!");
    }
}

```

### Command Pattern (Mẫu lệnh)
```csharp
// Interface Command
public interface ICommand {
    void Execute();
}

// Các class command cụ thể
public class MoveCommand : ICommand {
    private Transform transform;
    private Vector3 direction;
    private float distance;

    public MoveCommand(Transform transform, Vector3 direction, float distance) {
        this.transform = transform;
        this.direction = direction;
        this.distance = distance;
    }

    public void Execute() {
        transform.Translate(direction * distance);
    }
}

// Class Invoker
public class CommandInvoker {
    private Stack<ICommand> commandStack = new Stack<ICommand>();

    public void ExecuteCommand(ICommand command) {
        commandStack.Push(command);
        command.Execute();
    }

    public void Undo() {
        if (commandStack.Count > 0) {
            var command = commandStack.Pop();
            // Triển khai phương thức undo nếu cần
        }
    }
}

// Sử dụng
public class CommandUser : MonoBehaviour {
    private CommandInvoker invoker = new CommandInvoker();

    void Update() {
        if (Input.GetKeyDown(KeyCode.UpArrow)) {
            ICommand moveUp = new MoveCommand(transform, Vector3.up, 1.0f);
            invoker.ExecuteCommand(moveUp);
        }

        // Bổ sung thêm các hướng khác và invoker.Undo() để undo
    }
}
```

### State Pattern (Mẫu trạng thái)
State Pattern cho phép một đối tượng thay đổi hành vi khi trạng thái bên trong thay đổi. Nó đóng gói hành vi riêng cho từng trạng thái và làm cho các chuyển đổi trạng thái trở nên tường minh.

#### Ví dụ cơ bản
```csharp
// Interface State
public interface IState {
    void Enter();
    void Update();
    void Exit();
}

// Ví dụ triển khai state
public class IdleState : IState {
    public void Enter() => Debug.Log("Đã vào Idle State");
    public void Update() => Debug.Log("Đang cập nhật Idle State");
    public void Exit() => Debug.Log("Đã thoát Idle State");
}

// State machine quản lý chuyển đổi trạng thái
public class StateMachine : MonoBehaviour {
    private IState currentState;

    public void ChangeState(IState newState) {
        currentState?.Exit();
        currentState = newState;
        currentState?.Enter();
    }

    private void Update() {
        currentState?.Update();
    }
}
```

#### Ví dụ chi tiết - Hệ thống hướng dẫn game
Một ví dụ hoàn chỉnh cho thấy cách triển khai hệ thống hướng dẫn/tutorial game bằng State Pattern. Triển khai này minh họa cách:
- Quản lý các trạng thái tutorial khác nhau (di chuyển, chiến đấu, túi đồ)
- Xử lý chuyển đổi trạng thái
- Theo dõi tiến trình của người chơi qua tutorial

👉 [Xem triển khai đầy đủ](Patterns/StatePattern/README.md)

### Strategy Pattern (Mẫu chiến lược)
Strategy Pattern định nghĩa một họ các thuật toán, đóng gói từng thuật toán, và làm cho chúng có thể thay thế cho nhau. Mẫu này cho phép thuật toán thay đổi độc lập với các client sử dụng nó.

#### Ví dụ cơ bản
```csharp
// Interface Strategy
public interface IStrategy {
    void Execute();
}

// Ví dụ triển khai strategy
public class AttackStrategy : IStrategy {
    public void Execute() => Debug.Log("Đang thực hiện tấn công!");
}

// Class Context sử dụng strategy
public class Character : MonoBehaviour {
    private IStrategy strategy;

    public void SetStrategy(IStrategy newStrategy) {
        strategy = newStrategy;
    }

    public void ExecuteStrategy() {
        strategy?.Execute();
    }
}
```

#### Ví dụ chi tiết - Hệ thống chiến đấu
Một ví dụ hoàn chỉnh cho thấy cách triển khai hệ thống chiến đấu linh hoạt bằng Strategy Pattern. Triển khai này minh họa cách:
- Định nghĩa các chiến lược tấn công khác nhau (cận chiến, tầm xa, diện rộng)
- Chuyển đổi giữa các chiến lược lúc runtime
- Đóng gói các thuật toán chiến đấu

👉 [Xem triển khai đầy đủ](Patterns/StrategyPattern/README.md)

### Object Pooling Pattern (Mẫu pooling đối tượng)
```csharp
using System.Collections.Generic;
using UnityEngine;

public class ObjectPool : MonoBehaviour
{
    [System.Serializable]
    public class Pool
    {
        public string tag;
        public GameObject prefab;
        public int size;
    }

    public List<Pool> pools;
    public Dictionary<string, Queue<GameObject>> poolDictionary;

    private void Start()
    {
        poolDictionary = new Dictionary<string, Queue<GameObject>>();

        foreach (Pool pool in pools)
        {
            Queue<GameObject> objectPool = new Queue<GameObject>();

            for (int i = 0; i < pool.size; i++)
            {
                GameObject obj = Instantiate(pool.prefab);
                obj.SetActive(false);
                objectPool.Enqueue(obj);
            }

            poolDictionary.Add(pool.tag, objectPool);
        }
    }

    public GameObject SpawnFromPool(string tag, Vector3 position, Quaternion rotation)
    {
        if (!poolDictionary.ContainsKey(tag))
        {
            Debug.LogWarning("Pool với tag " + tag + " không tồn tại.");
            return null;
        }

        GameObject objectToSpawn = poolDictionary[tag].Dequeue();

        objectToSpawn.SetActive(true);
        objectToSpawn.transform.position = position;
        objectToSpawn.transform.rotation = rotation;

        poolDictionary[tag].Enqueue(objectToSpawn);

        return objectToSpawn;
    }
}

// Ví dụ sử dụng
public class GameManager : MonoBehaviour
{
    public ObjectPool objectPool;

    private void Update()
    {
        if (Input.GetKeyDown(KeyCode.Space))
        {
            objectPool.SpawnFromPool("Bullet", transform.position, Quaternion.identity);
        }
    }
}
```

### Chain of Responsibility Pattern (Mẫu chuỗi trách nhiệm)
Chain of Responsibility tạo ra một chuỗi các đối tượng handler cho một yêu cầu. Mỗi handler chứa tham chiếu tới handler kế tiếp trong chuỗi và quyết định xử lý yêu cầu hoặc chuyển tiếp cho handler kế tiếp.

#### Ví dụ cơ bản
```csharp
// Interface Handler
public interface IHandler {
    void SetNext(IHandler handler);
    void HandleRequest(string request);
}

// Lớp handler cơ sở
public abstract class BaseHandler : IHandler {
    protected IHandler nextHandler;

    public void SetNext(IHandler handler) {
        nextHandler = handler;
    }

    public virtual void HandleRequest(string request) {
        if (nextHandler != null) {
            nextHandler.HandleRequest(request);
        }
    }
}

// Các handler cụ thể
public class UIHandler : BaseHandler {
    public override void HandleRequest(string request) {
        if (request == "UI_CLICK") {
            Debug.Log("UI Handler: Đang xử lý click UI");
        } else {
            base.HandleRequest(request);
        }
    }
}

public class GameplayHandler : BaseHandler {
    public override void HandleRequest(string request) {
        if (request == "PLAYER_MOVE") {
            Debug.Log("Gameplay Handler: Đang xử lý di chuyển người chơi");
        } else {
            base.HandleRequest(request);
        }
    }
}

// Sử dụng
public class InputManager : MonoBehaviour {
    private IHandler handlerChain;

    private void Start() {
        // Thiết lập chuỗi
        var uiHandler = new UIHandler();
        var gameplayHandler = new GameplayHandler();
        
        uiHandler.SetNext(gameplayHandler);
        handlerChain = uiHandler;
    }

    private void Update() {
        // Ví dụ: Xử lý các loại input khác nhau
        if (Input.GetMouseButtonDown(0)) {
            handlerChain.HandleRequest("UI_CLICK");
        }
        if (Input.GetKeyDown(KeyCode.W)) {
            handlerChain.HandleRequest("PLAYER_MOVE");
        }
    }
}
```

#### Ví dụ chi tiết - Hệ thống xử lý đầu vào
Một ví dụ hoàn chỉnh cho thấy cách triển khai hệ thống xử lý input mạnh mẽ bằng Chain of Responsibility Pattern. Triển khai này minh họa cách:
- Xử lý các loại input khác nhau (UI, gameplay, cutscene)
- Xử lý input dựa trên trạng thái game
- Nối nhiều handler với nhau

👉 [Xem triển khai đầy đủ](Patterns/ChainOfResponsibility/README.md)

## Phím tắt (Shortcuts)

### Chỉnh sửa Scene View
```
Q - Công cụ Pan
W - Công cụ Move
E - Công cụ Rotate
R - Công cụ Scale
T - Công cụ Rect
Y - Công cụ Transform

CTRL/CMD + Z - Undo
CTRL/CMD + Y - Redo
CTRL/CMD + S - Save
CTRL/CMD + P - Play/Stop
CTRL/CMD + SHIFT + P - Pause
```

### Điều hướng Scene View
```
Alt + Left Click - Xoay quanh pivot của scene view
Alt + Right Click - Phóng to/thu nhỏ
Middle Mouse - Xoay
Middle Mouse + Alt - Phóng to/thu nhỏ
F - Focus vào đối tượng đang chọn
CTRL/CMD + ALT + F - Frame đối tượng đang chọn
Hold Right Click - Nhìn tự do (kiểu FPS)
```

### Quản lý Hierarchy
```
CTRL/CMD + SHIFT + N - Tạo GameObject rỗng
ALT + SHIFT + N - Tạo GameObject con rỗng
CTRL/CMD + D - Nhân bản đối tượng đang chọn
CTRL/CMD + ALT + F - Frame đối tượng đang chọn
F2 - Đổi tên đối tượng đang chọn
Delete - Xóa đối tượng đang chọn
```

### Bố cục (Layout)
```
CTRL/CMD + 1-5 - Chuyển giữa các layout
SHIFT + Space - Bật/tắt phóng to cửa sổ hiện tại
```

## Các trường hợp sử dụng thực tế (Practical Use Cases)

### Kiểm tra đối tượng có ở trên mặt đất không

```csharp
RaycastHit hit;

// Khác với ví dụ này, phần lớn thời gian bạn nên truyền layerMask làm tham số cuối
// để chỉ bắn ray xuống mặt đất
if (Physics.Raycast(transform.position, Vector3.down, out hit, 0.5f)) {
   Debug.log("Đã chạm thứ gì đó bên dưới!");
}
```

### Lấy transform của một Bone trên cơ thể

```csharp
Animator animator;

Transform transform = animator.GetBoneTransform(HumanBodyBones.Head);
```

### Làm cho đối tượng hướng về camera

```csharp
var camPosition = Camera.main.transform.position;

transform.rotation = Quaternion.LookRotation(transform.position - camPosition);
```

### Camera theo dõi & xoay quanh (follow & orbit)

[Ví dụ đầy đủ](docs/practical-use-cases/camera-follow-orbit.md) – theo dõi mượt mà dùng `Vector3.SmoothDamp` đồng thời xoay quanh qua input yaw/pitch.

```csharp
// Cộng dồn input yaw/pitch
yaw += lookInput.x * orbitSpeed * Time.deltaTime;
pitch = Mathf.Clamp(pitch - lookInput.y * orbitSpeed * Time.deltaTime, pitchLimits.x, pitchLimits.y);

// Tạo phép xoay và đặt vị trí camera
Quaternion rotation = Quaternion.AngleAxis(yaw, Vector3.up) * Quaternion.AngleAxis(pitch, Vector3.right);
Vector3 desiredPosition = target.position + rotation * followOffset;
transform.position = Vector3.SmoothDamp(transform.position, desiredPosition, ref velocity, followSmoothTime);
transform.rotation = Quaternion.LookRotation(target.position - transform.position, Vector3.up);
```

### Làm mờ phần tử UI (Fade UI element)

[Ví dụ đầy đủ](docs/practical-use-cases/fade-ui-element.md) – fade `CanvasGroup` được điều khiển bằng coroutine cho prompt và panel HUD.

```csharp
IEnumerator Fade(CanvasGroup group, float targetAlpha, float duration)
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

```csharp
var nextSceneToLoad = SceneManager.GetActiveScene().buildIndex + 1;
var totalSceneCount = SceneManager.sceneCountInBuildSettings;

if (nextSceneToLoad < totalSceneCount) {
  SceneManager.LoadScene(nextSceneToLoad);
}
```

## Sắp tới (TBD - To Be Documented)

Các chủ đề sau được lên kế hoạch thêm vào tài liệu:

### Lập trình
- [ ] Các chủ đề lập trình nâng cao sắp ra mắt

---

<div align="center">
  <p><em>Được dịch từ bản gốc <a href="https://github.com/ozankasikci/unity-cheat-sheet">ozankasikci/unity-cheat-sheet</a> ❤️</em></p>
</div>

---

> **Nguồn gốc (bản tiếng Anh):** [https://github.com/ozankasikci/unity-cheat-sheet/blob/master/README.md](https://github.com/ozankasikci/unity-cheat-sheet/blob/master/README.md)  
> Repo gốc: [ozankasikci/unity-cheat-sheet](https://github.com/ozankasikci/unity-cheat-sheet) - Vui lòng tham khảo bản gốc để có thông tin cập nhật nhất.
