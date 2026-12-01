# Unity NavMesh & AI Navigation (Unity 6)

Hệ thống tìm đường (Pathfinding) trên **Unity 6** sử dụng package **AI Navigation** (`com.unity.ai.navigation` v2.0+) theo kiến trúc gắn component (**`NavMeshSurface`**) thay cho cửa sổ Navigation Bake toàn cục cũ. Cách tiếp cận mới cho phép tạo nhiều loại địa hình cho các kích thước nhân vật khác nhau và **build lại NavMesh ngay lúc runtime** (phù hợp với màn chơi sinh ngẫu nhiên / địa hình phá hủy được).

## Cài đặt nhanh

```text
Window > Package Manager > Unity Registry > AI Navigation > Install
```

Namespace cần dùng:
- `using UnityEngine.AI;` — cho `NavMeshAgent`, `NavMeshObstacle`, `NavMesh.SamplePosition`, `NavMeshPath`.
- `using Unity.AI.Navigation;` — cho `NavMeshSurface`, `NavMeshLink`, `NavMeshModifier` (package AI Navigation 2.0+).

## 1. Thiết lập `NavMeshSurface` trong Scene

1. Tạo một GameObject rỗng (ví dụ `NavMeshManager`) và gắn component **`NavMeshSurface`**.
2. Chọn **Agent Type** (mặc định `Humanoid`), **Collect Objects** (`All`, `Volume`, hoặc `Children`), và **Include Layers** (chỉ chọn layer mặt đất/vật cản để bake nhanh và sạch).
3. Nhấn **Bake** trực tiếp trên Inspector của `NavMeshSurface`.

### Rebuild NavMesh lúc runtime (Procedural / Destructible Map)

```csharp
using Unity.AI.Navigation;
using UnityEngine;

public class RuntimeNavMeshRebuilder : MonoBehaviour
{
    [SerializeField] private NavMeshSurface surface;

    public void RebuildNow()
    {
        if (surface != null)
        {
            surface.BuildNavMesh();
        }
    }
}
```

## 2. Điều khiển `NavMeshAgent` (Đuổi mục tiêu tối ưu CPU)

> **Lưu ý hiệu năng:** Không gọi `agent.SetDestination(target.position)` mỗi frame trong `Update()` cho hàng chục enemy cùng lúc — việc tính lại đường đi liên tục gây nghẽn CPU. Hãy cập nhật theo chu kỳ (`0.15s – 0.3s`) hoặc chỉ khi mục tiêu dịch chuyển đủ xa.

```csharp
using UnityEngine;
using UnityEngine.AI;

[RequireComponent(typeof(NavMeshAgent))]
public class EnemyChaserAI : MonoBehaviour
{
    [SerializeField] private Transform target;
    [SerializeField] private float repathInterval = 0.2f;
    [SerializeField] private float attackRange = 2.2f;

    private NavMeshAgent agent;
    private float nextRepathTime;

    private void Awake()
    {
        agent = GetComponent<NavMeshAgent>();
        agent.stoppingDistance = attackRange;
    }

    private void Update()
    {
        if (target == null || !agent.isOnNavMesh) return;

        if (Time.time >= nextRepathTime)
        {
            nextRepathTime = Time.time + repathInterval;
            agent.SetDestination(target.position);
        }

        // Kiểm tra đã tới gần mục tiêu chưa (phải kiểm tra !pathPending trước!)
        if (!agent.pathPending && agent.remainingDistance <= agent.stoppingDistance)
        {
            if (!agent.hasPath || agent.velocity.sqrMagnitude < 0.01f)
            {
                FaceTarget();
                // Thực hiện tấn công...
            }
        }
    }

    private void FaceTarget()
    {
        Vector3 dir = target.position - transform.position;
        dir.y = 0f;
        if (dir.sqrMagnitude > 0.001f)
        {
            Quaternion look = Quaternion.LookRotation(dir);
            transform.rotation = Quaternion.Slerp(transform.rotation, look, Time.deltaTime * 10f);
        }
    }
}
```

## 3. Chọn điểm tuần tra ngẫu nhiên trên NavMesh (`NavMesh.SamplePosition`)

Khi AI cần đi tuần tra quanh một điểm, luôn kiểm tra điểm đích có nằm trên vùng đi được hay không bằng `NavMesh.SamplePosition`:

```csharp
using UnityEngine;
using UnityEngine.AI;

public static class NavMeshUtility
{
    public static bool TryGetRandomPoint(Vector3 center, float radius, out Vector3 result)
    {
        for (int i = 0; i < 10; i++)
        {
            Vector3 randomOffset = Random.insideUnitSphere * radius;
            Vector3 candidate = center + new Vector3(randomOffset.x, 0f, randomOffset.z);

            if (NavMesh.SamplePosition(candidate, out NavMeshHit hit, 2.0f, NavMesh.AllAreas))
            {
                result = hit.position;
                return true;
            }
        }

        result = center;
        return false;
    }
}
```

## 4. Vật cản động (`NavMeshObstacle`) & Liên kết nhảy (`NavMeshLink`)

- **`NavMeshObstacle`**: Gắn lên cửa đóng/mở, thùng hàng có thể đẩy hoặc xe di chuyển. Bật **`Carve`** để đục lỗ trực tiếp trên NavMesh khi vật đứng yên (bật **Carve Only Stationary** để tránh tính toán lại mỗi frame lúc vật đang trượt).
- **`NavMeshLink`** (`using Unity.AI.Navigation;`): Nối hai mảnh NavMesh tách rời (nhảy qua vực, leo thang, nhảy xuống mái nhà). Hai đầu `startPoint` và `endPoint` phải chạm vùng NavMesh hợp lệ và khớp cùng **Agent Type** với `NavMeshSurface`.

## Thực hành tốt

- **Dùng `agent.Warp(position)` khi dịch chuyển tức thời (teleport / respawn):** Không gán thẳng `transform.position` lên đối tượng đang bật `NavMeshAgent`, vì Agent có thể bị kẹt hoặc tự kéo ngược lại vị trí cũ.
- **Tắt `agent.updateRotation = false`** nếu bạn muốn tự xoay nhân vật mượt hơn hoặc đồng bộ với Root Motion của `Animator`.
- **Kiểm tra `agent.pathStatus == NavMeshPathStatus.PathComplete`** nếu muốn biết mục tiêu có thực sự đi tới được hay bị tường chắn hoàn toàn.
