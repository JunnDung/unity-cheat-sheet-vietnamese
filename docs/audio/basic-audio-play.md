# Unity Audio - Phát Âm Thanh và Nhạc

```csharp
public class PlayAudio : MonoBehaviour {
    public AudioSource audioSource;

    void Start() {
        // Gọi Play trên một AudioSource đang phát sẽ khiến nó phát lại từ đầu
        audioSource.Play();
    }
}
```

---

> **Nguồn gốc (bản tiếng Anh):** [https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/audio/basic-audio-play.md](https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/audio/basic-audio-play.md)  
> Repo gốc: [ozankasikci/unity-cheat-sheet](https://github.com/ozankasikci/unity-cheat-sheet) - Vui lòng tham khảo bản gốc để có thông tin cập nhật nhất.
