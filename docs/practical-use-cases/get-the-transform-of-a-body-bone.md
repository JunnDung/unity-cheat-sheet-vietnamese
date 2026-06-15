# Unity Get Bone Transform - Animator.GetBoneTransform

Truy cập một humanoid bone cụ thể (ví dụ: đầu, tay, cột sống) để gắn đạo cụ, ngắm vũ khí, hoặc đọc dữ liệu pose. Rig Humanoid của Unity cung cấp chúng qua `Animator.GetBoneTransform` sau khi avatar được khởi tạo.

## Cách hoạt động

1. Cache tham chiếu `Animator` khi Start.
2. Truy vấn `GetBoneTransform` với giá trị enum `HumanBodyBones` mong muốn.
3. Kiểm tra kết quả - trả về `null` nếu avatar không phải humanoid hoặc bone không được ánh xạ.
4. Dùng transform của bone để gắn đối tượng cha, căn hiệu ứng, hoặc lấy vị trí/xoay thế giới mỗi frame.

## Ví dụ

```csharp
using UnityEngine;

public class AttachToBone : MonoBehaviour
{
    [SerializeField] private Animator animator;
    [SerializeField] private HumanBodyBones bone = HumanBodyBones.RightHand;
    [SerializeField] private Transform objectToAttach;

    private Transform boneTransform;

    private void Awake()
    {
        if (!animator)
        {
            animator = GetComponentInParent<Animator>();
        }

        boneTransform = animator ? animator.GetBoneTransform(bone) : null;

        if (!boneTransform)
        {
            Debug.LogWarning($"Bone {bone} không tìm thấy trên avatar", this);
            enabled = false;
            return;
        }

        objectToAttach.SetParent(boneTransform, worldPositionStays: false);
    }

    private void LateUpdate()
    {
        // Tuỳ chọn: đảm bảo vật gắn luôn căn chỉnh nếu không thể set parent trực tiếp
        if (!objectToAttach) return;
        objectToAttach.localPosition = Vector3.zero;
        objectToAttach.localRotation = Quaternion.identity;
    }
}
```

### Ghi chú

- Chỉ hoạt động với avatar Humanoid; với rig Generic, hãy expose transform thủ công hoặc qua animation event.
- Gọi `GetBoneTransform` sau khi animator đã khởi tạo xong (ví dụ: trong `Awake`/`Start` hoặc muộn hơn) để tránh null.
- Dùng `LateUpdate` khi căn chỉnh vật gắn để chúng theo pose animation đã được đánh giá đầy đủ.
- Cache transform của bone thay vì gọi `GetBoneTransform` mỗi frame - rẻ nhưng tránh tra cứu thừa.

---

> **Nguồn gốc (bản tiếng Anh):** [https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/practical-use-cases/get-the-transform-of-a-body-bone.md](https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/practical-use-cases/get-the-transform-of-a-body-bone.md)  
> Repo gốc: [ozankasikci/unity-cheat-sheet](https://github.com/ozankasikci/unity-cheat-sheet) - Vui lòng tham khảo bản gốc để có thông tin cập nhật nhất.
