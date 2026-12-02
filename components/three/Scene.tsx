"use client";

import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { Billboard, Html, Line, Stars, Sparkles } from "@react-three/drei";

import Glyph from "@/components/Glyph";
import { DIRECTIONS, polar3 } from "@/lib/data/directions";
import { HEXAGRAMS, fuxiCircleAngle } from "@/lib/data/hexagrams";
import { TRIGRAMS, TRIGRAM_ORDER } from "@/lib/data/trigrams";
import { WUXING, WUXING_ORDER } from "@/lib/data/wuxing";
import { HE_TU, LUO_SHU } from "@/lib/data/heluo";
import { SOLAR_TERMS, SEASONS, solarTermAngle, currentSolarTerm } from "@/lib/data/solarTerms";
import { FOUR_SYMBOLS } from "@/lib/data/fourSymbols";
import { getGlowTexture, getTaijiTexture } from "./textures";
import type { Layers, Selection } from "./types";

/* ------------------------------------------------------------------ */
/* Hằng số bố cục                                                       */
/* ------------------------------------------------------------------ */
export const TOP_Y = 4.6; // Hà Đồ – Thiên đạo
export const MID_Y = 0; // Tiết khí – Tứ tượng – Ngũ hành
export const APEX_Y = -1.5; // đỉnh kim tự tháp
export const BASE_Y = -4.3; // Lạc Thư – Nhân đạo

const GOLD = "#e8c48a";
const GLOW_WHITE = new THREE.Color(2.4, 2.1, 1.7);
const GLOW_GOLD = new THREE.Color(2.0, 1.45, 0.8);
const GLOW_RED = new THREE.Color(3.2, 0.55, 0.35);
const GLOW_ORANGE = new THREE.Color(2.6, 1.2, 0.55);
const GLOW_BLUE = new THREE.Color(0.5, 1.1, 3.0);

const HTML_Z: [number, number] = [40, 0];

const ring = (r: number, y: number, seg = 160): [number, number, number][] => {
  const pts: [number, number, number][] = [];
  for (let i = 0; i <= seg; i++) {
    const a = (i / seg) * Math.PI * 2;
    pts.push([r * Math.cos(a), y, r * Math.sin(a)]);
  }
  return pts;
};

/* ------------------------------------------------------------------ */
/* Thái Cực                                                             */
/* ------------------------------------------------------------------ */
const Taiji = ({
  radius,
  position,
  speed = 0.25,
}: {
  radius: number;
  position: [number, number, number];
  speed?: number;
}) => {
  const tex = useMemo(() => getTaijiTexture(), []);
  const ref = useRef<THREE.Mesh>(null);
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.z -= dt * speed;
  });
  return (
    <Billboard position={position}>
      <mesh ref={ref}>
        <circleGeometry args={[radius, 64]} />
        <meshBasicMaterial map={tex} transparent toneMapped={false} />
      </mesh>
    </Billboard>
  );
};

const GlowSprite = ({
  position,
  color,
  scale = 1,
  opacity = 1,
}: {
  position: [number, number, number];
  color: string | THREE.Color;
  scale?: number;
  opacity?: number;
}) => {
  const tex = useMemo(() => getGlowTexture(), []);
  return (
    <sprite position={position} scale={[scale, scale, scale]}>
      <spriteMaterial
        map={tex}
        color={color}
        transparent
        opacity={opacity}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        toneMapped={false}
      />
    </sprite>
  );
};

