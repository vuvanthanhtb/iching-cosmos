import type { Metadata } from "next";
import { SEASONS, SOLAR_TERMS } from "@/lib/data/solarTerms";
import SolarTermWheel from "./SolarTermWheel";

export const metadata: Metadata = { title: "24 Tiết Khí – I Ching Cosmos" };

const TietKhiPage = () => {
  return (
    <main className="page">
      <h1>24 Tiết Khí 二十四節氣</h1>
      <p className="lead">
        Hoàng đạo được chia thành 24 phần, mỗi phần 15° kinh độ mặt trời. Mỗi tháng có một <em>tiết</em> (đầu tháng) và
        một <em>khí</em> (giữa tháng). Bốn điểm Xuân Phân – Hạ Chí – Thu Phân – Đông Chí ứng với bốn phương Đông – Nam –
        Tây – Bắc và Tứ tượng.
      </p>

      <SolarTermWheel />

      <h2>Bảng tiết khí</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Tiết khí</th>
              <th>Hán tự</th>
              <th>Ngày (≈)</th>
              <th>Hoàng kinh</th>
              <th>Mùa</th>
              <th>Ý nghĩa</th>
            </tr>
          </thead>
          <tbody>
            {SOLAR_TERMS.map((t) => (
              <tr key={t.index}>
                <td>{t.index + 1}</td>
                <td style={{ color: SEASONS[t.season].color }}>{t.name}</td>
                <td className="han">{t.han}</td>
                <td>
                  {String(t.day).padStart(2, "0")}/{String(t.month).padStart(2, "0")}
                </td>
                <td>{t.longitude}°</td>
                <td>{SEASONS[t.season].name}</td>
                <td>{t.meaning}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p style={{ color: "var(--muted)", fontSize: 13 }}>Ngày dương lịch có thể lệch ±1 ngày tuỳ năm.</p>
    </main>
  );
};

export default TietKhiPage;
