import type { Metadata } from "next";
import Glyph from "@/components/Glyph";
import { TaijiSvg } from "@/components/svg/primitives";
import { DIRECTIONS, polar2 } from "@/lib/data/directions";
import { DIGRAMS, FOUR_SYMBOLS } from "@/lib/data/fourSymbols";
import { TRIGRAMS } from "@/lib/data/trigrams";
import { WUXING } from "@/lib/data/wuxing";

export const metadata: Metadata = { title: "Tứ Tượng – I Ching Cosmos" };

const Compass = () => {
  const S = 420;
  const c = S / 2;
  return (
    <svg viewBox={`0 0 ${S} ${S}`} className="svg-wrap" role="img" aria-label="Tứ linh bốn phương">
      <circle cx={c} cy={c} r={170} fill="none" stroke="rgba(232,196,138,0.25)" />
      {FOUR_SYMBOLS.map((s) => {
        const a = DIRECTIONS[s.direction].angle;
        const [x, y] = polar2(c, c, 125, a);
        return (
          <g key={s.key}>
            {s.mansions.map((m, i) => {
              const [mx, my] = polar2(c, c, 185, a + (i - 3) * 12.5);
              return (
                <text key={m} x={mx} y={my + 4} textAnchor="middle" fontSize={10.5} fill={s.color} opacity={0.75}>
                  {m}
                </text>
              );
            })}
            <circle cx={x} cy={y} r={40} fill="#14100d" stroke={s.color} strokeWidth={2} />
            <text x={x} y={y + 2} textAnchor="middle" fontSize={20} fill={s.color} className="han">
              {s.han}
            </text>
            <text x={x} y={y + 20} textAnchor="middle" fontSize={11} fill="#efe6d6">
              {s.name}
            </text>
          </g>
        );
      })}
      <TaijiSvg cx={c} cy={c} r={36} />
    </svg>
  );
};

const TuTuongPage = () => {
  return (
    <main className="page">
      <h1>Tứ Tượng 四象</h1>
      <p className="lead">
        Tứ tượng có hai tầng nghĩa: trong Dịch học là bốn trạng thái âm dương sinh ra từ Lưỡng nghi; trong thiên văn là
        bốn linh thú canh giữ bốn phương trời, mỗi linh thú gồm 7 trong 28 chòm sao (Nhị thập bát tú).
      </p>

      <h2>Lưỡng Nghi sinh Tứ Tượng</h2>
      <div className="grid grid-4">
        {DIGRAMS.map((d) => (
          <div key={d.key} className="card" style={{ textAlign: "center" }}>
            <Glyph lines={d.lines} width={56} lineHeight={8} gap={7} color="#e8c48a" />
            <h3 style={{ margin: "12px 0 2px", color: "var(--gold)" }}>
              {d.name} <span className="han">{d.han}</span>
            </h3>
            <div style={{ color: "var(--muted)" }}>
              Số {d.number} · ứng mùa {d.season}
            </div>
            <div style={{ marginTop: 10, display: "flex", justifyContent: "center", gap: 16 }}>
              {d.produces.map((k) => (
                <span key={k} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                  <Glyph lines={TRIGRAMS[k].lines} width={28} lineHeight={4} gap={3} />
                  <small>{TRIGRAMS[k].name}</small>
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <h2>Tứ Linh – bốn phương trời</h2>
      <div className="grid grid-2" style={{ alignItems: "center" }}>
        <Compass />
        <div className="grid" style={{ gap: 12 }}>
          {FOUR_SYMBOLS.map((s) => (
            <div key={s.key} className="card" style={{ borderColor: s.color }}>
              <div style={{ color: s.color, fontSize: 20 }}>
                <span className="han">{s.han}</span> {s.name}
              </div>
              <p style={{ margin: "6px 0" }}>{s.description}</p>
              <div style={{ color: "var(--muted)", fontSize: 13 }}>
                Phương {DIRECTIONS[s.direction].name} · {WUXING[s.element].name} · Mùa {s.season} · Tú:{" "}
                {s.mansions.join(", ")}
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
};

export default TuTuongPage;
