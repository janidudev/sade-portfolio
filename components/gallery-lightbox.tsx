'use client';

import { useEffect, useRef, useState } from 'react';
import type { GalleryPhoto } from '../lib/landing';

export default function GalleryLightbox({ photos, initialIndex, onClose }: {
  photos: readonly GalleryPhoto[];
  initialIndex: number;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const [index, setIndex] = useState(initialIndex);
  const photo = photos[index];

  useEffect(() => {
    const modal = dialog.current;
    if (modal && !modal.open) modal.showModal();
  }, []);

  function move(direction: number) {
    setIndex((current) => (current + direction + photos.length) % photos.length);
  }

  return (
    <dialog ref={dialog} className="gallery-dialog" aria-label="Photograph viewer"
      onClose={onClose}
      onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault();
          move(event.key === 'ArrowLeft' ? -1 : 1);
        }
      }}>
      <div className="lightbox-inner">
        <button type="button" className="circle-button lightbox-close" autoFocus onClick={() => dialog.current?.close()} aria-label="Close photograph viewer">×</button>
        <figure onTouchStart={(event) => {
          const finger = event.touches[0];
          touch.current = { x: finger.clientX, y: finger.clientY };
        }} onTouchEnd={(event) => {
          const start = touch.current;
          touch.current = null;
          if (!start) return;
          const finger = event.changedTouches[0];
          const distance = finger.clientX - start.x;
          if (Math.abs(distance) > 50 && Math.abs(distance) > Math.abs(finger.clientY - start.y)) move(distance < 0 ? 1 : -1);
        }}>
          {/* The full-size WebP is requested only after the viewer opens. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/images/gallery/${photo.name}.webp`} alt={photo.alt} />
          <figcaption aria-live="polite">
            {photo.alt} · <a href={photo.source} rel="noreferrer">Photo by {photo.credit}</a>
          </figcaption>
        </figure>
        {photos.length > 1 && <div className="lightbox-controls">
          <button className="circle-button" type="button" onClick={() => move(-1)} aria-label="Previous photograph">←</button>
          <span aria-live="polite">{index + 1} / {photos.length}</span>
          <button className="circle-button" type="button" onClick={() => move(1)} aria-label="Next photograph">→</button>
        </div>}
      </div>
    </dialog>
  );
}

