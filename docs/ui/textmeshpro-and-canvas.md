# TextMeshPro & Tối Ưu Canvas (uGUI)

Khi xây dựng giao diện bằng **Canvas UI (uGUI)**, hai yếu tố quan trọng nhất quyết định cả thẩm mỹ lẫn hiệu năng là **TextMeshPro (`TMP_Text`)** và cách bố trí **Canvas**.

## TextMeshPro (`TMPro`)

TextMeshPro sử dụng kỹ thuật **Signed Distance Field (SDF)** giúp chữ luôn sắc nét ở mọi độ phân giải và tỷ lệ phóng to. Đừng dùng component `Text` legacy cũ nữa.

```csharp
using System.Text;
using TMPro;
using UnityEngine;

public class ScoreDisplay : MonoBehaviour
{
    // Dùng TMP_Text làm kiểu dữ liệu chung cho cả UI (TextMeshProUGUI) lẫn 3D (TextMeshPro)
    [SerializeField] private TMP_Text scoreText;

    private readonly StringBuilder sb = new(32);

    // Cách 1: Dùng SetText() có định dạng số -> Hạn chế tối đa GC khi cập nhật liên tục (HUD, timer)
    public void UpdateScoreFast(int score)
    {
        scoreText.SetText("Điểm: {0}", score);
    }

    // Cách 2: Dùng StringBuilder khi cần ghép chuỗi phức tạp
    public void UpdateStats(int hp, int maxHp)
    {
        sb.Clear();
        sb.Append("HP: ").Append(hp).Append(" / ").Append(maxHp);
        scoreText.SetText(sb);
    }

    // Cách 3: Dùng Rich Text để nhấn mạnh màu sắc / cỡ chữ
    public void ShowCriticalHit(int damage)
    {
        scoreText.text = $"<color=#FF4D4D><b>CHÍ MẠNG -{damage}!</b></color>";
    }
}
```

### Mẹo hiển thị tiếng Việt có dấu với TextMeshPro

Font mặc định `LiberationSans SDF` trong Unity **không chứa đủ ký tự tiếng Việt** (dễ bị ô vuông `□`).
1. Tải font hỗ trợ tiếng Việt (ví dụ: *Be Vietnam Pro*, *Inter*, *Roboto*, *Noto Sans*).
2. Mở **Window > TextMeshPro > Font Asset Creator**, chọn **Atlas Population Mode = Dynamic** (hoặc nhập dải Unicode tiếng Việt `0020-007E,00C0-00FF,0102-0103,0110-0111,0128-0129,0168-0169,01A0-01A1,01AF-01B0,1EA0-1EF9`) rồi nhấn **Generate Font Atlas**.

## Canvas Render Modes & CanvasScaler

| Render Mode | Khi nào sử dụng |
| --- | --- |
| **Screen Space - Overlay** | HUD, Menu thông thường (vẽ trên cùng màn hình, không cần Camera). |
| **Screen Space - Camera** | Khi cần hiển thị Particle 3D hoặc Post-Processing đè lên UI. |
| **World Space** | Thanh máu trên đầu quái, bảng chỉ dẫn trong thế giới 3D/VR. |

**Cấu hình `CanvasScaler` chuẩn đa màn hình (Mobile & PC):**
- **UI Scale Mode:** `Scale With Screen Size`
- **Reference Resolution:** `1920 x 1080` (ngang) hoặc `1080 x 1920` (dọc)
- **Screen Match Mode:** `Match Width Or Height` (thường để `0.5` hoặc điều chỉnh theo tỷ lệ màn hình)

## Tối ưu hiệu năng Canvas (Rất quan trọng!)

Học hỏi từ tài liệu tối ưu UI chính thức của Unity và *Unity Best Practices*:

1. **Tách riêng Canvas Tĩnh (Static) và Canvas Động (Dynamic):**
   - Mỗi khi **một phần tử bất kỳ** thay đổi vị trí, màu sắc hay nội dung text, Unity sẽ **rebuild toàn bộ mesh của Canvas chứa nó**.
   - Hãy đặt khung nền/tiêu đề đứng yên ở một Canvas (hoặc Sub-Canvas) và đặt thanh máu, đồng hồ đếm giây, icon chuyển động ở một **Sub-Canvas** riêng!
2. **Tắt `Raycast Target` trên mọi Image/Text không cần bấm:**
   - Mặc định mọi `Image` và `TMP_Text` mới tạo đều bật `Raycast Target = true`, khiến `GraphicRaycaster` phải duyệt kiểm tra mọi phần tử mỗi lần di chuột/chạm.
3. **Ẩn màn hình UI bằng `Canvas.enabled = false` hoặc `CanvasGroup`:**
   - Với các cửa sổ bật/tắt thường xuyên (Inventory, Pause Menu), tắt component `Canvas` thay vì `gameObject.SetActive(false)` giúp tránh kích hoạt lại `OnEnable`/rebuild nặng nề (nhưng nhớ tắt luôn `GraphicRaycaster` hoặc dùng `CanvasGroup` với `blocksRaycasts = false`).
4. **Hạn chế lồng quá nhiều `LayoutGroup` (`VerticalLayoutGroup`, `ContentSizeFitter`):**
   - Khi UI đã khởi tạo xong và không đổi kích thước nữa, có thể tắt `LayoutGroup` sau 1 frame để tránh tính toán lại layout thừa.
