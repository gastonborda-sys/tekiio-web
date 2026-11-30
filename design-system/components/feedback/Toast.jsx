import React from 'react';
export function Toast({tone='navy',children}){
const tones={navy:{background:'var(--color-navy)',color:'var(--color-cream)'},cyan:{background:'var(--color-cyan)',color:'var(--color-navy)'},danger:{background:'var(--color-danger)',color:'var(--color-cream)'}};
return React.createElement('div',{style:{...tones[tone],fontFamily:'var(--font-body)',fontSize:'14px',padding:'12px 18px',borderRadius:'var(--radius-md)',boxShadow:'var(--shadow-md)',display:'inline-flex',alignItems:'center',gap:'10px'}},children);
}
