using UnityEngine;
using System.Collections;

// Trạng thái hướng dẫn sử dụng túi đồ - dạy người chơi mở túi đồ và chọn vật phẩm
namespace UnityCheatSheet.Patterns.StatePattern.States
{
    public class InventoryTutorialState : IState
    {
        private readonly OnboardingManager manager;   // Tham chiếu tới OnboardingManager
        private bool inventoryOpened = false;         // Đã mở túi đồ chưa
        private bool itemSelected = false;            // Đã chọn vật phẩm chưa

        public InventoryTutorialState(OnboardingManager manager)
        {
            this.manager = manager;
        }

        public void Enter()
        {
            Debug.Log("Let's learn about inventory management! Press 'I' to open inventory.");
        }

        public void Update()
        {
            // Nhấn I để mở túi đồ
            if (Input.GetKeyDown(KeyCode.I))
            {
                inventoryOpened = true;
                Debug.Log("Inventory opened! Try selecting the Health Potion.");
            }

            // Mô phỏng chọn vật phẩm (nhấn Space để giả lập chọn vật phẩm)
            if (inventoryOpened && Input.GetKeyDown(KeyCode.Space))
            {
                itemSelected = true;
                Debug.Log("Perfect! You've completed the basic tutorials!");
                manager.StartCoroutine(CompleteOnboarding());
            }
        }

        public void Exit()
        {
            Debug.Log("Inventory tutorial completed!");
        }

        // Chờ 3 giây rồi hoàn thành onboarding
        private IEnumerator CompleteOnboarding()
        {
            yield return new WaitForSeconds(3f);
            manager.CompleteOnboarding();
        }
    }
}
