// Interface cơ sở cho tất cả các trạng thái trong hệ thống tutorial
public interface IState
{
    void Enter();   // Được gọi khi bước vào trạng thái
    void Update();  // Được gọi mỗi frame khi đang ở trạng thái này
    void Exit();    // Được gọi khi thoát khỏi trạng thái
}