/* ------------------------------------------------------------------ */
/* Tầng trên: Hà Đồ – Thiên Đạo                                          */
/* ------------------------------------------------------------------ */
const HeTuLayer = ({ onSelect }: { onSelect: (s: Selection) => void }) => {
  const sweep = useRef<THREE.Mesh>(null);
  useFrame((_, dt) => {
    if (sweep.current) sweep.current.rotation.z += dt * 0.35;
  });

  const dots = useMemo(() => {
    const out: { pos: [number, number, number]; yang: boolean }[] = [];
    HE_TU.filter((h) => h.direction !== "C").forEach((h) => {
      const a = (DIRECTIONS[h.direction].angle * Math.PI) / 180;
      const tx = -Math.sin(a);
      const tz = Math.cos(a);
      (
        [
          [h.inner, 1.45],
          [h.outer, 2.25],
        ] as const
      ).forEach(([n, r]) => {
        for (let k = 0; k < n; k++) {
          const off = (k - (n - 1) / 2) * 0.13;
          out.push({
            pos: [r * Math.cos(a) + tx * off, TOP_Y, r * Math.sin(a) + tz * off],
            yang: n % 2 === 1,
          });
        }
      });
    });
    return out;
  }, []);

  const tokens = useMemo(() => Array.from({ length: 12 }, (_, i) => polar3(2.75, i * 30 + 15, TOP_Y)), []);
  const innerTokens = useMemo(() => Array.from({ length: 6 }, (_, i) => polar3(1.85, i * 60, TOP_Y)), []);

  return (
    <group>
      <Taiji radius={0.85} position={[0, TOP_Y + 0.05, 0]} speed={0.2} />
      <GlowSprite position={[0, TOP_Y, 0]} color="#ffcf8a" scale={2.6} opacity={0.25} />

      {[1.05, 1.85, 2.75].map((r) => (
        <Line key={r} points={ring(r, TOP_Y)} color={GOLD} lineWidth={1} transparent opacity={0.45} />
      ))}
      <Line points={ring(3.05, TOP_Y)} color={GLOW_WHITE} lineWidth={1.6} toneMapped={false} />

      {/* vệt sáng quét quanh vòng */}
      <mesh ref={sweep} position={[0, TOP_Y, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <torusGeometry args={[3.05, 0.018, 8, 160, Math.PI * 0.9]} />
        <meshBasicMaterial color={GLOW_WHITE} toneMapped={false} />
      </mesh>

      {/* ngôi sao nối các thái cực nhỏ */}
      {tokens.map((p, i) => (
        <Line
          key={`star-${i}`}
          points={[p, tokens[(i + 5) % 12]]}
          color={GOLD}
          lineWidth={0.6}
          transparent
          opacity={0.18}
        />
      ))}
      {tokens.map((p, i) => (
        <Taiji key={`t-${i}`} radius={0.13} position={p} speed={0.6} />
      ))}
      {innerTokens.map((p, i) => (
        <Taiji key={`ti-${i}`} radius={0.1} position={p} speed={-0.6} />
      ))}

      {/* các chấm Hà Đồ: trắng = dương (lẻ), đỏ sẫm = âm (chẵn) */}
      {dots.map((d, i) => (
        <mesh key={`dot-${i}`} position={d.pos}>
          <sphereGeometry args={[0.045, 12, 12]} />
          <meshBasicMaterial color={d.yang ? GLOW_WHITE : "#a8432a"} toneMapped={!d.yang} />
        </mesh>
      ))}

      {/* nhãn số */}
      {HE_TU.map((h) => {
        const pos: [number, number, number] =
          h.direction === "C" ? [0, TOP_Y - 0.15, 1.15] : polar3(3.35, DIRECTIONS[h.direction].angle, TOP_Y + 0.15);
        return (
          <Html key={h.direction} position={pos} center zIndexRange={HTML_Z}>
            <span
              className="l3 l3-num"
              style={{ cursor: "pointer" }}
              onClick={() => onSelect({ kind: "hetu", direction: h.direction })}
            >
              {h.inner} · {h.outer}
            </span>
          </Html>
        );
      })}

      <Html position={[0, TOP_Y + 1.35, -1.2]} center zIndexRange={HTML_Z}>
        <span className="l3 l3-caption">Sinh sôi không ngừng</span>
      </Html>
      <Html position={[5.6, TOP_Y + 0.6, 0]} center zIndexRange={HTML_Z}>
        <span className="l3 l3-caption">Hà Đồ / Thiên Đạo</span>
      </Html>
    </group>
  );
};

/* ------------------------------------------------------------------ */
/* Bát quái (Tiên thiên / Hậu thiên)                                     */
/* ------------------------------------------------------------------ */
const BaguaRing = ({
  mode,
  y,
  radius,
  onSelect,
}: {
  mode: "tien" | "hau";
  y: number;
  radius: number;
  onSelect: (s: Selection) => void;
}) => {
  return (
    <group>
      <Line
        points={ring(radius, y)}
        color={GOLD}
        lineWidth={0.8}
        transparent
        opacity={0.3}
        dashed
        dashSize={0.12}
        gapSize={0.08}
      />
      {TRIGRAM_ORDER.map((k) => {
        const t = TRIGRAMS[k];
        const dir = mode === "tien" ? t.tienThien.direction : t.hauThien.direction;
        const pos = polar3(radius, DIRECTIONS[dir].angle, y);
        return (
          <Html key={k} position={pos} center zIndexRange={HTML_Z}>
            <div className="l3 l3-tri" onClick={() => onSelect({ kind: "trigram", key: k, mode })}>
              <Glyph lines={t.lines} width={22} lineHeight={3} gap={2.5} />
              <span>
                {t.name} <span className="han">{t.han}</span>
              </span>
            </div>
          </Html>
        );
      })}
    </group>
  );
};

/* ------------------------------------------------------------------ */
/* 64 quẻ – vòng tròn Phục Hy                                            */
/* ------------------------------------------------------------------ */
const HexagramRing = ({ selected, onSelect }: { selected: number | null; onSelect: (s: Selection) => void }) => {
  const R = 4.7;
  return (
    <group>
      <Line points={ring(R + 0.3, TOP_Y)} color={GOLD} lineWidth={0.6} transparent opacity={0.25} />
      {HEXAGRAMS.map((h) => {
        const pos = polar3(R, fuxiCircleAngle(h.fuxi), TOP_Y);
        return (
          <Html key={h.number} position={pos} center zIndexRange={HTML_Z}>
            <div
              className={`l3 l3-hex${selected === h.number ? " sel" : ""}`}
              title={`${h.number}. ${h.name}`}
              onClick={() => onSelect({ kind: "hexagram", number: h.number })}
            >
              <Glyph lines={h.lines} width={12} lineHeight={1.8} gap={1.4} />
              <small>{h.number}</small>
            </div>
          </Html>
        );
      })}
    </group>
  );
};

/* ------------------------------------------------------------------ */
/* Xoắn kép âm dương + trục Đạo                                         */
/* ------------------------------------------------------------------ */
const helixPoint = (t: number, phase: number): THREE.Vector3 => {
  const yTop = TOP_Y - 0.15;
  const yBot = BASE_Y + 0.35;
  const y = yTop - t * (yTop - yBot);
  const r = 0.55 + 2.55 * Math.pow(t, 1.35);
  const th = phase + t * Math.PI * 2 * 3.1;
  return new THREE.Vector3(r * Math.cos(th), y, r * Math.sin(th));
};

const Helix = () => {
  const curves = useMemo(
    () =>
      [0, Math.PI].map(
        (phase) => new THREE.CatmullRomCurve3(Array.from({ length: 220 }, (_, i) => helixPoint(i / 219, phase))),
      ),
    [],
  );
  const sparkA = useRef<THREE.Mesh>(null);
  const sparkB = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    const t = (clock.elapsedTime * 0.06) % 1;
    sparkA.current?.position.copy(curves[0].getPointAt(t));
    sparkB.current?.position.copy(curves[1].getPointAt(1 - t));
  });

  return (
    <group>
      <mesh>
        <tubeGeometry args={[curves[0], 600, 0.028, 8, false]} />
        <meshBasicMaterial color={GLOW_WHITE} toneMapped={false} />
      </mesh>
      <mesh>
        <tubeGeometry args={[curves[1], 600, 0.02, 8, false]} />
        <meshBasicMaterial color={GLOW_GOLD} toneMapped={false} transparent opacity={0.85} />
      </mesh>
      <mesh ref={sparkA}>
        <sphereGeometry args={[0.07, 16, 16]} />
        <meshBasicMaterial color={GLOW_WHITE} toneMapped={false} />
      </mesh>
      <mesh ref={sparkB}>
        <sphereGeometry args={[0.06, 16, 16]} />
        <meshBasicMaterial color={GLOW_ORANGE} toneMapped={false} />
      </mesh>

      {Array.from({ length: 10 }, (_, i) => {
        const p = curves[0].getPointAt((i + 0.5) / 10.5);
        return (
          <Html key={i} position={[p.x * 1.08, p.y + 0.12, p.z * 1.08]} center zIndexRange={HTML_Z}>
            <span className="l3 l3-num">{i + 1}</span>
          </Html>
        );
      })}

      <Html position={[0.9, TOP_Y - 1.6, 0]} center zIndexRange={HTML_Z}>
        <span className="l3 l3-caption">Hợp Đạo</span>
      </Html>
      <Html position={[4.6, 2.4, 0]} center zIndexRange={HTML_Z}>
        <span className="l3 l3-caption small">— Tiên thiên chuyển Hậu thiên · Xoắn kép · Chiếu hạ chiếu</span>
      </Html>
    </group>
  );
};

