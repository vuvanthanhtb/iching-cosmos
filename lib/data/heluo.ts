import type { Direction } from "./directions";
import type { ElementKey } from "./wuxing";

/** Hà Đồ: số sinh (1–5) ở trong, số thành (6–10) ở ngoài */
export const HE_TU: { direction: Direction; inner: number; outer: number; element: ElementKey; verse: string }[] = [
  { direction: "N", inner: 1, outer: 6, element: "thuy", verse: "Thiên nhất sinh Thủy, Địa lục thành chi" },
  { direction: "S", inner: 2, outer: 7, element: "hoa", verse: "Địa nhị sinh Hỏa, Thiên thất thành chi" },
  { direction: "E", inner: 3, outer: 8, element: "moc", verse: "Thiên tam sinh Mộc, Địa bát thành chi" },
  { direction: "W", inner: 4, outer: 9, element: "kim", verse: "Địa tứ sinh Kim, Thiên cửu thành chi" },
  { direction: "C", inner: 5, outer: 10, element: "tho", verse: "Thiên ngũ sinh Thổ, Địa thập thành chi" },
];

/**
 * Lạc Thư – ma phương 3×3, tổng mỗi hàng/cột/chéo = 15.
 * Hàng đầu là phương Nam, cột trái là phương Đông.
 * "Đới cửu lý nhất, tả tam hữu thất, nhị tứ vi kiên, lục bát vi túc, ngũ cư trung ương."
 */
export const LUO_SHU: number[][] = [
  [4, 9, 2],
  [3, 5, 7],
  [8, 1, 6],
];

export const LUO_SHU_DIRECTION: Record<number, Direction> = {
  1: "N",
  2: "SW",
  3: "E",
  4: "SE",
  5: "C",
  6: "NW",
  7: "W",
  8: "NE",
  9: "S",
};
