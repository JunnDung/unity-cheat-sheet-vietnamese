using UnityEngine;
using UnityEngine.InputSystem;

// Script gắn lên vũ khí, dùng New Input System để bắn đạn lấy từ ProjectilePoolManager
namespace UnityCheatSheet.Patterns.ObjectPooling
{
    public class WeaponShooter : MonoBehaviour
    {
        [SerializeField] private ProjectilePoolManager poolManager;
        [SerializeField] private Transform muzzlePoint;
        [SerializeField] private InputActionReference fireAction;
        [SerializeField] private float fireCooldown = 0.15f;

        private float nextFireTime;

        private void OnEnable()
        {
            if (fireAction != null)
            {
                fireAction.action.Enable();
            }
        }

        private void OnDisable()
        {
            if (fireAction != null)
            {
                fireAction.action.Disable();
            }
        }

        private void Update()
        {
            if (fireAction == null || poolManager == null) return;

            if (fireAction.action.IsPressed() && Time.time >= nextFireTime)
            {
                nextFireTime = Time.time + fireCooldown;
                Transform spawnTransform = muzzlePoint != null ? muzzlePoint : transform;
                poolManager.Spawn(spawnTransform.position, spawnTransform.rotation);
            }
        }
    }
}
