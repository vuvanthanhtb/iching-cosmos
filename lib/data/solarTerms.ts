export type SeasonKey = "xuan" | "ha" | "thu" | "dong";

export interface SolarTerm {
  index: number;
  name: string;
  han: string;
  /** Kinh độ mặt trời (độ) */
  longitude: number;
  month: number;
  day: number;
  season: SeasonKey;
  meaning: string;
}

export const SEASONS: Record<SeasonKey, { name: string; color: string; element: string }> = {
  xuan: { name: "Xuân", color: "#5fbf7a", element: "Mộc" },
  ha: { name: "Hạ", color: "#ff6a45", element: "Hỏa" },
  thu: { name: "Thu", color: "#e8e6df", element: "Kim" },
  dong: { name: "Đông", color: "#4f8dff", element: "Thủy" },
};

type Raw = [string, string, number, number, number, SeasonKey, string];

const RAW: Raw[] = [
  ["Lập Xuân", "立春", 315, 2, 4, "xuan", "Bắt đầu mùa xuân, dương khí trỗi dậy"],
  ["Vũ Thủy", "雨水", 330, 2, 19, "xuan", "Mưa ẩm, băng tuyết tan"],
  ["Kinh Trập", "驚蟄", 345, 3, 6, "xuan", "Sấm đầu mùa, sâu bọ thức giấc"],
  ["Xuân Phân", "春分", 0, 3, 21, "xuan", "Giữa xuân, ngày đêm dài bằng nhau"],
  ["Thanh Minh", "清明", 15, 4, 5, "xuan", "Trời trong sáng, tảo mộ"],
  ["Cốc Vũ", "穀雨", 30, 4, 20, "xuan", "Mưa rào nuôi lúa"],
  ["Lập Hạ", "立夏", 45, 5, 6, "ha", "Bắt đầu mùa hè"],
  ["Tiểu Mãn", "小滿", 60, 5, 21, "ha", "Hạt lúa bắt đầu căng đầy"],
  ["Mang Chủng", "芒種", 75, 6, 6, "ha", "Lúa có râu, mùa gieo trồng"],
  ["Hạ Chí", "夏至", 90, 6, 21, "ha", "Giữa hè, ngày dài nhất, âm khí bắt đầu sinh"],
  ["Tiểu Thử", "小暑", 105, 7, 7, "ha", "Nóng nhẹ"],
  ["Đại Thử", "大暑", 120, 7, 23, "ha", "Nóng oi bức nhất"],
  ["Lập Thu", "立秋", 135, 8, 8, "thu", "Bắt đầu mùa thu"],
  ["Xử Thử", "處暑", 150, 8, 23, "thu", "Hết nóng, mưa ngâu"],
  ["Bạch Lộ", "白露", 165, 9, 8, "thu", "Nắng nhạt, sương trắng"],
  ["Thu Phân", "秋分", 180, 9, 23, "thu", "Giữa thu, ngày đêm bằng nhau"],
  ["Hàn Lộ", "寒露", 195, 10, 8, "thu", "Sương lạnh, trời mát"],
  ["Sương Giáng", "霜降", 210, 10, 23, "thu", "Sương muối bắt đầu rơi"],
  ["Lập Đông", "立冬", 225, 11, 7, "dong", "Bắt đầu mùa đông"],
  ["Tiểu Tuyết", "小雪", 240, 11, 22, "dong", "Tuyết rơi nhẹ"],
  ["Đại Tuyết", "大雪", 255, 12, 7, "dong", "Tuyết dày"],
  ["Đông Chí", "冬至", 270, 12, 22, "dong", "Giữa đông, đêm dài nhất, nhất dương sinh"],
  ["Tiểu Hàn", "小寒", 285, 1, 6, "dong", "Rét nhẹ"],
  ["Đại Hàn", "大寒", 300, 1, 20, "dong", "Rét đậm nhất năm"],
];

export const SOLAR_TERMS: SolarTerm[] = RAW.map(([name, han, longitude, month, day, season, meaning], index) => ({
  index,
  name,
  han,
  longitude,
  month,
  day,
  season,
  meaning,
}));

/** Góc trên mặt phẳng phương vị: Xuân Phân ở Đông, Hạ Chí ở Nam, Thu Phân ở Tây, Đông Chí ở Bắc */
export const solarTermAngle = (longitude: number): number => {
  return (180 + longitude) % 360;
};

/** Tiết khí hiện hành (gần đúng theo ngày dương lịch) */
export const currentSolarTerm = (date: Date = new Date()): SolarTerm => {
  const md = (date.getMonth() + 1) * 100 + date.getDate();
  const sorted = [...SOLAR_TERMS].sort((a, b) => a.month * 100 + a.day - (b.month * 100 + b.day));
  let current = sorted[sorted.length - 1];
  for (const t of sorted) {
    if (t.month * 100 + t.day <= md) current = t;
  }
  return current;
};
