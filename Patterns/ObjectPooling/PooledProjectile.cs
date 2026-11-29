using System;
using System.Threading;
using UnityEngine;
using UnityEngine.Pool;

// Viên đạn tái sử dụng với UnityEngine.Pool.ObjectPool<T>, Unity 6 linearVelocity và Awaitable
namespace UnityCheatSheet.Patterns.ObjectPooling
{
    [RequireComponent(typeof(Rigidbody))]
    public class PooledProjectile : MonoBehaviour, IPoolable
    {
        [SerializeField] private float speed = 30f;
        [SerializeField] private float lifetimeSeconds = 3f;
        [SerializeField] private TrailRenderer trailRenderer;

        private Rigidbody rb;
        private IObjectPool<PooledProjectile> ownerPool;
        private CancellationTokenSource lifetimeCts;
        private bool isReleased;

        private void Awake()
        {
            rb = GetComponent<Rigidbody>();
        }

        public void SetPool(IObjectPool<PooledProjectile> pool)
        {
            ownerPool = pool;
        }

        public void Launch(Vector3 position, Quaternion rotation)
        {
            transform.SetPositionAndRotation(position, rotation);
            rb.linearVelocity = transform.forward * speed;
            rb.angularVelocity = Vector3.zero;
        }

        public void OnSpawnedFromPool()
        {
            isReleased = false;
            trailRenderer?.Clear();

            CancelLifetimeTimer();
            lifetimeCts = CancellationTokenSource.CreateLinkedTokenSource(destroyCancellationToken);
            _ = AutoDespawnAfterLifetimeAsync(lifetimeCts.Token);
        }

        public void OnReturnedToPool()
        {
            CancelLifetimeTimer();
            rb.linearVelocity = Vector3.zero;
            rb.angularVelocity = Vector3.zero;
            trailRenderer?.Clear();
        }

        private async Awaitable AutoDespawnAfterLifetimeAsync(CancellationToken ct)
        {
            try
            {
                await Awaitable.WaitForSecondsAsync(lifetimeSeconds, ct);
                ReturnToPool();
            }
            catch (OperationCanceledException)
            {
                // Đã va chạm sớm hoặc bị hủy -> bỏ qua bình thường
            }
        }

        private void OnCollisionEnter(Collision collision)
        {
            ReturnToPool();
        }

        public void ReturnToPool()
        {
            // Chống gọi Release 2 lần cùng lúc (ví dụ va chạm đúng frame hết lifetime)
            if (isReleased || ownerPool == null) return;

            isReleased = true;
            ownerPool.Release(this);
        }

        private void OnDestroy()
        {
            CancelLifetimeTimer();
        }

        private void CancelLifetimeTimer()
        {
            if (lifetimeCts == null) return;
            lifetimeCts.Cancel();
            lifetimeCts.Dispose();
            lifetimeCts = null;
        }
    }
}