const Axis = () => {
  const lantern = useRef<THREE.Mesh>(null);
  useFrame((_, dt) => {
    if (lantern.current) lantern.current.rotation.y += dt * 0.5;
  });
  const bottom = BASE_Y - 0.9;
  const top = TOP_Y - 0.05;
  return (
    <group>
      <mesh position={[0, (top + bottom) / 2, 0]}>
        <cylinderGeometry args={[0.022, 0.022, top - bottom, 12]} />
        <meshBasicMaterial color={GLOW_RED} toneMapped={false} />
      </mesh>
      <mesh position={[0, TOP_Y - 0.75, 0]}>
        <coneGeometry args={[0.08, 0.25, 16]} />
        <meshBasicMaterial color={GLOW_RED} toneMapped={false} />
      </mesh>
      <mesh ref={lantern} position={[0, APEX_Y, 0]}>
        <cylinderGeometry args={[0.2, 0.2, 0.55, 12, 3, true]} />
        <meshBasicMaterial color={GLOW_ORANGE} wireframe toneMapped={false} transparent opacity={0.8} />
      </mesh>
      <GlowSprite position={[0, APEX_Y, 0]} color="#ff9a55" scale={1.3} opacity={0.45} />
      <pointLight position={[0, APEX_Y, 0]} color="#ff9a55" intensity={6} distance={6} />
    </group>
  );
};

