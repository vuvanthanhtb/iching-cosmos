import { DIRECTIONS, polar2 } from "@/lib/data/directions";
import { TRIGRAMS, TRIGRAM_ORDER } from "@/lib/data/trigrams";
import { WUXING } from "@/lib/data/wuxing";
import { RadialGlyph, TaijiSvg } from "./primitives";

const BaguaWheel = ({ mode }: { mode: "tien" | "hau" }) => {
  const S = 440;
  const c = S / 2;
  return (
    <svg
      viewBox={`0 0 ${S} ${S}`}
      className="svg-wrap"
      role="img"
      aria-label={mode === "tien" ? "Bát quái Tiên thiên" : "Bát quái Hậu thiên"}
    >
      <circle cx={c} cy={c} r={200} fill="none" stroke="rgba(232,196,138,0.25)" />
      <circle cx={c} cy={c} r={120} fill="none" stroke="rgba(232,196,138,0.25)" />
      {Array.from({ length: 8 }, (_, i) => {
        const a = -90 + 22.5 + i * 45;
        const [x1, y1] = polar2(c, c, 62, a);
        const [x2, y2] = polar2(c, c, 200, a);
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgba(232,196,138,0.15)" />;
      })}
      <TaijiSvg cx={c} cy={c} r={50} />
      {TRIGRAM_ORDER.map((k) => {
        const t = TRIGRAMS[k];
        const dir = mode === "tien" ? t.tienThien.direction : t.hauThien.direction;
        const a = DIRECTIONS[dir].angle;
        const [lx, ly] = polar2(c, c, 150, a);
        const [dx, dy] = polar2(c, c, 182, a);
        return (
          <g key={k}>
            <RadialGlyph cx={c} cy={c} angleDeg={a} rInner={74} lines={t.lines} color={WUXING[t.element].color} />
            <text x={lx} y={ly - 4} textAnchor="middle" fill="#efe6d6" fontSize={15}>
              {t.name}
            </text>
            <text x={lx} y={ly + 14} textAnchor="middle" fill="#a59a88" fontSize={12}>
              {t.image} · {mode === "tien" ? t.tienThien.number : t.hauThien.lacThu}
            </text>
            <text x={dx} y={dy + 4} textAnchor="middle" fill="#c9a063" fontSize={11}>
              {DIRECTIONS[dir].name}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

export default BaguaWheel;
