'use client';

import { useState } from 'react';
import { ArrowRight } from './Icons';

const budgets = ['Under $5k', '$5k – $15k', '$15k – $40k', '$40k+', 'Not sure yet'];

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className='py-16' role='status'>
        <p className='text-3xl font-bold'>Message received.</p>
        <p className='mt-3 text-white/70'>Thanks for reaching out! This is a demo form, so nothing was actually sent.</p>
        <button type='button' onClick={() => setSent(false)} className='mt-8 rounded-xl bg-bronze-dark px-6 py-3 text-sm font-bold tracking-widest'>
          SEND ANOTHER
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
    >
      <h2 className='text-2xl font-semibold'>Contact Info</h2>
      <div className='mt-10 space-y-6'>
        <label className='block'>
          <span className='sr-only'>Full Name</span>
          <input required name='name' placeholder='Full Name' className='field-box' autoComplete='name' />
        </label>
        <label className='block'>
          <span className='sr-only'>Email</span>
          <input required type='email' name='email' placeholder='Email' className='field-box' autoComplete='email' />
        </label>
        <label className='block'>
          <span className='sr-only'>Phone Number</span>
          <input type='tel' name='phone' placeholder='Phone Number' className='field-box' autoComplete='tel' />
        </label>
      </div>

      <h2 className='mt-14 text-2xl font-semibold'>Budget Range</h2>
      <label className='mt-10 block'>
        <span className='sr-only'>Budget Range</span>
        <select required name='budget' defaultValue='' className='field-box appearance-none bg-[url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 20 20%27 fill=%27white%27%3E%3Cpath d=%27M5 7l5 6 5-6z%27/%3E%3C/svg%3E")] bg-[length:18px] bg-[right_1.25rem_center] bg-no-repeat invalid:text-white/50'>
          <option value='' disabled>
            Budget Range
          </option>
          {budgets.map((b) => (
            <option key={b} value={b} className='bg-ink text-white'>
              {b}
            </option>
          ))}
        </select>
      </label>

      <h2 className='mt-14 text-2xl font-semibold'>Message</h2>
      <label className='mt-10 block'>
        <span className='sr-only'>Message</span>
        <textarea name='message' rows={3} placeholder='Message' className='field-box resize-y' />
      </label>

      <button
        type='submit'
        className='group mt-12 inline-flex items-center gap-12 rounded-xl bg-bronze-dark px-7 py-5 text-xs font-bold tracking-[0.15em] transition hover:bg-bronze'
      >
        SEND NOW <ArrowRight className='h-3 w-5 transition group-hover:translate-x-1' />
      </button>
    </form>
  );
}
