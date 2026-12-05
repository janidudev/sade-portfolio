'use client';

import { useEffect, useRef, useState } from 'react';
import { Arrow } from './editorial';

const categories = ['Creative Collaboration', 'Poetry & Literary Enquiry', 'Theatre & Performance', 'Community & Cultural Initiative', 'General Enquiry'];

function CategorySelect({ labelId }: { labelId: string }) {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState('');
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => { if (!root.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, [open]);

  const choose = (i: number) => { setValue(categories[i]); setActive(i); setOpen(false); };

  return (
    <div className="cselect" ref={root} data-open={open}>
      <input className="cselect-input" tabIndex={-1} required value={value} onChange={() => {}} aria-hidden="true" />
      <button type="button" className="cselect-trigger" aria-haspopup="listbox" aria-expanded={open} aria-labelledby={labelId}
        onClick={() => setOpen((o) => !o)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown') { e.preventDefault(); if (!open) setOpen(true); else setActive((a) => Math.min(a + 1, categories.length - 1)); }
          else if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
          else if (e.key === 'Enter' && open) { e.preventDefault(); choose(active); }
          else if (e.key === 'Escape') setOpen(false);
        }}>
        <span className={value ? '' : 'cselect-placeholder'}>{value || 'Choose a category'}</span>
        <svg className="cselect-chevron" viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M4 7l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </button>
      {open && (
        <ul className="cselect-list" role="listbox">
          {categories.map((c, i) => (
            <li key={c} role="option" aria-selected={c === value} data-active={i === active} onMouseEnter={() => setActive(i)} onClick={() => choose(i)}>
              <span className="cselect-num">{String(i + 1).padStart(2, '0')}</span>
              <span>{c}</span>
              {c === value && <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><path d="M4 10.5l4 4 8-9" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
export function EnquiryForm() {
  const [checked, setChecked] = useState(false);

  return (
    <form className="enquiry-form" action="#collaborate" aria-describedby="demo-enquiry-note" onSubmit={(event) => {
      event.preventDefault();
      setChecked(true);
    }} onChange={() => { if (checked) setChecked(false); }}>
      <p id="demo-enquiry-note" className="editorial-note">Demo form. Use sample details. Entries stay in this browser session and are never sent.</p>
      <div className="enquiry-fields">
        <label>Full name<input required type="text" autoComplete="off" maxLength={120} /></label>
        <label>Email address<input required type="email" autoComplete="off" maxLength={254} /></label>
        <div className="wide-field field-label" id="category-label">Enquiry category<CategorySelect labelId="category-label" /></div>
        <label className="wide-field">Message<textarea required rows={4} maxLength={2500} /></label>
      </div>
      <button className="pill pill-primary" type="submit">Send enquiry <Arrow /></button>
      <p className="enquiry-status" role="status">{checked ? 'Demo check complete. No enquiry was sent.' : ''}</p>
    </form>
  );
}
