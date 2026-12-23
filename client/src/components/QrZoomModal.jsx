import { useEffect } from 'react';
import { createPortal } from 'react-dom';

const MODAL_STYLES = `
  .qr-zoom-modal {
    position: fixed;
    inset: 0;
    z-index: 9999;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 20px;
    background: rgba(4, 20, 40, 0.72);
    backdrop-filter: blur(4px);
    animation: qrZoomFade 0.2s ease;
  }
  .qr-zoom-modal-box {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 14px;
    max-width: 92vw;
    padding: 22px 22px 18px;
    border-radius: 20px;
    background: #fff;
    box-shadow: 0 30px 70px rgba(0, 0, 0, 0.35);
    animation: qrZoomPop 0.24s cubic-bezier(0.22, 1, 0.36, 1);
  }
  .qr-zoom-modal-img {
    display: block;
    width: min(72vw, 420px);
    height: min(72vw, 420px);
    max-height: 68vh;
    object-fit: contain;
    border-radius: 10px;
    background: #fff;
  }
  .qr-zoom-modal-title {
    margin: 0;
    font-family: 'Montserrat', sans-serif;
    font-size: 1rem;
    font-weight: 800;
    color: #0a3a7a;
    text-align: center;
  }
  .qr-zoom-modal-close {
    position: absolute;
    top: 10px;
    right: 10px;
    width: 34px;
    height: 34px;
    border: none;
    border-radius: 50%;
    display: grid;
    place-items: center;
    background: #eef6fb;
    color: #0a3a7a;
    font-size: 16px;
    cursor: pointer;
    transition: background 0.2s ease, color 0.2s ease;
  }
  .qr-zoom-modal-close:hover {
    background: #009BD4;
    color: #fff;
  }
  @keyframes qrZoomFade {
    from { opacity: 0; }
    to { opacity: 1; }
  }
  @keyframes qrZoomPop {
    from { opacity: 0; transform: scale(0.92); }
    to { opacity: 1; transform: scale(1); }
  }
`;

export default function QrZoomModal({ open, image, caption, onClose }) {
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <>
      <style>{MODAL_STYLES}</style>
      <div
        className="qr-zoom-modal"
        role="dialog"
        aria-modal="true"
        aria-label="Donation QR code preview"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <div className="qr-zoom-modal-box">
          <button
            type="button"
            className="qr-zoom-modal-close"
            aria-label="Close QR preview"
            onClick={onClose}
          >
            <i className="fas fa-times"></i>
          </button>
          <img
            src={image}
            alt="Enlarged UPI QR Code for Donation"
            className="qr-zoom-modal-img"
          />
          {caption && <p className="qr-zoom-modal-title">{caption}</p>}
        </div>
      </div>
    </>,
    document.body
  );
}
