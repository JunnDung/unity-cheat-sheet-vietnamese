using UnityEngine;
using UnityCheatSheet.Patterns.StrategyPattern.Strategies;

// Nhân vật sử dụng các chiến lược tấn công khác nhau - cho phép chuyển đổi chiến lược lúc runtime
namespace UnityCheatSheet.Patterns.StrategyPattern
{
    public class Character : MonoBehaviour
    {
        private IAttackStrategy attackStrategy;   // Chiến lược tấn công hiện tại
        public Transform target;                  // Mục tiêu tấn công

        private void Start()
        {
            // Mặc định bắt đầu với chiến lược tấn công cận chiến
            SetAttackStrategy(new MeleeAttackStrategy());
        }

        // Thay đổi chiến lược tấn công - cho phép nhân vật chuyển đổi giữa cận chiến, tầm xa, AOE...
        public void SetAttackStrategy(IAttackStrategy strategy)
        {
            attackStrategy = strategy;
            Debug.Log($"Changed to {strategy.GetType().Name} - Range: {strategy.GetRange()}, Damage: {strategy.GetDamage()}");
        }

        // Thực hiện tấn công bằng chiến lược hiện tại
        public void PerformAttack()
        {
            if (attackStrategy != null && target != null)
            {
                attackStrategy.Attack(transform, target);
            }
            else
            {
                Debug.LogWarning("Cannot attack: Missing strategy or target");
            }
        }
    }
}
