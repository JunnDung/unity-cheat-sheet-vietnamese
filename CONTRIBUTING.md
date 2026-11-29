# Hướng dẫn đóng góp (Contributing)

Cảm ơn bạn đã đóng góp cho **Unity Cheat Sheet (Tiếng Việt)**!

## Bạn có thể đóng góp gì?

- Sửa lỗi chính tả, thuật ngữ Unity/C# chưa tự nhiên hoặc đoạn code chưa chuẩn.
- Cập nhật các đoạn code mẫu tương thích với **Unity 6 / 6.3 LTS** và các bản cập nhật mới.
- Bổ sung ví dụ C# hoàn chỉnh trong thư mục `Patterns/` hoặc chuyên đề mới trong `docs/`.
- Bổ sung thực hành tốt học hỏi từ tài liệu chính thức của Unity và các dự án mã nguồn mở uy tín.
- Đồng bộ các mục mới từ bản gốc [ozankasikci/unity-cheat-sheet](https://github.com/ozankasikci/unity-cheat-sheet).

## Xem trước tài liệu cục bộ (Docsify)

```bash
cd docs
npm install
npm start
```

Mở trình duyệt tại địa chỉ Docsify hiển thị (mặc định `http://localhost:3000`).

## Kiểm tra tự động trước khi gửi PR

Dự án có sẵn script kiểm tra đường dẫn file, anchor trong `docs/_sidebar.md` và lỗi cú pháp thường gặp:

```bash
node docs/scripts/validate-docs.mjs
```

Hoặc từ thư mục `docs/`:

```bash
npm run validate
```

## Quy ước viết tài liệu & code

1. **Giữ nguyên thuật ngữ API gốc của Unity/C#** (như `MonoBehaviour`, `Rigidbody`, `ScriptableObject`, `Awaitable`, `linearVelocity`, `ObjectPool<T>`), kết hợp giải thích tiếng Việt ngắn gọn, dễ hiểu.
2. **Ưu tiên chuẩn Unity 6+** trong các ví dụ mới (`linearVelocity`, `linearDamping`, `PhysicsMaterial`, `FindFirstObjectByType`, `Awaitable`, `UnityEngine.InputSystem`, `UnityEngine.Pool.ObjectPool<T>`). Khi API có thay đổi từ Unity 2022/2023, ghi chú ngắn gọn để người dùng phiên bản cũ vẫn dễ theo dõi.
3. **Đồng bộ điều hướng:** Khi thêm file mới vào `docs/`, nhớ bổ sung liên kết tương ứng vào `docs/_sidebar.md`, `docs/README.md` và `README.md`.
4. **Tạo branch rõ ràng:** Fork repository và tạo branch theo mục đích (ví dụ: `docs/add-navmesh-guide`, `patterns/add-mvp-sample`), sau đó mở Pull Request mô tả ngắn gọn nội dung thay đổi.
