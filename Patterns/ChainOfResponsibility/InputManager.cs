using UnityEngine;

// Lớp quản lý input - thiết lập chuỗi handler và quản lý trạng thái game
public class InputManager : MonoBehaviour
{
    private GameplayInputHandler gameplayHandler;     // Handler cho trạng thái Gameplay
    private UIInputHandler uiHandler;                 // Handler cho trạng thái UI
    private CutsceneInputHandler cutsceneHandler;     // Handler cho trạng thái Cutscene
    private DialogInputHandler dialogHandler;         // Handler cho trạng thái Dialog

    private InputState currentState = InputState.Gameplay;  // Trạng thái game hiện tại, mặc định là Gameplay

    void Start()
    {
        // Khởi tạo các handler - thêm từng handler vào cùng GameObject
        gameplayHandler = gameObject.AddComponent<GameplayInputHandler>();
        uiHandler = gameObject.AddComponent<UIInputHandler>();
        cutsceneHandler = gameObject.AddComponent<CutsceneInputHandler>();
        dialogHandler = gameObject.AddComponent<DialogInputHandler>();

        // Thiết lập chuỗi: Gameplay -> UI -> Cutscene -> Dialog
        // Mỗi handler sẽ thử xử lý; nếu không phải trạng thái của nó thì chuyển cho handler tiếp theo
        gameplayHandler.SetNextHandler(uiHandler);
        uiHandler.SetNextHandler(cutsceneHandler);
        cutsceneHandler.SetNextHandler(dialogHandler);

        // Đặt trạng thái ban đầu
        SetGameState(InputState.Gameplay);
    }

    void Update()
    {
        // Thu thập dữ liệu input từ người chơi mỗi frame
        Vector2 movement = new Vector2(Input.GetAxisRaw("Horizontal"), Input.GetAxisRaw("Vertical"));
        bool jumpPressed = Input.GetButtonDown("Jump");
        bool interactPressed = Input.GetButtonDown("Interact");

        // Đóng gói input vào đối tượng InputData
        var inputData = new InputData(movement, jumpPressed, interactPressed);

        // Đưa input vào chuỗi handler để xử lý
        gameplayHandler.HandleInput(inputData);
    }

    // Thay đổi trạng thái game - gọi khi game chuyển trạng thái (mở UI, vào hội thoại, v.v.)
    public void SetGameState(InputState newState)
    {
        currentState = newState;

        // Cập nhật trạng thái cho tất cả handler để chúng biết cần xử lý trạng thái nào
        gameplayHandler.SetState(newState);
        uiHandler.SetState(newState);
        cutsceneHandler.SetState(newState);
        dialogHandler.SetState(newState);
    }
}
