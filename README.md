# Hành trình Hình thành Tư tưởng Hồ Chí Minh

Web game tương tác dạng "bản đồ hành trình" tái hiện các cơ sở hình thành Tư tưởng Hồ Chí Minh, được xây dựng như sản phẩm sáng tạo của môn học **HCM202 — Tư tưởng Hồ Chí Minh**.

Người chơi theo chân Nguyễn Tất Thành từ Bến Nhà Rồng (1911) đi qua 6 "trạm" tinh hoa (Việt Nam → Nho giáo → Phật giáo → Lão giáo → Phương Tây → Liên Xô), giải các câu hỏi trắc nghiệm để thu thập mảnh ghép, và cuối cùng vượt qua "Cỗ máy Lắp ráp" tại Pác Bó 1941 — nơi Nhân tố Chủ quan của Hồ Chí Minh lọc tạp chất để hợp thành Hệ thống Tư tưởng Hồ Chí Minh.

---

## Tính năng chính

- **6 trạm học tập** với 12 câu hỏi trắc nghiệm (2 câu/trạm): câu Nội dung + câu Vận dụng, có giải thích chi tiết sau mỗi đáp án.
- **Boss cuối "Cỗ máy Lắp ráp"** với 4 lượt lọc Đúng/Sai dạng kéo-thả (@dnd-kit).
- **Ngôi sao 5 cánh assembly** ở màn chiến thắng — animation các mảnh ghép bay về đỉnh sao, vẽ đường nối chéo.
- **Nhạc nền + Hiệu ứng âm thanh** tổng hợp trực tiếp bằng Web Audio API (không cần file asset).
- **Lưu tiến độ tự động** qua `localStorage` — chơi dở có thể vào lại tiếp tục.
- **Responsive** — chạy tốt trên cả desktop và mobile (drag-drop có touch support).
- **Animation mượt** bằng Framer Motion.

---

## Tech Stack

| Thư viện                | Vai trò                                           |
| ----------------------- | ------------------------------------------------- |
| **Next.js 16**          | React framework, App Router, static export sẵn    |
| **TypeScript**          | Type safety                                       |
| **Tailwind CSS v4**     | Utility-first styling với CSS variables           |
| **Framer Motion**       | Animation (page transitions, spring, stagger)     |
| **@dnd-kit/core**       | Drag & drop cho boss cuối                         |
| **lucide-react**        | Icon set (MIT license)                            |
| **Google Fonts**        | Playfair Display + Be Vietnam Pro                 |
| **Web Audio API**       | SFX + nhạc nền ambient tổng hợp thời gian thực    |

---

## Cấu trúc dự án

```
hcm-game/
├── app/
│   ├── layout.tsx          # Root layout + SoundToggle global
│   ├── page.tsx            # Landing + Prologue (VN 1858-1911)
│   ├── map/page.tsx        # Bản đồ thế giới + 6 pin + inventory
│   ├── boss/page.tsx       # Pác Bó — Cỗ máy Lắp ráp (drag-drop)
│   ├── victory/page.tsx    # Kết thúc — ngôi sao 5 cánh
│   ├── credits/page.tsx    # Credits & nguồn tham khảo
│   └── globals.css         # CSS vars (parchment / đỏ VN / vàng sao)
├── components/
│   ├── LocationModal.tsx   # Modal 3 phase: narrative → quiz → reward
│   └── SoundToggle.tsx     # Nút bật/tắt âm thanh (góc trên phải)
├── lib/
│   ├── gameData.ts         # 6 locations × 2 quiz + 4 boss filters
│   ├── storage.ts          # save/load localStorage
│   └── audio.ts            # AudioManager (Web Audio synthesizer)
├── public/
│   └── images/             # Thư mục cho user thả ảnh thật (tùy chọn)
├── package.json
└── README.md
```

---

## Chạy local

Yêu cầu: **Node.js 18.17+** hoặc **20+**.

```bash
cd hcm-game
npm install
npm run dev
```

Mở `http://localhost:3000`. Turbopack đã được bật mặc định.

