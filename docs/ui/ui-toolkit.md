# Unity UI Toolkit & Runtime Data Binding (Unity 6)

**UI Toolkit** là hệ thống giao diện hiện đại của Unity lấy cảm hứng từ chuẩn Web: cấu trúc bằng **UXML** (giống HTML), tạo kiểu bằng **USS** (giống CSS Flexbox), thiết kế trực quan bằng **UI Builder**, và điều khiển qua C# (`UnityEngine.UIElements`).

Từ **Unity 6**, UI Toolkit hỗ trợ **Runtime Data Binding** giúp đồng bộ trực tiếp dữ liệu C# / ScriptableObject với UI mà không cần viết hàng chục dòng cập nhật thủ công mỗi khi giá trị đổi.

## So sánh uGUI (Canvas) vs UI Toolkit

| Tiêu chí | uGUI (`UnityEngine.UI`) | UI Toolkit (`UnityEngine.UIElements`) |
| --- | --- | --- |
| Quy trình thiết kế | Kéo thả GameObject trong Scene/Hierarchy | UXML + USS + UI Builder (tách biệt khỏi Scene) |
| Hiệu năng UI phức tạp | Cần tách nhiều Canvas để tránh rebuild | Tối ưu tốt cho inventory, danh sách lớn (`ListView` ảo hóa) |
| Runtime Data Binding | Không có sẵn | **Tích hợp sẵn từ Unity 6 (`[CreateProperty]`)** |
| World-space UI & Shader/Particle UI | Rất mạnh, hỗ trợ trưởng thành | Đang mở rộng dần qua các bản Unity 6.x |
| Phù hợp nhất cho | Game UI có nhiều hiệu ứng 3D/Particle/World Space | HUD phức tạp, RPG Inventory, Menu, Settings, Editor Tool |

## 1. Truy vấn phần tử và bắt sự kiện (`UIDocument`)

Gắn component **`UIDocument`** lên một GameObject, gán asset `.uxml` và `PanelSettings`, sau đó gắn script điều khiển:

```csharp
using UnityEngine;
using UnityEngine.UIElements;

[RequireComponent(typeof(UIDocument))]
public class MainMenuController : MonoBehaviour
{
    private Button playButton;
    private Label statusLabel;

    private void OnEnable()
    {
        VisualElement root = GetComponent<UIDocument>().rootVisualElement;

        // Truy vấn phần tử theo name (tương tự querySelector)
        playButton = root.Q<Button>("play-button");
        statusLabel = root.Q<Label>("status-label");

        if (playButton != null)
        {
            playButton.clicked += OnPlayClicked;
        }
    }

    private void OnDisable()
    {
        if (playButton != null)
        {
            playButton.clicked -= OnPlayClicked;
        }
    }

    private void OnPlayClicked()
    {
        statusLabel.text = "Đang vào màn chơi...";
        // Thêm/bỏ class USS để kích hoạt transition/animation
        playButton.AddToClassList("button--active");
    }
}
```

### Các mẹo truy vấn & thao tác nhanh

```csharp
// Tìm phần tử đầu tiên theo tên hoặc class USS
Button btn = root.Q<Button>("confirm-btn");
VisualElement card = root.Q<VisualElement>(className: "item-card");

// Duyệt tất cả nút có cùng class
root.Query<Button>(className: "tab-btn").ForEach(tab =>
{
    tab.RegisterCallback<ClickEvent>(evt => Debug.Log($"Tab: {tab.name}"));
});

// Ẩn/hiện phần tử (DisplayStyle.None bỏ qua hoàn toàn layout; Visibility.Hidden vẫn giữ chỗ)
card.style.display = DisplayStyle.None;

// Transform chuẩn từ Unity 6.2+ (thay cho VisualElement.transform đã bị deprecated!)
card.style.translate = new Translate(Length.Pixels(20), 0);
card.style.scale = new Scale(new Vector2(1.05f, 1.05f));
card.style.rotate = new Rotate(Angle.Degrees(5f));
```

## 2. Runtime Data Binding (Unity 6)

### Bước 1: Tạo nguồn dữ liệu với `[CreateProperty]`

Đánh dấu property bằng `[CreateProperty]` (`using Unity.Properties;`) để hệ thống binding của Unity 6 nhận diện mà không cần reflection chậm:

```csharp
using Unity.Properties;
using UnityEngine;

[CreateAssetMenu(fileName = "PlayerHudData", menuName = "Game/UI/Player HUD Data")]
public class PlayerHudDataSO : ScriptableObject
{
    [SerializeField] private int health = 100;
    [SerializeField] private int maxHealth = 100;

    [CreateProperty]
    public int Health
    {
        get => health;
        set => health = Mathf.Clamp(value, 0, maxHealth);
    }

    [CreateProperty]
    public string HealthText => $"{health} / {maxHealth}";
}
```

### Bước 2: Khai báo `binding-path` trong UXML (hoặc UI Builder)

```xml
<ui:UXML xmlns:ui="UnityEngine.UIElements">
    <ui:VisualElement name="hud-root">
        <ui:Label name="health-label" binding-path="HealthText" />
        <ui:IntegerField label="Máu" binding-path="Health" />
    </ui:VisualElement>
</ui:UXML>
```

### Bước 3: Gán `dataSource` hoặc tạo `DataBinding` bằng C#

```csharp
using Unity.Properties;
using UnityEngine;
using UnityEngine.UIElements;

[RequireComponent(typeof(UIDocument))]
public class PlayerHudBinder : MonoBehaviour
{
    [SerializeField] private PlayerHudDataSO hudData;

    private void OnEnable()
    {
        VisualElement root = GetComponent<UIDocument>().rootVisualElement;

        // Mọi phần tử con trong cây VisualElement sẽ tự động kế thừa dataSource này!
        root.dataSource = hudData;

        // Hoặc gắn DataBinding hoàn toàn bằng C# (không cần gõ chuỗi trong UXML):
        var healthLabel = root.Q<Label>("health-label");
        healthLabel?.SetBinding(nameof(Label.text), new DataBinding
        {
            dataSourcePath = PropertyPath.FromName(nameof(PlayerHudDataSO.HealthText)),
            bindingMode = BindingMode.ToTarget // Data -> UI (hoặc TwoWay cho input field)
        });
    }
}
```

## Thực hành tốt với UI Toolkit

- **Luôn truy vấn trong `OnEnable()`** (không phải `Awake()`), vì `UIDocument` xây dựng lại `rootVisualElement` mỗi khi component được enable.
- **Tách riêng bố cục (`.uxml`), giao diện (`.uss`) và logic (`.cs`)** — dễ tái sử dụng theme và làm việc nhóm không xung đột file Scene.
- **Dùng `ListView` thay cho `ScrollView`** khi hiển thị hàng trăm dòng (bảng xếp hạng, kho đồ) để tận dụng cơ chế tái sử dụng phần tử (virtualization).
- **Tránh dùng `VisualElement.transform`** trên Unity 6.2+; hãy dùng `style.translate`, `style.rotate`, `style.scale`.
