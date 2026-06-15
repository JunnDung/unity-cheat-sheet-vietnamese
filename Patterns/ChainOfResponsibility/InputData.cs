using UnityEngine;

// Lớp chứa tất cả thông tin input - được truyền qua chuỗi handler
public class InputData
{
    public Vector2 Movement { get; private set; }      // Vector di chuyển (WASD/analog stick)
    public bool JumpPressed { get; private set; }      // Nút nhảy có được nhấn không
    public bool InteractPressed { get; private set; }  // Nút tương tác có được nhấn không
    public bool IsProcessed { get; set; }              // Cờ đánh dấu input đã được xử lý chưa

    public InputData(Vector2 movement, bool jumpPressed, bool interactPressed)
    {
        Movement = movement;
        JumpPressed = jumpPressed;
        InteractPressed = interactPressed;
        IsProcessed = false;
    }
}
