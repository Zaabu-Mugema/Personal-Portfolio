import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

export function mount(canvas: HTMLCanvasElement, focusTerminal: () => void) {
  const gl = canvas.getContext("webgl2", { alpha: true, antialias: true });
  const renderer = gl
    ? new T.WebGLRenderer({
        context: gl,
        canvas,
        alpha: true,
        antialias: true,
      })
    : null;
  renderer?.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  const scene = new T.Scene(),
    camera = new T.OrthographicCamera(-3, 3, 3, -3, 0.1, 50);
  camera.position.set(0, 0, 12);
  const rig = new T.Group();
  scene.add(rig, new T.HemisphereLight(0xe8fff5, 0x277556, 1.65));
  function light(
    color: number,
    intensity: number,
    x: number,
    y: number,
    z: number,
  ) {
    const l = new T.DirectionalLight(color, intensity);
    l.position.set(x, y, z);
    scene.add(l);
  }
  light(0xedfff7, 2, -4, 6, 4);
  light(0x12ff94, 5, 5, 2, -2);
  light(0x50ffc1, 4, -3, 1, -4);
  const shell = 0x384840,
    dark = 0x050e09,
    lightKey = 0x7dd5a4;
  const materials = new Map<number, T.MeshStandardMaterial>();
  function box(
    w: number,
    h: number,
    d: number,
    x: number,
    y: number,
    z: number,
    color: number,
    r = 0.035,
  ) {
    if (!materials.has(color))
      materials.set(
        color,
        new T.MeshStandardMaterial({
          color,
          roughness: 0.36,
          emissive: color === 0x48ff9e ? 0x16c854 : 0,
        }),
      );
    const m = new T.Mesh<T.BufferGeometry, T.Material>(
      new RoundedBoxGeometry(w, h, d, 3, r),
      materials.get(color),
    );
    m.position.set(x, y, z);
    m.userData = { w, h, d, r, color };
    rig.add(m);
    return m;
  }
  // CRT housing, inset bezel and disk drive
  box(3.05, 2.97, 2.3, 0, 0.36, -0.44, shell, 0.22);
  box(2.84, 0.33, 2.07, 0, -1.16, -0.48, 0x17211f, 0.11);
  box(2.7, 2.01, 0.18, 0, 0.61, 0.692, 0x507361, 0.09);
  box(2.55, 1.89, 0.2, 0, 0.61, 0.728, 0x0b1813, 0.1);
  box(1.14, 0.105, 0.08, 0.63, -0.72, 0.7, dark);
  box(0.94, 0.046, 0.04, 0.63, -0.72, 0.746, 0x011008);
  box(0.21, 0.16, 0.065, -1.13, -0.72, 0.71, 0x09140f);
  box(0.114, 0.065, 0.068, -1.13, -0.72, 0.72, 0x48ff9e);
  for (const side of [-1, 1])
    for (let i = 0; i < 10; i++)
      box(
        0.035,
        0.57,
        0.054,
        side * 1.52,
        -0.55,
        -1.22 + i * 0.133,
        dark,
        0.015,
      );
  for (let i = 0; i < 14; i++)
    box(0.06, 0.025, 0.7, -0.91 + i * 0.14, 1.845, -0.76, 0x0b1511, 0.01);
  // Illuminated trim along the base
  box(2.65, 0.027, 1.98, 0, -1.265, -0.4, 0x48ff9e, 0.01);
  // Floating keyboard and two-button mouse
  box(2.85, 0.19, 1.05, -0.18, -1.48, 1.59, shell, 0.085);
  box(2.67, 0.05, 0.91, -0.18, -1.38, 1.59, dark);
  for (let row = 0; row < 4; row++)
    for (let i = 0; i < 12; i++) {
      if (row === 3 && i > 2 && i < 9) continue;
      box(
        0.192,
        0.126,
        0.184,
        -1.39 + i * 0.22,
        -1.314,
        1.26 + row * 0.22,
        (!row && !i) || (row === 2 && i === 11)
          ? 0x48ff9e
          : i === 0 || i === 11
            ? 0x23a76c
            : lightKey,
      );
    }
  box(1.288, 0.126, 0.184, -0.18, -1.314, 1.92, lightKey);
  box(0.51, 0.27, 0.83, 1.74, -1.45, 1.42, shell, 0.134);
  box(0.035, 0.028, 0.23, 1.74, -1.317, 1.22, 0x48ff9e);
  const display = document.createElement("canvas");
  display.width = 512;
  display.height = 376;
  const ctx = display.getContext("2d")!;
  const texture = new T.CanvasTexture(display);
  texture.colorSpace = T.SRGBColorSpace;
  const screen = box(2.39, 1.74, 0.14, 0, 0.61, 0.818, 0x011008, 0.07);
  const glass = new T.MeshBasicMaterial({ map: texture });
  screen.material = glass;
  function draw(mode: number, blink: boolean) {
    const gradient = ctx.createRadialGradient(256, 175, 10, 256, 175, 310);
    gradient.addColorStop(0, "#004627");
    gradient.addColorStop(1, "#000b05");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 512, 376);
    ctx.fillStyle = ctx.shadowColor = mode === 3 ? "#bcff83" : "#63ffab";
    ctx.shadowBlur = 17;
    if (mode === 0) {
      for (const x of [163, 321])
        ctx.fillRect(x, blink ? 166 : 103, 28, blink ? 10 : 76);
      for (let i = 0; i < 8; i++)
        ctx.fillRect(
          176 + 20 * i,
          210 + [0, 1, 2, 2, 2, 2, 1, 0][i] * 17,
          20,
          19,
        );
    } else if (mode === 1) {
      ctx.shadowBlur = 9;
      ctx.textAlign = "left";
      ctx.font = "bold 44px monospace";
      ctx.fillText(canvas.dataset.reply || "zk@portfolio", 38, 90, 440);
      ctx.fillStyle = "#b2e6ca";
      ctx.font = "35px monospace";
      ctx.fillText(
        canvas.dataset.typing === "true" ? "Enter to run" : "Click to type",
        38,
        177,
      );
      ctx.fillStyle = "#63ffab";
      ctx.font = "bold 51px monospace";
      const typed = canvas.dataset.command ?? "";
      ctx.fillText("> " + typed.slice(-11) + (blink ? "" : "_"), 38, 282, 443);
    } else if (mode === 2) {
      ctx.font = "bold 145px monospace";
      ctx.textAlign = "center";
      ctx.fillText("</>", 256, 232);
    } else {
      [
        "01100110",
        "11111111",
        "11111111",
        "01111110",
        "00111100",
        "00011000",
      ].forEach((line, y) =>
        [...line].forEach((bit, x) => {
          if (+bit) ctx.fillRect(144 + x * 28, 104 + y * 28, 28, 28);
        }),
      );
    }
    ctx.shadowBlur = 0;
    ctx.fillStyle = "#00150b55";
    for (let y = 0; y < 376; y += 6) ctx.fillRect(0, y, 512, 2);
    texture.needsUpdate = true;
  }
  let yaw = -0.53,
    pitch = 0.29,
    startX = 0,
    startY = 0,
    origin = 0,
    vertical = 0,
    drag = false;
  canvas.onpointerdown = (e) => {
    canvas.setPointerCapture(e.pointerId);
    startX = e.clientX;
    startY = e.clientY;
    origin = yaw;
    vertical = pitch;
    drag = true;
  };
  canvas.onpointermove = (e) => {
    if (!drag) return;
    yaw = origin + (e.clientX - startX) * 0.012;
    pitch = T.MathUtils.clamp(
      vertical + (e.clientY - startY) * 0.008,
      -0.65,
      0.9,
    );
  };
  canvas.onpointerup = (e) => {
    if (drag && Math.hypot(e.clientX - startX, e.clientY - startY) < 6)
      focusTerminal();
    drag = false;
  };
  canvas.onpointercancel = () => (drag = false);
  canvas.onkeydown = (e) => {
    if (e.key.startsWith("Arrow")) e.preventDefault();
    if (e.key === "ArrowLeft") yaw -= 0.22;
    if (e.key === "ArrowRight") yaw += 0.22;
    if (e.key === "ArrowUp") pitch = Math.min(0.9, pitch + 0.1);
    if (e.key === "ArrowDown") pitch = Math.max(-0.65, pitch - 0.1);
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      focusTerminal();
    }
  };
  const resize = new ResizeObserver(() => {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    if (renderer) renderer.setSize(w, h, false);
    else {
      canvas.width = w * Math.min(1.5, devicePixelRatio);
      canvas.height = h * Math.min(1.5, devicePixelRatio);
    }
    camera.right = 2.88 * Math.max(1, w / h);
    camera.left = -camera.right;
    camera.top = 2.88 * Math.max(1, h / w);
    camera.bottom = -camera.top;
    camera.updateProjectionMatrix();
  });
  resize.observe(canvas);
  const software = renderer ? null : makePainter(canvas, rig, screen, display);
  let painted = 0;
  let previous = "",
    last = "",
    frame = 0,
    visible = true;
  function render(t: number) {
    if (!visible) return;
    const animate = canvas.dataset.motion === "true",
      mode = Number(canvas.dataset.mode);
    const blink = animate && t % 4600 < 145;
    const typing = canvas.dataset.typing === "true";
    const key = JSON.stringify([
      mode,
      blink,
      typing,
      canvas.dataset.command,
      canvas.dataset.reply,
    ]);
    if (last !== key) {
      draw(mode, blink);
      last = key;
    }
    rig.rotation.set(
      pitch,
      yaw + (animate && !drag ? 0.065 * Math.sin(t * 0.00068) : 0),
      -0.065,
    );
    rig.position.set(0.1, animate ? 0.09 * Math.sin(t * 0.0014) : 0, 0);
    if (typing) {
      rig.rotation.set(0.09, -0.09, 0);
      rig.position.set(0, -0.1, 0);
    }
    rig.scale.setScalar(typing ? 1.24 : 1);
    const state = [key, pitch, yaw, canvas.width, canvas.height].join(",");
    if (animate || state !== previous) {
      if (renderer) renderer.render(scene, camera);
      else if (!animate || t - painted > 32) {
        software?.();
        painted = t;
      }
    }
    previous = animate ? "" : state;
    frame = requestAnimationFrame(render);
  }
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    cancelAnimationFrame(frame);
    if (visible) frame = requestAnimationFrame(render);
  });
  observer.observe(canvas);
  return () => {
    observer.disconnect();
    resize.disconnect();
    cancelAnimationFrame(frame);
    rig.children.forEach((m) => (m as T.Mesh).geometry.dispose());
    materials.forEach((m) => m.dispose());
    glass.dispose();
    texture.dispose();
    renderer?.dispose();
  };
}

