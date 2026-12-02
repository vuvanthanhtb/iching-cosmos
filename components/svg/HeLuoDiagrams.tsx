import { DIRECTIONS, deg2rad, type Direction } from "@/lib/data/directions";
import { HE_TU, LUO_SHU, LUO_SHU_DIRECTION } from "@/lib/data/heluo";

const YANG = "#f5e9cc";
const YIN = "#1a1412";

const Dots = ({ pts, yang }: { pts: [number, number][]; yang: boolean }) => {
  return (
    <g>
      {pts.length > 1 && (
        <polyline points={pts.map((p) => p.join(",")).join(" ")} fill="none" stroke="#8a7350" strokeWidth={1} />
      )}
      {pts.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={5} fill={yang ? YANG : YIN} stroke="#e8c48a" strokeWidth={1.2} />
      ))}
    </g>
  );
};

/** n chấm xếp thẳng hàng, tâm (x, y), theo hướng (dx, dy) */
const row = (n: number, x: number, y: number, dx: number, dy: number, gap = 15): [number, number][] => {
  return Array.from({ length: n }, (_, k) => {
    const o = (k - (n - 1) / 2) * gap;
    return [x + dx * o, y + dy * o] as [number, number];
  });
};

export const HeTuDiagram = () => {
  const S = 420;
  const c = S / 2;
  return (
    <svg viewBox={`0 0 ${S} ${S}`} className="svg-wrap" role="img" aria-label="Hà Đồ">
      {HE_TU.filter((h) => h.direction !== "C").map((h) => {
        const a = deg2rad(DIRECTIONS[h.direction].angle);
        const ux = Math.cos(a),
          uy = Math.sin(a);
        const tx = -uy,
          ty = ux;
        return (
          <g key={h.direction}>
            <Dots pts={row(h.inner, c + ux * 70, c + uy * 70, tx, ty)} yang={h.inner % 2 === 1} />
            <Dots pts={row(h.outer, c + ux * 130, c + uy * 130, tx, ty)} yang={h.outer % 2 === 1} />
            <text x={c + ux * 178} y={c + uy * 178 + 5} textAnchor="middle" fill="#c9a063" fontSize={13}>
              {DIRECTIONS[h.direction].name} · {h.inner}/{h.outer}
            </text>
          </g>
        );
      })}
      {/* Trung cung: 5 chấm trắng hình chữ thập, 10 chấm đen chia trên dưới */}
      <Dots
        pts={[
          [c, c - 15],
          [c, c],
          [c, c + 15],
        ]}
        yang
      />
      <Dots
        pts={[
          [c - 15, c],
          [c + 15, c],
        ]}
        yang
      />
      <Dots pts={row(5, c, c - 38, 1, 0)} yang={false} />
      <Dots pts={row(5, c, c + 38, 1, 0)} yang={false} />
    </svg>
  );
};

const CELL_DIR: Record<Direction, [number, number]> = {
  S: [0, -1],
  N: [0, 1],
  E: [-1, 0],
  W: [1, 0],
  SE: [-1, -1],
  SW: [1, -1],
  NE: [-1, 1],
  NW: [1, 1],
  C: [0, 0],
};

export const LuoShuDiagram = () => {
  const S = 420;
  const c = S / 2;
  const cell = 120;
  return (
    <svg viewBox={`0 0 ${S} ${S}`} className="svg-wrap" role="img" aria-label="Lạc Thư">
      {LUO_SHU.flat().map((n) => {
        const dir = LUO_SHU_DIRECTION[n];
        const [gx, gy] = CELL_DIR[dir];
        const x = c + gx * cell;
        const y = c + gy * cell;
        let pts: [number, number][];
        if (dir === "C") {
          return (
            <g key={n}>
              <Dots
                pts={[
                  [x, y - 15],
                  [x, y],
                  [x, y + 15],
                ]}
                yang
              />
              <Dots
                pts={[
                  [x - 15, y],
                  [x + 15, y],
                ]}
                yang
              />
            </g>
          );
        }
        if (gx !== 0 && gy !== 0) {
          // góc: xếp chéo
          const d = Math.SQRT1_2;
          pts = row(n, x, y, d, -gx * gy * d, 14);
        } else if (gy !== 0) {
          pts = row(n, x, y, 1, 0, 13);
        } else {
          pts = row(n, x, y, 0, 1, 13);
        }
        return (
          <g key={n}>
            <Dots pts={pts} yang={n % 2 === 1} />
            <text x={x} y={y + (gy > 0 ? 50 : -46)} textAnchor="middle" fill="#c9a063" fontSize={12}>
              {n} · {DIRECTIONS[dir].name}
            </text>
          </g>
        );
      })}
    </svg>
  );
};
