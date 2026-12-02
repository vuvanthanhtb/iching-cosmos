import { TRIGRAMS, trigramByLines, type Bit, type Trigram, type TrigramKey } from "./trigrams";

export interface Hexagram {
  /** Số thứ tự theo Văn Vương (Chu Dịch) */
  number: number;
  name: string;
  shortName: string;
  han: string;
  upper: Trigram;
  lower: Trigram;
  /** 6 hào, từ dưới (hào sơ) lên trên (hào thượng) */
  lines: Bit[];
  keywords: string;
  advice: string;
  /** Giá trị nhị phân theo thứ tự Phục Hy (hào sơ là bit cao nhất), 0 = Khôn, 63 = Càn */
  fuxi: number;
}

type Raw = [TrigramKey, TrigramKey, string, string, string, string];

// [thượng quái, hạ quái, tên ngắn, chữ Hán, ý nghĩa, lời bàn]
const RAW: Raw[] = [
  ["can", "can", "Càn", "乾", "Sáng tạo, cương kiện", "Trời vận hành mạnh mẽ, người quân tử tự cường không nghỉ."],
  [
    "khon",
    "khon",
    "Khôn",
    "坤",
    "Nhu thuận, bao dung",
    "Đất dày chở vạn vật; lấy đức dày mà dung chứa, thuận theo mà thành.",
  ],
  [
    "kham",
    "chan",
    "Truân",
    "屯",
    "Gian nan buổi đầu",
    "Vạn sự khởi đầu nan; kiên nhẫn, tìm người trợ giúp, chưa nên vội tiến.",
  ],
  ["cang", "kham", "Mông", "蒙", "Non nớt, cần khai sáng", "Khiêm tốn học hỏi; thầy tìm trò không bằng trò tìm thầy."],
  ["kham", "can", "Nhu", "需", "Chờ đợi đúng thời", "Mây tụ trên trời chưa mưa; giữ lòng tin, chờ thời cơ chín muồi."],
  [
    "can",
    "kham",
    "Tụng",
    "訟",
    "Tranh tụng, bất hoà",
    "Tránh kiện cáo đến cùng; dừng giữa chừng thì tốt, theo đến cuối thì hung.",
  ],
  [
    "khon",
    "kham",
    "Sư",
    "師",
    "Quân đội, kỷ luật",
    "Cần người lãnh đạo chính trực, kỷ cương nghiêm minh mới thành việc lớn.",
  ],
  [
    "kham",
    "khon",
    "Tỷ",
    "比",
    "Thân cận, đoàn kết",
    "Gắn bó với người cùng chí hướng; chậm trễ sẽ lỡ cơ hội hợp quần.",
  ],
  [
    "ton",
    "can",
    "Tiểu Súc",
    "小畜",
    "Tích tụ nhỏ, kiềm chế",
    "Sức còn mỏng, hãy tích luỹ từng chút; mây dày mà chưa mưa.",
  ],
  ["can", "doai", "Lý", "履", "Lễ nghi, bước đi thận trọng", "Giẫm đuôi hổ mà hổ không cắn – nhờ lễ độ và thận trọng."],
  [
    "khon",
    "can",
    "Thái",
    "泰",
    "Thông suốt, hanh thái",
    "Trời đất giao hoà, trên dưới thông nhau; lúc thịnh cần lo giữ thịnh.",
  ],
  ["can", "khon", "Bĩ", "否", "Bế tắc, trên dưới cách trở", "Trời đất không giao; giữ đức, ẩn mình chờ vận chuyển."],
  [
    "can",
    "ly",
    "Đồng Nhân",
    "同人",
    "Hoà đồng cùng người",
    "Mở lòng với mọi người nơi đồng nội, vượt qua tư lợi bè phái.",
  ],
  [
    "ly",
    "can",
    "Đại Hữu",
    "大有",
    "Sở hữu lớn, phong phú",
    "Mặt trời trên cao soi khắp; có nhiều càng phải khiêm cung, ngăn ác dương thiện.",
  ],
  [
    "khon",
    "cang",
    "Khiêm",
    "謙",
    "Khiêm tốn",
    "Núi ẩn dưới đất; bớt chỗ nhiều bù chỗ ít, khiêm thì hanh thông đến cùng.",
  ],
  [
    "chan",
    "khon",
    "Dự",
    "豫",
    "Vui vẻ, dự liệu",
    "Sấm ra khỏi đất; thuận lòng người mà hành động, chuẩn bị trước thì vui.",
  ],
  ["doai", "chan", "Tùy", "隨", "Thuận theo", "Theo đúng thời, đúng người; biết theo mới có người theo mình."],
  ["cang", "ton", "Cổ", "蠱", "Sửa chữa sự hư hỏng", "Đồ để lâu sinh sâu mọt; dám nhận lỗi cũ và chấn chỉnh."],
  [
    "khon",
    "doai",
    "Lâm",
    "臨",
    "Đến gần, giám sát",
    "Dương khí lên dần; lấy lòng bao dung mà giáo hoá, nhớ rằng thịnh rồi sẽ suy.",
  ],
  [
    "ton",
    "khon",
    "Quan",
    "觀",
    "Quan sát, chiêm ngưỡng",
    "Gió đi trên đất; tự xét mình, làm gương cho người noi theo.",
  ],
  [
    "ly",
    "chan",
    "Phệ Hạp",
    "噬嗑",
    "Cắn hợp, hình phạt",
    "Có vật cản giữa miệng phải cắn đứt; xử việc phân minh, kỷ luật nghiêm.",
  ],
  ["cang", "ly", "Bí", "賁", "Trang sức, văn vẻ", "Lửa dưới núi rực rỡ; đẹp bề ngoài nên đi cùng chất bên trong."],
  ["cang", "khon", "Bác", "剝", "Bóc mòn, suy lạc", "Tiểu nhân lấn át; không nên hành động, giữ gốc đợi phục hồi."],
  ["khon", "chan", "Phục", "復", "Trở lại, hồi phục", "Nhất dương sinh dưới đất; đi rồi lại về, chu kỳ mới bắt đầu."],
  [
    "can",
    "chan",
    "Vô Vọng",
    "無妄",
    "Không càn bậy, chân thật",
    "Hành động theo lẽ tự nhiên, không mưu cầu bất chính.",
  ],
  [
    "cang",
    "can",
    "Đại Súc",
    "大畜",
    "Tích tụ lớn",
    "Núi chứa trời; học nhiều lời hay việc tốt của người xưa để nuôi đức.",
  ],
  ["cang", "chan", "Di", "頤", "Nuôi dưỡng", "Cẩn thận lời nói, tiết chế ăn uống; xem cách nuôi người và tự nuôi."],
  [
    "doai",
    "ton",
    "Đại Quá",
    "大過",
    "Quá lớn, quá tải",
    "Cột nhà cong oằn; đứng vững một mình không sợ, có nơi để đi thì lợi.",
  ],
  [
    "kham",
    "kham",
    "Khảm",
    "坎",
    "Hiểm hãm, trùng hiểm",
    "Nước chảy không ngừng; giữ lòng thành tín thì vượt qua hiểm nguy.",
  ],
  ["ly", "ly", "Ly", "離", "Sáng, bám vào", "Hai lần sáng; nương tựa vào chính đạo, nuôi đức nhu thuận."],
  ["doai", "cang", "Hàm", "咸", "Cảm ứng, giao cảm", "Trai gái cảm nhau; lấy lòng trống rỗng mà tiếp nhận người."],
  ["chan", "ton", "Hằng", "恆", "Bền lâu, kiên định", "Sấm gió cùng nhau; giữ đạo không đổi mà vẫn biết biến thông."],
  ["can", "cang", "Độn", "遯", "Lui ẩn", "Tiểu nhân lên; lui đúng lúc là thuận, giữ khoảng cách mà không oán ghét."],
  ["chan", "can", "Đại Tráng", "大壯", "Mạnh lớn", "Sấm trên trời; mạnh mà không theo lễ thì gãy, chớ húc vào rào."],
  ["ly", "khon", "Tấn", "晉", "Tiến lên, thăng tiến", "Mặt trời mọc trên đất; tự làm sáng đức mình mà tiến."],
  [
    "khon",
    "ly",
    "Minh Di",
    "明夷",
    "Ánh sáng bị che",
    "Mặt trời lặn vào đất; giữ sáng bên trong, ngoài tỏ ra nhu thuận.",
  ],
  ["ton", "ly", "Gia Nhân", "家人", "Người nhà, gia đạo", "Lời có thực, việc có hằng; nhà chính thì thiên hạ định."],
  [
    "ly",
    "doai",
    "Khuê",
    "睽",
    "Chia lìa, trái ngược",
    "Lửa bốc lên, nước chảy xuống; trong khác biệt tìm điểm chung, việc nhỏ thì tốt.",
  ],
  ["kham", "cang", "Kiển", "蹇", "Khó khăn, què quặt", "Nước trên núi hiểm trở; quay lại tu thân, tìm bậc đại nhân."],
  ["chan", "kham", "Giải", "解", "Giải tỏa", "Sấm mưa nổi lên, băng tan; tha lỗi, xá tội, nhanh chóng ổn định."],
  ["cang", "doai", "Tổn", "損", "Giảm bớt", "Bớt dưới thêm trên; dằn giận, nén dục, bớt đi đúng lúc là được."],
  ["ton", "chan", "Ích", "益", "Tăng thêm", "Bớt trên thêm dưới; thấy điều thiện thì theo, có lỗi thì sửa."],
  ["doai", "can", "Quải", "夬", "Quyết đoán, quyết liệt", "Năm dương trừ một âm; quyết mà hoà, công khai chính đại."],
  [
    "can",
    "ton",
    "Cấu",
    "姤",
    "Gặp gỡ bất ngờ",
    "Một âm sinh dưới năm dương; gặp gỡ cần cảnh giác, chớ để nhỏ lớn dần.",
  ],
  ["doai", "khon", "Tụy", "萃", "Tụ họp", "Nước hồ tụ trên đất; tụ người cần có trung tâm, phòng biến bất ngờ."],
  ["khon", "ton", "Thăng", "升", "Đi lên", "Cây mọc trong đất; thuận đức, tích nhỏ thành lớn mà lên cao."],
  ["doai", "kham", "Khốn", "困", "Khốn cùng", "Hồ cạn nước; thân khốn mà đạo không khốn, giữ chí bền vững."],
  [
    "kham",
    "ton",
    "Tỉnh",
    "井",
    "Cái giếng",
    "Làng đổi, giếng không đổi; nguồn nuôi người bất tận, chớ để đứt dây gàu.",
  ],
  [
    "doai",
    "ly",
    "Cách",
    "革",
    "Cải cách, đổi mới",
    "Nước lửa diệt nhau mà sinh đổi thay; cải cách đúng thời, được lòng tin.",
  ],
  ["ly", "ton", "Đỉnh", "鼎", "Cái vạc, lập mới", "Lửa trên gỗ nấu chín; bỏ cũ lập mới, nuôi người hiền."],
  ["chan", "chan", "Chấn", "震", "Chấn động", "Sấm dồn dập; biết sợ mà tu tỉnh, sau đó cười nói vui vẻ."],
  ["cang", "cang", "Cấn", "艮", "Dừng lại, tĩnh chỉ", "Núi chồng núi; biết dừng đúng chỗ, tư tưởng không vượt vị trí."],
  ["ton", "cang", "Tiệm", "漸", "Tiến dần", "Cây trên núi lớn dần; tiến theo thứ tự, như con gái về nhà chồng."],
  [
    "chan",
    "doai",
    "Quy Muội",
    "歸妹",
    "Thiếu nữ về nhà chồng",
    "Biết điều tệ hại để giữ lâu dài; vội vàng hành động thì hung.",
  ],
  ["chan", "ly", "Phong", "豐", "Thịnh lớn, sung mãn", "Sấm chớp cùng đến; như mặt trời giữa trưa, thịnh cực sẽ suy."],
  ["ly", "cang", "Lữ", "旅", "Lữ khách", "Lửa trên núi; xa nhà giữ khiêm cung, minh bạch, thận trọng."],
  ["ton", "ton", "Tốn", "巽", "Thuận nhập", "Gió nối gió; lặp lại mệnh lệnh mà thi hành, mềm mỏng thâm nhập."],
  ["doai", "doai", "Đoài", "兌", "Vui vẻ, hoà duyệt", "Hai hồ nối nhau; bạn bè giảng tập, vui theo chính đạo."],
  ["ton", "kham", "Hoán", "渙", "Ly tán", "Gió thổi trên nước; tập hợp lòng người, lập đền thờ để quy tâm."],
  [
    "kham",
    "doai",
    "Tiết",
    "節",
    "Tiết chế",
    "Nước trên hồ có giới hạn; tiết chế vừa phải, quá khắt khe thì không bền.",
  ],
  [
    "ton",
    "doai",
    "Trung Phu",
    "中孚",
    "Thành tín bên trong",
    "Lòng thành cảm được cả heo cá; giữ chữ tín vượt sông lớn.",
  ],
  [
    "chan",
    "cang",
    "Tiểu Quá",
    "小過",
    "Quá một chút",
    "Chim bay để lại tiếng; việc nhỏ thì được, nên xuống không nên lên.",
  ],
  [
    "kham",
    "ly",
    "Ký Tế",
    "既濟",
    "Đã xong, hoàn thành",
    "Nước trên lửa đã thành; đầu tốt cuối loạn, lo xa phòng trước.",
  ],
  [
    "ly",
    "kham",
    "Vị Tế",
    "未濟",
    "Chưa xong",
    "Lửa trên nước chưa thành; thận trọng phân biệt, vòng tuần hoàn còn tiếp.",
  ],
];

