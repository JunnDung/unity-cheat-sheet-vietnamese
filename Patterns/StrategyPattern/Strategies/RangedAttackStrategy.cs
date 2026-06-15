using UnityEngine;

// Chiến lược tấn công tầm xa - bắn đạn, giữ khoảng cách an toàn
namespace UnityCheatSheet.Patterns.StrategyPattern.Strategies
{
    public class RangedAttackStrategy : IAttackStrategy
    {
        private readonly float damage = 15f;  // Sát thương của đạn
        private readonly float range = 10f;   // Phạm vi bắn tối đa

        public void Attack(Transform attacker, Transform target)
        {
            // Chỉ bắn được nếu mục tiêu nằm trong phạm vi
            if (Vector3.Distance(attacker.position, target.position) <= range)
            {
                // Tính hướng bắn từ attacker tới target
                Vector3 direction = (target.position - attacker.position).normalized;
                Debug.Log($"Firing projectile in direction {direction} for {damage} damage!");
            }
            else
            {
                Debug.Log("Target is out of range for ranged attack");
            }
        }

        public float GetDamage() => damage;
        public float GetRange() => range;
    }
}
