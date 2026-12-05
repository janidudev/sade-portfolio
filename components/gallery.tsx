'use client';

import { EditorialImage } from './editorial-image';
import { lazy, Suspense, useRef, useState } from 'react';
import { galleryPhotos, type GalleryPhoto } from '../lib/landing';

const Lightbox = lazy(() => import('./gallery-lightbox'));

export function Gallery() {
  const [selected, setSelected] = useState<GalleryPhoto>();
  const opener = useRef<HTMLAnchorElement>(null);

  function close() {
    setSelected(undefined);
    opener.current?.focus();
  }

  return (
    <>
      <ul className="gallery-grid">
        {galleryPhotos.map((photo) => (
          <li key={photo.name}>
            <a href={`/images/gallery/${photo.name}.webp`} aria-label={`Enlarge photograph: ${photo.alt}`}
              onClick={(event) => {
                if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                event.preventDefault();
                opener.current = event.currentTarget;
                setSelected(photo);
              }}>
              <EditorialImage name={photo.name} alt={photo.alt} sizes="(max-width: 1448px) 30vw, 430px" />
            </a>
          </li>
        ))}
      </ul>
      {selected && (
        <Suspense fallback={<span role="status" className="gallery-loading">Opening photograph…</span>}>
          <Lightbox photos={galleryPhotos} initialIndex={galleryPhotos.indexOf(selected)} onClose={close} />
        </Suspense>
      )}
    </>
  );
}
