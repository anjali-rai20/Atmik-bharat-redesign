export function ServiceIcon({ name }) {
  const s = { width: 26, height: 26, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round' };
  const icons = {
    mobile: <><rect x={6} y={2} width={12} height={20} rx={2.5} /><line x1={10} y1={18} x2={14} y2={18} /></>,
    web: <><rect x={3} y={4} width={18} height={16} rx={2} /><line x1={3} y1={9} x2={21} y2={9} /><circle cx={6} cy={6.5} r={0.4} /><circle cx={8} cy={6.5} r={0.4} /></>,
    chat: <><path d="M21 11.5a8.4 8.4 0 0 1-11.7 7.7L3 21l1.8-6.3A8.5 8.5 0 1 1 21 11.5Z" /><circle cx={8.5} cy={11.5} r={0.5} /><circle cx={12} cy={11.5} r={0.5} /><circle cx={15.5} cy={11.5} r={0.5} /></>,
    analytics: <><line x1={4} y1={20} x2={20} y2={20} /><rect x={6} y={12} width={3} height={6} rx={1} /><rect x={11} y={8} width={3} height={10} rx={1} /><rect x={16} y={4} width={3} height={14} rx={1} /></>,
    gear: <><circle cx={12} cy={12} r={3} /><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9 17 7M7 17l-2.1 2.1" /></>,
    cloud: <path d="M7 18a4 4 0 0 1-.5-7.97A6 6 0 0 1 18 8.5a3.5 3.5 0 0 1-.5 9.5H7Z" />,
    brain: <><circle cx={7} cy={8} r={2} /><circle cx={17} cy={8} r={2} /><circle cx={12} cy={16} r={2} /><line x1={8.7} y1={9.2} x2={11} y2={14.5} /><line x1={15.3} y1={9.2} x2={13} y2={14.5} /><line x1={9} y1={8} x2={15} y2={8} /></>,
    chip: <><rect x={7} y={7} width={10} height={10} rx={2} /><line x1={10} y1={3} x2={10} y2={7} /><line x1={14} y1={3} x2={14} y2={7} /><line x1={10} y1={17} x2={10} y2={21} /><line x1={14} y1={17} x2={14} y2={21} /><line x1={3} y1={10} x2={7} y2={10} /><line x1={3} y1={14} x2={7} y2={14} /><line x1={17} y1={10} x2={21} y2={10} /><line x1={17} y1={14} x2={21} y2={14} /></>,
    server: <><rect x={3} y={4} width={18} height={6} rx={2} /><rect x={3} y={14} width={18} height={6} rx={2} /><circle cx={7} cy={7} r={0.4} /><circle cx={7} cy={17} r={0.4} /></>,
    gateway: <><path d="M12 2 4 6v6c0 5 3.5 8 8 10 4.5-2 8-5 8-10V6l-8-4Z" /><path d="M9 12l2 2 4-4" /></>,
    api: <><path d="M8 4 4 8l4 4M16 4l4 4-4 4" /><line x1={13} y1={4} x2={11} y2={16} /></>,
    custom: <><line x1={4} y1={8} x2={20} y2={8} /><line x1={4} y1={16} x2={20} y2={16} /><circle cx={9} cy={8} r={2} /><circle cx={15} cy={16} r={2} /></>,
  };
  return <svg {...s}>{icons[name] || icons.custom}</svg>;
}

export function ContactIcon({ name }) {
  const s = { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' };
  const icons = {
    pin: <><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx={12} cy={10} r={3} /></>,
    mail: <><rect x={3} y={5} width={18} height={14} rx={2} /><path d="m3 7 9 6 9-6" /></>,
    phone: <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3-8.6A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .3 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.5 2.8.6a2 2 0 0 1 1.7 2Z" />,
    clock: <><circle cx={12} cy={12} r={9} /><path d="M12 7v5l3 2" /></>,
  };
  return <svg {...s}>{icons[name] || icons.pin}</svg>;
}

export function SocialIcon({ name }) {
  const s = { width: 18, height: 18, viewBox: '0 0 24 24', fill: 'currentColor' };
  const paths = {
    x: 'M18.9 2H22l-7.3 8.3L23 22h-6.8l-5-6.6L5.5 22H2.4l7.8-8.9L1.6 2h6.9l4.5 6 5.9-6Zm-1.2 18h1.9L7.4 4H5.4l12.3 16Z',
    fb: 'M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.4v7A10 10 0 0 0 22 12Z',
    ig: 'M12 2.2c3.2 0 3.6 0 4.9.07 1.2.06 1.8.26 2.2.43.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.17.4.37 1 .43 2.2.06 1.3.07 1.7.07 4.9s0 3.6-.07 4.9c-.06 1.2-.26 1.8-.43 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.17-1 .37-2.2.43-1.3.06-1.7.07-4.9.07s-3.6 0-4.9-.07c-1.2-.06-1.8-.26-2.2-.43-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.17-.4-.37-1-.43-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.07-4.9c.06-1.2.26-1.8.43-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.17 1-.37 2.2-.43C8.4 2.2 8.8 2.2 12 2.2Zm0 3.2A6.6 6.6 0 1 0 18.6 12 6.6 6.6 0 0 0 12 5.4Zm0 10.9A4.3 4.3 0 1 1 16.3 12 4.3 4.3 0 0 1 12 16.3Zm6.8-11.2a1.5 1.5 0 1 1-1.5-1.5 1.5 1.5 0 0 1 1.5 1.5Z',
    wa: 'M12 2a10 10 0 0 0-8.6 15l-1.3 4.8 4.9-1.3A10 10 0 1 0 12 2Zm5.8 14.2c-.25.7-1.45 1.34-2 1.4-.53.06-1.18.08-1.9-.12a16 16 0 0 1-1.7-.64 12.6 12.6 0 0 1-4.86-4.3c-.36-.5-1.2-1.6-1.2-3.05s.76-2.17 1.03-2.47a1.08 1.08 0 0 1 .78-.36h.56c.18 0 .42-.07.65.5l.92 2.22c.07.16.12.34.02.55-.34.7-.7.96-.36 1.55a8 8 0 0 0 3.6 3.16c.42.18.66.15.9-.09.18-.18.78-.9.99-1.22.2-.31.4-.25.67-.15l2.06.97c.27.13.45.2.51.3.06.12.06.66-.19 1.36Z',
  };
  return <svg {...s}><path d={paths[name]} /></svg>;
}

export function ArrowIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function QuoteIcon() {
  return (
    <svg width={34} height={34} viewBox="0 0 24 24" fill="#1d4ed8" opacity={0.22}>
      <path d="M10 7H6a3 3 0 0 0-3 3v7h7v-7H6a1 1 0 0 1 1-1h3V7zm11 0h-4a3 3 0 0 0-3 3v7h7v-7h-4a1 1 0 0 1 1-1h3V7z" />
    </svg>
  );
}

export function LogoIcon() {
  return (
    <svg width={20} height={20} viewBox="0 0 24 24" fill="none">
      <path d="M12 3 L20.5 19 H15.5 L12 11.5 L8.5 19 H3.5 Z" fill="#fff" />
      <circle cx={12} cy={16.2} r={1.6} fill="#bfdbfe" />
    </svg>
  );
}
