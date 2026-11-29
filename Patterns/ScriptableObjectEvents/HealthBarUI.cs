using TMPro;
using UnityEngine;
using UnityEngine.UI;

// Bên lắng nghe 1 (Subscriber UI): có thể nằm ở Scene UI riêng biệt mà không cần tham chiếu trực tiếp Player!
namespace UnityCheatSheet.Patterns.ScriptableObjectEvents
{
    public class HealthBarUI : MonoBehaviour
    {
        [Header("Kênh sự kiện lắng nghe")]
        [SerializeField] private HealthEventChannelSO onHealthChanged;

        [Header("Thành phần giao diện")]
        [SerializeField] private Slider healthSlider;
        [SerializeField] private TMP_Text healthText;

        private void OnEnable()
        {
            if (onHealthChanged != null)
            {
                onHealthChanged.OnEventRaised += UpdateHealthBar;
            }
        }

        private void OnDisable()
        {
            if (onHealthChanged != null)
            {
                onHealthChanged.OnEventRaised -= UpdateHealthBar;
            }
        }

        private void UpdateHealthBar(int current, int max)
        {
            if (healthSlider != null && max > 0)
            {
                healthSlider.SetValueWithoutNotify((float)current / max);
            }

            if (healthText != null)
            {
                healthText.SetText("{0} / {1}", current, max);
            }
        }
    }
}
