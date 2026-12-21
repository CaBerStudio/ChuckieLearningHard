# Dev English

Web app học tiếng Anh theo dạng IELTS, nội dung về làm game và Unity.

## Có gì

- **Bài đọc:** mỗi bài 7 câu hỏi (True/False/Not Given, chọn đáp án, điền từ), có giải thích tiếng Việt.
- **Từ vựng:** flashcard lặp lại ngắt quãng (1, 3, 7, 14, 30 ngày).
- **Lịch tuần, streak và điểm thưởng.**

## Các file

| File | Nội dung |
|---|---|
| `index.html` | Khung trang |
| `style.css` | Giao diện, có chế độ sáng và tối |
| `app.js` | Logic: chấm bài, thẻ từ, điểm, lưu tiến độ |
| `content.js` | Bài đọc, câu hỏi và từ vựng |

## Chạy thử trên máy

```
python -m http.server 8765
```

Rồi mở http://localhost:8765. Khi chạy trên máy, tiến độ chỉ lưu trong trình duyệt đó.

## Thêm bài mới

Thêm một object vào `LESSONS` trong `content.js`. Giữ nguyên `id` của các bài cũ để không mất tiến độ đã lưu.