/* ------------------------------------------------------------------ */
/* Tầng giữa: 24 tiết khí – Tứ tượng – Ngũ hành                         */
/* ------------------------------------------------------------------ */
const SolarTermRing = ({ onSelect }: { onSelect: (s: Selection) => void }) => {
  const R = 5.3;
  const now = useMemo(() => currentSolarTerm(), []);
  return (
    <group>
      <Line points={ring(R, MID_Y)} color={GLOW_BLUE} lineWidth={1.4} toneMapped={false} />
      <Line points={ring(R + 0.9, MID_Y)} color="#4f8dff" lineWidth={0.6} transparent opacity={0.25} />
      {SOLAR_TERMS.map((t) => {
        const a = solarTermAngle(t.longitude);
        const inner = polar3(R - 0.12, a, MID_Y);
        const outer = polar3(R + 0.12, a, MID_Y);
        const label = polar3(R + 0.48, a, MID_Y);
        const isNow = t.index === now.index;
        const major = t.longitude % 90 === 0;
        return (
          <group key={t.index}>
            <Line points={[inner, outer]} color={SEASONS[t.season].color} lineWidth={major ? 2.2 : 1} />
            {isNow && <GlowSprite position={polar3(R, a, MID_Y)} color="#ffd27a" scale={0.6} />}
            <Html position={label} center zIndexRange={HTML_Z}>
              <span
                className={`l3 l3-term${isNow ? " now" : ""}`}
                style={{ color: isNow ? "#ffd27a" : SEASONS[t.season].color }}
                onClick={() => onSelect({ kind: "term", index: t.index })}
              >
                {t.name}
              </span>
            </Html>
          </group>
        );
      })}
    </group>
  );
};

