"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import Glyph from "@/components/Glyph";
import { HEXAGRAMS } from "@/lib/data/hexagrams";
import { TRIGRAMS, TRIGRAM_ORDER, type TrigramKey } from "@/lib/data/trigrams";

type Order = "vanvuong" | "phuchy";

const normalize = (s: string) => {
  return s.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase();
};

const HexagramBrowser = () => {
  const [q, setQ] = useState("");
  const [upper, setUpper] = useState<TrigramKey | "">("");
  const [lower, setLower] = useState<TrigramKey | "">("");
  const [order, setOrder] = useState<Order>("vanvuong");

  const list = useMemo(() => {
    const nq = normalize(q.trim());
    const filtered = HEXAGRAMS.filter(
      (h) =>
        (!upper || h.upper.key === upper) &&
        (!lower || h.lower.key === lower) &&
        (!nq || normalize(`${h.number} ${h.name} ${h.keywords}`).includes(nq) || h.han.includes(q.trim())),
    );
    return order === "phuchy" ? [...filtered].sort((a, b) => b.fuxi - a.fuxi) : filtered;
  }, [q, upper, lower, order]);

  const select = (value: TrigramKey | "", set: (v: TrigramKey | "") => void, label: string) => (
    <select
      value={value}
      onChange={(e) => set(e.target.value as TrigramKey | "")}
      aria-label={label}
      style={{
        font: "inherit",
        background: "rgba(0,0,0,.35)",
        color: "var(--text)",
        border: "1px solid var(--line)",
        borderRadius: 8,
        padding: "8px 10px",
      }}
    >
      <option value="">{label}: tất cả</option>
      {TRIGRAM_ORDER.map((k) => (
        <option key={k} value={k}>
          {label}: {TRIGRAMS[k].symbol} {TRIGRAMS[k].name} ({TRIGRAMS[k].image})
        </option>
      ))}
    </select>
  );

  return (
    <>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10, margin: "20px 0" }}>
        <input
          type="search"
          placeholder="Tìm theo tên, số, ý nghĩa…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        {select(upper, setUpper, "Thượng quái")}
        {select(lower, setLower, "Hạ quái")}
        <button className="btn" onClick={() => setOrder((o) => (o === "vanvuong" ? "phuchy" : "vanvuong"))}>
          Thứ tự: {order === "vanvuong" ? "Văn Vương" : "Phục Hy"}
        </button>
      </div>
      <p className="lead" style={{ marginBottom: 12 }}>
        {list.length} quẻ
      </p>
      <div className="hex-grid">
        {list.map((h) => (
          <Link key={h.number} href={`/kinh-dich/${h.number}`} className="hex-cell">
            <span className="num">#{h.number}</span>
            <Glyph lines={h.lines} width={40} lineHeight={4} gap={3} color="#e8c48a" />
            <span className="han" style={{ fontSize: 18 }}>
              {h.han}
            </span>
            <span className="nm">{h.name}</span>
          </Link>
        ))}
      </div>
    </>
  );
};

export default HexagramBrowser;
