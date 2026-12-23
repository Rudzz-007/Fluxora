import React, { useRef, useEffect, useState } from "react";
import * as T from "three";
// A software rasterizer keeps the turntable functional without a GPU.
export default function Viewer() {
  const canvas = useRef(),
    paused = useRef(false),
    [moving, play] = useState(true);
  useEffect(() => {
    const el = canvas.current,
      ctx = el.getContext("2d");
    const group = new T.Group(),
      all = [];
    function mesh(geometry, x, y, z, rotation, color, scale = [1, 1, 1]) {
      const object = new T.Mesh(geometry);
      object.position.set(x, y, z);
      object.rotation.set(...rotation);
      object.scale.set(...scale);
      group.add(object);
      const g = geometry.index ? geometry.toNonIndexed() : geometry;
      const faces = [];
      for (let i = 0; i < g.attributes.position.count; i += 3)
        faces.push(
          [0, 1, 2].map((j) =>
            new T.Vector3().fromBufferAttribute(g.attributes.position, i + j),
          ),
        );
      all.push({ object, faces, color });
    }
    const silver = [176, 176, 190],
      black = [30, 28, 37];
    mesh(
      new T.TorusGeometry(1.32, 0.126, 12, 48, Math.PI),
      0,
      0.02,
      0,
      [0, 0, 0],
      silver,
      [1, 1.08, 2.25],
    );
    mesh(
      new T.TorusGeometry(1.23, 0.112, 12, 48, Math.PI),
      0,
      0.02,
      0,
      [0, 0, 0],
      black,
      [1, 1.07, 2.35],
    );
    for (let d of [-1, 1]) {
      mesh(
        new T.CylinderGeometry(0.09, 0.085, 0.64, 18),
        d * 1.32,
        -0.24,
        0,
        [0, 0, 0],
        silver,
        [1, 1, 2.7],
      );
      for (let [offset, r, width, c] of [
        [1.26, 0.66, 0.24, silver],
        [1.4, 0.57, 0.075, black],
        [1.448, 0.54, 0.053, silver],
        [1.48, 0.42, 0.022, [156, 156, 173]],
        [1.1, 0.62, 0.18, black],
        [0.91, 0.51, 0.14, [12, 10, 20]],
      ])
        mesh(
          new T.CylinderGeometry(r, r, width, 40),
          d * offset,
          -0.71,
          0,
          [0, 0, Math.PI / 2],
          c,
          [1.15, 1, 1],
        );
      mesh(
        new T.TorusGeometry(0.49, 0.175, 14, 40),
        d * 0.89,
        -0.71,
        0,
        [0, Math.PI / 2, 0],
        black,
        [1, 1.16, 1],
      );
    }
    let yaw = 0.68,
      pitch = 0.2,
      down = null,
      id,
      last = 0;
    el.onpointerdown = (e) => {
      down = [e.clientX, e.clientY];
      el.setPointerCapture(e.pointerId);
    };
    el.onpointermove = (e) => {
      if (!down) return;
      yaw += (e.clientX - down[0]) * 0.013;
      pitch = Math.max(
        -1.4,
        Math.min(1.4, pitch + (e.clientY - down[1]) * 0.012),
      );
      down = [e.clientX, e.clientY];
    };
    el.onpointerup = el.onpointercancel = () => (down = null);
    function draw(t) {
      id = requestAnimationFrame(draw);
      if (t - last < 40) return;
      last = t;
      if (!down && !paused.current) yaw += 0.014;
      group.rotation.set(pitch, yaw, -0.16);
      group.updateMatrixWorld();
      const tris = [];
      for (let { object, faces, color } of all)
        for (let f of faces) {
          let [a, b, c] = f.map((v) =>
              v.clone().applyMatrix4(object.matrixWorld),
            ),
            n = new T.Vector3()
              .crossVectors(b.clone().sub(a), c.clone().sub(a))
              .normalize();
          if (n.z <= 0) continue;
          const light = 0.54 + 0.42 * n.y + 0.19 * n.z - 0.18 * n.x,
            shine =
              Math.pow(Math.max(0, 0.45 * n.x + 0.58 * n.y + 0.678 * n.z), 18) *
              95;
          tris.push([
            a.z + b.z + c.z,
            a,
            b,
            c,
            "rgb(" +
              color.map((v) => Math.round(v * light + shine)).join(",") +
              ")",
          ]);
        }
      ctx.clearRect(0, 0, 800, 640);
      ctx.lineWidth = 1.15;
      for (let [, a, b, c, fill] of tris.sort((a, b) => a[0] - b[0])) {
        ctx.beginPath();
        ctx.moveTo(400 + 155 * a.x, 320 - 155 * a.y);
        ctx.lineTo(400 + 155 * b.x, 320 - 155 * b.y);
        ctx.lineTo(400 + 155 * c.x, 320 - 155 * c.y);
        ctx.closePath();
        ctx.fillStyle = ctx.strokeStyle = fill;
        ctx.fill();
        ctx.stroke();
      }
    }
    id = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(id);
  }, []);
  return (
    <div className="viewer">
      <canvas width="800" height="640" ref={canvas} />
      <p>Drag to rotate the Sonic Pro concept model.</p>
      <button
        className="outlined"
        onClick={() => {
          paused.current = moving;
          play(!moving);
        }}
      >
        {moving ? "Pause" : "Resume"} rotation
      </button>
    </div>
  );
}
