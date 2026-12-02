"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { RadialGlyph } from "@/components/svg/primitives";
import { polar2 } from "@/lib/data/directions";
import { HEXAGRAMS } from "@/lib/data/hexagrams";
import { SEASONS, SOLAR_TERMS, currentSolarTerm, solarTermAngle, type SolarTerm } from "@/lib/data/solarTerms";

/** 12 Tịch quái (quẻ tiêu tức) gắn với 12 trung khí */
export const TICH_QUAI: Record<string, number> = {
  "Đông Chí": 24,
  "Đại Hàn": 19,
  "Vũ Thủy": 11,
  "Xuân Phân": 34,
  "Cốc Vũ": 43,
  "Tiểu Mãn": 1,
  "Hạ Chí": 44,
  "Đại Thử": 33,
  "Xử Thử": 12,
  "Thu Phân": 20,
  "Sương Giáng": 23,
  "Tiểu Tuyết": 2,
};

const sector = (c: number, r0: number, r1: number, a0: number, a1: number) => {
  const [x0, y0] = polar2(c, c, r1, a0);
  const [x1, y1] = polar2(c, c, r1, a1);
  const [x2, y2] = polar2(c, c, r0, a1);
  const [x3, y3] = polar2(c, c, r0, a0);
  return `M ${x0} ${y0} A ${r1} ${r1} 0 0 1 ${x1} ${y1} L ${x2} ${y2} A ${r0} ${r0} 0 0 0 ${x3} ${y3} Z`;
};

const SolarTermWheel = () => {
  const [now, setNow] = useState<SolarTerm | null>(null);
  const [focus, setFocus] = useState<SolarTerm | null>(null);
  useEffect(() => setNow(currentSolarTerm()), []);

  const S = 560;
  const c = S / 2;
  const shown = focus ?? now;

  return (
    <div className="grid grid-2" style={{ alignItems: "start" }}>
      <svg viewBox={`0 0 ${S} ${S}`} className="svg-wrap" role="img" aria-label="Vòng 24 tiết khí">
        {SOLAR_TERMS.map((t) => {
          const a = solarTermAngle(t.longitude);
          // tiết khí là điểm bắt đầu: cung kéo dài 15° theo chiều tăng hoàng kinh
          const d = sector(c, 190, 260, a, a + 15);
          const isNow = now?.index === t.index;
          const [lx, ly] = polar2(c, c, 225, a + 7.5);
          const rot = a + 7.5 + 90;
          const flip = ((rot % 360) + 360) % 360 > 90 && ((rot % 360) + 360) % 360 < 270;
          return (
            <g
              key={t.index}
              style={{ cursor: "pointer" }}
              onMouseEnter={() => setFocus(t)}
              onMouseLeave={() => setFocus(null)}
            >
              <path
                d={d}
                fill={SEASONS[t.season].color}
                fillOpacity={isNow ? 0.55 : focus?.index === t.index ? 0.35 : 0.14}
                stroke="#0a0807"
                strokeWidth={1.5}
              />
              <text
                x={lx}
                y={ly}
                textAnchor="middle"
                dominantBaseline="middle"
                fontSize={11.5}
                fill={isNow ? "#fff3d6" : "#efe6d6"}
                transform={`rotate(${flip ? rot + 180 : rot} ${lx} ${ly})`}
              >
                {t.name}
              </text>
            </g>
          );
        })}
        {SOLAR_TERMS.filter((t) => TICH_QUAI[t.name]).map((t) => {
          const h = HEXAGRAMS[TICH_QUAI[t.name] - 1];
          const a = solarTermAngle(t.longitude);
          return (
            <Link key={t.index} href={`/kinh-dich/${h.number}`}>
              <title>{`${h.name} – ${t.name}`}</title>
              <RadialGlyph cx={c} cy={c} angleDeg={a} rInner={128} lines={h.lines} barLen={20} thickness={3} step={6} />
            </Link>
          );
        })}
        {(["xuan", "ha", "thu", "dong"] as const).map((s, i) => {
          const a = [180, -90, 0, 90][i];
          const [x, y] = polar2(c, c, 95, a);
          return (
            <text key={s} x={x} y={y + 5} textAnchor="middle" fill={SEASONS[s].color} fontSize={15}>
              {SEASONS[s].name}
            </text>
          );
        })}
        {shown && (
          <>
            <text x={c} y={c - 8} textAnchor="middle" fill="#e8c48a" fontSize={20}>
              {shown.name}
            </text>
            <text x={c} y={c + 18} textAnchor="middle" fill="#a59a88" fontSize={13}>
              {shown.han} · {shown.longitude}°
            </text>
          </>
        )}
      </svg>

      <div>
        {now && (
          <div className="card" style={{ marginBottom: 16 }}>
            <div className="tag">Tiết khí hiện tại</div>
            <h2 style={{ margin: "8px 0 4px" }}>
              {now.name} <span className="han">{now.han}</span>
            </h2>
            <p style={{ margin: 0 }}>{now.meaning}</p>
          </div>
        )}
        <p style={{ color: "var(--muted)" }}>
          Vòng trong là <strong>12 Tịch quái</strong> (quẻ tiêu tức): từ Phục (nhất dương sinh ở Đông Chí) dương lớn dần
          đến Càn (Tiểu Mãn), rồi âm sinh ở Cấu (Hạ Chí) và lớn dần đến Khôn (Tiểu Tuyết) – nhịp thở âm dương của một
          năm.
        </p>
      </div>
    </div>
  );
};

export default SolarTermWheel;
