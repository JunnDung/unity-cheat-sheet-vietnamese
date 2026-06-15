using UnityEngine;

// Interface cơ sở cho tất cả các chiến lược tấn công
namespace UnityCheatSheet.Patterns.StrategyPattern
{
    public interface IAttackStrategy
    {
        // Thực hiện tấn công từ vị trí attacker nhắm vào target
        void Attack(Transform attacker, Transform target);

        // Lấy sát thương của chiến lược
        float GetDamage();

        // Lấy phạm vi tấn công tối đa
        float GetRange();
    }
}
