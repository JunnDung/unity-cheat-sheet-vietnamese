using UnityEngine;

// Enum định nghĩa các trạng thái game khác nhau - dùng cho hệ thống xử lý input
public enum InputState
{
    Gameplay,  // Đang chơi game
    UI,        // Đang ở giao diện UI
    Cutscene,  // Đang xem cutscene
    Dialog     // Đang trong hội thoại
}
