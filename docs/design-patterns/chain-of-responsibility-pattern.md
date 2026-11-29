# Unity Chain of Responsibility Pattern - Xử Lý Yêu Cầu

Chain of Responsibility tạo ra một chuỗi các đối tượng handler cho một yêu cầu. Mỗi handler chứa tham chiếu tới handler kế tiếp trong chuỗi và quyết định xử lý yêu cầu hoặc chuyển tiếp cho handler kế tiếp.

#### Ví dụ cơ bản
```csharp
// Interface Handler
public interface IHandler {
    void SetNext(IHandler handler);
    void HandleRequest(string request);
}

// Lớp handler cơ sở
public abstract class BaseHandler : IHandler {
    protected IHandler nextHandler;

    public void SetNext(IHandler handler) {
        nextHandler = handler;
    }

    public virtual void HandleRequest(string request) {
        if (nextHandler != null) {
            nextHandler.HandleRequest(request);
        }
    }
}

// Các handler cụ thể
public class UIHandler : BaseHandler {
    public override void HandleRequest(string request) {
        if (request == "UI_CLICK") {
            Debug.Log("UI Handler: Đang xử lý click UI");
        } else {
            base.HandleRequest(request);
        }
    }
}

public class GameplayHandler : BaseHandler {
    public override void HandleRequest(string request) {
        if (request == "PLAYER_MOVE") {
            Debug.Log("Gameplay Handler: Đang xử lý di chuyển người chơi");
        } else {
            base.HandleRequest(request);
        }
    }
}

// Sử dụng
public class InputManager : MonoBehaviour {
    private IHandler handlerChain;

    private void Start() {
        // Thiết lập chuỗi
        var uiHandler = new UIHandler();
        var gameplayHandler = new GameplayHandler();
        
        uiHandler.SetNext(gameplayHandler);
        handlerChain = uiHandler;
    }

    private void Update() {
        // Ví dụ: Xử lý các loại input khác nhau
        if (Input.GetMouseButtonDown(0)) {
            handlerChain.HandleRequest("UI_CLICK");
        }
        if (Input.GetKeyDown(KeyCode.W)) {
            handlerChain.HandleRequest("PLAYER_MOVE");
        }
    }
}
```

#### Ví dụ chi tiết - Hệ thống xử lý đầu vào
Một ví dụ hoàn chỉnh cho thấy cách triển khai hệ thống xử lý input mạnh mẽ bằng Chain of Responsibility Pattern. Triển khai này minh họa cách:
- Xử lý các loại input khác nhau (UI, gameplay, cutscene)
- Xử lý input dựa trên trạng thái game
- Nối nhiều handler với nhau

👉 [Xem triển khai đầy đủ](https://github.com/JunnDung/unity-cheat-sheet-vietnamese/blob/main/Patterns/ChainOfResponsibility/README.md)

---

> **Nguồn gốc (bản tiếng Anh):** [https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/design-patterns/chain-of-responsibility-pattern.md](https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/design-patterns/chain-of-responsibility-pattern.md)  
> Repo gốc: [ozankasikci/unity-cheat-sheet](https://github.com/ozankasikci/unity-cheat-sheet) - Vui lòng tham khảo bản gốc để có thông tin cập nhật nhất.
