import type { Metadata } from "next";
import { HeTuDiagram, LuoShuDiagram } from "@/components/svg/HeLuoDiagrams";
import { DIRECTIONS } from "@/lib/data/directions";
import { HE_TU, LUO_SHU, LUO_SHU_DIRECTION } from "@/lib/data/heluo";
import { TRIGRAMS } from "@/lib/data/trigrams";
import { WUXING } from "@/lib/data/wuxing";

export const metadata: Metadata = { title: "Hà Đồ – Lạc Thư – I Ching Cosmos" };

const HeLuoPage = () => {
  const triAt = (n: number) => Object.values(TRIGRAMS).find((t) => t.hauThien.lacThu === n);
  return (
    <main className="page">
      <h1>Hà Đồ 河圖 · Lạc Thư 洛書</h1>
      <p className="lead">
        Tương truyền Long mã hiện trên sông Hoàng Hà mang Hà Đồ, Thần quy nổi trên sông Lạc mang Lạc Thư. Chấm trắng là
        số lẻ (dương, số trời), chấm đen là số chẵn (âm, số đất). Hà Đồ là <strong>thể</strong> – tĩnh, gắn với Tiên
        thiên; Lạc Thư là <strong>dụng</strong> – động, gắn với Hậu thiên.
      </p>

      <div className="grid grid-2">
        <div className="card">
          <h2 style={{ marginTop: 0 }}>Hà Đồ – Thiên Đạo</h2>
          <HeTuDiagram />
          <p style={{ color: "var(--muted)" }}>
            Tổng các số 1 → 10 = 55, “số của trời đất”. Số sinh (1–5) ở trong, số thành (6–10) ở ngoài.
          </p>
          <table>
            <tbody>
              {HE_TU.map((h) => (
                <tr key={h.direction}>
                  <td>{DIRECTIONS[h.direction].name}</td>
                  <td>
                    {h.inner} · {h.outer}
                  </td>
                  <td style={{ color: WUXING[h.element].color }}>{WUXING[h.element].name}</td>
                  <td style={{ fontStyle: "italic" }}>{h.verse}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="card">
          <h2 style={{ marginTop: 0 }}>Lạc Thư – Nhân Đạo</h2>
          <LuoShuDiagram />
          <p style={{ color: "var(--muted)" }}>
            “Đới cửu lý nhất, tả tam hữu thất, nhị tứ vi kiên, lục bát vi túc, ngũ cư trung ương.” Tổng 1 → 9 = 45.
          </p>
          <div style={{ display: "flex", gap: 24, flexWrap: "wrap", alignItems: "center" }}>
            <table style={{ width: "auto", fontSize: 22, textAlign: "center" }}>
              <tbody>
                {LUO_SHU.map((row, r) => (
                  <tr key={r}>
                    {row.map((n) => (
                      <td
                        key={n}
                        style={{
                          border: "1px solid var(--line)",
                          width: 54,
                          height: 54,
                          textAlign: "center",
                          color: n % 2 ? "#f5e9cc" : "#c0563a",
                        }}
                      >
                        {n}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            <p style={{ margin: 0, maxWidth: 260 }}>
              Ma phương 3 × 3: mọi hàng, cột và đường chéo đều có tổng <strong>15</strong>. Hàng trên là phương Nam, cột
              trái là phương Đông.
            </p>
          </div>
        </div>
      </div>

      <h2>Cửu cung – Lạc Thư phối Hậu thiên Bát quái</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Số</th>
              <th>Cung</th>
              <th>Quái</th>
              <th>Hành</th>
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: 9 }, (_, i) => i + 1).map((n) => {
              const t = triAt(n);
              return (
                <tr key={n}>
                  <td>{n}</td>
                  <td>{DIRECTIONS[LUO_SHU_DIRECTION[n]].name}</td>
                  <td>{t ? `${t.symbol} ${t.name} (${t.image})` : "Trung cung"}</td>
                  <td>{t ? WUXING[t.element].name : "Thổ"}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </main>
  );
};

export default HeLuoPage;
