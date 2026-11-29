# Unity Custom Editor & Inspector Attributes

Tùy biến Inspector giúp đội ngũ lập trình và Game Designer thao tác nhanh hơn, giảm sai sót cấu hình dữ liệu và kiểm thử trực tiếp trong Unity Editor.

## Inspector Attributes (Không cần viết Editor script!)

Trước khi viết Custom Editor phức tạp, hãy tận dụng các attribute có sẵn của Unity:

```csharp
using UnityEngine;

[RequireComponent(typeof(Rigidbody))] // Tự động gắn kèm Rigidbody, ngăn xóa nhầm
[DisallowMultipleComponent]           // Không cho phép gắn 2 script này lên cùng 1 GameObject
public class WeaponConfig : MonoBehaviour
{
    [Header("Thông tin chung")]
    [SerializeField] private string weaponName = "Rifle";
    [TextArea(2, 5)]
    [SerializeField] private string description;

    [Header("Thông số bắn")]
    [Tooltip("Số phát bắn mỗi giây")]
    [Range(0.1f, 30f)]
    [SerializeField] private float fireRate = 10f;

    [Min(0)]
    [SerializeField] private int maxAmmo = 30;

    [Space(10)]
    [HideInInspector] public int runtimeAmmo; // Public nhưng ẩn khỏi Inspector

    // Thêm nút bấm ngay trong menu chuột phải (⋮) của component
    [ContextMenu("Nạp đầy đạn (Test)")]
    private void RefillAmmo()
    {
        runtimeAmmo = maxAmmo;
        Debug.Log($"Đã nạp đầy {maxAmmo} viên đạn!");
    }
}
```

## Custom Inspector chuẩn với UI Toolkit (Khuyến nghị Unity 6)

Từ Unity 2022.2 / Unity 6, Unity khuyến nghị dùng **UI Toolkit** (`CreateInspectorGUI`) thay cho IMGUI (`OnInspectorGUI`) vì hiệu năng Editor tốt hơn, hỗ trợ USS styling và auto-binding `SerializedObject`:

> **Quan trọng:** Mọi script dùng `using UnityEditor;` phải đặt trong thư mục **`Editor/`** (hoặc trong Assembly Definition chỉ dành cho nền tảng `Editor`) để không gây lỗi khi Build game!

```csharp
// Đặt file trong Assets/_Project/Scripts/Editor/WeaponConfigEditor.cs
using UnityEditor;
using UnityEditor.UIElements;
using UnityEngine.UIElements;

[CustomEditor(typeof(WeaponConfig))]
public class WeaponConfigEditor : Editor
{
    public override VisualElement CreateInspectorGUI()
    {
        var root = new VisualElement();

        // Hiển thị toàn bộ các trường mặc định của Inspector (tự động hỗ trợ Undo & Prefab override)
        InspectorElement.FillDefaultInspector(root, serializedObject, this);

        // Thêm nút bấm tùy chỉnh
        var testButton = new Button(() =>
        {
            var weapon = (WeaponConfig)target;
            Undo.RecordObject(weapon, "Reset Weapon Ammo");
            weapon.runtimeAmmo = 30;
            EditorUtility.SetDirty(weapon);
        })
        {
            text = "Đặt lại đạn (Test)"
        };

        testButton.style.marginTop = 8;
        root.Add(testButton);

        return root;
    }
}
```

## Custom Inspector dùng IMGUI (Cổ điển - Hỗ trợ Undo & Multi-Object)

Khi cần viết nhanh bằng IMGUI, luôn dùng **`serializedObject.Update()` / `ApplyModifiedProperties()`** thay vì sửa trực tiếp field trên `target` để giữ nguyên tính năng **Undo/Redo**, **Prefab Override** và chỉnh sửa nhiều đối tượng cùng lúc (`[CanEditMultipleObjects]`):

```csharp
using UnityEditor;
using UnityEngine;

[CustomEditor(typeof(WeaponConfig))]
[CanEditMultipleObjects]
public class WeaponConfigLegacyEditor : Editor
{
    private SerializedProperty fireRateProp;

    private void OnEnable()
    {
        fireRateProp = serializedObject.FindProperty("fireRate");
    }

    public override void OnInspectorGUI()
    {
        serializedObject.Update();

        DrawDefaultInspector();

        if (fireRateProp.floatValue > 20f)
        {
            EditorGUILayout.HelpBox("Tốc độ bắn rất cao — hãy đảm bảo đã dùng Object Pooling cho đạn!", MessageType.Warning);
        }

        if (GUILayout.Button("Log Thông Số"))
        {
            Debug.Log($"Fire Rate hiện tại: {fireRateProp.floatValue}");
        }

        serializedObject.ApplyModifiedProperties();
    }
}
```

## Bảo vệ code Editor nằm chung trong script Runtime

Nếu bạn muốn vẽ Gizmos hoặc thêm tiện ích Editor ngay trong file `MonoBehaviour` runtime, luôn bọc trong `#if UNITY_EDITOR`:

```csharp
#if UNITY_EDITOR
private void OnDrawGizmosSelected()
{
    Gizmos.color = Color.cyan;
    Gizmos.DrawWireSphere(transform.position, 3f);
}
#endif
```

---

> **Nguồn gốc (bản tiếng Anh):** [https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/scripting/custom-editor-scripts.md](https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/scripting/custom-editor-scripts.md)  
> Đã mở rộng với Inspector Attributes, `SerializedProperty`, và chuẩn Unity 6 UI Toolkit `CreateInspectorGUI()`.