const fuxiValue = (lines: Bit[]): number => {
  return lines.reduce<number>((acc, b, i) => acc + b * 2 ** (5 - i), 0);
};

export const HEXAGRAMS: Hexagram[] = RAW.map(([u, l, shortName, han, keywords, advice], i) => {
  const upper = TRIGRAMS[u];
  const lower = TRIGRAMS[l];
  const lines: Bit[] = [...lower.lines, ...upper.lines];
  const name = u === l ? `Thuần ${shortName}` : `${upper.image} ${lower.image} ${shortName}`;
  return { number: i + 1, name, shortName, han, upper, lower, lines, keywords, advice, fuxi: fuxiValue(lines) };
});

export const hexagramByNumber = (n: number): Hexagram | undefined => {
  return HEXAGRAMS[n - 1];
};

export const hexagramByLines = (lines: readonly Bit[]): Hexagram => {
  const v = fuxiValue([...lines]);
  const h = HEXAGRAMS.find((x) => x.fuxi === v);
  if (!h) throw new Error("Invalid hexagram lines");
  return h;
};

/** Hỗ quái: hào 2-3-4 làm hạ quái, 3-4-5 làm thượng quái */
export const nuclearOf = (h: Hexagram): Hexagram => {
  const l = h.lines;
  return hexagramByLines([l[1], l[2], l[3], l[2], l[3], l[4]]);
};

/** Thác quái (錯): đổi âm dương toàn bộ */
export const oppositeOf = (h: Hexagram): Hexagram => {
  return hexagramByLines(h.lines.map((b) => (b ? 0 : 1)) as Bit[]);
};

/** Tổng quái / Phản quái (綜): lật ngược quẻ */
export const inverseOf = (h: Hexagram): Hexagram => {
  return hexagramByLines([...h.lines].reverse());
};

/** Biến quái khi một hào động */
export const changeLine = (h: Hexagram, index: number): Hexagram => {
  const l = [...h.lines];
  l[index] = l[index] ? 0 : 1;
  return hexagramByLines(l);
};

/**
 * Vị trí trên vòng tròn Phục Hy (Thiệu Ung): Càn ở Nam (trên cùng),
 * nửa trái (phía Đông) đi từ Càn xuống Phục, nửa phải (phía Tây) từ Cấu xuống Khôn.
 */
export const fuxiCircleAngle = (fuxi: number): number => {
  const step = 180 / 32;
  if (fuxi >= 32) return -90 - (63 - fuxi + 0.5) * step;
  return -90 + (31 - fuxi + 0.5) * step;
};

export { trigramByLines };
