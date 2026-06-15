# Unity UI Slider - Sự kiện Thay Đổi Giá Trị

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

---

> **Nguồn gốc (bản tiếng Anh):** [https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/ui/slider.md](https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/ui/slider.md)  
> Repo gốc: [ozankasikci/unity-cheat-sheet](https://github.com/ozankasikci/unity-cheat-sheet) - Vui lòng tham khảo bản gốc để có thông tin cập nhật nhất.
