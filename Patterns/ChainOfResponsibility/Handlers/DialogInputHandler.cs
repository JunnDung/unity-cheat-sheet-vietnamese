using UnityEngine;

// Handler cho trạng thái Dialog - xử lý input của hệ thống hội thoại
public class DialogInputHandler : InputHandler
{
    private void Awake()
    {
        // Handler này chỉ xử lý input ở trạng thái Dialog
        handledStates = new[] { InputState.Dialog };
    }

    protected override void ProcessInput(InputData input)
    {
        if (input.IsProcessed) return;

        // Xử lý điều hướng giữa các lựa chọn trong hội thoại
        if (input.Movement != Vector2.zero)
        {
            Debug.Log("Dialog Choice: " + input.Movement);
        }

        // Xử lý chuyển sang dòng hội thoại tiếp theo
        if (input.InteractPressed)
        {
            Debug.Log("Advance Dialog");
        }

        input.IsProcessed = true;
    }
}
