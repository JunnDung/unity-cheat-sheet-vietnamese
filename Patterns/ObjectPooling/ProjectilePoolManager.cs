using UnityEngine;
using UnityEngine.Pool;

// Quản lý ObjectPool<PooledProjectile> chuẩn UnityEngine.Pool (Unity 6)
namespace UnityCheatSheet.Patterns.ObjectPooling
{
    public class ProjectilePoolManager : MonoBehaviour
    {
        [SerializeField] private PooledProjectile projectilePrefab;
        [SerializeField] private int defaultCapacity = 20;
        [SerializeField] private int maxSize = 100;
        [SerializeField] private bool collectionCheck = true;

        private IObjectPool<PooledProjectile> pool;

        private void Awake()
        {
            pool = new ObjectPool<PooledProjectile>(
                createFunc: CreateProjectile,
                actionOnGet: OnTakeFromPool,
                actionOnRelease: OnReturnedToPool,
                actionOnDestroy: OnDestroyPoolObject,
                collectionCheck: collectionCheck,
                defaultCapacity: defaultCapacity,
                maxSize: maxSize
            );
        }

        private PooledProjectile CreateProjectile()
        {
            PooledProjectile instance = Instantiate(projectilePrefab, transform);
            instance.SetPool(pool);
            return instance;
        }

        private void OnTakeFromPool(PooledProjectile projectile)
        {
            projectile.gameObject.SetActive(true);
            projectile.OnSpawnedFromPool();
        }

        private void OnReturnedToPool(PooledProjectile projectile)
        {
            projectile.OnReturnedToPool();
            projectile.gameObject.SetActive(false);
        }

        private void OnDestroyPoolObject(PooledProjectile projectile)
        {
            Destroy(projectile.gameObject);
        }

        public PooledProjectile Spawn(Vector3 position, Quaternion rotation)
        {
            PooledProjectile projectile = pool.Get();
            projectile.Launch(position, rotation);
            return projectile;
        }
    }
}
