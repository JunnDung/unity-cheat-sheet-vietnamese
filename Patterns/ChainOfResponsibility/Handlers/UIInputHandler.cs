using UnityEngine;

// Handler cho trạng thái UI - xử lý điều hướng và lựa chọn trong giao diện người dùng
public class UIInputHandler : InputHandler
{
    private void Awake()
    {
        // Handler này chỉ xử lý input ở trạng thái UI
        handledStates = new[] { InputState.UI };
    }

    protected override void ProcessInput(InputData input)
    {
        if (input.IsProcessed) return;

        // Xử lý điều hướng UI
        if (input.Movement != Vector2.zero)
        {
            Debug.Log("UI Navigation: " + input.Movement);
        }

        // Xử lý chọn UI (tương đương click chuột trái)
        if (input.InteractPressed)
        {
            Debug.Log("UI Selection");
        }

        input.IsProcessed = true;
    }
}
