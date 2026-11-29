# Unity Hệ Thống Input Mới - Hướng Dẫn Đầy Đủ

Package Input System cung cấp cách hiện đại, linh hoạt để xử lý input của người chơi trên mọi nền tảng. Nó là **tiêu chuẩn cho Unity 6** và được khuyến nghị cho mọi dự án mới.

## Legacy vs Hệ thống Input mới

| Tính năng | Legacy (`UnityEngine.Input`) | Mới (`UnityEngine.InputSystem`) |
|---------|------------------------------|----------------------------------|
| Hỗ trợ đa thiết bị | Hạn chế | Tuyệt vời |
| Rebinding lúc runtime | Phải tự code | Hỗ trợ sẵn |
| Input dựa trên Action | Không | Có |
| Type safety | Dựa trên string | Class C# được sinh |
| Mặc định trong Unity 6 | Không | Có |
| Multiplayer local | Phức tạp | PlayerInputManager tích hợp |

## Cài đặt & Thiết lập

### Dự án Unity 6
Input System đã được cài sẵn. Kiểm tra trong **Edit > Project Settings > Player > Active Input Handling** đặt thành **Input System Package (New)** hoặc **Both**.

### Phiên bản Unity cũ hơn
```
Window > Package Manager > Unity Registry > Input System > Install
```

Sau khi cài, Unity sẽ hỏi bạn có muốn bật input backend mới không. Bấm **Yes** và Unity sẽ khởi động lại.

### Câu using cần thiết
```csharp
using UnityEngine.InputSystem;
```

---

## Truy cập thiết bị trực tiếp

Truy cập thiết bị trực tiếp cho phép đọc input ngay lập tức mà không cần thiết lập Input Actions. Phù hợp cho prototype hoặc dự án đơn giản.

### Bàn phím

```csharp
// Kiểm tra phím có đang được giữ
if (Keyboard.current.wKey.isPressed)
{
    // Phím W đang được giữ
}

// Kiểm tra phím vừa được nhấn trong frame này
if (Keyboard.current.spaceKey.wasPressedThisFrame)
{
    // Space vừa được nhấn
}

// Kiểm tra phím vừa được thả trong frame này
if (Keyboard.current.escapeKey.wasReleasedThisFrame)
{
    // Escape vừa được thả
}

// Kiểm tra có bất kỳ phím nào đang được nhấn
if (Keyboard.current.anyKey.isPressed)
{
    // Có phím nào đó đang được nhấn
}
```

### Chuột

```csharp
// Vị trí chuột (tọa độ màn hình)
Vector2 mousePos = Mouse.current.position.ReadValue();

// Di chuyển chuột kể từ frame trước
Vector2 mouseDelta = Mouse.current.delta.ReadValue();

// Bánh xe cuộn (y = cuộn dọc)
Vector2 scroll = Mouse.current.scroll.ReadValue();
float scrollY = scroll.y;

// Các nút chuột
if (Mouse.current.leftButton.isPressed) { }
if (Mouse.current.leftButton.wasPressedThisFrame) { }
if (Mouse.current.rightButton.wasPressedThisFrame) { }
if (Mouse.current.middleButton.isPressed) { }

// Nút bên
if (Mouse.current.forwardButton.wasPressedThisFrame) { }
if (Mouse.current.backButton.wasPressedThisFrame) { }
```

### Tay cầm (Gamepad)

```csharp
// Luôn kiểm tra gamepad có tồn tại không
if (Gamepad.current == null) return;

// Cần analog trái (Vector2, từ -1 đến 1)
Vector2 leftStick = Gamepad.current.leftStick.ReadValue();

// Cần analog phải
Vector2 rightStick = Gamepad.current.rightStick.ReadValue();

// Trục riêng lẻ của cần analog
float leftX = Gamepad.current.leftStick.x.ReadValue();
float leftY = Gamepad.current.leftStick.y.ReadValue();

// Cò (trigger) (từ 0 đến 1)
float leftTrigger = Gamepad.current.leftTrigger.ReadValue();
float rightTrigger = Gamepad.current.rightTrigger.ReadValue();

// D-pad dạng Vector2
Vector2 dpad = Gamepad.current.dpad.ReadValue();

// Các nút mặt (A/B/X/Y trên Xbox, Cross/Circle/Square/Triangle trên PlayStation)
if (Gamepad.current.buttonSouth.wasPressedThisFrame) { } // A / Cross
if (Gamepad.current.buttonEast.wasPressedThisFrame) { }  // B / Circle
if (Gamepad.current.buttonWest.wasPressedThisFrame) { }  // X / Square
if (Gamepad.current.buttonNorth.wasPressedThisFrame) { } // Y / Triangle

// Nút vai
if (Gamepad.current.leftShoulder.wasPressedThisFrame) { }  // LB / L1
if (Gamepad.current.rightShoulder.wasPressedThisFrame) { } // RB / R1

// Nhấn cần analog
if (Gamepad.current.leftStickButton.wasPressedThisFrame) { }  // L3
if (Gamepad.current.rightStickButton.wasPressedThisFrame) { } // R3

// Nút menu
if (Gamepad.current.startButton.wasPressedThisFrame) { }
if (Gamepad.current.selectButton.wasPressedThisFrame) { }
```

