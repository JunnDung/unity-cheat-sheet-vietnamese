# Unity Scriptable Objects - Hướng Dẫn Vùng Chứa Dữ Liệu

```csharp
// ScriptableObjects là các vùng chứa dữ liệu, dùng để lưu trữ lượng lớn dữ liệu
// độc lập với các thể hiện (instance) của class.
[CreateAssetMenu(fileName = "NewData", menuName = "ScriptableObjects/Data")]
public class Data : ScriptableObject {
    public string dataName;
    public int dataValue;
}

// Sử dụng
Data myData = ScriptableObject.CreateInstance<Data>();
```

---

> **Nguồn gốc (bản tiếng Anh):** [https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/scripting/scriptable-objects.md](https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/scripting/scriptable-objects.md)  
> Repo gốc: [ozankasikci/unity-cheat-sheet](https://github.com/ozankasikci/unity-cheat-sheet) - Vui lòng tham khảo bản gốc để có thông tin cập nhật nhất.
