# I Ching Cosmos ☯

Khám phá **Kinh Dịch** trong không gian 3D: 64 quẻ, Bát Quái, Ngũ Hành, Hà Đồ – Lạc Thư, 24 Tiết Khí và Tứ Tượng.
Next.js 15 (App Router) + TypeScript + React Three Fiber.

## Chạy

```bash
npm install --no-bin-links   # ổ exFAT không hỗ trợ symlink; trên ổ thường dùng `npm install`
npm run dev                  # http://localhost:3000
npm run build && npm start
```

## Trang

| Đường dẫn         | Nội dung                                                                                                                                                                                                                                                                                        |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`               | **Chiếu Toàn Ảnh** – cảnh 3D: Hà Đồ (Thiên Đạo) ở trên, Bát quái Tiên thiên, vòng 64 quẻ Phục Hy, xoắn kép âm dương quanh trục Đạo, tầng giữa 24 tiết khí + Tứ linh + Ngũ hành sinh khắc, dưới là kim tự tháp Lạc Thư (Nhân Đạo) + Bát quái Hậu thiên. Nhấp để xem chi tiết, bật/tắt từng tầng. |
| `/kinh-dich`      | 64 quẻ: tìm kiếm, lọc theo thượng/hạ quái, thứ tự Văn Vương/Phục Hy, bảng 8×8                                                                                                                                                                                                                   |
| `/kinh-dich/[so]` | Chi tiết quẻ: 6 hào (đắc chính/đắc trung), biến quái từng hào, hỗ – thác – tổng quái, quan hệ ngũ hành                                                                                                                                                                                          |
| `/bat-quai`       | Thái Cực → Lưỡng Nghi → Tứ Tượng → Bát Quái; Tiên thiên & Hậu thiên; bảng tượng                                                                                                                                                                                                                 |
| `/ngu-hanh`       | Sơ đồ sinh – khắc, bảng quy loại                                                                                                                                                                                                                                                                |
| `/ha-do-lac-thu`  | Sơ đồ chấm Hà Đồ, Lạc Thư, ma phương 15, cửu cung                                                                                                                                                                                                                                               |
| `/tiet-khi`       | Vòng 24 tiết khí + 12 tịch quái, tiết khí hiện tại                                                                                                                                                                                                                                              |
| `/tu-tuong`       | Tứ tượng (âm dương) và Tứ linh + 28 tú                                                                                                                                                                                                                                                          |
| `/gieo-que`       | Gieo quẻ ba đồng xu, hào động, biến quái                                                                                                                                                                                                                                                        |

## Cấu trúc

```
lib/data/            dữ liệu thuần TS: hexagrams, trigrams, wuxing, heluo, solarTerms, fourSymbols, directions
components/three/    Scene.tsx (các tầng 3D), Experience.tsx (Canvas + UI), InfoPanel, textures
components/svg/      sơ đồ SVG: BaguaWheel, WuxingDiagram, HeLuoDiagrams
app/                 các trang
```

Quy ước phương vị: Nam ở trên, Đông bên trái (theo truyền thống), xem `lib/data/directions.ts`.
