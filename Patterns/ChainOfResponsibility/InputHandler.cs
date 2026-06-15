using UnityEngine;

// Lớp Handler cơ sở trừu tượng - chứa logic chuỗi để xử lý input
public abstract class InputHandler : MonoBehaviour
{
    protected InputHandler nextHandler;       // Handler tiếp theo trong chuỗi
    protected InputState[] handledStates;     // Danh sách các trạng thái mà handler này xử lý
    protected InputState currentState;        // Trạng thái game hiện tại

    // Đặt handler tiếp theo trong chuỗi
    public void SetNextHandler(InputHandler handler)
    {
        nextHandler = handler;
    }

    // Xử lý input - nếu trạng thái khớp thì xử lý, nếu không thì chuyển cho handler tiếp theo
    public virtual bool HandleInput(InputData input)
    {
        if (CanHandleState(currentState))
        {
            ProcessInput(input);
            return true;
        }

        return nextHandler != null && nextHandler.HandleInput(input);
    }

    // Hàm trừu tượng - các lớp con phải override để định nghĩa cách xử lý input
    protected abstract void ProcessInput(InputData input);

    // Kiểm tra xem handler có xử lý được trạng thái hiện tại không
    protected bool CanHandleState(InputState state)
    {
        foreach (var handledState in handledStates)
        {
            if (state == handledState) return true;
        }
        return false;
    }

    // Cập nhật trạng thái game hiện tại cho handler
    public void SetState(InputState newState)
    {
        currentState = newState;
    }
}
