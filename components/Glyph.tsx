import type { Bit } from "@/lib/data/trigrams";

interface GlyphProps {
  /** Hào từ dưới lên trên */
  lines: readonly Bit[];
  width?: number;
  lineHeight?: number;
  gap?: number;
  color?: string;
  /** Chỉ số các hào động (sẽ được tô màu nổi bật) */
  moving?: number[];
  movingColor?: string;
  className?: string;
}

/** Vẽ quẻ (2, 3 hoặc 6 hào) bằng các thanh ngang. Hào dương liền, hào âm đứt. */
const Glyph = ({
  lines,
  width = 40,
  lineHeight = 5,
  gap = 3,
  color = "currentColor",
  moving = [],
  movingColor = "#ff6a45",
  className,
}: GlyphProps) => {
  const top = [...lines].map((b, i) => ({ b, i })).reverse();
  return (
    <span
      className={className}
      style={{ display: "inline-flex", flexDirection: "column", gap, width }}
      aria-label={lines.map((b) => (b ? "dương" : "âm")).join(", ")}
    >
      {top.map(({ b, i }) => {
        const c = moving.includes(i) ? movingColor : color;
        return b ? (
          <span key={i} style={{ height: lineHeight, background: c, borderRadius: 1 }} />
        ) : (
          <span key={i} style={{ display: "flex", justifyContent: "space-between", height: lineHeight }}>
            <span style={{ width: "42%", background: c, borderRadius: 1 }} />
            <span style={{ width: "42%", background: c, borderRadius: 1 }} />
          </span>
        );
      })}
    </span>
  );
};

export default Glyph;