### Build production

```bash
npm run build
npm start
```

---

## Deploy lên Vercel

Dự án được tối ưu cho Vercel (tất cả route đều static):

1. Push repo lên GitHub:
   ```bash
   git add .
   git commit -m "Initial HCM game"
   git push origin main
   ```
2. Vào [vercel.com/new](https://vercel.com/new), import repo.
3. Vercel tự động detect Next.js → Deploy (không cần env variable).
4. Nhận URL dạng `your-project.vercel.app`.

Mỗi push sau đó sẽ auto-deploy.

---

## Tùy biến nội dung

### Thay ảnh minh họa

Đặt file vào `public/images/` rồi cập nhật lại thẻ `<div>` placeholder trong `components/LocationModal.tsx` hoặc `app/*/page.tsx` thành `<Image src="/images/ten-file.jpg" ... />`.

**Gợi ý ảnh cần có** (đã liệt kê chi tiết trong plan và trang Credits):
- `ben-nha-rong.jpg` — Bến Nhà Rồng 1911
- `confucius.jpg` / `buddha.jpg` / `laozi.jpg` — 3 tôn giáo phương Đông
- `paris-1789.jpg` — Đại cách mạng Pháp
- `declaration-us.jpg` — Tuyên ngôn Độc lập Mỹ 1776
- `lenin-1920.jpg` — Lênin / Cách mạng Tháng Mười
- `pac-bo.jpg` — Hang Pác Bó 1941
- `uncle-ho-young.jpg` — Nguyễn Ái Quốc tại Đại hội Tours 1920

**Nguồn hợp lệ**: Wikipedia Commons, Bảo tàng Hồ Chí Minh, TTXVN, Báo Nhân Dân. Luôn ghi credit.

### Sửa nội dung câu hỏi

Toàn bộ câu hỏi + giải thích nằm trong **một file duy nhất**: `lib/gameData.ts`. Cấu trúc rõ ràng với TypeScript types:

```ts
export type Location = {
  id: string;
  name: string;
  pieceName: string;
  narrative: string;
  quote?: { text: string; source: string };
  questions: [QuizQuestion, QuizQuestion];
};
```

Mỗi câu hỏi có: `question`, `options`, `correct`, `explanation`.

### Sửa bảng màu

Các CSS variables nằm trong `app/globals.css`:
- `--color-parchment` — nền giấy cũ
- `--color-vn-red` — đỏ cờ Việt Nam
- `--color-vn-gold` — vàng sao
- `--color-ink` — mực nâu cổ

---

## Nguồn nội dung học thuật

- **Giáo trình Tư tưởng Hồ Chí Minh** — Bộ Giáo dục và Đào tạo, NXB Chính trị Quốc gia Sự thật. Chương 1: *Cơ sở, quá trình hình thành và phát triển tư tưởng Hồ Chí Minh*.
- **Hồ Chí Minh toàn tập** — NXB Chính trị Quốc gia Sự thật (15 tập) — nguồn các trích dẫn chính thức của Chủ tịch Hồ Chí Minh.

Trò chơi bám sát 3 cơ sở hình thành theo khung giáo trình:
1. **Cơ sở thực tiễn** — bối cảnh VN 1858-1911 (Prologue).
2. **Cơ sở lý luận** — truyền thống yêu nước + tinh hoa Đông-Tây + Mác-Lênin (6 trạm).
3. **Nhân tố chủ quan Hồ Chí Minh** — tư duy độc lập, phê phán, thực tiễn (Boss cuối).

---

## Giấy phép & Credits

Code: MIT License (phần code do tác giả dự án viết).

Nội dung học thuật: thuộc Bộ Giáo dục và Đào tạo + NXB Chính trị Quốc gia Sự thật.

Thư viện bên thứ ba: xem license riêng của mỗi thư viện trong `node_modules`.

---

## Liên hệ

Dự án sinh viên — HCM202. Nếu phát hiện sai sót nội dung, vui lòng đối chiếu với giáo trình chính thống.
