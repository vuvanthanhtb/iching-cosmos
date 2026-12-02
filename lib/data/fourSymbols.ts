import type { Bit, TrigramKey } from "./trigrams";
import type { Direction } from "./directions";
import type { ElementKey } from "./wuxing";

/** Tứ tượng theo Dịch học: Lưỡng nghi sinh Tứ tượng */
export interface Digram {
  key: string;
  name: string;
  han: string;
  /** từ dưới lên */
  lines: [Bit, Bit];
  number: number;
  season: string;
  produces: [TrigramKey, TrigramKey];
}

export const DIGRAMS: Digram[] = [
  {
    key: "thai-duong",
    name: "Thái Dương",
    han: "太陽",
    lines: [1, 1],
    number: 9,
    season: "Hạ",
    produces: ["can", "doai"],
  },
  {
    key: "thieu-am",
    name: "Thiếu Âm",
    han: "少陰",
    lines: [1, 0],
    number: 8,
    season: "Xuân",
    produces: ["ly", "chan"],
  },
  {
    key: "thieu-duong",
    name: "Thiếu Dương",
    han: "少陽",
    lines: [0, 1],
    number: 7,
    season: "Thu",
    produces: ["ton", "kham"],
  },
  {
    key: "thai-am",
    name: "Thái Âm",
    han: "太陰",
    lines: [0, 0],
    number: 6,
    season: "Đông",
    produces: ["cang", "khon"],
  },
];

/** Tứ linh – bốn chòm tinh tú canh giữ bốn phương */
export type SymbolKey = "thanh-long" | "chu-tuoc" | "bach-ho" | "huyen-vu";

export interface FourSymbol {
  key: SymbolKey;
  name: string;
  han: string;
  direction: Direction;
  element: ElementKey;
  season: string;
  color: string;
  mansions: string[];
  description: string;
}

export const FOUR_SYMBOLS: FourSymbol[] = [
  {
    key: "thanh-long",
    name: "Thanh Long",
    han: "青龍",
    direction: "E",
    element: "moc",
    season: "Xuân",
    color: "#5fbf7a",
    mansions: ["Giác", "Cang", "Đê", "Phòng", "Tâm", "Vĩ", "Cơ"],
    description: "Rồng xanh phương Đông, chủ sự sinh trưởng, khởi phát của mùa xuân.",
  },
  {
    key: "chu-tuoc",
    name: "Chu Tước",
    han: "朱雀",
    direction: "S",
    element: "hoa",
    season: "Hạ",
    color: "#ff6a45",
    mansions: ["Tỉnh", "Quỷ", "Liễu", "Tinh", "Trương", "Dực", "Chẩn"],
    description: "Chim đỏ phương Nam, tượng của lửa, ánh sáng và sự rực rỡ mùa hạ.",
  },
  {
    key: "bach-ho",
    name: "Bạch Hổ",
    han: "白虎",
    direction: "W",
    element: "kim",
    season: "Thu",
    color: "#e8e6df",
    mansions: ["Khuê", "Lâu", "Vị", "Mão", "Tất", "Chủy", "Sâm"],
    description: "Hổ trắng phương Tây, chủ thu liễm, uy nghiêm, sát phạt của mùa thu.",
  },
  {
    key: "huyen-vu",
    name: "Huyền Vũ",
    han: "玄武",
    direction: "N",
    element: "thuy",
    season: "Đông",
    color: "#4f8dff",
    mansions: ["Đẩu", "Ngưu", "Nữ", "Hư", "Nguy", "Thất", "Bích"],
    description: "Rùa – rắn đen phương Bắc, chủ tàng trữ, tĩnh lặng của mùa đông.",
  },
];
