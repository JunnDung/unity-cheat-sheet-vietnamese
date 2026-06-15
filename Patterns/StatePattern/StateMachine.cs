using UnityEngine;

// Máy trạng thái (State Machine) - quản lý vòng đời và chuyển đổi giữa các trạng thái
namespace UnityCheatSheet.Patterns.StatePattern
{
    public class StateMachine : MonoBehaviour
    {
        private IState currentState;   // Trạng thái hiện tại của máy

        private void Start()
        {
            // Bắt đầu với trạng thái đầu tiên trong chuỗi tutorial
            ChangeState(new States.MovementTutorialState(this));
        }

        private void Update()
        {
            // Gọi Update của trạng thái hiện tại mỗi frame
            if (currentState != null)
            {
                currentState.Update();
            }
        }

        // Chuyển sang trạng thái mới: gọi Exit của trạng thái cũ, gán trạng thái mới, gọi Enter
        public void ChangeState(IState newState)
        {
            if (currentState != null)
            {
                currentState.Exit();
            }

            currentState = newState;
            currentState.Enter();
        }
    }
}
