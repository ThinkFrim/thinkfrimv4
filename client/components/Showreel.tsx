'use client';
import { useRef } from 'react';

export default function Showreel() {
  const modal = useRef<HTMLDialogElement>(null);
  const film = useRef<HTMLVideoElement>(null);
  function play() {
    modal.current?.showModal();
    if (film.current) {
      film.current.currentTime = 0;
      film.current.play().catch(() => {
        /* Native video controls remain available. */
      });
    }
  }
  return (
    <>
      <button className="play" onClick={play}>
        <span>
          <svg width="15" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <path d="M3 2.4q0-1.4 1.4-.7l9.4 5.5q1.2.8 0 1.6l-9.4 5.5Q3 15 3 13.6Z" />
          </svg>
        </span>
        Play showreel
      </button>
      <dialog
        ref={modal}
        aria-label="ThinkFrim concept showreel"
        onClick={(e) => {
          if (e.target === e.currentTarget) modal.current?.close();
        }}
        onClose={() => film.current?.pause()}
      >
        <article>
          <div className="filmbar">
            <span>ThinkFrim &nbsp; / &nbsp; Concept reel</span>
            <button aria-label="Close showreel" onClick={() => modal.current?.close()}>
              ×
            </button>
          </div>
          <video
            ref={film}
            src="/showreel.mp4"
            controls
            playsInline
            muted
            preload="none"
            aria-label="Silent showcase of the five portfolio concepts"
          />
        </article>
      </dialog>
    </>
  );
}
