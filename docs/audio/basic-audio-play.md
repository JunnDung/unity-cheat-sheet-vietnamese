# Unity Audio - Phát Âm Thanh, Mixer và AudioRandomContainer (Unity 6)

Âm thanh trong Unity xoay quanh ba thành phần cốt lõi: **`AudioClip` / `AudioResource`** (dữ liệu âm thanh), **`AudioSource`** (nguồn phát), và **`AudioListener`** (tai nghe — thường gắn trên Main Camera). Từ **Unity 6**, Unity bổ sung **`AudioRandomContainer`** giúp tạo biến thể âm thanh (bước chân, tiếng đạn, va chạm) trực tiếp trong Editor mà không cần tự code mảng random clip.

## Phát âm thanh cơ bản

### `Play()` vs `PlayOneShot()` vs `PlayClipAtPoint()`

| Phương thức | Hành vi | Khi nào dùng |
| --- | --- | --- |
| `audioSource.Play()` | Phát clip/resource gắn sẵn; gọi lại khi đang phát sẽ **restart từ đầu**. | Nhạc nền (BGM), âm thanh lặp (động cơ, gió). |
| `audioSource.PlayOneShot(clip, volumeScale)` | Phát chồng nhiều âm thanh cùng lúc mà không cắt âm trước đó. | SFX ngắn (tiếng súng, bước chân, click UI). |
| `AudioSource.PlayClipAtPoint(clip, position)` | Tự tạo GameObject tạm tại vị trí 3D rồi hủy sau khi phát xong. | Prototype nhanh *(tránh gọi nhiều trong hot path vì tạo rác GC, nên dùng Object Pool)*. |

```csharp
using UnityEngine;

[RequireComponent(typeof(AudioSource))]
public class BasicAudioPlayer : MonoBehaviour
{
    [SerializeField] private AudioClip bgmClip;
    [SerializeField] private AudioClip sfxClip;

    private AudioSource audioSource;

    private void Awake()
    {
        audioSource = GetComponent<AudioSource>();
    }

    private void Start()
    {
        // Phát nhạc nền lặp lại
        audioSource.clip = bgmClip;
        audioSource.loop = true;
        audioSource.Play();
    }

    public void PlayHitSfx(float volume = 1f)
    {
        // Phát chồng SFX mà không làm gián đoạn nhạc nền hoặc SFX trước đó
        audioSource.PlayOneShot(sfxClip, volume);
    }
}
```

## AudioRandomContainer & `AudioSource.resource` (Unity 6)

Từ Unity 6, cả `AudioClip` và `AudioRandomContainer` đều kế thừa từ lớp cơ sở **`AudioResource`** (`using UnityEngine.Audio;`). Bạn tạo asset bằng cách **chuột phải trong Project > Create > Audio > Audio Random Container**, thêm danh sách clip, chỉnh random pitch/volume và gán vào `AudioSource.resource`:

```csharp
using UnityEngine;
using UnityEngine.Audio;

[RequireComponent(typeof(AudioSource))]
public class FootstepAudio : MonoBehaviour
{
    [SerializeField] private AudioResource footstepContainer;
    private AudioSource audioSource;

    private void Awake()
    {
        audioSource = GetComponent<AudioSource>();
        audioSource.resource = footstepContainer;
    }

    public void PlayFootstep()
    {
        // Tự động chọn clip ngẫu nhiên + random pitch/volume theo cấu hình container
        audioSource.Play();
    }
}
```

> **Lưu ý:** Khi dùng `AudioRandomContainer`, `audioSource.clip` sẽ là `null` vì dữ liệu nằm ở `audioSource.resource`. Hãy kiểm tra `audioSource.isPlaying` thay vì truy cập `audioSource.clip.length`.

## Điều chỉnh âm lượng với AudioMixer (Decibel)

Slider UI có giá trị tuyến tính `0.0001f -> 1f`, nhưng `AudioMixer` dùng đơn vị **decibel (dB)** theo thang logarit (`-80 dB` đến `0 dB`). Luôn chuyển đổi bằng `Mathf.Log10`:

```csharp
using UnityEngine;
using UnityEngine.Audio;

public class AudioVolumeController : MonoBehaviour
{
    [SerializeField] private AudioMixer mainMixer;
    private const string MusicVolumeParam = "MusicVolume"; // Tên Exposed Parameter trong AudioMixer

    // Truyền giá trị slider trong khoảng [0.0001f, 1f]
    public void SetMusicVolume(float sliderValue)
    {
        float clamped = Mathf.Clamp(sliderValue, 0.0001f, 1f);
        float dB = Mathf.Log10(clamped) * 20f;
        mainMixer.SetFloat(MusicVolumeParam, dB);
    }
}
```

## Âm thanh 2D vs 3D (`spatialBlend`)

- `audioSource.spatialBlend = 0f` → **2D** (UI, nhạc nền — không phụ thuộc vị trí camera).
- `audioSource.spatialBlend = 1f` → **3D** (tiếng nổ, bước chân — giảm âm theo khoảng cách `minDistance` / `maxDistance` và hướng nghe stereo).

## Thực hành tốt

- Dùng **`AudioMixer`** tách ít nhất 3 nhóm: `Master`, `Music`, `SFX` để dễ làm màn hình Settings và hiệu ứng ducking/snapshot (như giảm âm lượng khi pause game).
- Cấu hình **Load Type** hợp lý trên `AudioClip` import settings:
  - SFX ngắn, phát thường xuyên → `Decompress On Load`
  - Nhạc nền dài → `Streaming` (giảm RAM đáng kể)
  - Âm thanh trung bình ít phát → `Compressed In Memory`
- Tận dụng `AudioRandomContainer` (Unity 6) hoặc Object Pool `AudioSource` thay vì gọi `AudioSource.PlayClipAtPoint()` liên tục.

---

> **Nguồn gốc (bản tiếng Anh):** [https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/audio/basic-audio-play.md](https://github.com/ozankasikci/unity-cheat-sheet/blob/master/docs/audio/basic-audio-play.md)  
> Đã mở rộng với chuẩn Unity 6 (`AudioResource`, `AudioRandomContainer`, `AudioMixer`).
