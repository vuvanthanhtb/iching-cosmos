import { polar2 } from "@/lib/data/directions";
import { WUXING, WUXING_ORDER, type ElementKey } from "@/lib/data/wuxing";

const ANGLE: Record<ElementKey, number> = { hoa: -90, tho: -18, kim: 54, thuy: 126, moc: 198 };

const shorten = ([x1, y1]: [number, number], [x2, y2]: [number, number], d: number) => {
  const len = Math.hypot(x2 - x1, y2 - y1);
  const ux = (x2 - x1) / len;
  const uy = (y2 - y1) / len;
  return { x1: x1 + ux * d, y1: y1 + uy * d, x2: x2 - ux * d, y2: y2 - uy * d };
};

const WuxingDiagram = () => {
  const S = 440;
  const c = S / 2;
  const R = 150;
  const pos = Object.fromEntries(WUXING_ORDER.map((k) => [k, polar2(c, c, R, ANGLE[k])])) as Record<
    ElementKey,
    [number, number]
  >;
  return (
    <svg viewBox={`0 0 ${S} ${S}`} className="svg-wrap" role="img" aria-label="Ngũ hành tương sinh tương khắc">
      <defs>
        <marker
          id="arrow-gold"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M0,0 L10,5 L0,10 z" fill="#e8c48a" />
        </marker>
        <marker
          id="arrow-red"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M0,0 L10,5 L0,10 z" fill="#ff5a45" />
        </marker>
      </defs>
      <circle cx={c} cy={c} r={R} fill="none" stroke="rgba(232,196,138,0.15)" />
      {WUXING_ORDER.map((k) => {
        const l = shorten(pos[k], pos[WUXING[k].generates], 40);
        return <line key={`s${k}`} {...l} stroke="#e8c48a" strokeWidth={2} markerEnd="url(#arrow-gold)" />;
      })}
      {WUXING_ORDER.map((k) => {
        const l = shorten(pos[k], pos[WUXING[k].overcomes], 40);
        return (
          <line
            key={`k${k}`}
            {...l}
            stroke="#ff5a45"
            strokeWidth={1.5}
            strokeDasharray="6 5"
            markerEnd="url(#arrow-red)"
          />
        );
      })}
      {WUXING_ORDER.map((k) => {
        const e = WUXING[k];
        const [x, y] = pos[k];
        return (
          <g key={k}>
            <circle cx={x} cy={y} r={34} fill="#14100d" stroke={e.color} strokeWidth={2} />
            <text x={x} y={y + 2} textAnchor="middle" fill={e.color} fontSize={22} className="han">
              {e.han}
            </text>
            <text x={x} y={y + 20} textAnchor="middle" fill="#efe6d6" fontSize={12}>
              {e.name}
            </text>
          </g>
        );
      })}
      <text x={c} y={S - 8} textAnchor="middle" fill="#a59a88" fontSize={12}>
        ── tương sinh - - - tương khắc
      </text>
    </svg>
  );
};

export default WuxingDiagram;
