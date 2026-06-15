using UnityEngine;

// Handler cho trạng thái Cutscene - xử lý các điều khiển cutscene (như bỏ qua, tạm dừng)
public class CutsceneInputHandler : InputHandler
{
    private void Awake()
    {
        // Handler này chỉ xử lý input ở trạng thái Cutscene
        handledStates = new[] { InputState.Cutscene };
    }

    protected override void ProcessInput(InputData input)
    {
        if (input.IsProcessed) return;

        // Chỉ cho phép bỏ qua cutscene bằng nút tương tác
        if (input.InteractPressed)
        {
            Debug.Log("Skip Cutscene");
        }

        input.IsProcessed = true;
    }
}
