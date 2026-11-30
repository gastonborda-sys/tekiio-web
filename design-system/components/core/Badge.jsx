import React from 'react';
export function Badge({tone='cyan',children}){
const tones={
cyan:{background:'color-mix(in srgb,var(--color-cyan) 18%,transparent)',color:'var(--color-accent-strong)'},
teal:{background:'color-mix(in srgb,var(--color-teal) 15%,transparent)',color:'var(--color-teal)'},
navy:{background:'var(--color-navy)',color:'var(--color-cream)'},
danger:{background:'color-mix(in srgb,var(--color-danger) 15%,transparent)',color:'var(--color-danger)'}
};
return React.createElement('span',{style:{...tones[tone],fontFamily:'var(--font-mono)',fontSize:'12px',fontWeight:700,textTransform:'uppercase',letterSpacing:'var(--tracking-annotation)',padding:'4px 10px',borderRadius:'var(--radius-pill)',display:'inline-block'}},children);
}
