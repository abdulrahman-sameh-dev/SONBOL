// Simple stroke icons drawn for Sonbol (no third-party assets).
const P = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const W = ({ children }: { children: React.ReactNode }) => (<svg width="40" height="40" viewBox="0 0 24 24" aria-hidden="true" {...P}>{children}</svg>);
export const Icons = {
  request: <W><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M9 8h6M9 12h6M9 16h3" /></W>,
  lab: <W><path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3" /><path d="M8 15h8" /></W>,
  engineer: <W><circle cx="12" cy="8" r="4" /><path d="M5 21c0-4 3-6 7-6s7 2 7 6" /><path d="m9.5 8 1.8 1.8L15 6.5" /></W>,
  inputs: <W><path d="M6 8h12l1 12H5z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /><path d="M12 12c-2 1-2 4 0 5 2-1 2-4 0-5z" /></W>,
  follow: <W><rect x="4" y="5" width="16" height="15" rx="2" /><path d="M8 3v4M16 3v4M4 10h16" /><path d="m9 15 2 2 4-4" /></W>,
} as const;
export type IconKey = keyof typeof Icons;
