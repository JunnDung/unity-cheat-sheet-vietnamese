// Interface tùy chọn giúp mọi đối tượng trong Pool có thể reset trạng thái sạch sẽ khi lấy ra và trả lại
namespace UnityCheatSheet.Patterns.ObjectPooling
{
    public interface IPoolable
    {
        void OnSpawnedFromPool();
        void OnReturnedToPool();
    }
}
