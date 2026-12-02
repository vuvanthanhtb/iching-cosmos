import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Glyph from "@/components/Glyph";
import {
  HEXAGRAMS,
  changeLine,
  hexagramByNumber,
  inverseOf,
  nuclearOf,
  oppositeOf,
  type Hexagram,
} from "@/lib/data/hexagrams";
import { WUXING } from "@/lib/data/wuxing";

type Params = Promise<{ so: string }>;

export const generateStaticParams = () => {
  return HEXAGRAMS.map((h) => ({ so: String(h.number) }));
};

export const generateMetadata = async ({ params }: { params: Params }): Promise<Metadata> => {
  const { so } = await params;
  const h = hexagramByNumber(Number(so));
  return { title: h ? `${h.number}. ${h.name} ${h.han} – I Ching Cosmos` : "Không tìm thấy quẻ" };
};

const POS = ["Sơ", "Nhị", "Tam", "Tứ", "Ngũ", "Thượng"];

const lineName = (bit: number, i: number) => {
  const v = bit ? "Cửu" : "Lục";
  if (i === 0) return `Sơ ${v}`;
  if (i === 5) return `Thượng ${v}`;
  return `${v} ${POS[i]}`;
};

const MiniLink = ({ h, label }: { h: Hexagram; label: string }) => {
  return (
    <Link
      href={`/kinh-dich/${h.number}`}
      className="card"
      style={{ display: "flex", gap: 12, alignItems: "center", color: "var(--text)" }}
    >
      <Glyph lines={h.lines} width={30} lineHeight={3} gap={2.5} color="#e8c48a" />
      <span>
        <span className="tag">{label}</span>
        <br />
        {h.number}. {h.name}
      </span>
    </Link>
  );
};

/** Quan hệ ngũ hành giữa thượng quái và hạ quái */
const relation = (h: Hexagram) => {
  const u = h.upper.element;
  const l = h.lower.element;
  if (u === l) return `Thượng – hạ đồng hành ${WUXING[u].name}: tỷ hoà.`;
  if (WUXING[u].generates === l) return `${WUXING[u].name} (thượng) sinh ${WUXING[l].name} (hạ): trên giúp dưới.`;
  if (WUXING[l].generates === u) return `${WUXING[l].name} (hạ) sinh ${WUXING[u].name} (thượng): dưới phụng trên.`;
  if (WUXING[u].overcomes === l) return `${WUXING[u].name} (thượng) khắc ${WUXING[l].name} (hạ): trên áp chế dưới.`;
  return `${WUXING[l].name} (hạ) khắc ${WUXING[u].name} (thượng): dưới phạm trên.`;
};

const HexagramPage = async ({ params }: { params: Params }) => {
  const { so } = await params;
  const h = hexagramByNumber(Number(so));
  if (!h) notFound();

  const prev = hexagramByNumber(h.number === 1 ? 64 : h.number - 1)!;
  const next = hexagramByNumber(h.number === 64 ? 1 : h.number + 1)!;

  return (
    <main className="page">
      <p style={{ margin: "0 0 16px" }}>
        <Link href="/kinh-dich">← 64 quẻ</Link>
      </p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 32, alignItems: "center" }}>
        <Glyph lines={h.lines} width={120} lineHeight={14} gap={10} color="#e8c48a" />
        <div>
          <div className="tag">Quẻ số {h.number}</div>
          <h1 style={{ marginTop: 8 }}>{h.name}</h1>
          <div className="han" style={{ fontSize: 40, color: "var(--gold)" }}>
            {h.han}
          </div>
          <p style={{ fontSize: 18, margin: "8px 0 0", color: "#e8c48a" }}>{h.keywords}</p>
        </div>
      </div>

      <p className="lead" style={{ marginTop: 24, fontSize: 18, color: "var(--text)" }}>
        {h.advice}
      </p>

      <div className="grid grid-2" style={{ marginTop: 24 }}>
        {[
          { t: h.upper, label: "Thượng quái (ngoại)" },
          { t: h.lower, label: "Hạ quái (nội)" },
        ].map(({ t, label }) => (
          <div key={label} className="card" style={{ display: "flex", gap: 16, alignItems: "center" }}>
            <Glyph lines={t.lines} width={50} lineHeight={7} gap={6} color={WUXING[t.element].color} />
            <div>
              <div className="tag">{label}</div>
              <div style={{ fontSize: 18, marginTop: 4 }}>
                {t.symbol} {t.name} <span className="han">{t.han}</span> – {t.image}
              </div>
              <div style={{ color: "var(--muted)" }}>
                {t.attribute} · {WUXING[t.element].name} · {t.family}
              </div>
            </div>
          </div>
        ))}
      </div>
      <p style={{ color: "var(--muted)" }}>Ngũ hành: {relation(h)}</p>

      <h2>Sáu hào</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Hào</th>
              <th>Tên</th>
              <th>Âm/Dương</th>
              <th>Vị</th>
              <th>Biến quái (khi hào này động)</th>
            </tr>
          </thead>
          <tbody>
            {[...h.lines]
              .map((b, i) => ({ b, i }))
              .reverse()
              .map(({ b, i }) => {
                const proper = (i % 2 === 0) === (b === 1);
                const ch = changeLine(h, i);
                return (
                  <tr key={i}>
                    <td>
                      <Glyph lines={[b]} width={36} lineHeight={5} color={b ? "#e8c48a" : "#c0563a"} />
                    </td>
                    <td>{lineName(b, i)}</td>
                    <td>{b ? "Dương" : "Âm"}</td>
                    <td>
                      {proper ? "Đắc chính" : "Thất chính"}
                      {i === 1 || i === 4 ? " · Đắc trung" : ""}
                      {i === 4 ? " · Vị quân" : ""}
                    </td>
                    <td>
                      <Link href={`/kinh-dich/${ch.number}`}>
                        {ch.number}. {ch.name}
                      </Link>
                    </td>
                  </tr>
                );
              })}
          </tbody>
        </table>
      </div>

      <h2>Quẻ liên quan</h2>
      <div className="grid grid-2">
        <MiniLink h={nuclearOf(h)} label="Hỗ quái (互) – hào 2-3-4 / 3-4-5" />
        <MiniLink h={oppositeOf(h)} label="Thác quái (錯) – đổi âm dương" />
        <MiniLink h={inverseOf(h)} label="Tổng quái (綜) – lật ngược" />
      </div>

      <hr className="rule" style={{ marginTop: 40 }} />
      <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
        <Link href={`/kinh-dich/${prev.number}`}>
          ← {prev.number}. {prev.name}
        </Link>
        <Link href={`/kinh-dich/${next.number}`}>
          {next.number}. {next.name} →
        </Link>
      </div>
    </main>
  );
};

export default HexagramPage;
