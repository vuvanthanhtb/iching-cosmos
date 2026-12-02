import type { Metadata } from "next";
import Divination from "./Divination";

export const metadata: Metadata = { title: "Gieo Quẻ – I Ching Cosmos" };

const GieoQuePage = () => {
  return (
    <main className="page">
      <h1>Gieo Quẻ</h1>
      <p className="lead">
        Phương pháp ba đồng xu: mỗi lần gieo ba đồng, mặt ngửa tính 3, mặt sấp tính 2. Tổng 6 là Lão âm (động), 7 là
        Thiếu dương, 8 là Thiếu âm, 9 là Lão dương (động). Gieo sáu lần, từ hào Sơ lên hào Thượng. Hào động biến thành
        hào đối lập, cho ra quẻ biến.
      </p>
      <Divination />
    </main>
  );
};

export default GieoQuePage;
