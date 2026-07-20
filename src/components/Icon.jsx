// Small inline icon set — kept as a single component so the whole
// site shares one consistent, brand-drawn icon language instead of
// pulling in an icon font/library.
const paths = {
  building: 'M6 21V6l6-3 6 3v15M6 21h12M9 9h1.5M13.5 9H15M9 13h1.5M13.5 13H15M9 17h1.5M13.5 17H15',
  compass: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z M15 9l-2 6-6 2 2-6 6-2Z',
  palette: 'M12 3a9 9 0 1 0 0 18c1.1 0 2-.9 2-2 0-.5-.2-1-.5-1.3-.3-.4-.5-.8-.5-1.2 0-.9.7-1.5 1.5-1.5H16a4 4 0 0 0 4-4c0-4.4-3.6-8-8-8Z M7.5 12a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z M9 8.5a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z M13.5 7.5a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z',
  chart: 'M4 20V4M4 20h16M8 16v-4M12 16V8M16 16v-7',
  wrench: 'M14.7 6.3a4 4 0 0 0-5.4 5.4L4 17l3 3 5.3-5.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2-2 2.6-2.6Z',
  phone: 'M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25c1.1.36 2.28.56 3.5.56a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.6 21 3 13.4 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.22.2 2.4.56 3.5a1 1 0 0 1-.25 1L6.6 10.8Z',
  mail: 'M4 6h16v12H4z M4 7l8 6 8-6',
  pin: 'M12 22s7-6.6 7-12a7 7 0 1 0-14 0c0 5.4 7 12 7 12Z M12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z',
  menu: 'M4 7h16M4 12h16M4 17h16',
  close: 'M6 6l12 12M18 6L6 18',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  check: 'M5 13l4 4L19 7',
  quote: 'M9 7H5.5A2.5 2.5 0 0 0 3 9.5V13a2 2 0 0 0 2 2h1v3l3-3h.5A2.5 2.5 0 0 0 12 12.5V9.5A2.5 2.5 0 0 0 9.5 7H9Zm9 0h-1.5A2.5 2.5 0 0 0 14 9.5V13a2 2 0 0 0 2 2h1v3l3-3h.5a2.5 2.5 0 0 0 2.5-2.5V9.5A2.5 2.5 0 0 0 20.5 7H18Z',
  star: 'M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7-6.2-3.8L5.8 21l1.6-7L2 9.2l7.1-.6L12 2Z',
  target: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z M12 12h.01',
  users: 'M17 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2 M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z M23 21v-2a4 4 0 0 0-3-3.87 M16 3.13a4 4 0 0 1 0 7.75',
  award: 'M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12Z M8.2 13.5 7 22l5-3 5 3-1.2-8.5',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z M12 7v5l3.5 2',
  shield: 'M12 3l7 3v6c0 4.6-3 8-7 9-4-1-7-4.4-7-9V6l7-3Z',
  ruler: 'M4 15l5-5 2 2 2-2 2 2 5-5 M4 15l5 5 10-10',
};

export default function Icon({ name, size = 24, strokeWidth = 1.8, className = '' }) {
  const d = paths[name];
  if (!d) return null;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  );
}
