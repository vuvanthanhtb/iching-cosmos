/**
 * Hệ phương vị theo truyền thống phương Đông: Nam ở trên, Đông ở bên trái.
 * Trong không gian 3D (mặt phẳng XZ, nhìn từ trên xuống, -Z hướng lên màn hình):
 *   x = r·cos(a), z = r·sin(a)  với a tính bằng độ.
 *   Nam = -90°, Bắc = 90°, Đông = 180°, Tây = 0°.
 */
export type Direction = "N" | "NE" | "E" | "SE" | "S" | "SW" | "W" | "NW" | "C";

export const DIRECTIONS: Record<Direction, { name: string; han: string; angle: number }> = {
  S: { name: "Nam", han: "南", angle: -90 },
  SE: { name: "Đông Nam", han: "東南", angle: -135 },
  E: { name: "Đông", han: "東", angle: 180 },
  NE: { name: "Đông Bắc", han: "東北", angle: 135 },
  N: { name: "Bắc", han: "北", angle: 90 },
  NW: { name: "Tây Bắc", han: "西北", angle: 45 },
  W: { name: "Tây", han: "西", angle: 0 },
  SW: { name: "Tây Nam", han: "西南", angle: -45 },
  C: { name: "Trung tâm", han: "中", angle: 0 },
};

export const deg2rad = (d: number) => (d * Math.PI) / 180;

/** Toạ độ 3D trên mặt phẳng ngang */
export const polar3 = (r: number, angleDeg: number, y = 0): [number, number, number] => {
  const a = deg2rad(angleDeg);
  return [r * Math.cos(a), y, r * Math.sin(a)];
};

/** Toạ độ 2D cho SVG (Nam ở trên, Đông bên trái) */
export const polar2 = (cx: number, cy: number, r: number, angleDeg: number): [number, number] => {
  const a = deg2rad(angleDeg);
  return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
};
