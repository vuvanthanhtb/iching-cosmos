"use client";

import Link from "next/link";
import Glyph from "@/components/Glyph";
import { DIRECTIONS, type Direction } from "@/lib/data/directions";
import { HEXAGRAMS } from "@/lib/data/hexagrams";
import { TRIGRAMS } from "@/lib/data/trigrams";
import { WUXING } from "@/lib/data/wuxing";
import { SOLAR_TERMS, SEASONS } from "@/lib/data/solarTerms";
import { FOUR_SYMBOLS } from "@/lib/data/fourSymbols";
import { HE_TU, LUO_SHU_DIRECTION } from "@/lib/data/heluo";
import type { Selection } from "./types";

const trigramAtHauThien = (dir: Direction) => {
  return Object.values(TRIGRAMS).find((t) => t.hauThien.direction === dir);
};

const InfoPanel = ({ selection, onClose }: { selection: Selection; onClose: () => void }) => {
  if (!selection) return null;

  let body: React.ReactNode = null;

  switch (selection.kind) {
    case "hexagram": {
      const h = HEXAGRAMS[selection.number - 1];
      body = (
        <>
          <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
            <Glyph lines={h.lines} width={44} lineHeight={5} gap={4} color="#e8c48a" />
            <div>
              <h2>
                {h.number}. {h.name}
              </h2>
              <div className="han" style={{ fontSize: 20 }}>
                {h.han}
              </div>
            </div>
          </div>
          <p style={{ margin: "10px 0 4px", color: "#e8c48a" }}>{h.keywords}</p>
          <p style={{ margin: 0 }}>{h.advice}</p>
          <dl>
            <dt>Thượng quái</dt>
            <dd>
              {h.upper.symbol} {h.upper.name} ({h.upper.image}) – {WUXING[h.upper.element].name}
            </dd>
            <dt>Hạ quái</dt>
            <dd>
              {h.lower.symbol} {h.lower.name} ({h.lower.image}) – {WUXING[h.lower.element].name}
            </dd>
          </dl>
          <p style={{ marginBottom: 0 }}>
            <Link href={`/kinh-dich/${h.number}`}>Xem chi tiết quẻ →</Link>
          </p>
        </>
      );
      break;
    }
    case "trigram": {
      const t = TRIGRAMS[selection.key];
      body = (
        <>
          <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
            <Glyph lines={t.lines} width={40} lineHeight={6} gap={5} color="#e8c48a" />
            <div>
              <h2>
                {t.name} <span className="han">{t.han}</span> {t.symbol}
              </h2>
              <div>
                Tượng: {t.image} ({t.imageHan})
              </div>
            </div>
          </div>
          <dl>
            <dt>Tính</dt>
            <dd>{t.attribute}</dd>
            <dt>Ngũ hành</dt>
            <dd>{WUXING[t.element].name}</dd>
            <dt>Gia đình</dt>
            <dd>{t.family}</dd>
            <dt>Thân thể</dt>
            <dd>{t.body}</dd>
            <dt>Con vật</dt>
            <dd>{t.animal}</dd>
            <dt>Tiên thiên</dt>
            <dd>
              số {t.tienThien.number}, hướng {DIRECTIONS[t.tienThien.direction].name}
            </dd>
            <dt>Hậu thiên</dt>
            <dd>
              hướng {DIRECTIONS[t.hauThien.direction].name}, Lạc Thư số {t.hauThien.lacThu}
            </dd>
          </dl>
          <p style={{ marginBottom: 0 }}>
            <Link href="/bat-quai">Về Bát Quái →</Link>
          </p>
        </>
      );
      break;
    }
    case "element": {
      const e = WUXING[selection.key];
      body = (
        <>
          <h2 style={{ color: e.color }}>
            {e.name} <span className="han">{e.han}</span>
          </h2>
          <p style={{ margin: "6px 0" }}>{e.nature}</p>
          <dl>
            <dt>Phương</dt>
            <dd>{DIRECTIONS[e.direction].name}</dd>
            <dt>Mùa</dt>
            <dd>{e.season}</dd>
            <dt>Màu</dt>
            <dd>{e.colorName}</dd>
            <dt>Tạng phủ</dt>
            <dd>{e.organs}</dd>
            <dt>Cảm xúc</dt>
            <dd>{e.emotion}</dd>
            <dt>Vị</dt>
            <dd>{e.taste}</dd>
            <dt>Hà Đồ</dt>
            <dd>{e.haDo.join(" · ")}</dd>
            <dt>Sinh</dt>
            <dd>{WUXING[e.generates].name}</dd>
            <dt>Khắc</dt>
            <dd>{WUXING[e.overcomes].name}</dd>
          </dl>
          <p style={{ marginBottom: 0 }}>
            <Link href="/ngu-hanh">Về Ngũ Hành →</Link>
          </p>
        </>
      );
      break;
    }
    case "term": {
      const t = SOLAR_TERMS[selection.index];
      body = (
        <>
          <h2 style={{ color: SEASONS[t.season].color }}>
            {t.name} <span className="han">{t.han}</span>
          </h2>
          <p style={{ margin: "6px 0" }}>{t.meaning}</p>
          <dl>
            <dt>Khoảng ngày</dt>
            <dd>
              ~ {t.day}/{t.month}
            </dd>
            <dt>Hoàng kinh</dt>
            <dd>{t.longitude}°</dd>
            <dt>Mùa</dt>
            <dd>
              {SEASONS[t.season].name} ({SEASONS[t.season].element})
            </dd>
          </dl>
          <p style={{ marginBottom: 0 }}>
            <Link href="/tiet-khi">Về 24 Tiết Khí →</Link>
          </p>
        </>
      );
      break;
    }
    case "symbol": {
      const s = FOUR_SYMBOLS.find((x) => x.key === selection.key)!;
      body = (
        <>
          <h2 style={{ color: s.color }}>
            {s.name} <span className="han">{s.han}</span>
          </h2>
          <p style={{ margin: "6px 0" }}>{s.description}</p>
          <dl>
            <dt>Phương</dt>
            <dd>{DIRECTIONS[s.direction].name}</dd>
            <dt>Hành</dt>
            <dd>{WUXING[s.element].name}</dd>
            <dt>Mùa</dt>
            <dd>{s.season}</dd>
            <dt>7 chòm sao</dt>
            <dd>{s.mansions.join(", ")}</dd>
          </dl>
          <p style={{ marginBottom: 0 }}>
            <Link href="/tu-tuong">Về Tứ Tượng →</Link>
          </p>
        </>
      );
      break;
    }
    case "luoshu": {
      const dir = LUO_SHU_DIRECTION[selection.n];
      const tri = dir === "C" ? undefined : trigramAtHauThien(dir);
      body = (
        <>
          <h2>Lạc Thư · số {selection.n}</h2>
          <dl>
            <dt>Cung</dt>
            <dd>{DIRECTIONS[dir].name}</dd>
            <dt>Quái</dt>
            <dd>{tri ? `${tri.symbol} ${tri.name}` : "Trung cung (Thổ)"}</dd>
            <dt>Tính chất</dt>
            <dd>{selection.n % 2 ? "Dương (lẻ) – tứ chính" : "Âm (chẵn) – tứ ngung"}</dd>
          </dl>
          <p>Mọi hàng, cột, đường chéo đều có tổng bằng 15.</p>
          <p style={{ marginBottom: 0 }}>
            <Link href="/ha-do-lac-thu">Về Hà Đồ – Lạc Thư →</Link>
          </p>
        </>
      );
      break;
    }
    case "hetu": {
      const h = HE_TU.find((x) => x.direction === selection.direction)!;
      const e = WUXING[h.element];
      body = (
        <>
          <h2>
            Hà Đồ · {h.inner} – {h.outer}
          </h2>
          <p style={{ margin: "6px 0", fontStyle: "italic" }}>{h.verse}</p>
          <dl>
            <dt>Phương</dt>
            <dd>{DIRECTIONS[h.direction].name}</dd>
            <dt>Hành</dt>
            <dd style={{ color: e.color }}>{e.name}</dd>
            <dt>Số sinh</dt>
            <dd>{h.inner}</dd>
            <dt>Số thành</dt>
            <dd>{h.outer}</dd>
          </dl>
          <p style={{ marginBottom: 0 }}>
            <Link href="/ha-do-lac-thu">Về Hà Đồ – Lạc Thư →</Link>
          </p>
        </>
      );
      break;
    }
  }

  return (
    <aside className="overlay info-panel">
      <button className="close" onClick={onClose} aria-label="Đóng">
        ×
      </button>
      {body}
    </aside>
  );
};

export default InfoPanel;