const FourSymbolsLayer = ({ onSelect }: { onSelect: (s: Selection) => void }) => {
  const R = 6.75;
  return (
    <group>
      {FOUR_SYMBOLS.map((s) => {
        const a = DIRECTIONS[s.direction].angle;
        const p = polar3(R, a, MID_Y);
        return (
          <group key={s.key}>
            <GlowSprite position={p} color={s.color} scale={0.8} opacity={0.6} />
            <mesh position={p}>
              <sphereGeometry args={[0.09, 16, 16]} />
              <meshBasicMaterial color={s.color} />
            </mesh>
            <Html position={[p[0], p[1] + 0.45, p[2]]} center zIndexRange={HTML_Z}>
              <div
                className="l3 l3-sym"
                style={{ color: s.color }}
                onClick={() => onSelect({ kind: "symbol", key: s.key })}
              >
                <span className="han">{s.han}</span>
                <small>
                  {s.name} · {DIRECTIONS[s.direction].name}
                </small>
              </div>
            </Html>
          </group>
        );
      })}
    </group>
  );
};

const WUXING_ANGLE: Record<string, number> = { hoa: -90, tho: -18, kim: 54, thuy: 126, moc: 198 };

const WuxingLayer = ({ onSelect }: { onSelect: (s: Selection) => void }) => {
  const R = 2.5;
  const y = MID_Y - 0.05;
  const pts = useMemo(
    () =>
      Object.fromEntries(WUXING_ORDER.map((k) => [k, polar3(R, WUXING_ANGLE[k], y)])) as Record<
        string,
        [number, number, number]
      >,
    [y],
  );
  return (
    <group>
      {/* tương sinh: ngũ giác */}
      {WUXING_ORDER.map((k) => (
        <Line
          key={`s-${k}`}
          points={[pts[k], pts[WUXING[k].generates]]}
          color={GLOW_GOLD}
          lineWidth={1.3}
          toneMapped={false}
        />
      ))}
      {/* tương khắc: ngôi sao */}
      {WUXING_ORDER.map((k) => (
        <Line
          key={`k-${k}`}
          points={[pts[k], pts[WUXING[k].overcomes]]}
          color="#ff5a45"
          lineWidth={0.9}
          dashed
          dashSize={0.1}
          gapSize={0.07}
          transparent
          opacity={0.7}
        />
      ))}
      {WUXING_ORDER.map((k) => {
        const e = WUXING[k];
        return (
          <group key={k}>
            <GlowSprite position={pts[k]} color={e.color} scale={0.55} opacity={0.6} />
            <Html position={[pts[k][0], pts[k][1] + 0.35, pts[k][2]]} center zIndexRange={HTML_Z}>
              <div
                className="l3 l3-elem"
                style={{ color: e.color }}
                onClick={() => onSelect({ kind: "element", key: k })}
              >
                <span className="han">{e.han}</span>
                <span>{e.name}</span>
              </div>
            </Html>
          </group>
        );
      })}
    </group>
  );
};

