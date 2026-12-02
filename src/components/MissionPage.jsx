import { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { missions, KEY_TO_SLUG } from '../data/missions';
import MissionDonate from './MissionDonate';
import BankDetails from './BankDetails';
import { MISSION_TESTIMONIALS } from '../data/missionPages';

gsap.registerPlugin(ScrollTrigger);

/**
 * Shared layout for every "What We Do" mission page.
 *
 * All styling is scoped under .mp-page and uses the mp- prefix so it never
 * collides with the global stylesheet or the donation / bank-details widgets.
 */

const STYLES = `
.mp-page {
  --mp-navy: #082B5C;
  --mp-blue: #046FB1;
  --mp-cyan: #009BD4;
  --mp-ink: #12233a;
  --mp-muted: #5b6b7d;
  --mp-line: #e3eff8;
  --mp-soft: #f4f9fd;
  --mp-gold: #D4AF37;
  background: #ffffff;
  color: var(--mp-ink);
  font-family: 'Open Sans', sans-serif;
  overflow-x: clip;
}
.mp-page p {
  text-align: left;
  text-justify: auto;
  hyphens: none;
  -webkit-hyphens: none;
  margin: 0;
}
.mp-shell {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
  box-sizing: border-box;
}

/* ---------- Title strip (original animated bar) ---------- */
.mp-tax-strip {
  width: 100%;
  height: 70px;
  display: flex;
  justify-content: center;
  align-items: center;
  text-align: center;
  background: linear-gradient(to right, #009BD4 0%, #0285C3 25%, #046FB1 50%, #074D97 75%, #083D8B 100%);
  color: #fff;
  margin: 10px 0;
  padding: 10px;
  position: relative;
  overflow: hidden;
  transition: 0.4s ease;
}
.mp-tax-strip h1 {
  font-family: 'Montserrat', sans-serif;
  font-size: 28px;
  font-weight: 700;
  line-height: 1.2;
  color: #fff;
  margin: 0;
  position: relative;
  z-index: 2;
}
.mp-tax-strip::before {
  content: '';
  position: absolute;
  width: 200%;
  height: 200%;
  background: radial-gradient(circle, rgba(255, 255, 255, 0.15), transparent);
  top: -50%;
  left: -50%;
  animation: mpTaxShine 6s linear infinite;
}
.mp-tax-strip:hover {
  transform: translateY(-5px) scale(1.01);
  box-shadow: 0 25px 60px rgba(0, 163, 218, 0.35);
}
@keyframes mpTaxShine {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

/* ---------- Hero ---------- */
.mp-hero {
  position: relative;
  overflow: hidden;
  background: linear-gradient(180deg, #f2faff 0%, #ffffff 82%);
}
.mp-hero::before {
  content: '';
  position: absolute;
  width: 560px;
  height: 560px;
  top: -280px;
  right: -140px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(0, 162, 217, 0.14), transparent 68%);
  pointer-events: none;
}
.mp-hero::after {
  content: '';
  position: absolute;
  width: 440px;
  height: 440px;
  bottom: -260px;
  left: -180px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(4, 111, 177, 0.08), transparent 70%);
  pointer-events: none;
}
.mp-hero-grid {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: minmax(0, 1.06fr) minmax(0, 0.94fr);
  align-items: center;
  gap: 54px;
  padding-top: 56px;
  padding-bottom: 98px;
}
.mp-hero-copy { min-width: 0; }
.mp-kicker {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: #e6f6fd;
  border: 1px solid #c4e8f8;
  color: #046FB1;
  padding: 7px 14px;
  border-radius: 999px;
  font-family: 'Montserrat', sans-serif;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1.1px;
  text-transform: uppercase;
  line-height: 1;
}
.mp-kicker::before {
  content: '';
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--mp-cyan);
  flex-shrink: 0;
}
.mp-hero-title {
  font-family: 'Montserrat', sans-serif;
  font-size: clamp(31px, 4.3vw, 50px);
  font-weight: 800;
  line-height: 1.12;
  letter-spacing: -0.9px;
  color: #0a2440;
  margin: 18px 0 16px;
}
.mp-hero-title .hl { color: var(--mp-cyan); }
.mp-hero-text {
  max-width: 560px;
  font-size: 16px;
  line-height: 1.8;
  color: #4d6075;
  margin: 0 0 26px;
}
.mp-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
}
.mp-action {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  padding: 14px 26px;
  border-radius: 999px;
  border: 1.5px solid transparent;
  font-family: 'Montserrat', sans-serif;
  font-size: 13.5px;
  font-weight: 700;
  line-height: 1;
  text-decoration: none;
  transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease, background 0.2s ease;
}
.mp-action i { font-size: 12px; transition: transform 0.2s ease; }
.mp-action:hover i { transform: translateX(2px); }
.mp-action--primary {
  background: linear-gradient(135deg, #009BD4, #046FB1);
  color: #ffffff;
  box-shadow: 0 14px 30px rgba(0, 155, 212, 0.28);
}
.mp-action--primary:hover { transform: translateY(-2px); box-shadow: 0 18px 36px rgba(0, 155, 212, 0.34); }
.mp-action--ghost {
  background: #ffffff;
  border-color: #cfe4f2;
  color: #0a3a7a;
}
.mp-action--ghost:hover { border-color: var(--mp-cyan); color: #007dab; transform: translateY(-2px); }
.mp-action:focus-visible, .mp-page a:focus-visible {
  outline: 3px solid #8fd8f4;
  outline-offset: 3px;
  border-radius: 999px;
}
.mp-trust {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  margin: 24px 0 0;
  padding: 0;
  list-style: none;
}
.mp-trust li {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12.5px;
  font-weight: 600;
  color: #5b6b7d;
}
.mp-trust i { color: var(--mp-cyan); font-size: 13px; }

.mp-hero-media { position: relative; min-width: 0; }
.mp-hero-frame {
  position: relative;
  aspect-ratio: 4 / 3.35;
  border-radius: 26px;
  overflow: hidden;
  background: #dbeef9;
  box-shadow: 0 30px 60px rgba(9, 45, 84, 0.18);
}
.mp-hero-frame::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.28);
  pointer-events: none;
}
.mp-hero-frame img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.8s ease;
}
.mp-hero-frame:hover img { transform: scale(1.035); }
.mp-float {
  position: absolute;
  z-index: 2;
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 142px;
  padding: 13px 18px;
  background: #ffffff;
  border: 1px solid #e4f1f9;
  border-radius: 16px;
  box-shadow: 0 18px 40px rgba(9, 45, 84, 0.16);
}
.mp-float strong {
  font-family: 'Montserrat', sans-serif;
  font-size: 23px;
  font-weight: 800;
  line-height: 1.1;
  color: var(--mp-blue);
  white-space: nowrap;
}
.mp-float span { font-size: 11.5px; color: #5b6b7d; white-space: nowrap; }
.mp-float--a { top: 24px; right: -16px; }
.mp-float--b { bottom: 24px; left: -16px; }

/* ---------- Stats band ---------- */
.mp-stats { position: relative; z-index: 2; margin-top: -52px; }
.mp-stats-card {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  background: #ffffff;
  border: 1px solid var(--mp-line);
  border-radius: 22px;
  box-shadow: 0 24px 50px rgba(9, 45, 84, 0.1);
  overflow: hidden;
}
.mp-stat {
  padding: 24px 18px;
  text-align: center;
  border-left: 1px solid #edf5fb;
}
.mp-stat:first-child { border-left: none; }
.mp-stat strong {
  display: block;
  font-family: 'Montserrat', sans-serif;
  font-size: clamp(22px, 2.5vw, 32px);
  font-weight: 800;
  line-height: 1.1;
  color: #0a3a7a;
  letter-spacing: -0.4px;
}
.mp-stat span {
  display: block;
  margin-top: 5px;
  font-size: 12.5px;
  font-weight: 600;
  letter-spacing: 0.2px;
  color: #63768a;
}

/* ---------- Shared section bits ---------- */
.mp-section { padding: 82px 0; }
.mp-section--soft { background: var(--mp-soft); }
.mp-section--tight { padding-bottom: 64px; }
.mp-section-head { max-width: 720px; margin: 0 0 36px; }
.mp-section-head--center { margin-left: auto; margin-right: auto; text-align: center; }
.mp-eyebrow {
  display: inline-block;
  font-family: 'Montserrat', sans-serif;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1.7px;
  text-transform: uppercase;
  color: var(--mp-cyan);
  margin-bottom: 10px;
}
.mp-h2 {
  font-family: 'Montserrat', sans-serif;
  font-size: clamp(25px, 3.1vw, 37px);
  font-weight: 800;
  line-height: 1.2;
  letter-spacing: -0.6px;
  color: #0a2440;
  margin: 0 0 12px;
}
.mp-lead {
  font-size: 15px;
  line-height: 1.8;
  color: #55677c;
}

/* ---------- Donation ---------- */
.mp-donate { padding: 66px 0 0; background: #ffffff; }
.mp-donate, .mp-about, .mp-story, #initiatives, .mp-gallery { scroll-margin-top: 96px; }
.mp-page .bd-qr-caption { text-align: center; }
.mp-donate-head { text-align: center; max-width: 640px; margin: 0 auto; }
.mp-donate-head .mp-h2 { margin-bottom: 8px; }
.mp-donate .md-layout { padding-top: 30px; }
.mp-alt-donate {
  max-width: 760px;
  margin: 26px auto 0;
  padding: 38px 30px;
  border: 1px solid #cfe6f5;
  border-radius: 22px;
  background: linear-gradient(150deg, #eaf8ff, #f8fcff);
  text-align: center;
  box-shadow: 0 18px 40px rgba(9, 45, 84, 0.06);
}
.mp-alt-donate h3 {
  font-family: 'Montserrat', sans-serif;
  font-size: 22px;
  font-weight: 800;
  color: #0a3a7a;
  margin: 0 0 8px;
}
.mp-alt-donate p { font-size: 14.5px; line-height: 1.75; color: #4d6075; margin: 0 auto 20px; max-width: 560px; }

/* ---------- About ---------- */
.mp-about-grid {
  display: grid;
  grid-template-columns: minmax(0, 0.92fr) minmax(0, 1.08fr);
  align-items: center;
  gap: 56px;
}
.mp-about-media { position: relative; min-width: 0; }
.mp-about-media::before {
  content: '';
  position: absolute;
  inset: 20px -18px -18px 20px;
  border-radius: 26px;
  background: linear-gradient(135deg, #d9f0fc, #eaf7fd);
}
.mp-about-media img {
  position: relative;
  z-index: 1;
  width: 100%;
  aspect-ratio: 4 / 3.4;
  object-fit: cover;
  border-radius: 24px;
  box-shadow: 0 24px 50px rgba(9, 45, 84, 0.14);
  display: block;
}
.mp-about-badge {
  position: absolute;
  z-index: 2;
  left: -14px;
  bottom: -16px;
  padding: 14px 20px;
  border-radius: 16px;
  background: linear-gradient(135deg, #083D8B, #046FB1);
  color: #ffffff;
  box-shadow: 0 18px 36px rgba(8, 61, 139, 0.28);
}
.mp-about-badge strong {
  display: block;
  font-family: 'Montserrat', sans-serif;
  font-size: 21px;
  font-weight: 800;
  line-height: 1.1;
}
.mp-about-badge span {
  display: block;
  margin-top: 3px;
  font-size: 10.5px;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.78);
}
.mp-about-copy { min-width: 0; }
.mp-about-copy .mp-lead { margin-bottom: 4px; }
.mp-features {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
  margin-top: 26px;
}
.mp-feature {
  padding: 16px;
  border: 1px solid var(--mp-line);
  border-radius: 14px;
  background: #fbfdff;
  transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
}
.mp-feature:hover {
  transform: translateY(-2px);
  border-color: #bfe2f6;
  box-shadow: 0 12px 26px rgba(9, 45, 84, 0.08);
}
.mp-feature-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  margin-bottom: 10px;
  border-radius: 11px;
  background: linear-gradient(135deg, #e3f6fe, #d2eefb);
  color: var(--mp-cyan);
  font-size: 15px;
}
.mp-feature h3 {
  font-family: 'Montserrat', sans-serif;
  font-size: 14px;
  font-weight: 700;
  line-height: 1.35;
  color: #0a2440;
  margin: 0 0 5px;
}
.mp-feature p { font-size: 12.5px; line-height: 1.6; color: #5b6b7d; }

/* ---------- Story ---------- */
.mp-story-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
  align-items: center;
  gap: 54px;
}
.mp-story-gallery {
  display: grid;
  grid-template-columns: 1.55fr 1fr;
  grid-template-rows: repeat(2, minmax(0, 1fr));
  gap: 12px;
  aspect-ratio: 5 / 4;
  min-width: 0;
}
.mp-story-gallery img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 16px;
  display: block;
}
.mp-story-gallery img:first-child { grid-row: span 2; }
.mp-story-gallery img:only-child { grid-column: 1 / -1; grid-row: auto; }
.mp-story-copy { min-width: 0; }
.mp-story-points {
  display: flex;
  flex-wrap: wrap;
  gap: 9px;
  margin: 22px 0 0;
  padding: 0;
  list-style: none;
}
.mp-story-points li {
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 8px 13px;
  border: 1px solid #d8ebf6;
  border-radius: 999px;
  background: #ffffff;
  font-size: 12.5px;
  font-weight: 600;
  color: #315371;
}
.mp-story-points i { color: #2eb85c; font-size: 11px; }

/* ---------- Initiatives ---------- */
.mp-cards {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
}
.mp-card {
  padding: 26px 24px;
  border: 1px solid var(--mp-line);
  border-radius: 18px;
  background: #ffffff;
  box-shadow: 0 14px 30px rgba(9, 45, 84, 0.05);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.mp-card:hover { transform: translateY(-3px); box-shadow: 0 20px 40px rgba(9, 45, 84, 0.1); }
.mp-card-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 46px;
  height: 46px;
  margin-bottom: 14px;
  border-radius: 13px;
  background: linear-gradient(135deg, #009BD4, #046FB1);
  color: #ffffff;
  font-size: 18px;
  box-shadow: 0 10px 22px rgba(0, 155, 212, 0.26);
}
.mp-card h3 {
  font-family: 'Montserrat', sans-serif;
  font-size: 16px;
  font-weight: 700;
  color: #0a2440;
  margin: 0 0 7px;
}
.mp-card p { font-size: 13.5px; line-height: 1.7; color: #5b6b7d; }

/* ---------- Gallery ---------- */
.mp-gallery-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
}
.mp-gallery-grid--even { grid-template-columns: repeat(2, minmax(0, 1fr)); }
.mp-photo {
  position: relative;
  aspect-ratio: 4 / 3;
  border-radius: 16px;
  overflow: hidden;
  background: #eaf4fb;
}
.mp-photo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.55s ease;
}
.mp-photo::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, transparent 52%, rgba(5, 30, 60, 0.58));
  opacity: 0;
  transition: opacity 0.3s ease;
}
.mp-photo:hover img { transform: scale(1.05); }
.mp-photo:hover::after { opacity: 1; }
.mp-photo figcaption {
  position: absolute;
  z-index: 2;
  left: 14px;
  right: 14px;
  bottom: 12px;
  font-family: 'Montserrat', sans-serif;
  font-size: 11.5px;
  font-weight: 600;
  line-height: 1.35;
  color: #ffffff;
  opacity: 0;
  transform: translateY(6px);
  transition: opacity 0.3s ease, transform 0.3s ease;
}
.mp-photo:hover figcaption { opacity: 1; transform: none; }
@media (hover: none) {
  .mp-photo figcaption { opacity: 1; transform: none; }
  .mp-photo::after { opacity: 1; }
}

/* ---------- CTA ---------- */
.mp-cta-wrap { padding: 8px 0 82px; background: #ffffff; }
.mp-cta {
  position: relative;
  overflow: hidden;
  display: grid;
  grid-template-columns: minmax(0, 1.5fr) auto;
  align-items: center;
  gap: 34px;
  padding: 50px clamp(24px, 5vw, 58px);
  border-radius: 26px;
  background: linear-gradient(120deg, #062a5c 0%, #083D8B 55%, #046FB1 100%);
  box-shadow: 0 28px 60px rgba(8, 61, 139, 0.25);
}
.mp-cta::before {
  content: '';
  position: absolute;
  width: 430px;
  height: 430px;
  top: -180px;
  right: -150px;
  border-radius: 50%;
  border: 64px solid rgba(255, 255, 255, 0.05);
  pointer-events: none;
}
.mp-cta-copy { position: relative; z-index: 1; min-width: 0; }
.mp-cta-tag {
  display: inline-block;
  font-family: 'Montserrat', sans-serif;
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 1.6px;
  text-transform: uppercase;
  color: #8fd8f4;
  margin-bottom: 8px;
}
.mp-cta h2 {
  font-family: 'Montserrat', sans-serif;
  font-size: clamp(23px, 3vw, 33px);
  font-weight: 800;
  line-height: 1.2;
  letter-spacing: -0.4px;
  color: #ffffff;
  margin: 0 0 10px;
}
.mp-cta p {
  max-width: 620px;
  font-size: 14.5px;
  line-height: 1.75;
  color: rgba(255, 255, 255, 0.82);
}
.mp-cta-actions {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 176px;
}
.mp-action--light {
  background: #ffffff;
  color: #0a3a7a;
  box-shadow: 0 14px 30px rgba(0, 0, 0, 0.18);
}
.mp-action--light:hover { transform: translateY(-2px); }
.mp-action--line {
  background: transparent;
  border-color: rgba(255, 255, 255, 0.42);
  color: #ffffff;
}
.mp-action--line:hover { border-color: #ffffff; background: rgba(255, 255, 255, 0.08); }

/* ---------- Testimonials ---------- */
.mp-testimonials { padding: 0 0 82px; background: #ffffff; }
.mp-quotes {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
}
.mp-quote {
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 24px;
  border: 1px solid var(--mp-line);
  border-radius: 18px;
  background: #fbfdff;
}
.mp-stars { color: var(--mp-gold); font-size: 11px; letter-spacing: 2px; }
.mp-quote > p {
  font-size: 13.5px;
  line-height: 1.75;
  color: #4d6075;
}
.mp-quote footer {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: auto;
  padding-top: 4px;
}
.mp-avatar {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  flex-shrink: 0;
  border-radius: 50%;
  background: linear-gradient(135deg, #009BD4, #046FB1);
  color: #ffffff;
  font-family: 'Montserrat', sans-serif;
  font-size: 13px;
  font-weight: 700;
}
.mp-quote footer strong {
  display: block;
  font-family: 'Montserrat', sans-serif;
  font-size: 12.5px;
  font-weight: 700;
  color: #0a2440;
}
.mp-quote footer span { display: block; font-size: 11px; color: #7b8da0; }

/* ---------- 80G note ---------- */
.mp-note {
  padding: 20px 0;
  background: #f7fbfe;
  border-top: 1px solid var(--mp-line);
}
.mp-note p {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  flex-wrap: wrap;
  text-align: center;
  font-size: 12.5px;
  color: #4d6075;
}
.mp-note i { color: var(--mp-gold); font-size: 14px; }
.mp-note b { color: #0a3a7a; }

/* ---------- Responsive ---------- */
@media (max-width: 1080px) {
  .mp-hero-grid { gap: 38px; }
  .mp-about-grid, .mp-story-grid { gap: 38px; }
  .mp-float--a { right: -8px; }
  .mp-float--b { left: -8px; }
}
@media (max-width: 900px) {
  .mp-hero-grid {
    grid-template-columns: 1fr;
    gap: 34px;
    padding-top: 42px;
    padding-bottom: 88px;
  }
  .mp-hero-copy { max-width: 640px; }
  .mp-hero-media { max-width: 620px; width: 100%; }
  .mp-about-grid, .mp-story-grid { grid-template-columns: 1fr; gap: 38px; }
  .mp-about-media { max-width: 560px; }
  .mp-story-gallery { max-width: 620px; }
  .mp-cards { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .mp-cards > :last-child:nth-child(odd) { grid-column: 1 / -1; }
  .mp-gallery-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .mp-quotes { grid-template-columns: 1fr; }
  .mp-cta { grid-template-columns: 1fr; gap: 26px; }
  .mp-cta-actions { flex-direction: row; flex-wrap: wrap; }
}
@media (max-width: 640px) {
  .mp-shell { padding: 0 18px; }
  .mp-tax-strip { height: 62px; margin: 8px 0; }
  .mp-tax-strip h1 { font-size: 23px; }
  .mp-hero-grid { padding-top: 32px; padding-bottom: 74px; gap: 28px; }
  .mp-hero-title { letter-spacing: -0.5px; margin-top: 14px; }
  .mp-hero-text { font-size: 14.5px; line-height: 1.75; margin-bottom: 22px; }
  .mp-action { padding: 13px 22px; font-size: 12.5px; }
  .mp-trust { gap: 12px 16px; margin-top: 20px; }
  .mp-trust li { font-size: 11.5px; }
  .mp-float { display: none; }
  .mp-stats { margin-top: -40px; }
  .mp-stats-card { border-radius: 16px; }
  .mp-stat { padding: 18px 8px; }
  .mp-stat strong { font-size: 20px; letter-spacing: -0.2px; }
  .mp-stat span { font-size: 10.5px; line-height: 1.35; }
  .mp-section { padding: 56px 0; }
  .mp-donate { padding-top: 50px; }
  .mp-section-head { margin-bottom: 28px; }
  .mp-h2 { letter-spacing: -0.4px; }
  .mp-lead { font-size: 14px; line-height: 1.75; }
  .mp-about-media::before { inset: 14px -10px -12px 14px; }
  .mp-about-media img { border-radius: 18px; }
  .mp-about-badge { left: -6px; bottom: -12px; padding: 11px 15px; border-radius: 13px; }
  .mp-about-badge strong { font-size: 18px; }
  .mp-features { grid-template-columns: 1fr; gap: 12px; margin-top: 22px; }
  .mp-feature { padding: 14px; }
  .mp-story-gallery { gap: 8px; border-radius: 14px; }
  .mp-story-gallery img { border-radius: 12px; }
  .mp-cards { grid-template-columns: 1fr; gap: 12px; }
  .mp-card { padding: 22px 20px; }
  .mp-gallery-grid { gap: 10px; }
  .mp-photo { border-radius: 12px; }
  .mp-cta-wrap { padding: 0 0 56px; }
  .mp-cta { padding: 34px 22px; border-radius: 20px; }
  .mp-cta-actions { flex-direction: column; }
  .mp-cta-actions .mp-action { width: 100%; }
  .mp-testimonials { padding-bottom: 56px; }
  .mp-quote { padding: 20px; }
  .mp-alt-donate { padding: 28px 20px; }
}
@media (max-width: 380px) {
  .mp-stat strong { font-size: 18px; }
  .mp-stat span { font-size: 9.5px; }
}
@media (prefers-reduced-motion: reduce) {
  .mp-tax-strip::before { animation: none; }
  .mp-hero-frame img, .mp-photo img, .mp-action, .mp-feature, .mp-card, .mp-photo figcaption,
  .mp-photo::after { transition: none !important; }
  .mp-action:hover, .mp-feature:hover, .mp-card:hover,
  .mp-hero-frame:hover img, .mp-photo:hover img { transform: none !important; }
}
`;

function renderBold(text) {
  const parts = String(text).split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    }
    return part;
  });
}

