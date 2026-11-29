# Unity UI Slider (uGUI) - Thanh Trượt & Sự Kiện Giá Trị

`Slider` trong uGUI cho phép người chơi chọn một giá trị số trong khoảng `[minValue, maxValue]` (thường dùng cho âm lượng, độ nhạy chuột, thanh máu hoặc tiến trình tải).

## Lắng nghe thay đổi giá trị và cập nhật TextMeshPro

```csharp
using TMPro;
using UnityEngine;
using UnityEngine.UI;

public class VolumeSliderUI : MonoBehaviour
{
    [SerializeField] private Slider volumeSlider;
    [SerializeField] private TMP_Text valueLabel;

    private void OnEnable()
    {
        volumeSlider.onValueChanged.AddListener(HandleValueChanged);
        UpdateLabel(volumeSlider.value);
    }

    private void OnDisable()
    {
        volumeSlider.onValueChanged.RemoveListener(HandleValueChanged);
    }

    private void HandleValueChanged(float value)
    {
        UpdateLabel(value);
        // Áp dụng âm lượng (xem hướng dẫn AudioMixer để chuyển đổi sang decibel)
        Debug.Log($"Giá trị Slider: {value:0.00}");
    }

    private void UpdateLabel(float value)
    {
        if (valueLabel != null)
        {
            // Dùng SetText tránh tạo rác chuỗi GC
            valueLabel.SetText("{0:0}%", value * 100f);
        }
    }

    // Gán giá trị từ code MÀ KHÔNG kích hoạt sự kiện onValueChanged (rất hữu ích khi load Settings)
    public void LoadSavedValue(float savedValue)
    {
        volumeSlider.SetValueWithoutNotify(savedValue);
        UpdateLabel(savedValue);
    }
}
```

## Mẹo thực tế

- Dùng **`slider.SetValueWithoutNotify(val)`** khi khởi tạo giá trị từ dữ liệu Save/Settings để tránh vòng lặp sự kiện không mong muốn.
- Dùng Slider làm **thanh máu (Health Bar)** chỉ hiển thị: tắt `Interactable`, xóa `Handle Slide Area`, đặt `Transition = None` và tắt `Raycast Target` trên ảnh nền/fill để tiết kiệm chi phí raycast UI.

---

> **Nguồn gốc (bản tiếng Anh):** [https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/ui/slider.md](https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/ui/slider.md)  
> Đã cập nhật với `SetValueWithoutNotify`, `TMP_Text.SetText` tối ưu GC và quản lý vòng đời listener.
