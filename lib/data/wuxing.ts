import type { Direction } from "./directions";

export type ElementKey = "moc" | "hoa" | "tho" | "kim" | "thuy";

export interface WuxingElement {
  key: ElementKey;
  name: string;
  han: string;
  color: string;
  direction: Direction;
  season: string;
  colorName: string;
  organs: string;
  emotion: string;
  taste: string;
  sense: string;
  planet: string;
  haDo: [number, number];
  /** Hành mà hành này sinh ra */
  generates: ElementKey;
  /** Hành mà hành này khắc chế */
  overcomes: ElementKey;
  nature: string;
}

export const WUXING: Record<ElementKey, WuxingElement> = {
  moc: {
    key: "moc",
    name: "Mộc",
    han: "木",
    color: "#5fbf7a",
    direction: "E",
    season: "Xuân",
    colorName: "Xanh",
    organs: "Can – Đởm",
    emotion: "Nộ (giận)",
    taste: "Chua",
    sense: "Mắt",
    planet: "Tuế tinh (Mộc tinh)",
    haDo: [3, 8],
    generates: "hoa",
    overcomes: "tho",
    nature: "Sinh trưởng, vươn lên, mềm dẻo mà kiên cường như cây cỏ.",
  },
  hoa: {
    key: "hoa",
    name: "Hỏa",
    han: "火",
    color: "#ff6a45",
    direction: "S",
    season: "Hạ",
    colorName: "Đỏ",
    organs: "Tâm – Tiểu trường",
    emotion: "Hỷ (vui)",
    taste: "Đắng",
    sense: "Lưỡi",
    planet: "Huỳnh hoặc (Hỏa tinh)",
    haDo: [2, 7],
    generates: "tho",
    overcomes: "kim",
    nature: "Nóng, bốc lên, sáng tỏ, lan toả.",
  },
  tho: {
    key: "tho",
    name: "Thổ",
    han: "土",
    color: "#e0b25c",
    direction: "C",
    season: "Tứ quý (cuối mỗi mùa)",
    colorName: "Vàng",
    organs: "Tỳ – Vị",
    emotion: "Tư (lo nghĩ)",
    taste: "Ngọt",
    sense: "Miệng",
    planet: "Trấn tinh (Thổ tinh)",
    haDo: [5, 10],
    generates: "kim",
    overcomes: "thuy",
    nature: "Nuôi dưỡng, dung chứa, trung hoà, làm gốc cho vạn vật.",
  },
  kim: {
    key: "kim",
    name: "Kim",
    han: "金",
    color: "#e8e6df",
    direction: "W",
    season: "Thu",
    colorName: "Trắng",
    organs: "Phế – Đại trường",
    emotion: "Bi (buồn)",
    taste: "Cay",
    sense: "Mũi",
    planet: "Thái bạch (Kim tinh)",
    haDo: [4, 9],
    generates: "thuy",
    overcomes: "moc",
    nature: "Thu liễm, cứng rắn, sắc bén, thanh lọc.",
  },
  thuy: {
    key: "thuy",
    name: "Thủy",
    han: "水",
    color: "#4f8dff",
    direction: "N",
    season: "Đông",
    colorName: "Đen",
    organs: "Thận – Bàng quang",
    emotion: "Khủng (sợ)",
    taste: "Mặn",
    sense: "Tai",
    planet: "Thần tinh (Thủy tinh)",
    haDo: [1, 6],
    generates: "moc",
    overcomes: "hoa",
    nature: "Lạnh, chảy xuống, thấm nhuần, ẩn tàng.",
  },
};

/** Thứ tự vòng tương sinh */
export const WUXING_ORDER: ElementKey[] = ["moc", "hoa", "tho", "kim", "thuy"];
