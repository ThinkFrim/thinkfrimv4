'use client';

import { useState } from 'react';
import { PaperclipIcon } from './Icons';
import { projectTypes } from '@/lib/data';

export default function ProjectRequestForm() {
  const [selected, setSelected] = useState<string[]>([projectTypes[0]]);
  const [file, setFile] = useState<string>('');
  const [sent, setSent] = useState(false);

  const toggle = (t: string) => setSelected((s) => (s.includes(t) ? s.filter((x) => x !== t) : [...s, t]));

  if (sent) {
    return (
      <div className='flex h-full flex-col justify-center' role='status'>
        <p className='font-poppins text-2xl font-semibold'>Thanks — request received!</p>
        <p className='mt-3 font-poppins text-white/70'>This is a demo form, so nothing was actually sent.</p>
        <button type='button' onClick={() => setSent(false)} className='mt-6 w-fit rounded border border-sun px-4 py-2 text-sm font-semibold'>
          Send another
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
      className='max-w-md'
    >
      <fieldset>
        <legend className='sr-only'>Project type</legend>
        <div className='flex flex-wrap gap-3 sm:gap-5'>
          {projectTypes.map((t) => {
            const on = selected.includes(t);
            return (
              <button
                key={t}
                type='button'
                aria-pressed={on}
                onClick={() => toggle(t)}
                className={`min-w-[100px] rounded-md border px-3 py-2 font-poppins text-sm font-semibold transition sm:text-base ${
                  on ? 'border-2 border-white bg-white text-ink' : 'border-white/70 text-white hover:border-sun'
                }`}
              >
                {t}
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className='mt-10 space-y-8'>
        <div>
          <label htmlFor='rq-name' className='sr-only'>
            Your Name
          </label>
          <input id='rq-name' required placeholder='Your Name' className='field-line' />
        </div>
        <div>
          <label htmlFor='rq-email' className='sr-only'>
            Your Email
          </label>
          <input id='rq-email' type='email' required placeholder='Your Email' className='field-line' />
        </div>
        <div>
          <label htmlFor='rq-msg' className='sr-only'>
            Tell us about your project
          </label>
          <textarea id='rq-msg' rows={1} placeholder='Tell us about your project !' className='field-line resize-y' />
        </div>
      </div>

      <label className='mt-6 inline-flex cursor-pointer items-center gap-2 font-poppins text-xs font-semibold text-white/90 hover:text-sun'>
        <PaperclipIcon />
        {file || 'Add your attachment'}
        <input type='file' className='sr-only' onChange={(e) => setFile(e.target.files?.[0]?.name ?? '')} />
      </label>

      <button
        type='submit'
        className='mt-10 block rounded border border-sun px-4 py-2 font-poppins text-xs font-semibold transition hover:bg-sun hover:text-ink'
      >
        Send Request
      </button>
    </form>
  );
}
