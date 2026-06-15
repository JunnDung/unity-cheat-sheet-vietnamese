using UnityEngine;
using System.Collections.Generic;
using System.Linq;

// Lớp quản lý hệ thống hướng dẫn (onboarding) game - theo dõi tiến trình học của người chơi
namespace UnityCheatSheet.Patterns.StatePattern
{
    public class OnboardingManager : MonoBehaviour
    {
        private StateMachine stateMachine;                                          // Máy trạng thái điều khiển các bước tutorial
        private Dictionary<string, bool> directionsTriedMap = new Dictionary<string, bool>();  // Bản đồ theo dõi các hướng đã di chuyển
        private bool onboardingComplete = false;                                    // Cờ đánh dấu đã hoàn thành onboarding

        private void Start()
        {
            InitializeDirectionsMap();
            stateMachine = gameObject.AddComponent<StateMachine>();
        }

        // Khởi tạo bản đồ với 4 hướng di chuyển (lên, xuống, trái, phải) đều chưa được thử
        private void InitializeDirectionsMap()
        {
            directionsTriedMap["up"] = false;
            directionsTriedMap["down"] = false;
            directionsTriedMap["left"] = false;
            directionsTriedMap["right"] = false;
        }

        // Đánh dấu một hướng đã được người chơi thử
        public void SetDirectionTried(string direction, bool tried)
        {
            if (directionsTriedMap.ContainsKey(direction))
            {
                directionsTriedMap[direction] = tried;
            }
        }

        // Kiểm tra xem người chơi đã thử tất cả 4 hướng chưa
        public bool HasTriedAllDirections()
        {
            return directionsTriedMap.All(kvp => kvp.Value);
        }

        // Hoàn thành onboarding - gọi khi người chơi đã hoàn thành tất cả tutorial
        public void CompleteOnboarding()
        {
            onboardingComplete = true;
            Debug.Log("Onboarding completed! The player is ready to start the game.");
        }
    }
}
