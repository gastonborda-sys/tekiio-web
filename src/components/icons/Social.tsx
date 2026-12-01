// ref: Main.dc.html:L1672-L1675 y L1330-L1336 (íconos de redes, SVG)
const P = { viewBox: '0 0 24 24', width: 22, height: 22, 'aria-hidden': true, focusable: false } as const;
export const SocialIcon = ({ name }: { name: 'instagram' | 'linkedin' | 'youtube' | 'facebook' }) => {
  if (name === 'instagram') return (<svg {...P}><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="1.8" /><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" strokeWidth="1.8" /><circle cx="17.3" cy="6.7" r="1.2" fill="currentColor" /></svg>);
  if (name === 'linkedin') return (<svg {...P}><path fill="currentColor" d="M6.9 9.5H3.7V20h3.2V9.5zM5.3 4.2a1.9 1.9 0 100 3.8 1.9 1.9 0 000-3.8zM20.3 20v-5.8c0-3.1-1.7-4.6-3.9-4.6-1.8 0-2.6 1-3 1.7V9.5h-3.2V20h3.2v-5.8c0-1.5.3-3 2.2-3s2 1.7 2 3.1V20h2.7z" /></svg>);
  if (name === 'youtube') return (<svg {...P}><rect x="2.5" y="5.5" width="19" height="13" rx="4" fill="none" stroke="currentColor" strokeWidth="1.8" /><path fill="currentColor" d="M10 9.3v5.4l4.7-2.7z" /></svg>);
  return (<svg {...P}><path fill="currentColor" d="M13.5 21v-7.8h2.6l.4-3.1h-3V8.2c0-.9.3-1.5 1.6-1.5h1.6V3.9c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.3H7.9v3.1h2.6V21h3z" /></svg>);
};
