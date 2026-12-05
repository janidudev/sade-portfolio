'use client';

import { useState } from 'react';
import { Arrow } from './editorial';

const categories = ['Creative Collaboration', 'Poetry & Literary Enquiry', 'Theatre & Performance', 'Community & Cultural Initiative', 'General Enquiry'];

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
        <label className="wide-field">Enquiry category<select required defaultValue="">
          <option value="" disabled>Choose a category</option>
          {categories.map((category) => <option key={category}>{category}</option>)}
        </select></label>
        <label className="wide-field">Message<textarea required rows={4} maxLength={2500} /></label>
      </div>
      <button className="pill pill-primary" type="submit">Send enquiry <Arrow /></button>
      <p className="enquiry-status" role="status">{checked ? 'Demo check complete. No enquiry was sent.' : ''}</p>
    </form>
  );
}