### Ví dụ di chuyển bằng tay cầm

```csharp
public class GamepadMovement : MonoBehaviour
{
    public float moveSpeed = 5f;
    public float turnSpeed = 90f;

    void Update()
    {
        if (Gamepad.current == null) return;

        // Di chuyển bằng cần analog trái
        Vector2 move = Gamepad.current.leftStick.ReadValue();
        transform.Translate(move.x * moveSpeed * Time.deltaTime, 0, move.y * moveSpeed * Time.deltaTime);

        // Xoay bằng cần analog phải
        Vector2 look = Gamepad.current.rightStick.ReadValue();
        transform.Rotate(0, look.x * turnSpeed * Time.deltaTime, 0);
    }
}
```

### Cảm ứng (Touchscreen)

```csharp
if (Touchscreen.current == null) return;

// Chạm chính
var touch = Touchscreen.current.primaryTouch;

if (touch.press.isPressed)
{
    Vector2 position = touch.position.ReadValue();
    Vector2 delta = touch.delta.ReadValue();
}

// Tất cả các chạm
foreach (var t in Touchscreen.current.touches)
{
    if (t.press.isPressed)
    {
        Vector2 pos = t.position.ReadValue();
    }
}
```

---

## Input Actions

Input Actions cung cấp một lớp trừu tượng giữa code của bạn và input vật lý. Đây là **cách tiếp cận được khuyến nghị** cho game production.

### Lợi ích
- Cùng code hoạt động cho bàn phím, tay cầm, cảm ứng
- Người chơi có thể rebind lúc runtime
- Dễ quản lý các sơ đồ input phức tạp
- Type-safe với class C# được sinh

### Tạo Input Action Assets

1. **Tạo asset**: Chuột phải trong Project > Create > Input Actions
2. **Mở editor**: Bấm đúp vào file `.inputactions`
3. **Tạo Action Map**: ví dụ: "Gameplay", "UI", "Vehicle"
4. **Thêm Action**: ví dụ: "Move", "Jump", "Fire"
5. **Thêm Binding**: Ánh xạ tới bàn phím, chuột, tay cầm
6. **Sinh class C#**: Tick "Generate C# Class" trong inspector của asset
7. **Áp dụng**: Bấm "Apply" để lưu thay đổi

### Loại Action

| Loại | Trường hợp sử dụng | Ví dụ |
|------|----------|---------|
| **Value** | Input liên tục | Cần analog di chuyển, vị trí chuột |
| **Button** | Nhấn/thả rời rạc | Nhảy, bắn, tương tác |
| **Pass-Through** | Mọi input không xử lý | Input thiết bị thô |

### Composite Bindings

Kết hợp nhiều input thành một giá trị (ví dụ: WASD thành Vector2):

1. Thêm Action loại **Value** và control type **Vector2**
2. Thêm binding > **2D Vector Composite**
3. Đặt Up=W, Down=S, Left=A, Right=D
4. Thêm binding khác cho **Gamepad Left Stick**

Giờ một action xử lý cả WASD và tay cầm!

---

## Sử dụng Input Actions trong code

### Cách 1: Component PlayerInput (Thân thiện với Designer)

Cách tiếp cận đơn giản nhất - không cần code cho thiết lập cơ bản.

1. Thêm component **PlayerInput** vào GameObject
2. Gán Input Action Asset của bạn
3. Đặt **Behavior** thành "Send Messages" hoặc "Invoke Unity Events"
4. Triển khai các phương thức callback:

