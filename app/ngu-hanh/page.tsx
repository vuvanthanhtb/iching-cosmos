import type { Metadata } from "next";
import WuxingDiagram from "@/components/svg/WuxingDiagram";
import { DIRECTIONS } from "@/lib/data/directions";
import { WUXING, WUXING_ORDER } from "@/lib/data/wuxing";

export const metadata: Metadata = { title: "Ngũ Hành – I Ching Cosmos" };

const NguHanhPage = () => {
  return (
    <main className="page">
      <h1>Ngũ Hành 五行</h1>
      <p className="lead">
        Năm trạng thái vận động của khí: Mộc, Hỏa, Thổ, Kim, Thủy. Chúng nương nhau mà sinh (tương sinh), chế nhau mà
        thành (tương khắc), giữ cho vạn vật ở thế cân bằng động.
      </p>

      <div className="grid grid-2" style={{ alignItems: "center" }}>
        <WuxingDiagram />
        <div>
          <h2 style={{ marginTop: 0 }}>Tương sinh 相生</h2>
          <p>
            Mộc → Hỏa → Thổ → Kim → Thủy → Mộc. Gỗ cháy thành lửa, lửa thành tro đất, đất kết thành kim loại, kim loại
            ngưng tụ nước, nước nuôi cây.
          </p>
          <h2>Tương khắc 相剋</h2>
          <p>
            Mộc khắc Thổ, Thổ khắc Thủy, Thủy khắc Hỏa, Hỏa khắc Kim, Kim khắc Mộc. Rễ cây xuyên đất, đất ngăn nước,
            nước dập lửa, lửa nung chảy kim loại, dao rìu chặt cây.
          </p>
          <h2>Tương thừa – Tương vũ</h2>
          <p>
            Khi một hành quá vượng, nó khắc quá mức hành bị khắc (<em>tương thừa</em>), hoặc quay ngược lại khắc hành
            vốn khắc mình (<em>tương vũ</em>). Đó là trạng thái mất cân bằng – “phân mảnh, tương hại, đối lập”.
          </p>
        </div>
      </div>

      <h2>Bảng quy loại</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Hành</th>
              <th>Phương</th>
              <th>Mùa</th>
              <th>Màu</th>
              <th>Tạng – Phủ</th>
              <th>Giác quan</th>
              <th>Cảm xúc</th>
              <th>Vị</th>
              <th>Hà Đồ</th>
              <th>Hành tinh</th>
            </tr>
          </thead>
          <tbody>
            {WUXING_ORDER.map((k) => {
              const e = WUXING[k];
              return (
                <tr key={k}>
                  <td style={{ color: e.color, whiteSpace: "nowrap" }}>
                    <span className="han" style={{ fontSize: 20 }}>
                      {e.han}
                    </span>{" "}
                    {e.name}
                  </td>
                  <td>{DIRECTIONS[e.direction].name}</td>
                  <td>{e.season}</td>
                  <td>{e.colorName}</td>
                  <td>{e.organs}</td>
                  <td>{e.sense}</td>
                  <td>{e.emotion}</td>
                  <td>{e.taste}</td>
                  <td>{e.haDo.join(" · ")}</td>
                  <td>{e.planet}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="grid grid-4" style={{ marginTop: 24 }}>
        {WUXING_ORDER.map((k) => {
          const e = WUXING[k];
          return (
            <div key={k} className="card" style={{ borderColor: e.color }}>
              <div style={{ color: e.color, fontSize: 22 }}>
                <span className="han">{e.han}</span> {e.name}
              </div>
              <p style={{ margin: "8px 0" }}>{e.nature}</p>
              <div style={{ color: "var(--muted)", fontSize: 13 }}>
                Sinh {WUXING[e.generates].name} · Khắc {WUXING[e.overcomes].name}
              </div>
            </div>
          );
        })}
      </div>
    </main>
  );
};

export default NguHanhPage;
