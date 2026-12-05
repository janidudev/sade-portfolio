'use client';

import { EditorialImage } from './editorial-image';
import { lazy, Suspense, useRef, useState } from 'react';
import { galleryPhotos, type GalleryPhoto } from '../lib/landing';

const Lightbox = lazy(() => import('./gallery-lightbox'));
const filters = ['All', 'Nature', 'Coastal', 'Culture', 'Personal'] as const;

export function Gallery() {
  const [filter, setFilter] = useState<(typeof filters)[number]>('All');
  const [selected, setSelected] = useState<GalleryPhoto>();
  const opener = useRef<HTMLAnchorElement>(null);
  const photos = filter === 'All' ? galleryPhotos : galleryPhotos.filter((photo) => photo.category === filter);

  function close() {
    setSelected(undefined);
    opener.current?.focus();
  }

  return (
    <>
      <div className="gallery-filters" role="group" aria-label="Filter photographs">
        {filters.map((category) => (
          <button key={category} type="button" aria-pressed={filter === category}
            onClick={() => setFilter(category)}>{category}</button>
        ))}
      </div>
      <span className="sr-only" role="status">{photos.length} photographs shown</span>
      <ul key={filter} className="gallery-grid" data-filtered={filter !== 'All'}>
        {photos.map((photo) => (
          <li key={photo.name}>
            <a href={`/images/gallery/${photo.name}.webp`} aria-label={`Enlarge photograph: ${photo.alt}`}
              onClick={(event) => {
                if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                event.preventDefault();
                opener.current = event.currentTarget;
                setSelected(photo);
              }}>
              <EditorialImage name={photo.name} alt={photo.alt} sizes={
                filter !== 'All' || photo.name === 'nature-valley'
                  ? '(max-width: 700px) 90vw, 480px' : '(max-width: 700px) 45vw, 500px'
              } />
            </a>
          </li>
        ))}
      </ul>
      {selected && (
        <Suspense fallback={<span role="status" className="gallery-loading">Opening photograph…</span>}>
          <Lightbox photos={photos} initialIndex={photos.indexOf(selected)} onClose={close} />
        </Suspense>
      )}
    </>
  );
}