```csharp
public class PlayerController : MonoBehaviour
{
    // Được component PlayerInput tự động gọi
    void OnMove(InputValue value)
    {
        Vector2 movement = value.Get<Vector2>();
        // Sử dụng movement...
    }

    void OnJump(InputValue value)
    {
        // Nhảy!
    }

    void OnFire(InputValue value)
    {
        // Bắn!
    }
}
```

### Cách 2: Class C# được sinh (Type-Safe)

Tốt nhất cho dự án lớn. Cung cấp IntelliSense và kiểm tra lúc compile.

1. Chọn asset `.inputactions` của bạn
2. Trong Inspector, tick **Generate C# Class**
3. Bấm **Apply**

```csharp
public class PlayerController : MonoBehaviour
{
    private MyGameControls controls; // Tên class được sinh tự động

    void Awake()
    {
        controls = new MyGameControls();
    }

    void OnEnable()
    {
        controls.Gameplay.Enable();
        
        // Đăng ký sự kiện
        controls.Gameplay.Jump.performed += OnJump;
        controls.Gameplay.Fire.performed += OnFire;
    }

    void OnDisable()
    {
        // Luôn hủy đăng ký!
        controls.Gameplay.Jump.performed -= OnJump;
        controls.Gameplay.Fire.performed -= OnFire;
        
        controls.Gameplay.Disable();
    }

    void Update()
    {
        // Polling cho input liên tục
        Vector2 move = controls.Gameplay.Move.ReadValue<Vector2>();
        transform.Translate(move.x * Time.deltaTime, 0, move.y * Time.deltaTime);
    }

    void OnJump(InputAction.CallbackContext context)
    {
        Debug.Log("Nhảy!");
    }

    void OnFire(InputAction.CallbackContext context)
    {
        Debug.Log("Bắn!");
    }
}
```

### Cách 3: InputActionReference (Thân thiện với Editor)

Tham chiếu action trực tiếp trong Inspector mà không cần sinh class.

```csharp
public class PlayerController : MonoBehaviour
{
    [SerializeField] private InputActionReference moveAction;
    [SerializeField] private InputActionReference jumpAction;
    [SerializeField] private InputActionReference fireAction;

    void OnEnable()
    {
        moveAction.action.Enable();
        jumpAction.action.Enable();
        fireAction.action.Enable();
        
        jumpAction.action.performed += OnJump;
    }

    void OnDisable()
    {
        jumpAction.action.performed -= OnJump;
        
        moveAction.action.Disable();
        jumpAction.action.Disable();
        fireAction.action.Disable();
    }

    void Update()
    {
        Vector2 move = moveAction.action.ReadValue<Vector2>();
        // Sử dụng move...
    }

    void OnJump(InputAction.CallbackContext context)
    {
        Debug.Log("Nhảy!");
    }
}
```

---

## Callback vs Polling

### Dựa trên Callback (Event-Driven)

Tốt cho: Hành động rời rạc như nhảy, bắn, tương tác.

```csharp
void OnEnable()
{
    jumpAction.performed += OnJump;
    jumpAction.started += OnJumpStart;    // Nút vừa nhấn
    jumpAction.canceled += OnJumpCancel;  // Nút vừa thả
}

void OnJump(InputAction.CallbackContext context)
{
    // Kích hoạt một lần khi action được thực hiện
    Jump();
}

void OnJumpStart(InputAction.CallbackContext context)
{
    // Nút vừa nhấn - bắt đầu nạp lực nhảy
    StartCharging();
}

void OnJumpCancel(InputAction.CallbackContext context)
{
    // Nút được thả - giải phóng lực nhảy đã nạp
    ReleaseCharge();
}
```

### Dựa trên Polling (Kiểm tra mỗi frame)

Tốt cho: Input liên tục như di chuyển, xoay camera.

```csharp
void Update()
{
    // Đọc giá trị hiện tại
    Vector2 move = moveAction.ReadValue<Vector2>();
    
    // Kiểm tra có được kích hoạt frame này không
    if (jumpAction.triggered)
    {
        Jump();
    }
    
    // Kiểm tra trạng thái frame cụ thể
    if (fireAction.WasPressedThisFrame())
    {
        StartFiring();
    }
    
    if (fireAction.WasReleasedThisFrame())
    {
        StopFiring();
    }
}
```

