# Cinemachine 3 Camera (Unity 6)

**Cinemachine 3** là hệ thống camera mô-đun tiêu chuẩn trên **Unity 6**, thay thế hoàn toàn việc phải tự viết lại logic bám mục tiêu, xoay quỹ đạo, chống xuyên tường và chuyển cảnh camera mượt mà.

## Thay đổi quan trọng từ Cinemachine 2 → Cinemachine 3

| Thành phần | Cinemachine 2.x (Cũ) | Cinemachine 3.x (Unity 6) |
| --- | --- | --- |
| Namespace | `using Cinemachine;` | **`using Unity.Cinemachine;`** |
| Component Camera chính | `CinemachineVirtualCamera` | **`CinemachineCamera`** |
| Cấu trúc Body / Aim | Gộp bên trong 1 component duy nhất | **Tách thành component riêng biệt** (`CinemachineFollow`, `CinemachinePositionComposer`, `CinemachineOrbitalFollow`, `CinemachineRotationComposer`) |
| Quy ước tên field | Tiền tố `m_` (`m_Priority`, `m_Lens`) | Chuẩn PascalCase (`Priority`, `Lens`) |

## Cài đặt nhanh

1. Mở **Window > Package Manager > Unity Registry > Cinemachine (3.x) > Install**.
2. Gắn **`CinemachineBrain`** lên **Main Camera** (Unity tự thêm khi tạo camera Cinemachine).
3. Tạo camera mới: **GameObject > Cinemachine > Cinemachine Camera** (hoặc chọn mẫu sẵn như *Targeted Cameras > Follow Camera / FreeLook Camera*).

## Điều khiển `CinemachineCamera` bằng C# (Unity 6)

```csharp
using Unity.Cinemachine;
using UnityEngine;
using UnityEngine.InputSystem;

public class Cinemachine3Controller : MonoBehaviour
{
    [Header("Camera References")]
    [SerializeField] private CinemachineCamera gameplayCam;
    [SerializeField] private CinemachineCamera aimCam;

    [Header("Targets")]
    [SerializeField] private Transform playerTarget;
    [SerializeField] private Transform bossTarget;

    [Header("Zoom Settings")]
    [SerializeField] private float defaultFov = 60f;
    [SerializeField] private float zoomFov = 35f;
    [SerializeField] private float fovLerpSpeed = 8f;

    private bool isAiming;

    private void Start()
    {
        // 1. Gán mục tiêu Follow & LookAt lúc runtime
        gameplayCam.Follow = playerTarget;
        gameplayCam.LookAt = playerTarget;
    }

    private void Update()
    {
        if (Mouse.current == null) return;

        // 2. Chuyển đổi camera mượt mà bằng Priority (CinemachineBrain tự blend!)
        isAiming = Mouse.current.rightButton.isPressed;
        aimCam.Priority = isAiming ? 20 : 5;
        gameplayCam.Priority = 10;

        // 3. Thay đổi Field of View mượt mà
        float targetFov = isAiming ? zoomFov : defaultFov;
        gameplayCam.Lens.FieldOfView = Mathf.Lerp(
            gameplayCam.Lens.FieldOfView,
            targetFov,
            Time.deltaTime * fovLerpSpeed
        );
    }

    // 4. Đổi mục tiêu sang Boss khi bắt đầu trận đấu
    public void FocusOnBoss()
    {
        gameplayCam.LookAt = bossTarget;
    }
}
```

## Rung màn hình (Screen Shake) với `CinemachineImpulseSource`

Thay vì tự code rung `transform.position` làm hỏng logic camera:
1. Thêm component **`CinemachineImpulseListener`** vào `CinemachineCamera`.
2. Thêm component **`CinemachineImpulseSource`** vào đối tượng gây nổ / vũ khí và gọi:

```csharp
using Unity.Cinemachine;
using UnityEngine;

public class ExplosionShake : MonoBehaviour
{
    [SerializeField] private CinemachineImpulseSource impulseSource;

    public void TriggerExplosion(float intensity = 1f)
    {
        impulseSource.GenerateImpulse(intensity);
    }
}
```

## Mẹo thực tế

- **Truy cập sub-component trong Cinemachine 3:** Vì Body/Aim là component độc lập, bạn gọi thẳng `gameplayCam.GetComponent<CinemachineFollow>()` hoặc `GetComponent<CinemachinePositionComposer>()` để chỉnh `FollowOffset` / `Damping` bằng code.
- **Chống camera xuyên tường:** Gắn thêm **`CinemachineDeoccluder`** lên `CinemachineCamera` và chọn `Collide Against` là layer tường/địa hình.
- Nếu cần camera xoay tự viết không cài package ngoài, xem [Camera theo dõi & xoay quanh (Custom Script)](camera-follow-orbit.md).