function TitleLines({ lines }) {
  return lines.map((line, li) => (
    <span key={li}>
      {li > 0 && <br />}
      {line.map((seg, si) => (
        <span key={si} className={seg.b ? 'hl' : undefined}>{seg.t}</span>
      ))}
    </span>
  ));
}

export default function MissionPage({ data }) {
  const pageRef = useRef(null);

  useLayoutEffect(() => {
    const root = pageRef.current;
    if (!root) return undefined;

    let mm;
    const ctx = gsap.context(() => {
      mm = gsap.matchMedia();

      // Only animate when the visitor has not asked for reduced motion.
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const q = gsap.utils.selector(root);
        const first = (selector) => q(selector)[0];

        const reveal = (targets, trigger, vars = {}) => {
          const els = typeof targets === 'string' ? q(targets) : targets;
          const triggerEl = typeof trigger === 'string' ? first(trigger) : trigger;
          if (!els || els.length === 0 || !triggerEl) return;
          gsap.from(els, {
            scrollTrigger: { trigger: triggerEl, start: 'top 86%', once: true },
            y: 30,
            opacity: 0,
            duration: 0.6,
            ease: 'power3.out',
            stagger: 0.08,
            clearProps: 'transform,opacity',
            ...vars,
          });
        };

        /* ---------- Hero: entrance timeline on load ---------- */
        const intro = gsap.timeline({ defaults: { ease: 'power3.out' }, delay: 0.08 });
        const step = (targets, vars, position) => {
          const els = typeof targets === 'string' ? q(targets) : targets;
          if (els && els.length) {
            intro.from(els, { clearProps: 'transform,opacity', ...vars }, position);
          }
        };

        step('.mp-tax-strip', { y: -18, opacity: 0, duration: 0.55 });
        step('.mp-kicker', { y: 14, opacity: 0, duration: 0.45 }, '-=0.25');
        step('.mp-hero-title > span', { y: 28, opacity: 0, duration: 0.6, stagger: 0.09 }, '-=0.25');
        step('.mp-hero-text', { y: 16, opacity: 0, duration: 0.5 }, '-=0.3');
        step('.mp-actions', { y: 16, opacity: 0, duration: 0.5 }, '-=0.3');
        step('.mp-trust li', { y: 10, opacity: 0, duration: 0.4, stagger: 0.06 }, '-=0.28');
        step('.mp-hero-frame', { opacity: 0, scale: 0.95, duration: 0.85, ease: 'power2.out' }, 0.12);
        step('.mp-float', { y: 18, scale: 0.9, opacity: 0, duration: 0.55, stagger: 0.1, ease: 'back.out(1.6)' }, '-=0.55');

        /* ---------- Impact strip: slide in + count up ---------- */
        const statsEl = first('.mp-stats');
        let statsObserver;
        if (statsEl) {
          reveal('.mp-stats-card', statsEl, { y: 26, duration: 0.65 });
          const countTweens = [];
          q('.mp-stat').forEach((stat, i) => {
            gsap.from(stat, {
              scrollTrigger: { trigger: statsEl, start: 'top 88%', once: true },
              y: 20,
              opacity: 0,
              duration: 0.5,
              delay: i * 0.06,
              ease: 'power2.out',
              clearProps: 'transform,opacity',
            });

            const valueEl = stat.querySelector('strong');
            if (!valueEl) return;
            const raw = valueEl.textContent.trim();
            const match = raw.match(/^([\d,]+)([KMT]?\+)?$/);
            if (!match) return;
            const end = Number(match[1].replace(/,/g, ''));
            if (!Number.isFinite(end) || end < 4) return;
            const suffix = match[2] || '';
            const grouped = match[1].includes(',');
            const counter = { value: 0 };
            countTweens.push(
              gsap.to(counter, {
                value: end,
                duration: 1.5,
                delay: i * 0.06,
                ease: 'power2.out',
                paused: true,
                onUpdate: () => {
                  const value = Math.round(counter.value);
                  valueEl.textContent = `${grouped ? value.toLocaleString('en-IN') : value}${suffix}`;
                },
                onComplete: () => {
                  valueEl.textContent = raw;
                },
              })
            );
          });

          if (countTweens.length) {
            statsObserver = new IntersectionObserver(
              (entries) => {
                if (!entries.some((entry) => entry.isIntersecting)) return;
                statsObserver.disconnect();
                countTweens.forEach((tween) => tween.play());
              },
              { threshold: 0.4 }
            );
            statsObserver.observe(statsEl);
          }
        }

        /* ---------- Donation intro ---------- */
        reveal('.mp-donate-head', '.mp-donate', { y: 26, duration: 0.65 });

        /* ---------- About ---------- */
        reveal('.mp-about-media', '.mp-about', { x: -36, y: 0, duration: 0.8, ease: 'power2.out' });
        reveal(
          '.mp-about-copy > .mp-eyebrow, .mp-about-copy > .mp-h2, .mp-about-copy > .mp-lead',
          '.mp-about',
          { y: 22, duration: 0.55 }
        );
        reveal('.mp-feature', '.mp-features', { y: 24, duration: 0.55 });
        reveal('.mp-about-badge', '.mp-about', {
          scale: 0.85,
          y: 0,
          duration: 0.6,
          delay: 0.2,
          ease: 'back.out(1.6)',
        });

        /* ---------- Story ---------- */
        reveal('.mp-story-gallery img', '.mp-story-gallery', { y: 24, duration: 0.55, stagger: 0.09 });
        reveal('.mp-story-copy > *', '.mp-story-copy', { y: 22, duration: 0.5, stagger: 0.06 });

        /* ---------- Section headings, cards, gallery ---------- */
        q('.mp-section-head').forEach((head) => {
          reveal(Array.from(head.children), head, { y: 22, duration: 0.5, stagger: 0.07 });
        });
        reveal('.mp-card', '.mp-cards', { y: 28, duration: 0.55 });
        reveal('.mp-photo', '.mp-gallery-grid', { y: 28, scale: 0.97, duration: 0.55 });

        /* ---------- Closing CTA, testimonials, note ---------- */
        reveal('.mp-cta-copy > *', '.mp-cta', { y: 20, duration: 0.5, stagger: 0.07 });
        reveal('.mp-cta-actions', '.mp-cta', { x: 24, y: 0, duration: 0.6, delay: 0.1 });
        reveal('.mp-quote', '.mp-quotes', { y: 24, duration: 0.55, stagger: 0.09 });
        reveal('.mp-note p', '.mp-note', { y: 14, duration: 0.45 });

        /* Recalculate trigger positions once fonts / images settle. */
        const refresh = () => ScrollTrigger.refresh();
        if (document.fonts && document.fonts.ready) {
          document.fonts.ready.then(refresh).catch(() => {});
        }
        window.addEventListener('load', refresh, { once: true });
        return () => {
          if (statsObserver) statsObserver.disconnect();
          window.removeEventListener('load', refresh);
        };
      });
    }, root);

    return () => {
      if (mm) mm.revert();
      ctx.revert();
    };
  }, [data]);

  if (!data) return null;

  const donateCfg = missions[data.key];
  const heroCfg = donateCfg && donateCfg.hero;
  const lines = data.hero.titleLines || (heroCfg && heroCfg.lines) || [];
  const kicker = data.hero.kicker || (heroCfg && heroCfg.kicker) || '';
  const donateTo = data.cta.primaryTo || `/quick-donate?mission=${KEY_TO_SLUG[data.key] || data.key}`;

  return (
    <div className="mp-page" ref={pageRef}>
      <style>{STYLES}</style>

      <section className="mp-tax-strip">
        <h1>{data.name}</h1>
      </section>

      <section className="mp-hero">
        <div className="mp-shell mp-hero-grid">
          <div className="mp-hero-copy">
            {kicker && <span className="mp-kicker">{kicker}</span>}
            <h2 className="mp-hero-title">
              <TitleLines lines={lines} />
            </h2>
            <p className="mp-hero-text">{renderBold(data.hero.paragraph)}</p>

            <div className="mp-actions">
              <a className="mp-action mp-action--primary" href="#donate">
                Donate Now <i className="fas fa-arrow-right" aria-hidden="true"></i>
              </a>
              <a className="mp-action mp-action--ghost" href="#about">
                Explore the mission
              </a>
            </div>

            <ul className="mp-trust">
              <li><i className="fas fa-shield-heart" aria-hidden="true"></i> 80G tax exemption</li>
              <li><i className="fas fa-lock" aria-hidden="true"></i> Secure giving</li>
              <li><i className="fas fa-hand-holding-heart" aria-hidden="true"></i> Direct community impact</li>
            </ul>
          </div>

          <div className="mp-hero-media">
            <div className="mp-hero-frame">
              <img src={data.hero.image} alt={data.hero.alt} loading="eager" />
            </div>
            {data.hero.stats && data.hero.stats[0] && (
              <div className="mp-float mp-float--a">
                <strong>{data.hero.stats[0].value}</strong>
                <span>{data.hero.stats[0].label}</span>
              </div>
            )}
            {data.hero.stats && data.hero.stats[1] && (
              <div className="mp-float mp-float--b">
                <strong>{data.hero.stats[1].value}</strong>
                <span>{data.hero.stats[1].label}</span>
              </div>
            )}
          </div>
        </div>
      </section>

      {data.stats && data.stats.length > 0 && (
        <section className="mp-stats" aria-label="Mission impact at a glance">
          <div className="mp-shell">
            <div className="mp-stats-card">
              {data.stats.map((stat, i) => (
                <div className="mp-stat" key={i}>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="mp-donate" id="donate">
        <div className="mp-shell">
          <div className="mp-donate-head">
            <span className="mp-eyebrow">Support the mission</span>
            <h2 className="mp-h2">Make a difference today</h2>
            <p className="mp-lead">
              Every contribution is used on the ground and is eligible for 80G tax exemption.
            </p>
          </div>
          {donateCfg ? (
            <MissionDonate mission={data.key} />
          ) : (
            <div className="mp-alt-donate">
              <h3>Be part of {data.name}</h3>
              <p>{data.cta.text}</p>
              <Link className="mp-action mp-action--primary" to="/donate">
                Donate Now <i className="fas fa-arrow-right" aria-hidden="true"></i>
              </Link>
            </div>
          )}
        </div>
      </section>

      {donateCfg && <BankDetails />}

      {data.about && (
        <section className="mp-section mp-about" id="about">
          <div className="mp-shell mp-about-grid">
            <div className="mp-about-media">
              <img src={data.about.image} alt={data.about.imageAlt} loading="lazy" />
              {data.about.badge && (
                <div className="mp-about-badge">
                  <strong>{data.about.badge.value}</strong>
                  <span>{data.about.badge.label}</span>
                </div>
              )}
            </div>
            <div className="mp-about-copy">
              <span className="mp-eyebrow">{data.about.eyebrow}</span>
              <h2 className="mp-h2">{data.about.title}</h2>
              <p className="mp-lead">{data.about.text}</p>
              <div className="mp-features">
                {data.about.features.map((feature, i) => (
                  <div className="mp-feature" key={i}>
                    <span className="mp-feature-icon">
                      <i className={`fas ${feature.icon}`} aria-hidden="true"></i>
                    </span>
                    <h3>{feature.title}</h3>
                    <p>{feature.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {data.story && (
        <section className="mp-section mp-section--soft mp-story" id="story">
          <div className="mp-shell mp-story-grid">
            <div className="mp-story-gallery">
              {data.story.images.map((src, i) => (
                <img key={i} src={src} alt={`${data.story.title} — photo ${i + 1}`} loading="lazy" />
              ))}
            </div>
            <div className="mp-story-copy">
              <span className="mp-eyebrow">{data.story.eyebrow}</span>
              <h2 className="mp-h2">{data.story.title}</h2>
              <p className="mp-lead">{data.story.text}</p>
              {data.story.points && data.story.points.length > 0 && (
                <ul className="mp-story-points">
                  {data.story.points.map((point, i) => (
                    <li key={i}>
                      <i className="fas fa-check" aria-hidden="true"></i> {point}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </section>
      )}

      {data.initiatives && (
        <section className="mp-section mp-section--soft" id="initiatives">
          <div className="mp-shell">
            <div className="mp-section-head mp-section-head--center">
              <span className="mp-eyebrow">{data.initiatives.eyebrow}</span>
              <h2 className="mp-h2">{data.initiatives.title}</h2>
              <p className="mp-lead">{data.initiatives.text}</p>
            </div>
            <div className="mp-cards">
              {data.initiatives.cards.map((card, i) => (
                <div className="mp-card" key={i}>
                  <span className="mp-card-icon">
                    <i className={`fas ${card.icon}`} aria-hidden="true"></i>
                  </span>
                  <h3>{card.title}</h3>
                  <p>{card.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {data.gallery && data.gallery.photos.length > 0 && (
        <section className="mp-section mp-gallery" id="gallery">
          <div className="mp-shell">
            <div className="mp-section-head mp-section-head--center">
              <span className="mp-eyebrow">{data.gallery.eyebrow}</span>
              <h2 className="mp-h2">{data.gallery.title}</h2>
              <p className="mp-lead">{data.gallery.text}</p>
            </div>
            <div
              className={`mp-gallery-grid${
                data.gallery.photos.length === 4 ? ' mp-gallery-grid--even' : ''
              }`}
            >
              {data.gallery.photos.map((photo, i) => (
                <figure className="mp-photo" key={i}>
                  <img src={photo.src} alt={photo.alt} loading="lazy" />
                  <figcaption>{photo.alt}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="mp-cta-wrap">
        <div className="mp-shell">
          <div className="mp-cta">
            <div className="mp-cta-copy">
              <span className="mp-cta-tag">{data.cta.tag}</span>
              <h2>{data.cta.title}</h2>
              <p>{data.cta.text}</p>
            </div>
            <div className="mp-cta-actions">
              <Link className="mp-action mp-action--light" to={donateTo}>
                Donate Now <i className="fas fa-arrow-right" aria-hidden="true"></i>
              </Link>
              <Link className="mp-action mp-action--line" to="/contact">Volunteer with us</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mp-testimonials">
        <div className="mp-shell">
          <div className="mp-section-head mp-section-head--center">
            <span className="mp-eyebrow">Our supporters</span>
            <h2 className="mp-h2">What our donors say</h2>
          </div>
          <div className="mp-quotes">
            {MISSION_TESTIMONIALS.map((item, i) => (
              <blockquote className="mp-quote" key={i}>
                <div className="mp-stars" aria-hidden="true">
                  <i className="fas fa-star"></i> <i className="fas fa-star"></i> <i className="fas fa-star"></i> <i className="fas fa-star"></i> <i className="fas fa-star"></i>
                </div>
                <p>&ldquo;{item.quote}&rdquo;</p>
                <footer>
                  <span className="mp-avatar" aria-hidden="true">{item.name.charAt(0)}</span>
                  <div>
                    <strong>{item.name}</strong>
                    <span>{item.role}</span>
                  </div>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section className="mp-note">
        <div className="mp-shell">
          <p>
            <i className="fas fa-receipt" aria-hidden="true"></i>
            Get <b>50% exemption</b> on your donation under <b>Section 80G of the Income Tax Act, 1961</b>
          </p>
        </div>
      </section>
    </div>
  );
}
