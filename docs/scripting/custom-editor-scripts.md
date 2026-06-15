# Unity Custom Editor Scripts - Tiện Ích Mở Rộng Inspector

```csharp
// Script Custom Editor cho phép bạn tạo inspector và cửa sổ tùy chỉnh trong Unity Editor.
using UnityEditor;
using UnityEngine;

[CustomEditor(typeof(MyComponent))]
public class MyComponentEditor : Editor {
    public override void OnInspectorGUI() {
        DrawDefaultInspector();

        MyComponent myComponent = (MyComponent)target;
        if (GUILayout.Button("Do Something")) {
            myComponent.DoSomething();
        }
    }
}
```

---

> **Nguồn gốc (bản tiếng Anh):** [https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/scripting/custom-editor-scripts.md](https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/scripting/custom-editor-scripts.md)  
> Repo gốc: [ozankasikci/unity-cheat-sheet](https://github.com/ozankasikci/unity-cheat-sheet) - Vui lòng tham khảo bản gốc để có thông tin cập nhật nhất.
