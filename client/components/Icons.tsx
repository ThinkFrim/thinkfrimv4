export const Grid = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    {[0, 9].map((x) =>
      [0, 9].map((y) => <rect key={x + '-' + y} x={x} y={y} width="6.6" height="6.6" rx="1.25" />),
    )}
  </svg>
);
export const Chat = () => (
  <svg
    aria-hidden="true"
    width="19"
    height="19"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M4 16.7A9.4 9.4 0 1 1 8 20.5L3 22Z" />
    <path d="M8 12h.2m3.8 0h.2m3.8 0h.2" strokeWidth="2.5" />
  </svg>
);
export const Spark = () => (
  <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3.4">
    {[0, 45, 90, 135].map((a) => (
      <path key={a} d="M12 0v24" transform={'rotate(' + a + ' 12 12)'} />
    ))}
  </svg>
);
