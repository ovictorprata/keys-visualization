/** Ícones de traço simples, desenhados para o menu lateral */
const base = {
  width: 18,
  height: 18,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
};

export const IconPosition = () => (
  <svg {...base}>
    <rect x="3" y="4" width="18" height="13" rx="2" />
    <rect x="10" y="11.5" width="7" height="3" rx="1" />
    <path d="M9 21h6M12 17v4" />
  </svg>
);

export const IconKeys = () => (
  <svg {...base}>
    <rect x="2.5" y="6" width="19" height="12" rx="2" />
    <path d="M6 10h.01M9.5 10h.01M13 10h.01M16.5 10h1M7 14h10" />
  </svg>
);

export const IconAppearance = () => (
  <svg {...base}>
    <rect x="4" y="5" width="16" height="13" rx="3" />
    <path d="M4 14.5h16" />
    <path d="M9 9.5h6" />
  </svg>
);

export const IconMouse = () => (
  <svg {...base}>
    <rect x="6" y="3" width="12" height="18" rx="6" />
    <path d="M12 3v6M6 10h12" />
  </svg>
);

export const IconGeneral = () => (
  <svg {...base}>
    <path d="M4 7h10M18 7h2M4 17h4M12 17h8" />
    <circle cx="16" cy="7" r="2" />
    <circle cx="10" cy="17" r="2" />
  </svg>
);
