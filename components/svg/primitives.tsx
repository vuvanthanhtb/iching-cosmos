import type { Bit } from "@/lib/data/trigrams";
import { deg2rad } from "@/lib/data/directions";

/** Thái Cực đồ dạng SVG */
export const TaijiSvg = ({
  cx,
  cy,
  r,
  light = "#f5e9cc",
  dark = "#121010",
}: {
  cx: number;
  cy: number;
  r: number;
  light?: string;
  dark?: string;
}) => {
  const h = r / 2;
  return (
    <g>
      <circle cx={cx} cy={cy} r={r + 3} fill="none" stroke="#d9b27a" strokeWidth={1.5} />
      <circle cx={cx} cy={cy} r={r} fill={dark} />
      <path
        d={`M ${cx} ${cy - r} A ${r} ${r} 0 0 0 ${cx} ${cy + r} A ${h} ${h} 0 0 1 ${cx} ${cy} A ${h} ${h} 0 0 0 ${cx} ${cy - r} Z`}
        fill={light}
      />
      <circle cx={cx} cy={cy - h} r={r / 7} fill={dark} />
      <circle cx={cx} cy={cy + h} r={r / 7} fill={light} />
    </g>
  );
};

/**
 * Vẽ quẻ theo phương xuyên tâm: hào sơ gần tâm nhất, các thanh vuông góc với bán kính.
 * angleDeg theo hệ phương vị (Nam = -90° ở trên).
 */
export const RadialGlyph = ({
  cx,
  cy,
  angleDeg,
  rInner,
  lines,
  barLen = 34,
  thickness = 4,
  step = 7,
  color = "#e8c48a",
}: {
  cx: number;
  cy: number;
  angleDeg: number;
  rInner: number;
  lines: readonly Bit[];
  barLen?: number;
  thickness?: number;
  step?: number;
  color?: string;
}) => {
  const a = deg2rad(angleDeg);
  const ux = Math.cos(a);
  const uy = Math.sin(a);
  const tx = -uy;
  const ty = ux;
  return (
    <g stroke={color} strokeWidth={thickness} strokeLinecap="butt">
      {lines.map((b, i) => {
        const r = rInner + i * step;
        const mx = cx + ux * r;
        const my = cy + uy * r;
        const half = barLen / 2;
        if (b) {
          return <line key={i} x1={mx - tx * half} y1={my - ty * half} x2={mx + tx * half} y2={my + ty * half} />;
        }
        const g = barLen * 0.12;
        return (
          <g key={i}>
            <line x1={mx - tx * half} y1={my - ty * half} x2={mx - tx * g} y2={my - ty * g} />
            <line x1={mx + tx * g} y1={my + ty * g} x2={mx + tx * half} y2={my + ty * half} />
          </g>
        );
      })}
    </g>
  );
};