// Project the same rig onto a 2D canvas on devices without WebGL.
// Every box has six local planes. Cull rear faces, then draw back to front.
function makePainter(
  canvas: HTMLCanvasElement,
  rig: T.Group,
  screen: T.Mesh,
  display: HTMLCanvasElement,
) {
  const ctx = canvas.getContext("2d")!;
  const axes = [
    new T.Vector3(1, 0, 0),
    new T.Vector3(0, 1, 0),
    new T.Vector3(0, 0, 1),
  ];
  const faces = rig.children.flatMap((m) => {
    const { w, h, d, r, color } = m.userData;
    const sizes = [w, h, d];
    // Sort attached details with their housing so the surface cannot hide them.
    const { x, y, z } = m.position;
    const anchor =
      y < -1.3
        ? new T.Vector3(x > 1.5 ? 1.74 : -0.18, -1.48, 1.59)
        : new T.Vector3(0, 0.36, -0.44);
    const offset = m.position.clone().sub(anchor);
    if (y < -1.3) offset.set(0, offset.y, 0);
    else if (Math.abs(x) > 1.5) offset.set(x, 0, 0);
    else if (y > 1.8 || y < -1) offset.set(0, offset.y, 0);
    else offset.set(0, 0, offset.z);
    const layer = anchor.addScaledVector(offset, 0.4);
    return [0, 1, 2].flatMap((axis) =>
      [-1, 1].map((sign) => {
        const normal = axes[axis].clone().multiplyScalar(sign);
        const right = axes[axis === 0 ? 2 : 0]
          .clone()
          .multiplyScalar(axis === 0 ? -sign : sign);
        const up = axes[axis === 1 ? 2 : 1]
          .clone()
          .multiplyScalar(axis === 1 ? -1 : 1);
        const center = m.position
          .clone()
          .addScaledVector(normal, sizes[axis] / 2);
        return {
          layer,
          normal,
          center,
          right,
          up,
          width: axis === 0 ? d : w,
          height: axis === 1 ? d : h,
          r,
          color,
          glass: m === screen && axis === 2 && sign === 1,
        };
      }),
    );
  });
  return () => {
    const k = (Math.min(canvas.width, canvas.height) * rig.scale.x) / 5.76;
    const x = canvas.width / 2 + rig.position.x * k,
      y = canvas.height / 2 - rig.position.y * k;
    ctx.resetTransform();
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const rotate = (p: T.Vector3) => p.clone().applyQuaternion(rig.quaternion);
    const visible = faces
      .flatMap((face) => {
        const n = rotate(face.normal);
        return n.z > 0.001
          ? [{ face, n, c: rotate(face.center), depth: rotate(face.layer).z }]
          : [];
      })
      .sort((a, b) => a.depth - b.depth || a.c.z - b.c.z);
    for (const { face: f, n, c } of visible) {
      const u = rotate(f.right),
        v = rotate(f.up);
      ctx.setTransform(
        k * u.x,
        -k * u.y,
        -k * v.x,
        k * v.y,
        x + k * c.x,
        y - k * c.y,
      );
      const w = f.width,
        h = f.height;
      ctx.beginPath();
      ctx.roundRect(-w / 2, -h / 2, w, h, Math.min(f.r * 0.6, w / 3, h / 3));
      if (f.glass) {
        ctx.save();
        ctx.clip();
        ctx.drawImage(display, -w / 2, -h / 2, w, h);
        ctx.restore();
      } else {
        const light =
          0.6 + 0.95 * Math.max(0, n.y * 0.9 + n.z * 0.4 - n.x * 0.45);
        const color = new T.Color(f.color).multiplyScalar(light);
        color.g *= 1 + Math.max(0, n.x) * 1.4;
        ctx.fillStyle = color.getStyle();
        ctx.fill();
        if (w > 0.3 && h > 0.18) {
          ctx.lineWidth = 0.012;
          ctx.strokeStyle = "#95ffce44";
          ctx.stroke();
        }
      }
    }
  };
}
