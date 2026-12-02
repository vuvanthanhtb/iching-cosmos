import type { Metadata } from "next";
import Link from "next/link";
import Glyph from "@/components/Glyph";
import { HEXAGRAMS } from "@/lib/data/hexagrams";
import { TRIGRAMS, TRIGRAM_ORDER } from "@/lib/data/trigrams";
import HexagramBrowser from "./HexagramBrowser";

export const metadata: Metadata = { title: "64 Quẻ Kinh Dịch – I Ching Cosmos" };

const KinhDichPage = () => {
  return (
    <main className="page">
      <h1>64 Quẻ Kinh Dịch</h1>
      <p className="lead">
        Bát quái chồng lên nhau từng đôi (thượng quái trên, hạ quái dưới) tạo thành 8 × 8 = 64 trùng quái. Mỗi quẻ có 6
        hào, đọc từ dưới lên: hào Sơ, Nhị, Tam, Tứ, Ngũ, Thượng. Thứ tự Văn Vương là thứ tự trong Chu Dịch; thứ tự Phục
        Hy sắp xếp theo nhị phân, từ Thuần Càn đến Thuần Khôn.
      </p>

      <HexagramBrowser />

      <h2>Bảng 8 × 8: thượng quái × hạ quái</h2>
      <div className="table-wrap">
        <table style={{ textAlign: "center" }}>
          <thead>
            <tr>
              <th>Thượng ↓ / Hạ →</th>
              {TRIGRAM_ORDER.map((k) => (
                <th key={k} style={{ textAlign: "center" }}>
                  {TRIGRAMS[k].symbol} {TRIGRAMS[k].name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {TRIGRAM_ORDER.map((u) => (
              <tr key={u}>
                <th>
                  {TRIGRAMS[u].symbol} {TRIGRAMS[u].name}
                </th>
                {TRIGRAM_ORDER.map((l) => {
                  const h = HEXAGRAMS.find((x) => x.upper.key === u && x.lower.key === l)!;
                  return (
                    <td key={l} style={{ textAlign: "center" }}>
                      <Link
                        href={`/kinh-dich/${h.number}`}
                        title={h.name}
                        style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", gap: 4 }}
                      >
                        <Glyph lines={h.lines} width={22} lineHeight={2.5} gap={2} />
                        <small>{h.number}</small>
                      </Link>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
};

export default KinhDichPage;
