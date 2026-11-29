# Tổ Chức Dự Án, Quy Ước Code & Best Practices

Một dự án Unity gọn gàng ngay từ ngày đầu giúp giảm thời gian biên dịch (compile), tránh xung đột Git và giúp đội nhóm dễ bảo trì khi game phình to. Các nguyên tắc dưới đây được tổng hợp từ *Unity Official Style Guide* và các dự án mã nguồn mở tiêu biểu như *jaayap/Unity_Best_Practices*.

## 1. Cấu trúc thư mục chuẩn (`_Project/`)

Đặt toàn bộ tài nguyên **do team tự tạo** vào một thư mục gốc có tiền tố `_Project` (dấu `_` giúp thư mục luôn nằm trên cùng) để tách biệt rõ ràng với các plugin/asset tải từ Asset Store:

```text
Assets/
├── _Project/
│   ├── Art/
│   │   ├── Animations/
│   │   ├── Materials/
│   │   ├── Models/
│   │   ├── Shaders/
│   │   └── Textures/
│   ├── Audio/
│   │   ├── BGM/
│   │   └── SFX/
│   ├── Prefabs/
│   │   ├── Characters/
│   │   ├── Environment/
│   │   └── UI/
│   ├── Scenes/
│   │   ├── Boot.unity
│   │   ├── MainMenu.unity
│   │   └── Gameplay/
│   ├── ScriptableObjects/
│   │   ├── Configs/
│   │   └── Events/
│   ├── Scripts/
│   │   ├── Core/
│   │   ├── Gameplay/
│   │   ├── UI/
│   │   └── Editor/
│   ├── Settings/          # URP, InputActions, AudioMixer
│   └── Tests/
│       ├── EditMode/
│       └── PlayMode/
└── Plugins/               # SDK và Asset bên thứ ba (không chỉnh sửa trực tiếp)
```

## 2. Quy ước đặt tên C# (Theo chuẩn Unity & Microsoft)

| Thành phần | Quy ước | Ví dụ |
| --- | --- | --- |
| Class / Struct / Enum / Method / Property | `PascalCase` | `PlayerHealth`, `TakeDamage()`, `MaxHealth` |
| Interface | Tiền tố `I` + `PascalCase` | `IDamageable`, `IState`, `IObjectPool` |
| Biến cục bộ / Tham số hàm | `camelCase` | `moveSpeed`, `hitPoint` |
| Field `private` / `[SerializeField]` | `camelCase` hoặc `_camelCase` *(thống nhất toàn dự án)* | `[SerializeField] private float moveSpeed;` |
| Hằng số / `static readonly` | `PascalCase` | `private const int MaxSlots = 20;` |
| Sự kiện (`event`) | `PascalCase`, dùng thì hiện tại/quá khứ | `OnHealthChanged`, `OnDied` |
| ScriptableObject | Hậu tố `SO` (tùy chọn nhưng rất dễ phân biệt) | `WeaponStatsSO`, `VoidEventChannelSO` |

> **Nguyên tắc vàng Encapsulation:** Luôn dùng **`[SerializeField] private`** thay vì `public` cho các biến chỉ cần chỉnh trong Inspector, để các class khác không vô tình ghi đè từ bên ngoài.

## 3. Assembly Definitions (`.asmdef`) — Tăng tốc biên dịch & Chống Code Rối

Mặc định Unity gom toàn bộ script vào 1 assembly khổng lồ (`Assembly-CSharp.dll`). Mỗi lần bạn sửa 1 dòng code, Unity phải biên dịch lại toàn bộ dự án!

Tạo file `.asmdef` cho từng module (ví dụ: `MyGame.Core.asmdef`, `MyGame.Gameplay.asmdef`, `MyGame.UI.asmdef`, `MyGame.Editor.asmdef`):
- **Tăng tốc Compile rõ rệt:** Sửa file trong `MyGame.UI` chỉ biên dịch lại đúng assembly đó.
- **Ép kiến trúc phụ thuộc một chiều (Acyclic Dependency Graph):**
  ```text
  UI ─────────► Core ◄───────── Gameplay
  (UI và Gameplay đều biết Core, nhưng Core KHÔNG biết UI hay Gameplay)
  ```
- **Bắt buộc cho Unit Test:** Unity Test Framework (`EditMode` / `PlayMode`) yêu cầu tách assembly riêng cho thư mục `Tests/`.

## 4. Nguyên tắc SOLID áp dụng trong Unity

1. **S — Single Responsibility (Đơn trách nhiệm):** Chia `Player` thành các component nhỏ độc lập: `PlayerInputReader`, `PlayerMovement`, `PlayerHealth`, `PlayerAnimator` — thay vì 1 file `PlayerController.cs` dài 1.500 dòng.
2. **O — Open/Closed:** Dùng **[Strategy Pattern](../design-patterns/strategy-pattern.md)** hoặc `ScriptableObject` để thêm vũ khí/kỹ năng mới bằng cách tạo class/asset mới mà không cần sửa `switch-case` cũ.
3. **L — Liskov Substitution:** Các lớp con kế thừa `IEnemy` / `IAttackStrategy` phải thay thế được nhau mà không làm hỏng logic bên gọi.
4. **I — Interface Segregation:** Tách nhỏ interface thành `IDamageable`, `IInteractable`, `IPoolable` thay vì 1 interface khổng lồ bắt mọi đối tượng triển khai hàm không cần thiết.
5. **D — Dependency Inversion:** Phụ thuộc vào abstraction (`IAudioService`, `IDamageable`, `IntEventChannelSO`) thay vì tham chiếu cứng vào class cụ thể.

## 5. Vào Play Mode tức thì (Enter Play Mode Options) & Domain Reload

Để giảm thời gian chờ vào Play Mode từ vài giây xuống dưới 0.5 giây:
- Vào **Edit > Project Settings > Editor > Enter Play Mode Settings** → bật **Enter Play Mode Options** và tắt **Reload Domain**.
- **Lưu ý bắt buộc khi tắt Reload Domain:** Mọi biến `static` và `static event` sẽ **không tự reset** giữa các lần Play! Hãy chủ động dọn sạch chúng bằng `[RuntimeInitializeOnLoadMethod(RuntimeInitializeLoadType.SubsystemRegistration)]`.

```csharp
public static class MatchState
{
    public static int TotalScore;

    [RuntimeInitializeOnLoadMethod(RuntimeInitializeLoadType.SubsystemRegistration)]
    private static void ResetStatics()
    {
        TotalScore = 0;
    }
}
```

## 6. Mẹo Git & Prefab cho làm việc nhóm

- Luôn bật **Asset Serialization = Force Text** và **Version Control = Visible Meta Files** (mặc định trên Unity hiện đại).
- Dùng chuẩn **`.gitignore` cho Unity** (bỏ qua `Library/`, `Temp/`, `Obj/`, `Build/`, `Builds/`, `Logs/`, `UserSettings/`, `*.csproj`, `*.sln`).
- **Tận dụng Nested Prefabs & Prefab Variants:** Đừng chỉnh trực tiếp mọi thứ trong Scene; hãy biến từng cụm UI, nhân vật, khu vực môi trường thành Prefab riêng để nhiều thành viên cùng sửa mà không xung đột file `.unity`.
- **Unity Test Framework (`Window > General > Test Runner`):** Tách logic thuần (tính sát thương, inventory, công thức cấp độ) ra khỏi `MonoBehaviour` thành class C# thuần để viết **EditMode Unit Test** chạy trong vài mili-giây!
