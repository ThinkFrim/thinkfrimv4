'use client';
import { FormEvent, useState } from 'react';
import { projectTypes, site } from '@/lib/data';

export default function ContactForm() {
  const [brief, setBrief] = useState('');
  const [status, setStatus] = useState('');
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const text = [
      'Hi ThinkFrim,',
      '',
      String(data.get('message')).trim(),
      '',
      'Services: ' + (data.getAll('type').join(', ') || 'Open to suggestions'),
      'Budget: ' + data.get('budget'),
      '',
      String(data.get('name')).trim(),
      data.get('email'),
      data.get('phone'),
    ]
      .join('\n')
      .trim();
    setBrief(text);
    setStatus('');
    const action = (e.nativeEvent as SubmitEvent).submitter;
    if (action instanceof HTMLButtonElement && action.value === 'copy') {
      void copy(text);
      return;
    }
    window.location.href =
      'mailto:' +
      site.email +
      '?subject=' +
      encodeURIComponent('Project inquiry from ' + data.get('name')) +
      '&body=' +
      encodeURIComponent(text);
  }
  async function copy(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setStatus('Brief copied.');
    } catch {
      setStatus('Select the text below and copy it manually.');
    }
  }
  return (
    <form onSubmit={submit} onChange={() => setBrief('')}>
      <fieldset>
        <legend>What do you need?</legend>
        <div className="filters">
          {projectTypes.map((t) => (
            <label key={t}>
              <input type="checkbox" className="sr-only" name="type" value={t} />
              <span>{t}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="fields">
        <label>
          Name
          <input name="name" required autoComplete="name" maxLength={80} pattern=".*\S.*" />
        </label>
        <label>
          Email
          <input type="email" name="email" required maxLength={150} autoComplete="email" />
        </label>
        <label>
          Phone (optional)
          <input type="tel" name="phone" maxLength={32} autoComplete="tel" />
        </label>
        <label>
          Budget
          <select name="budget">
            {['Not sure yet', 'Under $5k', '$5k – $15k', '$15k – $40k', '$40k+'].map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
        </label>
        <label className="message">
          Project details
          <textarea
            name="message"
            rows={4}
            required
            maxLength={1200}
            placeholder="A few lines about your idea…"
          />
        </label>
      </div>
      <div className="send-actions">
        <button type="submit" className="button primary">
          Open email draft
        </button>
        <button type="submit" value="copy" className="line-link">
          Copy brief
        </button>
      </div>
      <p className="hint">Review the draft, add any attachments and send it from your email app.</p>
      {brief && (
        <div className="fallback" role="status">
          <p>
            {status || 'Your brief is ready.'} Email it to {site.email}.
          </p>
          <textarea
            readOnly
            aria-label="Project brief"
            rows={6}
            value={brief}
            onFocus={(e) => e.target.select()}
          />
        </div>
      )}
    </form>
  );
}
