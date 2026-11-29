using System;
using UnityEngine;

// Kênh sự kiện kèm dữ liệu (current, max) dạng ScriptableObject — ví dụ cập nhật máu/năng lượng
namespace UnityCheatSheet.Patterns.ScriptableObjectEvents
{
    [CreateAssetMenu(fileName = "HealthEventChannel", menuName = "Game/Events/Health Event Channel")]
    public class HealthEventChannelSO : ScriptableObject
    {
        public event Action<int, int> OnEventRaised;

        public void RaiseEvent(int currentValue, int maxValue)
        {
            OnEventRaised?.Invoke(currentValue, maxValue);
        }
    }
}
