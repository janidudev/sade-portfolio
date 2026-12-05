'use client';

import { type ReactNode, useId, useLayoutEffect, useRef, useState } from 'react';
import { poetrySampleNote } from '../lib/landing';
import { Arrow } from './editorial';

type Props = {
  initialView: 'poem' | 'samples';
  title: string;
  excerpt?: string;
  stanzas: string[];
  children: ReactNode;
  onClose: () => void;
};

export default function PoetryDialog({ initialView, title, excerpt, stanzas, children, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const titleId = useId();
  const [view, setView] = useState(initialView);

  useLayoutEffect(() => {
    const panel = dialog.current;
    if (!panel) return;
    if (!panel.open) {
      panel.showModal();
    } else if (view === 'poem') {
      panel.scrollTop = 0;
      heading.current?.focus({ preventScroll: true });
    }
  }, [view]);

  return (
    <dialog ref={dialog} className="poetry-dialog" aria-labelledby={titleId} onClose={onClose}>
      <div className="poetry-dialog-top">
        <p className="chapter-label">{view === 'poem' ? 'Featured poem' : 'The Written Word'}</p>
        <button className="circle-button" type="button" aria-label="Close poetry reader" onClick={() => dialog.current?.close()}>×</button>
      </div>
      <h2 id={titleId} ref={heading} tabIndex={-1}>{view === 'poem' ? title : 'Poetry samples'}</h2>
      {view === 'poem' ? (
        <div className="verse">
          {stanzas.map((stanza, index) => <p key={index}>{stanza}</p>)}
        </div>
      ) : (
        <div className="poetry-sample-list">
          <article>
            <h3>{title}</h3>
            {excerpt && <p>{excerpt}</p>}
            <button className="text-link" type="button" onClick={() => setView('poem')}>Read the full poem <Arrow /></button>
          </article>
          {children}
        </div>
      )}
      <p className="editorial-note">{poetrySampleNote}</p>
    </dialog>
  );
}
