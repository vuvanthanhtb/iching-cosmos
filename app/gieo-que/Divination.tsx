"use client";

import Link from "next/link";
import { useState } from "react";
import Glyph from "@/components/Glyph";
import { hexagramByLines, type Hexagram } from "@/lib/data/hexagrams";
import type { Bit } from "@/lib/data/trigrams";

type Toss = { coins: (2 | 3)[]; sum: 6 | 7 | 8 | 9 };

const LABEL: Record<Toss["sum"], string> = {
  6: "Lão âm ✕ (động)",
  7: "Thiếu dương",
  8: "Thiếu âm",
  9: "Lão dương ○ (động)",
};

const randomCoin = (): 2 | 3 => {
  const a = new Uint8Array(1);
  crypto.getRandomValues(a);
  return a[0] & 1 ? 3 : 2;
};

const toss = (): Toss => {
  const coins = [randomCoin(), randomCoin(), randomCoin()];
  return { coins, sum: (coins[0] + coins[1] + coins[2]) as Toss["sum"] };
};

const HexCard = ({ h, label, moving = [] }: { h: Hexagram; label: string; moving?: number[] }) => {
  return (
    <Link
      href={`/kinh-dich/${h.number}`}
      className="card"
      style={{ display: "flex", gap: 20, alignItems: "center", color: "var(--text)" }}
    >
      <Glyph lines={h.lines} width={72} lineHeight={9} gap={7} color="#e8c48a" moving={moving} />
      <div>
        <div className="tag">{label}</div>
        <h2 style={{ margin: "6px 0 2px" }}>
          {h.number}. {h.name} <span className="han">{h.han}</span>
        </h2>
        <div style={{ color: "#e8c48a" }}>{h.keywords}</div>
        <p style={{ margin: "6px 0 0" }}>{h.advice}</p>
      </div>
    </Link>
  );
};

const Divination = () => {
  const [tosses, setTosses] = useState<Toss[]>([]);
  const [question, setQuestion] = useState("");
  const done = tosses.length === 6;

  const lines: Bit[] = tosses.map((t) => (t.sum % 2 === 1 ? 1 : 0));
  const moving = tosses.map((t, i) => (t.sum === 6 || t.sum === 9 ? i : -1)).filter((i) => i >= 0);
  const primary = done ? hexagramByLines(lines) : null;
  const changed =
    done && moving.length
      ? hexagramByLines(lines.map((b, i) => (moving.includes(i) ? (b ? 0 : 1) : b)) as Bit[])
      : null;

  return (
    <div className="grid" style={{ gap: 20 }}>
      <div className="card" style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center" }}>
        <input
          type="search"
          placeholder="Điều bạn muốn hỏi (tuỳ chọn)…"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          style={{ maxWidth: 420 }}
        />
        <button className="btn" disabled={done} onClick={() => setTosses((t) => [...t, toss()])}>
          Gieo hào {Math.min(tosses.length + 1, 6)}
        </button>
        <button
          className="btn"
          disabled={done}
          onClick={() => setTosses((t) => [...t, ...Array.from({ length: 6 - t.length }, toss)])}
        >
          Gieo cả quẻ
        </button>
        <button className="btn" onClick={() => setTosses([])}>
          Làm lại
        </button>
      </div>

      {tosses.length > 0 && (
        <div className="card">
          {question && <p style={{ marginTop: 0, fontStyle: "italic" }}>“{question}”</p>}
          <table>
            <thead>
              <tr>
                <th>Hào</th>
                <th>Ba đồng xu</th>
                <th>Tổng</th>
                <th>Kết quả</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {[...tosses]
                .map((t, i) => ({ t, i }))
                .reverse()
                .map(({ t, i }) => (
                  <tr key={i}>
                    <td>{["Sơ", "Nhị", "Tam", "Tứ", "Ngũ", "Thượng"][i]}</td>
                    <td>{t.coins.map((c) => (c === 3 ? "◉ ngửa" : "○ sấp")).join(" · ")}</td>
                    <td>{t.sum}</td>
                    <td>{LABEL[t.sum]}</td>
                    <td>
                      <Glyph
                        lines={[t.sum % 2 === 1 ? 1 : 0]}
                        width={40}
                        lineHeight={6}
                        color={t.sum === 6 || t.sum === 9 ? "#ff6a45" : "#e8c48a"}
                      />
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      )}

      {primary && (
        <div className="grid grid-2">
          <HexCard h={primary} label="Bản quái" moving={moving} />
          {changed ? (
            <HexCard h={changed} label={`Biến quái (${moving.length} hào động)`} />
          ) : (
            <div className="card" style={{ color: "var(--muted)" }}>
              Không có hào động – xem lời của bản quái.
            </div>
          )}
        </div>
      )}
      <p style={{ color: "var(--muted)", fontSize: 13 }}>Kết quả mang tính tham khảo, chiêm nghiệm và giải trí.</p>
    </div>
  );
};

export default Divination;
