using UnityEngine;

// Bên phát sự kiện (Publisher): không cần biết UI hay Audio tồn tại!
namespace UnityCheatSheet.Patterns.ScriptableObjectEvents
{
    public class PlayerHealth : MonoBehaviour
    {
        [Header("Cấu hình")]
        [SerializeField] private int maxHealth = 100;

        [Header("Kênh sự kiện phát ra")]
        [SerializeField] private HealthEventChannelSO onHealthChanged;
        [SerializeField] private VoidEventChannelSO onPlayerDied;

        private int currentHealth;

        private void Start()
        {
            currentHealth = maxHealth;
            onHealthChanged?.RaiseEvent(currentHealth, maxHealth);
        }

        public void TakeDamage(int amount)
        {
            if (amount <= 0 || currentHealth <= 0) return;

            currentHealth = Mathf.Max(0, currentHealth - amount);
            onHealthChanged?.RaiseEvent(currentHealth, maxHealth);

            if (currentHealth == 0)
            {
                onPlayerDied?.RaiseEvent();
            }
        }

        public void Heal(int amount)
        {
            if (amount <= 0 || currentHealth <= 0) return;

            currentHealth = Mathf.Min(maxHealth, currentHealth + amount);
            onHealthChanged?.RaiseEvent(currentHealth, maxHealth);
        }
    }
}
