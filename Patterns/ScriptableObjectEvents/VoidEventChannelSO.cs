using System;
using UnityEngine;

// Kênh sự kiện không tham số dạng ScriptableObject (ví dụ: OnPlayerDied, OnGamePaused)
namespace UnityCheatSheet.Patterns.ScriptableObjectEvents
{
    [CreateAssetMenu(fileName = "VoidEventChannel", menuName = "Game/Events/Void Event Channel")]
    public class VoidEventChannelSO : ScriptableObject
    {
        public event Action OnEventRaised;

        public void RaiseEvent()
        {
            OnEventRaised?.Invoke();
        }
    }
}
