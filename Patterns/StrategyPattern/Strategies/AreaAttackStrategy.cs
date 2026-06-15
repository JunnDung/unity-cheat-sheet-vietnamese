using UnityEngine;

// Chiến lược tấn công diện rộng (AOE) - sát thương tất cả kẻ địch trong vùng
namespace UnityCheatSheet.Patterns.StrategyPattern.Strategies
{
    public class AreaAttackStrategy : IAttackStrategy
    {
        private readonly float damage = 10f;  // Sát thương của đòn AOE
        private readonly float range = 5f;    // Bán kính vùng ảnh hưởng

        public void Attack(Transform attacker, Transform target)
        {
            Debug.Log($"Performing area attack at {attacker.position} with radius {range}!");
            Debug.Log($"All enemies within range take {damage} damage!");
        }

        public float GetDamage() => damage;
        public float GetRange() => range;
    }
}
