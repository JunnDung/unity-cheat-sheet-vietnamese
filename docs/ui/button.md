# Unity UI Button - Sự kiện OnClick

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

---

> **Nguồn gốc (bản tiếng Anh):** [https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/ui/button.md](https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/ui/button.md)  
> Repo gốc: [ozankasikci/unity-cheat-sheet](https://github.com/ozankasikci/unity-cheat-sheet) - Vui lòng tham khảo bản gốc để có thông tin cập nhật nhất.
