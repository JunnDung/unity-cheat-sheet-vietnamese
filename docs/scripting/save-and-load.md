# Lưu & Tải Dữ Liệu (Save/Load & Persistence)

Lưu trữ tiến trình người chơi là phần dễ phát sinh lỗi nghiêm trọng nhất nếu thiết kế cẩu thả (hỏng file save khi mất điện/crash, xung đột phiên bản sau khi cập nhật game).

## Chọn công nghệ lưu trữ phù hợp

| Phương pháp | Phù hợp cho | Tránh dùng cho |
| --- | --- | --- |
| **`PlayerPrefs`** | Cài đặt đơn giản (âm lượng, ngôn ngữ, độ phân giải, cờ đã xem tutorial). | Dữ liệu kho đồ, tiến trình cốt truyện, dữ liệu nhạy cảm (rất dễ sửa và dung lượng hạn chế). |
| **JSON (`JsonUtility`) + File** | Save game chuẩn, dễ đọc/gỡ lỗi, hỗ trợ lưu tại `Application.persistentDataPath`. | Dữ liệu `Dictionary<K,V>` phức tạp *(nếu cần Dictionary hãy dùng Newtonsoft.Json `com.unity.nuget.newtonsoft-json`)*. |
| **Binary / Mã hóa + Cloud Save** | Game có yêu cầu chống chỉnh sửa cơ bản, dung lượng nhỏ hoặc đồng bộ đa thiết bị (Steam Cloud / Unity Cloud Save). | Prototype giai đoạn đầu (khó debug khi lỗi cấu trúc). |

> **Tuyệt đối KHÔNG dùng `BinaryFormatter` của .NET:** Đã bị Microsoft đánh dấu không an toàn (lỗ hổng bảo mật deserialization) và ngừng khuyến nghị.

## 1. Lưu cài đặt nhanh với `PlayerPrefs`

```csharp
using UnityEngine;

public static class SettingsStorage
{
    private const string MusicVolKey = "settings_music_vol";
    private const string QualityKey = "settings_quality";

    public static void SaveSettings(float musicVolume, int qualityIndex)
    {
        PlayerPrefs.SetFloat(MusicVolKey, musicVolume);
        PlayerPrefs.SetInt(QualityKey, qualityIndex);
        PlayerPrefs.Save(); // Ghi ngay xuống đĩa thay vì chờ OnApplicationQuit
    }

    public static float LoadMusicVolume() => PlayerPrefs.GetFloat(MusicVolKey, 0.8f);
    public static int LoadQuality() => PlayerPrefs.GetInt(QualityKey, 2);
}
```

## 2. Hệ thống Save/Load JSON chuẩn Production (Có Version & Ghi Nguyên Tử)

Điểm mấu chốt để **không bao giờ làm hỏng file save của người chơi** nếu game bị crash giữa chừng:
1. Luôn có trường `version` để di trú (migrate) dữ liệu cũ khi ra bản cập nhật mới.
2. Ghi ra file tạm `save.json.tmp` trước, sau đó đổi tên/thay thế `save.json` (Atomic Write) và giữ bản dự phòng `.bak`.

```csharp
using System;
using System.Collections.Generic;
using System.IO;
using UnityEngine;

[Serializable]
public class SaveData
{
    public int version = 1;
    public int level = 1;
    public int gold = 0;
    public Vector3 playerPosition;
    public List<string> unlockedSkills = new();
}

public static class SaveSystem
{
    private static string SavePath => Path.Combine(Application.persistentDataPath, "savegame.json");
    private static string TempPath => SavePath + ".tmp";
    private static string BackupPath => SavePath + ".bak";

    public static void Save(SaveData data)
    {
        try
        {
            string json = JsonUtility.ToJson(data, prettyPrint: true);

            // 1. Ghi sang file tạm trước để không làm hỏng file chính nếu mất điện/crash
            File.WriteAllText(TempPath, json);

            // 2. Sao lưu file hiện tại (nếu có) và thay thế an toàn
            if (File.Exists(SavePath))
            {
                File.Replace(TempPath, SavePath, BackupPath);
            }
            else
            {
                File.Move(TempPath, SavePath);
            }
        }
        catch (Exception ex)
        {
            Debug.LogError($"Lưu game thất bại: {ex.Message}");
        }
    }

    public static SaveData Load()
    {
        // Thử đọc file chính; nếu hỏng thì tự động khôi phục từ bản backup
        if (TryReadFile(SavePath, out SaveData data))
        {
            return MigrateIfNeeded(data);
        }

        if (TryReadFile(BackupPath, out SaveData backupData))
        {
            Debug.LogWarning("File save chính bị lỗi, đã khôi phục từ bản backup.");
            return MigrateIfNeeded(backupData);
        }

        return new SaveData(); // Chưa có save -> tạo dữ liệu mặc định
    }

    private static bool TryReadFile(string path, out SaveData result)
    {
        result = null;
        if (!File.Exists(path)) return false;

        try
        {
            string json = File.ReadAllText(path);
            result = JsonUtility.FromJson<SaveData>(json);
            return result != null;
        }
        catch (Exception ex)
        {
            Debug.LogWarning($"Không thể đọc file save {path}: {ex.Message}");
            return false;
        }
    }

    private static SaveData MigrateIfNeeded(SaveData data)
    {
        // Ví dụ di trú dữ liệu khi nâng cấp schema từ v1 -> v2
        if (data.version < 1)
        {
            data.version = 1;
        }
        return data;
    }
}
```

## Lưu ý về `JsonUtility` và Đường dẫn

- **`Application.persistentDataPath`**: Luôn dùng đường dẫn này (thay vì `Application.dataPath` vốn là read-only trên Android/iOS/macOS).
  - Windows: `%userprofile%\AppData\LocalLow\<CompanyName>\<ProductName>`
  - Android: `/storage/emulated/0/Android/data/<package>/files`
- **Giới hạn của `JsonUtility`**: Chỉ serialize các field `public` hoặc `[SerializeField]`, không hỗ trợ trực tiếp `Dictionary<K, V>` hay mảng đa chiều (nhưng cực nhanh và ít tạo rác GC hơn Newtonsoft.Json).
- **Save bất đồng bộ với file lớn:** Dùng `await File.WriteAllTextAsync(TempPath, json)` kết hợp `Awaitable` để tránh khựng hình khi ghi file nặng.