/* ------------------------------------------------------------------ */
/* Tầng dưới: Lạc Thư – Nhân Đạo                                         */
/* ------------------------------------------------------------------ */
const LuoShuPyramid = ({ onSelect }: { onSelect: (s: Selection) => void }) => {
  const s = 2.4;
  const cell = (2 * s) / 3;
  const apex: [number, number, number] = [0, APEX_Y, 0];
  const corners: [number, number, number][] = [
    [-s, BASE_Y, -s],
    [s, BASE_Y, -s],
    [s, BASE_Y, s],
    [-s, BASE_Y, s],
  ];
  const cellCenter = (row: number, col: number): [number, number, number] => [
    -s + cell * (col + 0.5),
    BASE_Y + 0.02,
    -s + cell * (row + 0.5),
  ];
  const numberPos = useMemo(() => {
    const m: Record<number, [number, number, number]> = {};
    LUO_SHU.forEach((row, r) => row.forEach((n, c) => (m[n] = cellCenter(r, c))));
    return m;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const path = Array.from({ length: 9 }, (_, i) => numberPos[i + 1]);

  return (
    <group>
      {/* mặt kính mờ */}
      <mesh position={[0, (APEX_Y + BASE_Y) / 2, 0]} rotation={[0, Math.PI / 4, 0]}>
        <coneGeometry args={[s * Math.SQRT2, APEX_Y - BASE_Y, 4, 1, true]} />
        <meshBasicMaterial color="#ff9a60" transparent opacity={0.06} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>
      {corners.map((c, i) => (
        <Line key={`e-${i}`} points={[apex, c]} color={GLOW_ORANGE} lineWidth={1.4} toneMapped={false} />
      ))}
      <Line points={[...corners, corners[0]]} color={GLOW_ORANGE} lineWidth={1.4} toneMapped={false} />

      {/* lưới 3x3 */}
      {[1, 2].map((i) => (
        <group key={`g-${i}`}>
          <Line
            points={[
              [-s + cell * i, BASE_Y, -s],
              [-s + cell * i, BASE_Y, s],
            ]}
            color={GOLD}
            lineWidth={0.6}
            transparent
            opacity={0.35}
          />
          <Line
            points={[
              [-s, BASE_Y, -s + cell * i],
              [s, BASE_Y, -s + cell * i],
            ]}
            color={GOLD}
            lineWidth={0.6}
            transparent
            opacity={0.35}
          />
        </group>
      ))}

      {/* đường đi 1 → 9 của Lạc Thư */}
      <Line
        points={path}
        color="#ff6a45"
        lineWidth={1}
        transparent
        opacity={0.55}
        dashed
        dashSize={0.12}
        gapSize={0.08}
      />

      {LUO_SHU.flat().map((n) => (
        <Html key={n} position={numberPos[n]} center zIndexRange={HTML_Z}>
          <span className="l3 l3-luo" onClick={() => onSelect({ kind: "luoshu", n })}>
            {n}
          </span>
        </Html>
      ))}

      <Html position={[5.4, BASE_Y + 1.6, 0]} center zIndexRange={HTML_Z}>
        <span className="l3 l3-caption">Lạc Thư / Nhân Đạo</span>
      </Html>
    </group>
  );
};

const BottomTaiji = () => {
  const y = BASE_Y - 1.7;
  return (
    <group>
      <Taiji radius={0.5} position={[0, y, 0]} speed={-0.25} />
      <GlowSprite position={[0, y, 0]} color="#ffcf8a" scale={2} opacity={0.3} />
      <Html position={[2.1, y, 0]} center zIndexRange={HTML_Z}>
        <span className="l3 l3-caption small">Đồng tần cộng hưởng</span>
      </Html>
    </group>
  );
};

/* ------------------------------------------------------------------ */
/* Ghép cảnh                                                            */
/* ------------------------------------------------------------------ */
const Scene = ({
  layers,
  selection,
  onSelect,
}: {
  layers: Layers;
  selection: Selection;
  onSelect: (s: Selection) => void;
}) => {
  const selectedHex = selection?.kind === "hexagram" ? selection.number : null;
  return (
    <>
      <color attach="background" args={["#0a0807"]} />
      <ambientLight intensity={0.4} />
      <Stars radius={60} depth={40} count={2500} factor={3} saturation={0} fade speed={0.5} />
      <Sparkles count={120} scale={[14, 10, 14]} size={1.6} speed={0.25} color="#f3d9a8" opacity={0.5} />
      <GlowSprite position={[0, -0.5, -10]} color="#5a3a22" scale={34} opacity={0.55} />

      {layers.heTu && <HeTuLayer onSelect={onSelect} />}
      {layers.tienThien && <BaguaRing mode="tien" y={TOP_Y} radius={3.6} onSelect={onSelect} />}
      {layers.hexagrams && <HexagramRing selected={selectedHex} onSelect={onSelect} />}
      {layers.helix && <Helix />}
      <Axis />
      {layers.solarTerms && <SolarTermRing onSelect={onSelect} />}
      {layers.fourSymbols && <FourSymbolsLayer onSelect={onSelect} />}
      {layers.wuxing && <WuxingLayer onSelect={onSelect} />}
      {layers.luoShu && <LuoShuPyramid onSelect={onSelect} />}
      {layers.hauThien && <BaguaRing mode="hau" y={BASE_Y} radius={3.75} onSelect={onSelect} />}
      <BottomTaiji />
    </>
  );
};

export default Scene;
