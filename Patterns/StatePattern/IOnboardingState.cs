using UnityEngine;

// File này định nghĩa interface IState - hợp nhất IState và IOnboardingState từ repo gốc.
// Mọi trạng thái trong hệ thống State Pattern phải implement 3 phương thức: Enter, Update, Exit.
namespace UnityCheatSheet.Patterns.StatePattern
{
    public interface IState
    {
        // Được gọi khi trạng thái được kích hoạt
        void Enter();

        // Được gọi mỗi frame khi trạng thái đang hoạt động
        void Update();

        // Được gọi khi thoát khỏi trạng thái
        void Exit();
    }
}