### Update vs FixedUpdate

```csharp
private bool jumpRequested;

void Update()
{
    // Đọc input trong Update để phản hồi nhanh
    if (jumpAction.WasPressedThisFrame())
    {
        jumpRequested = true;
    }
    
    // Xoay camera - làm trong Update
    Vector2 look = lookAction.ReadValue<Vector2>();
    transform.Rotate(0, look.x * sensitivity * Time.deltaTime, 0);
}

void FixedUpdate()
{
    // Áp dụng vật lý trong FixedUpdate
    Vector2 move = moveAction.ReadValue<Vector2>();
    rb.AddForce(new Vector3(move.x, 0, move.y) * moveForce);
    
    if (jumpRequested)
    {
        rb.AddForce(Vector3.up * jumpForce, ForceMode.Impulse);
        jumpRequested = false;
    }
}
```

---

## Ví dụ thực tế

### Di chuyển nhân vật hoàn chỉnh

```csharp
using UnityEngine;
using UnityEngine.InputSystem;

public class PlayerMovement : MonoBehaviour
{
    [Header("References")]
    [SerializeField] private InputActionReference moveAction;
    [SerializeField] private InputActionReference jumpAction;
    [SerializeField] private InputActionReference sprintAction;
    
    [Header("Settings")]
    [SerializeField] private float walkSpeed = 5f;
    [SerializeField] private float sprintSpeed = 10f;
    [SerializeField] private float jumpForce = 5f;
    
    private Rigidbody rb;
    private bool isGrounded;
    private bool jumpRequested;

    void Awake()
    {
        rb = GetComponent<Rigidbody>();
    }

    void OnEnable()
    {
        moveAction.action.Enable();
        jumpAction.action.Enable();
        sprintAction.action.Enable();
        
        jumpAction.action.performed += OnJump;
    }

    void OnDisable()
    {
        jumpAction.action.performed -= OnJump;
        
        moveAction.action.Disable();
        jumpAction.action.Disable();
        sprintAction.action.Disable();
    }

    void OnJump(InputAction.CallbackContext context)
    {
        if (isGrounded)
        {
            jumpRequested = true;
        }
    }

    void FixedUpdate()
    {
        // Di chuyển
        Vector2 input = moveAction.action.ReadValue<Vector2>();
        float speed = sprintAction.action.IsPressed() ? sprintSpeed : walkSpeed;
        
        Vector3 move = new Vector3(input.x, 0, input.y) * speed;
        // Unity 6+: dùng linearVelocity (Unity < 6 dùng rb.velocity)
        rb.linearVelocity = new Vector3(move.x, rb.linearVelocity.y, move.z);
        
        // Nhảy
        if (jumpRequested)
        {
            rb.AddForce(Vector3.up * jumpForce, ForceMode.Impulse);
            jumpRequested = false;
        }
    }

    void OnCollisionStay(Collision collision)
    {
        isGrounded = true;
    }

    void OnCollisionExit(Collision collision)
    {
        isGrounded = false;
    }
}
```

### Mouse Look (Camera người thứ nhất/thứ ba)

```csharp
using UnityEngine;
using UnityEngine.InputSystem;

public class MouseLook : MonoBehaviour
{
    [SerializeField] private InputActionReference lookAction;
    [SerializeField] private float sensitivity = 0.1f;
    [SerializeField] private float maxPitch = 85f;
    
    [SerializeField] private Transform playerBody; // Cho xoay ngang
    
    private float pitch = 0f;

    void OnEnable()
    {
        lookAction.action.Enable();
        Cursor.lockState = CursorLockMode.Locked;
    }

    void OnDisable()
    {
        lookAction.action.Disable();
        Cursor.lockState = CursorLockMode.None;
    }

    void Update()
    {
        Vector2 look = lookAction.action.ReadValue<Vector2>();
        
        // Xoay ngang (xoay player body)
        playerBody.Rotate(Vector3.up * look.x * sensitivity);
        
        // Xoay dọc (xoay camera)
        pitch -= look.y * sensitivity;
        pitch = Mathf.Clamp(pitch, -maxPitch, maxPitch);
        transform.localRotation = Quaternion.Euler(pitch, 0, 0);
    }
}
```

### Giữ và Thả (Charge Attack)

