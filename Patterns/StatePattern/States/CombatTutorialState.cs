using UnityEngine;
using System.Collections;

// Trạng thái hướng dẫn chiến đấu - dạy người chơi cơ chế tấn công và phòng thủ
namespace UnityCheatSheet.Patterns.StatePattern.States
{
    public class CombatTutorialState : IState
    {
        private readonly OnboardingManager manager;   // Tham chiếu tới OnboardingManager
        private bool attackPerformed = false;         // Đã thực hiện tấn công chưa
        private bool blockPerformed = false;          // Đã thực hiện phòng thủ chưa

        public CombatTutorialState(OnboardingManager manager)
        {
            this.manager = manager;
        }

        public void Enter()
        {
            Debug.Log("Welcome to combat training! Press Left Mouse Button to attack, Right Mouse Button to block.");
        }

        public void Update()
        {
            // Chuột trái - tấn công
            if (Input.GetMouseButtonDown(0) && !attackPerformed)
            {
                attackPerformed = true;
                Debug.Log("Excellent attack!");
            }

            // Chuột phải - phòng thủ
            if (Input.GetMouseButtonDown(1) && !blockPerformed)
            {
                blockPerformed = true;
                Debug.Log("Perfect block!");
            }

            // Khi đã hoàn thành cả 2 hành động thì chuyển sang tutorial tiếp theo
            if (attackPerformed && blockPerformed)
            {
                manager.StartCoroutine(TransitionToNextState());
            }
        }

        public void Exit()
        {
            Debug.Log("Combat tutorial completed!");
        }

        // Chờ 2 giây rồi chuyển sang tutorial túi đồ
        private IEnumerator TransitionToNextState()
        {
            yield return new WaitForSeconds(2f);
            manager.ChangeState(new InventoryTutorialState(manager));
        }
    }
}
