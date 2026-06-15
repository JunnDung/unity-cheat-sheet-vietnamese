using UnityEngine;

// Chiến lược tấn công cận chiến - sát thương cao, tầm đánh gần
namespace UnityCheatSheet.Patterns.StrategyPattern.Strategies
{
    public class MeleeAttackStrategy : IAttackStrategy
    {
        private readonly float damage = 20f;  // Sát thương của đòn đánh cận chiến
        private readonly float range = 2f;    // Phạm vi tấn công tối đa

        public void Attack(Transform attacker, Transform target)
        {
            // Chỉ tấn công được nếu mục tiêu nằm trong phạm vi
            if (Vector3.Distance(attacker.position, target.position) <= range)
            {
                Debug.Log($"Performing melee attack for {damage} damage!");
            }
            else
            {
                Debug.Log("Target is too far for melee attack");
            }
        }

        public float GetDamage() => damage;
        public float GetRange() => range;
    }
}
