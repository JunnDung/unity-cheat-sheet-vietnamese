# ScriptableObject Event Channels - Ví dụ

Ví dụ kiến trúc **Event Channel bằng ScriptableObject** (học hỏi từ dự án mã nguồn mở chính thức *Unity Open Project: Chop Chop*) giúp tách biệt hoàn toàn Gameplay, UI và Audio mà không cần Singleton hay tham chiếu trực tiếp giữa các Scene.

## Tổng quan

```text
[ PlayerHealth ] ──RaiseEvent()──► ( OnHealthChanged.asset ) ──OnEventRaised──► [ HealthBarUI ]
                 ──RaiseEvent()──► ( OnPlayerDied.asset )    ──OnEventRaised──► [ GameOverAudioListener ]
```

Cả bên phát và bên nghe chỉ cần tham chiếu tới cùng một **ScriptableObject Asset** trong thư mục Project. Nhờ vậy bạn có thể test riêng Scene UI hoặc đổi nhân vật mà không bao giờ bị mất tham chiếu (Missing Reference).

## Triển khai

- [`VoidEventChannelSO.cs`](VoidEventChannelSO.cs): Kênh sự kiện không tham số (`OnPlayerDied`).
- [`HealthEventChannelSO.cs`](HealthEventChannelSO.cs): Kênh sự kiện truyền `(current, max)`.
- [`PlayerHealth.cs`](PlayerHealth.cs): Script gameplay phát sự kiện khi nhận sát thương hoặc hồi máu.
- [`HealthBarUI.cs`](HealthBarUI.cs): UI lắng nghe sự kiện và cập nhật `Slider` + `TMP_Text` tối ưu GC.
- [`GameOverAudioListener.cs`](GameOverAudioListener.cs): Phát âm thanh Game Over (dùng Unity 6 `AudioResource`) khi nhận sự kiện `OnPlayerDied`.

## Cách sử dụng

1. Trong Project window, tạo 2 asset:
   - `Create > Game > Events > Health Event Channel` → đặt tên `OnPlayerHealthChanged`
   - `Create > Game > Events > Void Event Channel` → đặt tên `OnPlayerDied`
2. Kéo 2 asset này vào Inspector của [`PlayerHealth.cs`](PlayerHealth.cs).
3. Kéo `OnPlayerHealthChanged` vào [`HealthBarUI.cs`](HealthBarUI.cs) và `OnPlayerDied` vào [`GameOverAudioListener.cs`](GameOverAudioListener.cs).

## Lợi ích

- Tách rời phụ thuộc xuyên Scene/Prefab (Zero Scene Coupling).
- Không cần lạm dụng `Singleton.Instance` hay `FindFirstObjectByType`.
- Có thể bấm test sự kiện độc lập từng module cực kỳ dễ dàng.

---

> Xem thêm bài hướng dẫn chi tiết tại [docs/scripting/scriptable-objects.md](../../docs/scripting/scriptable-objects.md).
