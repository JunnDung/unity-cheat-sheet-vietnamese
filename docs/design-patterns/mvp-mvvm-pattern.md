# Unity MVP / MVVM Pattern - Tách Biệt UI và Logic

Học hỏi từ cuốn e-book chính thức *Level up your code with game programming patterns* của Unity (`Unity-Technologies/game-programming-patterns-demo`), **MVP (Model–View–Presenter)** và **MVVM (Model–View–ViewModel)** là hai mẫu kiến trúc giúp tách hoàn toàn **dữ liệu/luật chơi** khỏi **giao diện hiển thị**.

## Tại sao cần MVP / MVVM cho UI?

Nếu viết chung logic trừ máu, lưu dữ liệu và cập nhật `Slider`/`TMP_Text` trong cùng một `MonoBehaviour`:
- Thay đổi từ uGUI sang UI Toolkit phải đập đi viết lại cả logic gameplay.
- Không thể viết Unit Test cho logic máu/kho đồ mà không cần load cả Scene Unity.

```text
[ Model ]  ◄──── đọc/cập nhật ────►  [ Presenter ]  ◄──── điều khiển ────►  [ View (MonoBehaviour / UI) ]
(C# thuần)      (Event C#)           (Điều phối)         (Interface)         (Chỉ vẽ UI & phát input)
```

## Ví dụ hoàn chỉnh: Thanh máu theo mô hình MVP

### 1. Model (C# thuần — Không kế thừa `MonoBehaviour`, dễ Unit Test 100%)

```csharp
using System;

public class HealthModel
{
    public event Action<int, int> OnHealthChanged;

    public int CurrentHealth { get; private set; }
    public int MaxHealth { get; }

    public HealthModel(int maxHealth)
    {
        MaxHealth = maxHealth;
        CurrentHealth = maxHealth;
    }

    public void ApplyDamage(int amount)
    {
        if (amount <= 0) return;
        CurrentHealth = Math.Max(0, CurrentHealth - amount);
        OnHealthChanged?.Invoke(CurrentHealth, MaxHealth);
    }

    public void Heal(int amount)
    {
        if (amount <= 0) return;
        CurrentHealth = Math.Min(MaxHealth, CurrentHealth + amount);
        OnHealthChanged?.Invoke(CurrentHealth, MaxHealth);
    }
}
```

### 2. View Interface & View (`MonoBehaviour` — Chỉ lo hiển thị và báo thao tác nút bấm)

```csharp
using System;
using TMPro;
using UnityEngine;
using UnityEngine.UI;

public interface IHealthView
{
    event Action OnHealButtonClicked;
    void RenderHealth(int current, int max);
}

public class HealthView : MonoBehaviour, IHealthView
{
    [SerializeField] private Slider healthSlider;
    [SerializeField] private TMP_Text healthLabel;
    [SerializeField] private Button healButton;

    public event Action OnHealButtonClicked;

    private void OnEnable() => healButton.onClick.AddListener(HandleHealClick);
    private void OnDisable() => healButton.onClick.RemoveListener(HandleHealClick);

    private void HandleHealClick() => OnHealButtonClicked?.Invoke();

    public void RenderHealth(int current, int max)
    {
        healthSlider.SetValueWithoutNotify((float)current / max);
        healthLabel.SetText("{0} / {1}", current, max);
    }
}
```

### 3. Presenter (Cầu nối giữa Model và View)

```csharp
using System;

public class HealthPresenter : IDisposable
{
    private readonly HealthModel model;
    private readonly IHealthView view;

    public HealthPresenter(HealthModel model, IHealthView view)
    {
        this.model = model;
        this.view = view;

        this.model.OnHealthChanged += HandleHealthChanged;
        this.view.OnHealButtonClicked += HandleHealClicked;

        // Đồng bộ giao diện ngay lúc khởi tạo
        this.view.RenderHealth(model.CurrentHealth, model.MaxHealth);
    }

    private void HandleHealthChanged(int current, int max) => view.RenderHealth(current, max);
    private void HandleHealClicked() => model.Heal(20);

    public void Dispose()
    {
        model.OnHealthChanged -= HandleHealthChanged;
        view.OnHealButtonClicked -= HandleHealClicked;
    }
}
```

### 4. Khởi tạo trong Scene (Composition Root)

```csharp
using UnityEngine;

public class HealthInstaller : MonoBehaviour
{
    [SerializeField] private HealthView healthView;

    private HealthModel model;
    private HealthPresenter presenter;

    private void Start()
    {
        model = new HealthModel(maxHealth: 100);
        presenter = new HealthPresenter(model, healthView);
    }

    private void OnDestroy()
    {
        presenter?.Dispose();
    }
}
```

## MVP vs MVVM trên Unity 6

- **MVP** phù hợp nhất với **uGUI (Canvas)** vì uGUI không có data binding tích hợp sẵn — Presenter chủ động đẩy dữ liệu sang View.
- **MVVM** tỏa sáng trên **Unity 6 + [UI Toolkit Runtime Data Binding](../ui/ui-toolkit.md#2-runtime-data-binding-unity-6)**: ViewModel đánh dấu `[CreateProperty]`, gắn vào `root.dataSource` và UI tự cập nhật hai chiều mà không cần viết Presenter đẩy từng nhãn chữ!
