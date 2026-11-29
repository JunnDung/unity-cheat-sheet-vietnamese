# Unity UI Button (uGUI) - Sự Kiện OnClick

`Button` trong Canvas UI (uGUI) dùng để xử lý thao tác click/chạm của người chơi. Luôn đăng ký listener trong `OnEnable` và hủy trong `OnDisable` (hoặc `OnDestroy`) để giữ vòng đời sạch sẽ.

> **Dự án Unity 6 mới?** Nếu muốn dựng UI hiện đại kiểu HTML/CSS (UXML/USS) có hỗ trợ **Runtime Data Binding**, xem thêm [UI Toolkit (Unity 6)](ui-toolkit.md).

## Đăng ký sự kiện OnClick trong code

```csharp
using UnityEngine;
using UnityEngine.UI;

[RequireComponent(typeof(Button))]
public class PlayButtonHandler : MonoBehaviour
{
    private Button button;

    private void Awake()
    {
        button = GetComponent<Button>();
    }

    private void OnEnable()
    {
        button.onClick.AddListener(HandleClick);
    }

    private void OnDisable()
    {
        button.onClick.RemoveListener(HandleClick);
    }

    private void HandleClick()
    {
        Debug.Log("Button đã được nhấn!");
    }
}
```

## Truyền tham số cho Button (Ví dụ: Danh sách vật phẩm động)

```csharp
public void SetupItemButton(Button itemButton, int itemIndex)
{
    itemButton.onClick.RemoveAllListeners();
    itemButton.onClick.AddListener(() => SelectItem(itemIndex));
}

private void SelectItem(int index)
{
    Debug.Log($"Đã chọn vật phẩm #{index}");
}
```

## Mẹo thực tế

- **Tắt tương tác tạm thời:** Dùng `button.interactable = false;` thay vì tắt cả GameObject nếu vẫn muốn hiển thị nút ở trạng thái mờ (Disabled Color).
- **Lỗi bấm không ăn click:** Kiểm tra xem trong Scene đã có **`EventSystem`** chưa (và với Unity 6 + Input System mới, đảm bảo đang dùng **`InputSystemUIInputModule`** thay vì `StandaloneInputModule`), đồng thời kiểm tra không có `Image` trong suốt nào nằm đè lên trên với `Raycast Target = true`.

---

> **Nguồn gốc (bản tiếng Anh):** [https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/ui/button.md](https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/ui/button.md)  
> Đã cập nhật với vòng đời `OnEnable`/`OnDisable` và lưu ý Unity 6 Input System UI.