```csharp
using UnityEngine;
using UnityEngine.InputSystem;

public class ChargeAttack : MonoBehaviour
{
    [SerializeField] private InputActionReference chargeAction;
    [SerializeField] private float maxChargeTime = 2f;
    
    private float chargeTime;
    private bool isCharging;

    void OnEnable()
    {
        chargeAction.action.Enable();
        chargeAction.action.started += OnChargeStart;
        chargeAction.action.canceled += OnChargeRelease;
    }

    void OnDisable()
    {
        chargeAction.action.started -= OnChargeStart;
        chargeAction.action.canceled -= OnChargeRelease;
        chargeAction.action.Disable();
    }

    void OnChargeStart(InputAction.CallbackContext context)
    {
        isCharging = true;
        chargeTime = 0f;
    }

    void OnChargeRelease(InputAction.CallbackContext context)
    {
        if (isCharging)
        {
            float chargePercent = Mathf.Clamp01(chargeTime / maxChargeTime);
            Fire(chargePercent);
            isCharging = false;
        }
    }

    void Update()
    {
        if (isCharging)
        {
            chargeTime += Time.deltaTime;
            // Hiển thị UI nạp...
        }
    }

    void Fire(float power)
    {
        Debug.Log($"Bắn với {power * 100}% lực!");
    }
}
```

---

## Rebinding lúc runtime

Cho phép người chơi tùy chỉnh điều khiển lúc runtime.

### Hiển thị binding hiện tại

```csharp
using UnityEngine;
using UnityEngine.InputSystem;
using TMPro;

public class BindingDisplay : MonoBehaviour
{
    [SerializeField] private InputActionReference action;
    [SerializeField] private TMP_Text bindingText;
    [SerializeField] private int bindingIndex = 0; // 0 cho binding đầu tiên

    void Start()
    {
        UpdateDisplay();
    }

    void UpdateDisplay()
    {
        bindingText.text = action.action.GetBindingDisplayString(bindingIndex);
    }
}
```

### Rebinding tương tác

```csharp
using UnityEngine;
using UnityEngine.InputSystem;
using UnityEngine.UI;
using TMPro;

public class RebindUI : MonoBehaviour
{
    [SerializeField] private InputActionReference actionToRebind;
    [SerializeField] private int bindingIndex = 0;
    [SerializeField] private Button rebindButton;
    [SerializeField] private TMP_Text bindingText;
    [SerializeField] private GameObject waitingOverlay;

    private InputActionRebindingExtensions.RebindingOperation rebindOperation;

    void Start()
    {
        rebindButton.onClick.AddListener(StartRebinding);
        UpdateBindingDisplay();
    }

    void StartRebinding()
    {
        // Tắt action trong khi rebind
        actionToRebind.action.Disable();
        
        rebindButton.interactable = false;
        waitingOverlay.SetActive(true);

        rebindOperation = actionToRebind.action.PerformInteractiveRebinding(bindingIndex)
            .WithControlsExcluding("<Mouse>/position")
            .WithControlsExcluding("<Mouse>/delta")
            .WithCancelingThrough("<Keyboard>/escape")
            .OnComplete(operation => RebindComplete())
            .OnCancel(operation => RebindCanceled())
            .Start();
    }

    void RebindComplete()
    {
        rebindOperation.Dispose();
        rebindOperation = null;

        rebindButton.interactable = true;
        waitingOverlay.SetActive(false);
        
        actionToRebind.action.Enable();
        UpdateBindingDisplay();
    }

    void RebindCanceled()
    {
        rebindOperation.Dispose();
        rebindOperation = null;

        rebindButton.interactable = true;
        waitingOverlay.SetActive(false);
        
        actionToRebind.action.Enable();
    }

    void UpdateBindingDisplay()
    {
        bindingText.text = actionToRebind.action.GetBindingDisplayString(bindingIndex);
    }

    void OnDestroy()
    {
        rebindOperation?.Dispose();
    }
}
```

### Lưu và Tải binding

