import * as THREE from "three";

let taiji: THREE.CanvasTexture | null = null;
let glow: THREE.CanvasTexture | null = null;

/** Texture Thái Cực đồ vẽ bằng canvas (dùng chung cho mọi biểu tượng âm dương) */
export const getTaijiTexture = (): THREE.CanvasTexture => {
  if (taiji) return taiji;
  const size = 512;
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const g = c.getContext("2d")!;
  const cx = size / 2;
  const R = size * 0.44;
  const light = "#f5e9cc";
  const dark = "#121010";

  // nửa tối
  g.beginPath();
  g.arc(cx, cx, R, 0, Math.PI * 2);
  g.fillStyle = dark;
  g.fill();
  // nửa sáng (trái)
  g.beginPath();
  g.arc(cx, cx, R, Math.PI / 2, (Math.PI * 3) / 2);
  g.fillStyle = light;
  g.fill();
  // đầu cá sáng (trên) và tối (dưới)
  g.beginPath();
  g.arc(cx, cx - R / 2, R / 2, 0, Math.PI * 2);
  g.fillStyle = light;
  g.fill();
  g.beginPath();
  g.arc(cx, cx + R / 2, R / 2, 0, Math.PI * 2);
  g.fillStyle = dark;
  g.fill();
  // mắt cá
  g.beginPath();
  g.arc(cx, cx - R / 2, R / 7, 0, Math.PI * 2);
  g.fillStyle = dark;
  g.fill();
  g.beginPath();
  g.arc(cx, cx + R / 2, R / 7, 0, Math.PI * 2);
  g.fillStyle = light;
  g.fill();
  // viền vàng
  g.beginPath();
  g.arc(cx, cx, R + size * 0.025, 0, Math.PI * 2);
  g.lineWidth = size * 0.022;
  g.strokeStyle = "#d9b27a";
  g.stroke();
  g.beginPath();
  g.arc(cx, cx, R + size * 0.05, 0, Math.PI * 2);
  g.lineWidth = size * 0.006;
  g.strokeStyle = "rgba(232,196,138,0.7)";
  g.stroke();

  taiji = new THREE.CanvasTexture(c);
  taiji.colorSpace = THREE.SRGBColorSpace;
  taiji.anisotropy = 4;
  return taiji;
};

/** Quầng sáng toả tròn dùng cho nền và điểm sáng */
export const getGlowTexture = (): THREE.CanvasTexture => {
  if (glow) return glow;
  const size = 256;
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const g = c.getContext("2d")!;
  const grd = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grd.addColorStop(0, "rgba(255,255,255,1)");
  grd.addColorStop(0.25, "rgba(255,255,255,0.45)");
  grd.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = grd;
  g.fillRect(0, 0, size, size);
  glow = new THREE.CanvasTexture(c);
  glow.colorSpace = THREE.SRGBColorSpace;
  return glow;
};
