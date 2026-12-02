import React, { useState, useEffect, useRef, useCallback } from "react";
import { cn } from "../../lib/utils";

export interface CroupierItem {
  id: string | number;
  image: string;
  title?: string;
  text?: string;
}

export interface CroupierCarouselProps {
  items: CroupierItem[];
  cardWidth?: number;
  autoplay?: boolean;
  interval?: number;
  className?: string;
}

const FAN_DEPTH = 2;
const ASPECT = 1.3;
const ARROW = 44;
const EASE = "cubic-bezier(.72,0,.18,1)";
const SHADOW = "0 22px 44px -22px rgba(0,0,0,0.5), 0 6px 14px -8px rgba(0,0,0,0.22)";
const FAN = [
  { x: 0, y: 0, z: 40, r: 0, ry: 0, s: 1, shade: 0, o: 1 },
  { x: 0.74, y: 0.06, z: -70, r: 1, ry: 14, s: 0.84, shade: 0.1, o: 1 },
  { x: 1.26, y: 0.2, z: -170, r: 2.1, ry: 24, s: 0.7, shade: 0.24, o: 1 },
  { x: 1.6, y: 0.36, z: -260, r: 3, ry: 30, s: 0.58, shade: 0.4, o: 0 },
];

function signedOffset(i: number, cur: number, n: number) {
  let d = ((i - cur) % n + n) % n;
  if (d > n / 2) d -= n;
  return d;
}

function pose(d: number, cardW: number, tilt: number) {
  const side = d > 0 ? 1 : d < 0 ? -1 : 0;
  const k = Math.min(Math.abs(d), FAN_DEPTH + 1);
  const f = FAN[k];
  return {
    x: side * f.x * cardW,
    y: f.y * cardW,
    z: f.z,
    rz: side * f.r * tilt,
    ry: side * f.ry,
    s: f.s,
    o: f.o,
    shade: f.shade,
  };
}

function poseTransform(p: any) {
  return `translate3d(${p.x}px, ${p.y}px, ${p.z}px) rotateZ(${p.rz}deg) rotateY(${p.ry}deg) scale(${p.s})`;
}

export function CroupierCarousel({
  items,
  cardWidth = 260,
  autoplay = true,
  interval = 3.2,
  className,
}: CroupierCarouselProps) {
  const n = items.length;
  const cardH = Math.round(cardWidth * ASPECT);
  const [rawCur, setCur] = useState(0);
  const cur = n ? rawCur % n : 0;
  const [hover, setHover] = useState(false);
  const visible = true;
  const reduced = false;
  const duration = Math.max(0.2, 0.9) * 1000;

  const step = useCallback(
    (dir: number) => {
      if (n < 2) return;
      setCur((c) => ((c % n) + dir + n) % n);
    },
    [n]
  );

  useEffect(() => {
    if (!autoplay || !visible || hover || reduced || n < 2) return;
    const t = setTimeout(() => step(1), Math.max(0.8, interval) * 1000);
    return () => clearTimeout(t);
  }, [autoplay, interval, visible, hover, reduced, n, cur, step]);

  const active = items[cur];
  const ds = items.map((_, i) => signedOffset(i, cur, n));

  return (
    <div
      className={cn("w-full flex flex-col items-center justify-center gap-6", className)}
      style={{ overflow: "visible" }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <div
        style={{
          position: "relative",
          width: "100%",
          height: cardH + 24,
          perspective: 1700,
          touchAction: "pan-y",
          userSelect: "none",
        }}
      >
        <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d" }}>
          {items.map((c, i) => {
            const d = ds[i];
            const pz = pose(d, cardWidth, 5);
            const src = c.image;
            return (
              <div
                key={c.id}
                onClick={() => {
                  setCur(i);
                }}
                aria-hidden={d !== 0}
                style={{
                  position: "absolute",
                  left: `calc(50% - ${cardWidth / 2}px)`,
                  top: `calc(50% - ${cardH / 2}px)`,
                  width: cardWidth,
                  height: cardH,
                  transformStyle: "preserve-3d",
                  transform: poseTransform(pz),
                  opacity: pz.o,
                  transition: `transform ${duration}ms ${EASE}, opacity ${duration * 0.6}ms ease`,
                  cursor: d === 0 ? "default" : "pointer",
                  pointerEvents: pz.o ? "auto" : "none",
                  borderRadius: 24,
                  overflow: "hidden",
                  background: "#e6e4df",
                  boxShadow: SHADOW,
                }}
              >
                {src && (
                  <img
                    src={src}
                    alt={c.title || ""}
                    draggable={false}
                    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                  />
                )}
                {d === 0 && (
                  <div
                    style={{
                      position: "absolute",
                      left: 0,
                      right: 0,
                      bottom: 0,
                      padding: 16,
                      background: "#00a3da",
                      color: "#fff",
                      pointerEvents: "none",
                    }}
                  >
                    {c.text && (
                      <div
                        style={{
                          fontSize: 13,
                          lineHeight: 1.5,
                          fontWeight: 500,
                          textShadow: "0 1px 2px rgba(0, 51, 82, 0.35)",
                        }}
                      >
                        {c.text}
                      </div>
                    )}
                  </div>
                )}
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: "#000",
                    opacity: pz.shade,
                    transition: `opacity ${duration}ms ${EASE}`,
                    pointerEvents: "none",
                  }}
                />
              </div>
            );
          })}
        </div>
      </div>

      <div />
    </div>
  );
}