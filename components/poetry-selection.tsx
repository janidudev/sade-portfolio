'use client';

import dynamic from 'next/dynamic';
import { useRef, useState } from 'react';
import { poetryPreviews } from '../lib/landing';
import { Arrow } from './editorial';

const PoetryDialog = dynamic(() => import('./poetry-dialog'), { ssr: false });

function PreviewEntries() {
  return poetryPreviews.map(({ title, excerpt }) => (
    <article key={title}>
      <p className="chapter-label">Poetry preview</p>
      <h3>{title}</h3>
      <p>{excerpt}</p>
    </article>
  ));
}

export function PoetrySelection({ title, excerpt, stanzas }: { title: string; excerpt?: string; stanzas: string[] }) {
  const opener = useRef<HTMLButtonElement>(null);
  const [view, setView] = useState<'poem' | 'samples' | null>(null);

  function open(view: 'poem' | 'samples', button: HTMLButtonElement) {
    opener.current = button;
    setView(view);
  }

  return (
    <>
      <article className="featured-poem">
        <p className="chapter-label">Featured poem</p>
        <h3>{title}</h3>
        <p className="poem-excerpt">{stanzas[0]}</p>
        <button className="text-link" type="button" aria-haspopup="dialog" onClick={(event) => open('poem', event.currentTarget)}>
          Read the full poem <Arrow />
        </button>
      </article>
      <div className="poetry-previews">
        <PreviewEntries />
        <button className="text-link" type="button" aria-haspopup="dialog" onClick={(event) => open('samples', event.currentTarget)}>
          Browse poetry samples <Arrow />
        </button>
      </div>

      {view && (
        <PoetryDialog initialView={view} title={title} excerpt={excerpt} stanzas={stanzas} onClose={() => {
          setView(null);
          opener.current?.focus();
        }}>
          <PreviewEntries />
        </PoetryDialog>
      )}
    </>
  );
}
