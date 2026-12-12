import React, { useRef, useEffect, useState, useMemo, useCallback } from 'react';

const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
const modulo = (v, total) => ((v % total) + total) % total;

function sourceOf(value, fallback) {
  const candidate = typeof value === 'string' ? { src: value } : value;
  return candidate?.src ? candidate : fallback;
}

export default function CurvedCarousel({ items, width, height, curve = 0.4, autoplay = true, speed = 32, direction = 'Left', showCaptions = true, showNumbers = true, cardWidth = 250, cardHeight = 340, gap = 36, radius = 14, paper = '#000000', cardBorder = 'rgba(255,255,255,0.08)', captionColor = '#ffffff', captionSize = 14, captionWeight = 500, numberSize = 12, captionPadding = 14, captionFade = 0.55, momentum = 0.92 }) {
  const root = useRef(null);
  const canvas = useRef(null);
  const texture = useRef(null);
  const drawing = useRef(() => {});
  const motion = useRef({ offset: 0, velocity: 0, pointer: -1, x: 0, time: 0, resume: 0, keyboard: false });
  const [size, setSize] = useState({ width: width || 1392, height: height || 520 });
  const [ready, setReady] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [focusVisible, setFocusVisible] = useState(false);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [inView, setInView] = useState(true);
  const [pageVisible, setPageVisible] = useState(true);

  const slides = useMemo(() => {
    const input = Array.isArray(items) && items.length ? items : [];
    return input.slice(0, 30).map((slide, i) => {
      const fallback = input[i % input.length] || { title: 'Study', image: { src: '' } };
      return { title: slide?.title ?? fallback.title ?? 'Study', image: sourceOf(slide?.image, fallback.image) };
    });
  }, [items]);

  const scale = Math.min(1, Math.max(120, size.width * 0.64) / Math.max(1, cardWidth), Math.max(110, size.height - 150) / Math.max(1, cardHeight));
  const w = Math.max(80, cardWidth * scale);
  const h = Math.max(90, cardHeight * scale);
  const pitch = w + Math.max(8, gap * scale);
  const total = slides.length * pitch;
  const inset = Math.max(0, captionPadding);
  const fadeHeight = Math.max(92, inset + Math.max(showCaptions ? captionSize : 0, showNumbers ? numberSize : 0) + 38);

  const projection = useMemo(() => {
    const columns = Math.ceil(size.width);
    const rows = new Float64Array(columns * 4);
    const half = Math.max(260, size.width / 2);
    const bend = clamp(curve, -3, 3);
    const perspective = Math.max(900, size.width * 1.15);
    const lift = Math.min(bend * 120, Math.max(0, (size.height - h) / 2 + 16));
    const arc = (x) => x * (1 + bend * 0.2 * Math.pow(x / half, 2));
    for (let column = 0; column < columns; column++) {
      const x = column - size.width / 2;
      const normal = (x + 0.5) / half;
      const denom = perspective + bend * 210 * normal * normal;
      const projected = perspective / Math.max(200, denom);
      const i = column * 4;
      rows[i] = arc(x) + w / 2;
      rows[i + 1] = arc(x + 1) - arc(x);
      rows[i + 2] = size.height / 2 - lift * normal * normal - h * 0.5 * projected;
      rows[i + 3] = h * projected;
    }
    return rows;
  }, [size.width, size.height, w, h, curve]);

  drawing.current = () => {
    const surface = canvas.current;
    const atlas = texture.current;
    if (!surface || !atlas) return;
    const ctx = surface.getContext('2d');
    if (!ctx) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const pw = Math.max(1, Math.round(size.width * dpr));
    const ph = Math.max(1, Math.round(size.height * dpr));
    if (surface.width !== pw) surface.width = pw;
    if (surface.height !== ph) surface.height = ph;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, size.width, size.height);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    for (let x = 0, i = 0; i < projection.length; x++, i += 4) {
      const source = modulo(projection[i] - motion.current.offset, atlas.width);
      const span = projection[i + 1];
      const first = Math.min(span, atlas.width - source);
      const destination = first / span;
      ctx.drawImage(atlas.image, source * atlas.scale, 0, first * atlas.scale, atlas.image.height, x, projection[i + 2], destination + 0.12, projection[i + 3]);
      if (first < span) ctx.drawImage(atlas.image, 0, 0, (span - first) * atlas.scale, atlas.image.height, x + destination, projection[i + 2], 1 - destination + 0.12, projection[i + 3]);
    }
  };

  useEffect(() => {
    const host = root.current;
    if (!host) return;
    let cancelled = false;
    let repaint = 0;
    const atlas = document.createElement('canvas');
    const density = Math.min(2, 8192 / Math.max(1, total), 2048 / Math.max(1, h));
    atlas.width = Math.max(1, Math.round(total * density));
    atlas.height = Math.max(1, Math.round(h * density));
    const ctx = atlas.getContext('2d');
    if (!ctx) return;
    const paint = (images) => {
      if (cancelled) return;
      ctx.setTransform(density, 0, 0, density, 0, 0);
      ctx.clearRect(0, 0, total, h);
      slides.forEach((slide, index) => {
        const x = index * pitch;
        ctx.save();
        // rounded rect clip
        const r = clamp(radius, 0, Math.min(w, h) / 2);
        ctx.beginPath();
        ctx.moveTo(x + r, 0); ctx.lineTo(x + w - r, 0);
        ctx.quadraticCurveTo(x + w, 0, x + w, r);
        ctx.lineTo(x + w, h - r);
        ctx.quadraticCurveTo(x + w, h, x + w - r, h);
        ctx.lineTo(x + r, h);
        ctx.quadraticCurveTo(x, h, x, h - r);
        ctx.lineTo(x, r);
        ctx.quadraticCurveTo(x, 0, x + r, 0);
        ctx.closePath();
        ctx.clip();
        ctx.fillStyle = paper;
        ctx.fillRect(x, 0, w, h);
        const image = images[index];
        if (image) {
          const cover = Math.max(w / image.naturalWidth, h / image.naturalHeight);
          const cw = w / cover, ch = h / cover;
          ctx.drawImage(image, (image.naturalWidth - cw) / 2, (image.naturalHeight - ch) / 2, cw, ch, x, 0, w, h);
        }
        if (showCaptions || showNumbers) {
          const fade = ctx.createLinearGradient(0, h - fadeHeight, 0, h);
          fade.addColorStop(0, 'rgba(0,0,0,0)');
          fade.addColorStop(1, `rgba(0,0,0,${clamp(captionFade, 0, 1)})`);
          ctx.fillStyle = fade;
          ctx.fillRect(x, h - fadeHeight, w, fadeHeight);
          ctx.fillStyle = captionColor;
          ctx.textBaseline = 'alphabetic';
          const family = getComputedStyle(host).fontFamily || 'sans-serif';
          if (showCaptions) {
            ctx.font = `${captionWeight} ${captionSize}px ${family}`;
            ctx.textAlign = 'left';
            const allowance = w - inset * 2 - (showNumbers ? Math.max(25, numberSize * 2 + 8) : 0);
            let label = slide.title || 'Study';
            while (label.length > 1 && ctx.measureText(label).width > allowance) label = label.slice(0, -1);
            if (label !== (slide.title || 'Study')) label += '…';
            ctx.fillText(label, x + inset, h - inset - ctx.measureText(label).actualBoundingBoxDescent);
          }
          if (showNumbers) {
            ctx.font = `400 ${numberSize}px ${getComputedStyle(host).fontFamily || 'sans-serif'}`;
            ctx.textAlign = 'right';
            const number = String(index + 1).padStart(2, '0');
            ctx.fillText(number, x + w - inset, h - inset - ctx.measureText(number).actualBoundingBoxDescent);
          }
        }
        ctx.strokeStyle = cardBorder;
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.restore();
      });
      texture.current = { image: atlas, scale: density, width: total, height: h };
      drawing.current();
      setReady(true);
    };
    const pictures = slides.map((s) => {
      return new Promise((resolve) => {
        const img = new Image();
        img.decoding = 'async';
        img.onload = () => resolve(img.naturalWidth && img.naturalHeight ? img : null);
        img.onerror = () => resolve(null);
        img.src = s.image?.src || '';
      });
    });
    Promise.all(pictures).then((images) => {
      if (!cancelled) {
        const raf = requestAnimationFrame(() => paint(images));
        return () => cancelAnimationFrame(raf);
      }
    });
    return () => {
      cancelled = true;
      if (texture.current?.image === atlas) texture.current = null;
    };
  }, [slides, w, h, pitch, total, radius, paper, cardBorder, captionColor, captionSize, captionWeight, numberSize, showCaptions, showNumbers, inset, captionFade, fadeHeight]);

  useEffect(() => {
    const host = root.current;
    if (!host) return;
    const measure = () => {
      const width = host.clientWidth || 1392;
      const height = host.clientHeight || 520;
      setSize((old) => (old.width === width && old.height === height ? old : { width, height }));
    };
    measure();
    const resize = new ResizeObserver(measure);
    resize.observe(host);
    const intersection = new IntersectionObserver((entries) => setInView(entries[0]?.isIntersecting ?? true));
    intersection.observe(host);
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const motionPreference = () => setReduced(media.matches);
    const visibility = () => setPageVisible(!document.hidden);
    motionPreference();
    visibility();
    media.addEventListener('change', motionPreference);
    document.addEventListener('visibilitychange', visibility);
    return () => {
      resize.disconnect();
      intersection.disconnect();
      media.removeEventListener('change', motionPreference);
      document.removeEventListener('visibilitychange', visibility);
    };
  }, []);

  useEffect(() => { drawing.current(); }, [projection, ready]);

  useEffect(() => {
    if (!inView || !pageVisible || !ready) return;
    let frame = 0, last = 0;
    const tick = (now) => {
      const dt = last ? Math.min(0.04, (now - last) / 1000) : 1 / 60;
      last = now;
      const m = motion.current;
      if (m.pointer < 0) {
        const automatic = autoplay && !paused && !reduced && !m.keyboard && now > m.resume;
        const target = automatic ? clamp(speed, 0, 300) * (direction === 'Left' ? -1 : 1) : 0;
        m.velocity = reduced ? 0 : m.velocity + (target - m.velocity) * (1 - Math.pow(clamp(momentum, 0.7, 0.98), dt * 60));
        if (Math.abs(m.velocity) > 0.01) {
          m.offset = modulo(m.offset + m.velocity * dt, total);
          drawing.current();
        }
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, pageVisible, ready, paused, reduced, autoplay, speed, direction, momentum, total]);

  const press = (event) => {
    if (event.button !== 0 || !event.isPrimary) return;
    Object.assign(motion.current, { pointer: event.pointerId, x: event.clientX, time: performance.now(), velocity: 0, keyboard: false });
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragging(true);
    setFocusVisible(false);
  };
  const drag = (event) => {
    const m = motion.current;
    if (m.pointer !== event.pointerId) return;
    const now = performance.now();
    const dx = event.clientX - m.x;
    m.offset = modulo(m.offset + dx, total);
    m.velocity = clamp(0.35 * m.velocity + 0.65 * dx / (Math.max(8, now - m.time) / 1000), -2200, 2200);
    m.x = event.clientX;
    m.time = now;
    drawing.current();
  };
  const release = (event) => {
    const m = motion.current;
    if (m.pointer !== event.pointerId) return;
    if (event.type !== 'pointerup' || performance.now() - m.time > 100 || reduced) m.velocity = 0;
    m.pointer = -1;
    m.resume = performance.now() + 1100;
    setDragging(false);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
  };
  const key = (event) => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      const pitchVal = w + Math.max(8, gap * scale);
      motion.current.offset = modulo(motion.current.offset + (event.key === 'ArrowLeft' ? pitchVal : -pitchVal), total);
      motion.current.velocity = 0;
      motion.current.resume = performance.now() + 1800;
      drawing.current();
    } else if (event.key === ' ') {
      event.preventDefault();
      setPaused((v) => !v);
    }
  };

  return (
    <div
      ref={root}
      role="region"
      aria-roledescription="carousel"
      aria-label="Curved Carousel"
      tabIndex={0}
      onPointerDown={press}
      onPointerMove={drag}
      onPointerUp={release}
      onPointerCancel={release}
      onLostPointerCapture={release}
      onKeyDown={key}
      onFocus={(e) => {
        const visible = e.currentTarget.matches(':focus-visible');
        motion.current.keyboard = visible;
        if (visible) motion.current.velocity = 0;
        setFocusVisible(visible);
      }}
      onBlur={() => { motion.current.keyboard = false; setFocusVisible(false); }}
      style={{
        background: paper,
        color: captionColor,
        fontFamily: 'Inter, system-ui, sans-serif',
        fontSize: captionSize,
        fontWeight: 400,
        lineHeight: 1,
        width: '100%',
        height: height || 520,
        display: 'block',
        position: 'relative',
        boxSizing: 'border-box',
        overflow: 'hidden',
        isolation: 'isolate',
        userSelect: 'none',
        touchAction: 'pan-y',
        cursor: dragging ? 'grabbing' : 'grab',
        outline: focusVisible ? `2px solid ${captionColor}` : 'none',
        outlineOffset: -4,
        borderRadius: 0,
      }}
    >
      <canvas
        ref={canvas}
        width={1392}
        height={520}
        aria-hidden="true"
        style={{ display: 'block', position: 'relative', width: '100%', height: '100%', pointerEvents: 'none' }}
      />
      {!ready && (
        <div aria-hidden="true" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
          {Array.from({ length: Math.max(1, slides.length) }, (_, i) => {
            const slide = slides[i % slides.length];
            const x = (i * pitch) - (slides.length * pitch) / 2;
            return (
              <div key={i} style={{ position: 'absolute', left: '50%', top: '50%', width: w, height: h, marginLeft: x - w / 2, marginTop: -h / 2, borderRadius: radius, overflow: 'hidden', background: paper, border: `1px solid ${cardBorder}`, boxSizing: 'border-box' }}>
                <img src={slide?.image?.src || undefined} alt={slide?.image?.alt || slide?.title} draggable={false} decoding="async" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
              </div>
            );
          })}
        </div>
      )}
      <ul style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clipPath: 'inset(50%)', whiteSpace: 'nowrap', margin: 0, padding: 0, listStyle: 'none' }}>
        {slides.map((slide, i) => (
          <li key={i}>{slide.title}.</li>
        ))}
      </ul>
    </div>
  );
}
CurvedCarousel.defaultProps = { width: 1392, height: 520, items: [], curve: 0.4, autoplay: true, speed: 32, direction: 'Left', showCaptions: true, showNumbers: true, cardWidth: 250, cardHeight: 340, gap: 36, radius: 14, paper: '#000000', cardBorder: 'rgba(255,255,255,0.08)', captionColor: '#ffffff', captionSize: 14, captionWeight: 500, numberSize: 12, captionPadding: 14, captionFade: 0.55, momentum: 0.92 };
CurvedCarousel.displayName = 'Curved Carousel';
