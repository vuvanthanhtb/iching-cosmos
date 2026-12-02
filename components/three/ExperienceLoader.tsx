"use client";

import dynamic from "next/dynamic";

const Experience = dynamic(() => import("./Experience"), {
  ssr: false,
  loading: () => (
    <div className="stage" style={{ display: "grid", placeItems: "center", color: "#a59a88" }}>
      Đang khởi tạo vũ trụ…
    </div>
  ),
});

const ExperienceLoader = () => {
  return <Experience />;
};

export default ExperienceLoader;
