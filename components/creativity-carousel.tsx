'use client';

import { useRef, useState, type KeyboardEvent, type ReactNode } from 'react';

export function CreativityCarousel({ titles, children }: { titles: string[]; children: ReactNode }) {
  const [current, setCurrent] = useState(0);
  const list = useRef<HTMLUListElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);

  function select(index: number, focusCard = false) {
    const next = (index + titles.length) % titles.length;
    setCurrent(next);
    const card = list.current?.children[next];
    if (focusCard) card?.querySelector('a')?.focus();
    else if (window.matchMedia('(max-width: 700px)').matches) {
      card?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    }
  }

  function handleKeys(event: KeyboardEvent) {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    select(current + (event.key === 'ArrowLeft' ? -1 : 1), !!event.target && list.current?.contains(event.target as Node));
  }

  return (
    <div className="creativity-carousel" role="group" aria-label="Creative disciplines" onKeyDown={handleKeys}>
      <ul ref={list} className="creative-grid" data-current={current}
        onFocus={(event) => {
          const card = (event.target as HTMLElement).closest('li');
          if (card && list.current) setCurrent(Array.from(list.current.children).indexOf(card));
        }}
        onTouchStart={(event) => {
          const finger = event.touches[0];
          touch.current = { x: finger.clientX, y: finger.clientY };
        }}
        onTouchEnd={(event) => {
          const start = touch.current;
          touch.current = null;
          if (!start) return;
          const finger = event.changedTouches[0];
          const distance = finger.clientX - start.x;
          if (Math.abs(distance) > 50 && Math.abs(distance) > Math.abs(finger.clientY - start.y)) {
            select(current + (distance < 0 ? 1 : -1));
          }
        }}
        onTouchCancel={() => { touch.current = null; }}>
        {children}
      </ul>
      <div className="carousel-controls">
        <button type="button" className="circle-button" onClick={() => select(current - 1)} aria-label="Previous creative discipline">←</button>
        <div className="carousel-dots">
          {titles.map((title, index) => (
            <button key={title} type="button" aria-label={title} aria-pressed={index === current} onClick={() => select(index)}><span /></button>
          ))}
        </div>
        <button type="button" className="circle-button" onClick={() => select(current + 1)} aria-label="Next creative discipline">→</button>
      </div>
    </div>
  );
}