```csharp
using UnityEngine;
using UnityEngine.InputSystem;

public class BindingSaveLoad : MonoBehaviour
{
    [SerializeField] private InputActionAsset inputActions;
    
    private const string BINDINGS_KEY = "InputBindings";

    public void SaveBindings()
    {
        string json = inputActions.SaveBindingOverridesAsJson();
        PlayerPrefs.SetString(BINDINGS_KEY, json);
        PlayerPrefs.Save();
    }

    public void LoadBindings()
    {
        if (PlayerPrefs.HasKey(BINDINGS_KEY))
        {
            string json = PlayerPrefs.GetString(BINDINGS_KEY);
            inputActions.LoadBindingOverridesFromJson(json);
        }
    }

    public void ResetToDefaults()
    {
        inputActions.RemoveAllBindingOverrides();
        PlayerPrefs.DeleteKey(BINDINGS_KEY);
    }

    void Awake()
    {
        LoadBindings();
    }
}
```

---

## Thực hành tốt

### 1. Luôn Enable/Disable các Action
```csharp
void OnEnable()
{
    myAction.action.Enable();
}

void OnDisable()
{
    myAction.action.Disable();
}
```

### 2. Luôn hủy đăng ký Callback
```csharp
void OnEnable()
{
    jumpAction.performed += OnJump;
}

void OnDisable()
{
    jumpAction.performed -= OnJump; // Ngăn rò rỉ bộ nhớ!
}
```

### 3. Kiểm tra thiết bị khả dụng
```csharp
void Update()
{
    if (Gamepad.current == null) return; // Không có tay cầm kết nối
    
    Vector2 stick = Gamepad.current.leftStick.ReadValue();
}
```

### 4. Dùng Action Map cho trạng thái game
```csharp
void EnterMenu()
{
    controls.Gameplay.Disable();
    controls.UI.Enable();
}

void ExitMenu()
{
    controls.UI.Disable();
    controls.Gameplay.Enable();
}
```

### 5. Cache giá trị InputActionReference
```csharp
// Tốt - cache action
private InputAction cachedMoveAction;

void Awake()
{
    cachedMoveAction = moveActionRef.action;
}

void Update()
{
    Vector2 move = cachedMoveAction.ReadValue<Vector2>();
}
```

---

## Tham chiếu nhanh

### Truy cập thiết bị
```csharp
Keyboard.current      // Bàn phím hiện tại
Mouse.current         // Chuột hiện tại
Gamepad.current       // Tay cầm đầu tiên được kết nối
Gamepad.all[0]        // Tay cầm cụ thể theo index
Touchscreen.current   // Màn hình cảm ứng hiện tại
```

### Trạng thái nút
```csharp
button.isPressed              // Đang được giữ
button.wasPressedThisFrame    // Vừa nhấn trong frame này
button.wasReleasedThisFrame   // Vừa thả trong frame này
```

### Trạng thái Action
```csharp
action.triggered              // Được thực hiện trong frame này
action.WasPressedThisFrame()  // Bắt đầu trong frame này
action.WasReleasedThisFrame() // Hủy trong frame này
action.ReadValue<T>()         // Giá trị hiện tại
action.IsPressed()            // Đang hoạt động
```

### Hệ thống Enable/Disable
```csharp
action.Enable() / action.Disable()        // Action đơn
actionMap.Enable() / actionMap.Disable()  // Action map
asset.Enable() / asset.Disable()          // Toàn bộ asset
```

### Callback
```csharp
action.started += ctx => { };   // Input bắt đầu
action.performed += ctx => { }; // Input được thực hiện (sự kiện chính)
action.canceled += ctx => { };  // Input kết thúc
```

---

## Lỗi thường gặp

1. **Action phải được Enable**: Action không hoạt động cho tới khi bạn gọi `.Enable()`
2. **Disable trong OnDisable**: Ngăn sự kiện input lạc và rò rỉ bộ nhớ
3. **Hủy đăng ký Callback**: Luôn hủy đăng ký trong `OnDisable` hoặc `OnDestroy`
4. **Kiểm tra null thiết bị**: `Gamepad.current` là null khi không có tay cầm kết nối
5. **Tên class được sinh**: Class được sinh dùng tên file `.inputactions` của bạn
6. **Binding Index**: Khi rebind, dùng đúng binding index (0 = binding đầu tiên)
7. **Input vật lý**: Đọc input trong `Update`, áp dụng vật lý trong `FixedUpdate`

---

> **Nguồn gốc (bản tiếng Anh):** [https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/input/new-input-system.md](https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/input/new-input-system.md)  
> Repo gốc: [ozankasikci/unity-cheat-sheet](https://github.com/ozankasikci/unity-cheat-sheet) - Vui lòng tham khảo bản gốc để có thông tin cập nhật nhất.
