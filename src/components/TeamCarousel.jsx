import React, { useCallback, useEffect, useRef, useState } from 'react';
import { animate, motion, useMotionValue, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';

// The list is rendered several times over so the track can keep travelling in
// one direction forever (… 1 2 3 4 1 2 3 4 …) without ever rewinding.
const COPIES = 5;

const SPRING = { type: 'spring', stiffness: 300, damping: 30 };

export default function TeamCarousel({ members = [], cardWidth = 320, cardHeight = 460, gap = 32, cardRadius = 16, accentColor = '#00a3da', autoplay = true, autoplayInterval = 3000 }) {
  const safeMembers = members && members.length > 0 ? members : [];
  const count = safeMembers.length;
  const step = cardWidth + gap;
  const canLoop = count > 1;

  const loopMembers = canLoop
    ? Array.from({ length: COPIES }, () => safeMembers).flat()
    : safeMembers;

  // Start in the middle copy so there is track available on both sides.
  const startIndex = canLoop ? count * 2 : 0;

  const indexRef = useRef(startIndex);
  const [index, setIndex] = useState(startIndex);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();

  // The offset is a motion value so we can re-base it by whole copies at any
  // moment (even mid-animation) without the jump ever being visible.
  const x = useMotionValue(-startIndex * step);
  const animationRef = useRef(null);

  const moveTo = useCallback(
    (targetIndex) => {
      if (!canLoop) {
        setIndex(0);
        return;
      }

      let target = targetIndex;
      let shifts = 0;

      // Keep the resting position inside the middle copy.
      while (target > count * 3 - 1) {
        target -= count;
        shifts -= 1;
      }
      while (target < count * 2) {
        target += count;
        shifts += 1;
      }

      // Stop any in-flight motion first so the shift below is exact.
      animationRef.current?.stop();

      // Shift the whole track by whole copies: same cards under the viewer,
      // so nobody sees it happen. `jump` (rather than `set`) clears the
      // measured velocity so the next spring doesn't fling the track.
      if (shifts !== 0) {
        x.jump(x.get() - shifts * count * step);
      }

      indexRef.current = target;
      setIndex(target);

      animationRef.current = animate(
        x,
        -target * step,
        reduceMotion ? { duration: 0 } : SPRING
      );
    },
    [canLoop, count, reduceMotion, step, x]
  );

  const handleNext = useCallback(() => moveTo(indexRef.current + 1), [moveTo]);
  const handlePrev = useCallback(() => moveTo(indexRef.current - 1), [moveTo]);

  useEffect(() => {
    if (!autoplay || !canLoop || paused || reduceMotion) return;
    const id = setInterval(() => moveTo(indexRef.current + 1), autoplayInterval);
    return () => clearInterval(id);
  }, [autoplay, autoplayInterval, canLoop, moveTo, paused, reduceMotion]);

  useEffect(() => () => animationRef.current?.stop(), []);

  return (
    <div
      style={{ width: '100%', height: '100%', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', background: 'transparent' }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => {
        setPaused(false);
        setHoveredIndex(null);
      }}
    >
      <button type="button" onClick={handlePrev} aria-label="Previous" style={{ width: 48, height: 48, borderRadius: 999, border: '1px solid rgba(0,0,0,0.06)', background: 'rgba(255,255,255,0.75)', boxShadow: '0 8px 24px rgba(0,0,0,0.1)', backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)', display: 'grid', placeItems: 'center', cursor: 'pointer', position: 'absolute', left: 18, top: '50%', transform: 'translateY(-50%)', zIndex: 10, transition: 'all 0.2s ease' }}>
        <svg width="21" height="21" viewBox="0 0 24 24" style={{ transform: 'rotate(180deg)' }}>
          <path d="M9 18l6-6-6-6" fill="none" stroke="#000000" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <button type="button" onClick={handleNext} aria-label="Next" style={{ width: 48, height: 48, borderRadius: 999, border: '1px solid rgba(0,0,0,0.06)', background: 'rgba(255,255,255,0.75)', boxShadow: '0 8px 24px rgba(0,0,0,0.1)', backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)', display: 'grid', placeItems: 'center', cursor: 'pointer', position: 'absolute', right: 18, top: '50%', transform: 'translateY(-50%)', zIndex: 10, transition: 'all 0.2s ease' }}>
        <svg width="21" height="21" viewBox="0 0 24 24">
          <path d="M9 18l6-6-6-6" fill="none" stroke="#000000" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      <div style={{ width: '100%', height: '100%', padding: '48px 0', boxSizing: 'border-box', overflow: 'hidden', display: 'flex', alignItems: 'center' }}>
        <motion.div style={{ x, display: 'flex', gap, paddingLeft: `calc(50% - ${cardWidth / 2}px)` }}>
          {loopMembers.map((member, idx) => {
            const isActive = idx === index;
            const isHovered = hoveredIndex === idx;
            const showDetails = isActive || isHovered;
            return (
              <motion.article
                key={idx}
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
                onClick={() => moveTo(idx)}
                animate={{ scale: showDetails ? 1.02 : 0.97, y: showDetails ? -4 : 0 }}
                transition={{ duration: 0.3 }}
                style={{
                  position: 'relative',
                  width: cardWidth,
                  height: cardHeight,
                  flex: '0 0 auto',
                  borderRadius: cardRadius,
                  overflow: 'hidden',
                  cursor: 'pointer',
                  opacity: 1,
                  boxShadow: '0px 12px 32px rgba(0, 0, 0, 0.12)',
                  background: '#ffffff',
                }}
              >
                <motion.div
                  animate={{ height: showDetails ? 'calc(56% - 10px)' : 'calc(100% - 20px)' }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  style={{ position: 'absolute', top: 10, left: 10, right: 10, overflow: 'hidden', borderRadius: Math.max(0, cardRadius - 10), zIndex: 2, backgroundColor: member.bgColor || '#222222' }}
                >
                  {member.image && (
                    <img src={member.image} alt={member.name} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center' }} />
                  )}
                </motion.div>
                <motion.div
                  animate={{ opacity: showDetails ? 1 : 0, y: showDetails ? 0 : 18 }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                  style={{ position: 'absolute', inset: '56% 0px 0px', borderRadius: `0 0 ${cardRadius}px ${cardRadius}px`, padding: '20px 22px 22px', zIndex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', background: '#ffffff' }}
                >
                  <h3 style={{ fontFamily: 'Inter, sans-serif', fontSize: 18, fontWeight: 600, margin: 0, color: '#000000' }}>{member.name}</h3>
                  <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 12, fontWeight: 500, color: 'rgba(0, 0, 0, 0.8)', marginTop: 6, marginBottom: 0, lineHeight: 1.35 }}>{member.bio}</p>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 14 }}>
                    <span style={{ fontSize: 10, fontWeight: 500, padding: '5px 8px', borderRadius: 999, background: '#F5F5F5', color: '#000000' }}>{member.tag}</span>
                    <Link to="/donate" style={{ fontSize: 11, fontWeight: 600, padding: '7px 10px', borderRadius: 999, background: accentColor, color: '#FFF', textDecoration: 'none' }}>Give Now</Link>
                  </div>
                </motion.div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
}
