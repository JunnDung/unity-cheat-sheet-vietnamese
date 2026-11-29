using UnityEngine;
using UnityEngine.Audio;

// Bên lắng nghe 2 (Subscriber Audio): phản hồi độc lập khi người chơi gục ngã (tương thích Unity 6 AudioResource)
namespace UnityCheatSheet.Patterns.ScriptableObjectEvents
{
    [RequireComponent(typeof(AudioSource))]
    public class GameOverAudioListener : MonoBehaviour
    {
        [SerializeField] private VoidEventChannelSO onPlayerDied;
        [SerializeField] private AudioResource gameOverAudio;

        private AudioSource audioSource;

        private void Awake()
        {
            audioSource = GetComponent<AudioSource>();
        }

        private void OnEnable()
        {
            if (onPlayerDied != null)
            {
                onPlayerDied.OnEventRaised += PlayGameOverSound;
            }
        }

        private void OnDisable()
        {
            if (onPlayerDied != null)
            {
                onPlayerDied.OnEventRaised -= PlayGameOverSound;
            }
        }

        private void PlayGameOverSound()
        {
            if (gameOverAudio == null) return;
            audioSource.resource = gameOverAudio;
            audioSource.Play();
        }
    }
}
