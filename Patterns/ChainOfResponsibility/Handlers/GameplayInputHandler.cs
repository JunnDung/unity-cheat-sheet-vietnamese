using UnityEngine;

// Handler cho trạng thái Gameplay - xử lý di chuyển, nhảy và tương tác của người chơi
public class GameplayInputHandler : InputHandler
{
    private void Awake()
    {
        // Handler này chỉ xử lý input ở trạng thái Gameplay
        handledStates = new[] { InputState.Gameplay };
    }

    protected override void ProcessInput(InputData input)
    {
        if (input.IsProcessed) return;

        // Xử lý di chuyển
        if (input.Movement != Vector2.zero)
        {
            Debug.Log("Movement: " + input.Movement);
        }

        // Xử lý nhảy
        if (input.JumpPressed)
        {
            Debug.Log("Jump");
        }

        // Xử lý tương tác
        if (input.InteractPressed)
        {
            Debug.Log("Interact");
        }

        input.IsProcessed = true;
    }
}
