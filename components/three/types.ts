import type { Direction } from "@/lib/data/directions";
import type { SymbolKey } from "@/lib/data/fourSymbols";
import type { TrigramKey } from "@/lib/data/trigrams";
import type { ElementKey } from "@/lib/data/wuxing";

export type Selection =
  | { kind: "hexagram"; number: number }
  | { kind: "trigram"; key: TrigramKey; mode: "tien" | "hau" }
  | { kind: "element"; key: ElementKey }
  | { kind: "term"; index: number }
  | { kind: "symbol"; key: SymbolKey }
  | { kind: "luoshu"; n: number }
  | { kind: "hetu"; direction: Direction }
  | null;

export interface Layers {
  heTu: boolean;
  tienThien: boolean;
  hexagrams: boolean;
  helix: boolean;
  wuxing: boolean;
  solarTerms: boolean;
  fourSymbols: boolean;
  luoShu: boolean;
  hauThien: boolean;
}

export const LAYER_LABELS: Record<keyof Layers, string> = {
  heTu: "Hà Đồ",
  tienThien: "Bát quái Tiên thiên",
  hexagrams: "64 quẻ (vòng Phục Hy)",
  helix: "Xoắn kép âm dương",
  wuxing: "Ngũ hành sinh khắc",
  solarTerms: "24 tiết khí",
  fourSymbols: "Tứ tượng (Tứ linh)",
  luoShu: "Lạc Thư (kim tự tháp)",
  hauThien: "Bát quái Hậu thiên",
};

export const DEFAULT_LAYERS: Layers = {
  heTu: true,
  tienThien: true,
  hexagrams: true,
  helix: true,
  wuxing: true,
  solarTerms: true,
  fourSymbols: true,
  luoShu: true,
  hauThien: true,
};
