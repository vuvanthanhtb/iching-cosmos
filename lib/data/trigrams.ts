import type { Direction } from "./directions";
import type { ElementKey } from "./wuxing";

export type Bit = 0 | 1;
export type TrigramKey = "can" | "doai" | "ly" | "chan" | "ton" | "kham" | "cang" | "khon";

export interface Trigram {
  key: TrigramKey;
  name: string;
  han: string;
  symbol: string;
  /** Hào từ dưới lên trên (1 = dương, 0 = âm) */
  lines: [Bit, Bit, Bit];
  image: string;
  imageHan: string;
  attribute: string;
  element: ElementKey;
  family: string;
  body: string;
  animal: string;
  tienThien: { number: number; direction: Direction };
  hauThien: { direction: Direction; lacThu: number };
}

export const TRIGRAMS: Record<TrigramKey, Trigram> = {
  can: {
    key: "can",
    name: "Càn",
    han: "乾",
    symbol: "☰",
    lines: [1, 1, 1],
    image: "Thiên",
    imageHan: "天",
    attribute: "Kiện – mạnh mẽ, sáng tạo",
    element: "kim",
    family: "Cha",
    body: "Đầu",
    animal: "Ngựa",
    tienThien: { number: 1, direction: "S" },
    hauThien: { direction: "NW", lacThu: 6 },
  },
  doai: {
    key: "doai",
    name: "Đoài",
    han: "兌",
    symbol: "☱",
    lines: [1, 1, 0],
    image: "Trạch",
    imageHan: "澤",
    attribute: "Duyệt – vui vẻ, hoà duyệt",
    element: "kim",
    family: "Thiếu nữ",
    body: "Miệng",
    animal: "Dê",
    tienThien: { number: 2, direction: "SE" },
    hauThien: { direction: "W", lacThu: 7 },
  },
  ly: {
    key: "ly",
    name: "Ly",
    han: "離",
    symbol: "☲",
    lines: [1, 0, 1],
    image: "Hỏa",
    imageHan: "火",
    attribute: "Lệ – sáng, bám vào",
    element: "hoa",
    family: "Trung nữ",
    body: "Mắt",
    animal: "Chim trĩ",
    tienThien: { number: 3, direction: "E" },
    hauThien: { direction: "S", lacThu: 9 },
  },
  chan: {
    key: "chan",
    name: "Chấn",
    han: "震",
    symbol: "☳",
    lines: [1, 0, 0],
    image: "Lôi",
    imageHan: "雷",
    attribute: "Động – chấn động, khởi phát",
    element: "moc",
    family: "Trưởng nam",
    body: "Chân",
    animal: "Rồng",
    tienThien: { number: 4, direction: "NE" },
    hauThien: { direction: "E", lacThu: 3 },
  },
  ton: {
    key: "ton",
    name: "Tốn",
    han: "巽",
    symbol: "☴",
    lines: [0, 1, 1],
    image: "Phong",
    imageHan: "風",
    attribute: "Nhập – thâm nhập, thuận theo",
    element: "moc",
    family: "Trưởng nữ",
    body: "Đùi",
    animal: "Gà",
    tienThien: { number: 5, direction: "SW" },
    hauThien: { direction: "SE", lacThu: 4 },
  },
  kham: {
    key: "kham",
    name: "Khảm",
    han: "坎",
    symbol: "☵",
    lines: [0, 1, 0],
    image: "Thủy",
    imageHan: "水",
    attribute: "Hãm – hiểm trở, chìm sâu",
    element: "thuy",
    family: "Trung nam",
    body: "Tai",
    animal: "Lợn",
    tienThien: { number: 6, direction: "W" },
    hauThien: { direction: "N", lacThu: 1 },
  },
  cang: {
    key: "cang",
    name: "Cấn",
    han: "艮",
    symbol: "☶",
    lines: [0, 0, 1],
    image: "Sơn",
    imageHan: "山",
    attribute: "Chỉ – dừng lại, tĩnh",
    element: "tho",
    family: "Thiếu nam",
    body: "Tay",
    animal: "Chó",
    tienThien: { number: 7, direction: "NW" },
    hauThien: { direction: "NE", lacThu: 8 },
  },
  khon: {
    key: "khon",
    name: "Khôn",
    han: "坤",
    symbol: "☷",
    lines: [0, 0, 0],
    image: "Địa",
    imageHan: "地",
    attribute: "Thuận – nhu thuận, bao dung",
    element: "tho",
    family: "Mẹ",
    body: "Bụng",
    animal: "Trâu",
    tienThien: { number: 8, direction: "N" },
    hauThien: { direction: "SW", lacThu: 2 },
  },
};

/** Thứ tự Tiên thiên (Càn 1 → Khôn 8) */
export const TRIGRAM_ORDER: TrigramKey[] = ["can", "doai", "ly", "chan", "ton", "kham", "cang", "khon"];

export const trigramByLines = (lines: readonly Bit[]): Trigram => {
  const t = TRIGRAM_ORDER.map((k) => TRIGRAMS[k]).find(
    (t) => t.lines[0] === lines[0] && t.lines[1] === lines[1] && t.lines[2] === lines[2],
  );
  if (!t) throw new Error("Invalid trigram lines");
  return t;
};
