"use client";

import { Suspense, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { Bloom, EffectComposer, Vignette } from "@react-three/postprocessing";

import Scene from "./Scene";
import InfoPanel from "./InfoPanel";
import { DEFAULT_LAYERS, LAYER_LABELS, type Layers, type Selection } from "./types";

const Experience = () => {
  const [layers, setLayers] = useState<Layers>(DEFAULT_LAYERS);
  const [selection, setSelection] = useState<Selection>(null);
  const [autoRotate, setAutoRotate] = useState(true);

  const toggle = (k: keyof Layers) => setLayers((l) => ({ ...l, [k]: !l[k] }));
  const setAll = (v: boolean) =>
    setLayers(Object.fromEntries(Object.keys(DEFAULT_LAYERS).map((k) => [k, v])) as unknown as Layers);

  return (
    <div className="stage">
      <Canvas camera={{ position: [0, 9, 16.5], fov: 45, near: 0.1, far: 200 }} dpr={[1, 2]} gl={{ antialias: true }}>
        <Suspense fallback={null}>
          <Scene layers={layers} selection={selection} onSelect={setSelection} />
          <EffectComposer>
            <Bloom mipmapBlur intensity={0.6} luminanceThreshold={1.0} luminanceSmoothing={0.2} />
            <Vignette eskil={false} offset={0.25} darkness={0.75} />
          </EffectComposer>
        </Suspense>
        <OrbitControls
          target={[0, 0, 0]}
          enableDamping
          dampingFactor={0.08}
          autoRotate={autoRotate}
          autoRotateSpeed={0.35}
          minDistance={5}
          maxDistance={28}
          enablePan={false}
        />
      </Canvas>

      <div className="overlay title-block">
        <h1>Chiếu Toàn Ảnh</h1>
        <hr />
      </div>

      <div className="overlay side-legend">
        <div className="group">
          <span>Toàn tức</span>
          <span>Tương sinh</span>
          <span>Cân bằng</span>
        </div>
        <div style={{ height: 120 }} />
        <div className="group low">
          <span>Phân mảnh</span>
          <span>Tương hại</span>
          <span>Đối lập</span>
        </div>
      </div>

      <div className="overlay layer-panel" style={{ top: 70 }}>
        <h3>Các tầng</h3>
        {(Object.keys(LAYER_LABELS) as (keyof Layers)[]).map((k) => (
          <label key={k}>
            <input type="checkbox" checked={layers[k]} onChange={() => toggle(k)} />
            {LAYER_LABELS[k]}
          </label>
        ))}
        <label style={{ marginTop: 6 }}>
          <input type="checkbox" checked={autoRotate} onChange={() => setAutoRotate((v) => !v)} />
          Tự xoay
        </label>
        <div className="row">
          <button className="btn" onClick={() => setAll(true)}>
            Hiện tất cả
          </button>
          <button className="btn" onClick={() => setAll(false)}>
            Ẩn tất cả
          </button>
        </div>
      </div>

      <InfoPanel selection={selection} onClose={() => setSelection(null)} />

      {!selection && (
        <div className="overlay hint">
          Kéo để xoay · Cuộn để phóng to · Nhấp vào quẻ, hành, tiết khí để xem chi tiết
        </div>
      )}
    </div>
  );
};

export default Experience;
