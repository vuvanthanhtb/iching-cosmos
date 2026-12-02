import type { Metadata } from "next";
import Glyph from "@/components/Glyph";
import BaguaWheel from "@/components/svg/BaguaWheel";
import { DIRECTIONS } from "@/lib/data/directions";
import { DIGRAMS } from "@/lib/data/fourSymbols";
import { TRIGRAMS, TRIGRAM_ORDER } from "@/lib/data/trigrams";
import { WUXING } from "@/lib/data/wuxing";

export const metadata: Metadata = { title: "Bát Quái – I Ching Cosmos" };

const BatQuaiPage = () => {
  return (
    <main className="page">
      <h1>Bát Quái 八卦</h1>
      <p className="lead">
        “Dịch hữu Thái Cực, thị sinh Lưỡng Nghi, Lưỡng Nghi sinh Tứ Tượng, Tứ Tượng sinh Bát Quái.” Tám quẻ đơn, mỗi quẻ
        ba hào, là tám tượng căn bản của trời đất: Thiên, Trạch, Hỏa, Lôi, Phong, Thủy, Sơn, Địa.
      </p>

      <h2>Từ Thái Cực đến Bát Quái</h2>
      <div className="card" style={{ overflowX: "auto" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(8, minmax(70px, 1fr))",
            gap: 8,
            textAlign: "center",
            minWidth: 600,
          }}
        >
          {TRIGRAM_ORDER.map((k) => (
            <div key={k}>
              <Glyph
                lines={TRIGRAMS[k].lines}
                width={36}
                lineHeight={5}
                gap={4}
                color={WUXING[TRIGRAMS[k].element].color}
              />
              <div>{TRIGRAMS[k].name}</div>
            </div>
          ))}
          {DIGRAMS.map((d) => (
            <div key={d.key} style={{ gridColumn: "span 2", borderTop: "1px solid var(--line)", paddingTop: 8 }}>
              <Glyph lines={d.lines} width={36} lineHeight={5} gap={4} color="#e8c48a" />
              <div>{d.name}</div>
            </div>
          ))}
          <div style={{ gridColumn: "span 4", borderTop: "1px solid var(--line)", paddingTop: 8 }}>
            <Glyph lines={[1]} width={36} lineHeight={5} color="#e8c48a" />
            <div>Dương nghi</div>
          </div>
          <div style={{ gridColumn: "span 4", borderTop: "1px solid var(--line)", paddingTop: 8 }}>
            <Glyph lines={[0]} width={36} lineHeight={5} color="#e8c48a" />
            <div>Âm nghi</div>
          </div>
          <div style={{ gridColumn: "span 8", borderTop: "1px solid var(--line)", paddingTop: 8 }}>☯ Thái Cực</div>
        </div>
      </div>

      <div className="grid grid-2" style={{ marginTop: 24 }}>
        <div className="card">
          <h2 style={{ marginTop: 0 }}>Tiên thiên Bát quái (Phục Hy)</h2>
          <BaguaWheel mode="tien" />
          <p style={{ color: "var(--muted)" }}>
            Thể của vũ trụ: các cặp đối đãi đối xứng qua tâm – Càn/Khôn (Nam/Bắc), Ly/Khảm (Đông/Tây), Chấn/Tốn,
            Đoài/Cấn. “Thiên địa định vị, sơn trạch thông khí, lôi phong tương bạc, thủy hỏa bất tương xạ.”
          </p>
        </div>
        <div className="card">
          <h2 style={{ marginTop: 0 }}>Hậu thiên Bát quái (Văn Vương)</h2>
          <BaguaWheel mode="hau" />
          <p style={{ color: "var(--muted)" }}>
            Dụng của vũ trụ: vận hành theo bốn mùa và ngũ hành – “Đế xuất hồ Chấn” ở phương Đông, đi qua Tốn, Ly, Khôn,
            Đoài, Càn, Khảm và kết thúc ở Cấn. Số trên hình là số Lạc Thư.
          </p>
        </div>
      </div>

      <h2>Bảng tượng quái</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Quái</th>
              <th>Tượng</th>
              <th>Tính</th>
              <th>Hành</th>
              <th>Gia đình</th>
              <th>Thân</th>
              <th>Vật</th>
              <th>Tiên thiên</th>
              <th>Hậu thiên</th>
            </tr>
          </thead>
          <tbody>
            {TRIGRAM_ORDER.map((k) => {
              const t = TRIGRAMS[k];
              return (
                <tr key={k}>
                  <td style={{ whiteSpace: "nowrap" }}>
                    <span style={{ fontSize: 20 }}>{t.symbol}</span> {t.name} <span className="han">{t.han}</span>
                  </td>
                  <td>
                    {t.image} {t.imageHan}
                  </td>
                  <td>{t.attribute}</td>
                  <td style={{ color: WUXING[t.element].color }}>{WUXING[t.element].name}</td>
                  <td>{t.family}</td>
                  <td>{t.body}</td>
                  <td>{t.animal}</td>
                  <td>
                    {t.tienThien.number} · {DIRECTIONS[t.tienThien.direction].name}
                  </td>
                  <td>
                    {DIRECTIONS[t.hauThien.direction].name} · {t.hauThien.lacThu}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </main>
  );
};

export default BatQuaiPage;
