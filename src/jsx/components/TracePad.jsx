import React, { useCallback, useEffect, useRef, useState } from "react";
import { tr } from "../../lib/i18n.js";

const W = 360;
const H = 200;
// A finger/mouse tracing board: a soft guide character to trace over. Nothing is scored or saved.
export default function TracePad({ text, lang = "en" }) {
  const canvas = useRef(null);
  const drawing = useRef(false);
  const last = useRef(null);
  const [strokes, setStrokes] = useState(0);

  const paintGuide = useCallback(() => {
    const ctx = canvas.current.getContext("2d");
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = "#e7e1ff";
    ctx.font = '800 170px "Baloo 2", "Noto Sans Bengali", Nunito, Arial, sans-serif';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, W / 2, H / 2 + 8);
    ctx.setLineDash([8, 10]);
    ctx.strokeStyle = "#cfc6f7";
    ctx.lineWidth = 2;
    ctx.strokeRect(6, 6, W - 12, H - 12);
    ctx.setLineDash([]);
  }, [text]);

  useEffect(() => {
    paintGuide();
    setStrokes(0);
  }, [paintGuide]);

  const point = (e) => {
    const r = canvas.current.getBoundingClientRect();
    return { x: ((e.clientX - r.left) / r.width) * W, y: ((e.clientY - r.top) / r.height) * H };
  };
  const down = (e) => {
    drawing.current = true;
    last.current = point(e);
    canvas.current.setPointerCapture?.(e.pointerId);
  };
  const move = (e) => {
    if (!drawing.current) return;
    const ctx = canvas.current.getContext("2d");
    const p = point(e);
    ctx.strokeStyle = "#7c5cff";
    ctx.lineWidth = 12;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(last.current.x, last.current.y);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
    last.current = p;
  };
  const up = () => {
    if (drawing.current) setStrokes((n) => n + 1);
    drawing.current = false;
  };
  return (
    <div className="trace-pad">
      <canvas
        ref={canvas}
        width={W}
        height={H}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        role="img"
        aria-label={`Tracing board for ${text}`}
      />
      <div className="trace-actions">
        <span role="status">
          {strokes >= 2 ? tr(lang, "traceNice") : tr(lang, "traceHint")}
        </span>
        <button
          className="button secondary"
          onClick={() => {
            paintGuide();
            setStrokes(0);
          }}
        >
          {tr(lang, "again")}
        </button>
      </div>
    </div>
  );
}
