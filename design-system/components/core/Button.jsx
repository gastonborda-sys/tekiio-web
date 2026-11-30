import React from 'react';
export function Button({variant='primary',size='md',disabled=false,children,onClick}){
const pad={sm:'8px 14px',md:'11px 20px',lg:'14px 26px'}[size];
const font={sm:'14px',md:'16px',lg:'18px'}[size];
const base={fontFamily:'var(--font-body)',fontWeight:600,fontSize:font,padding:pad,borderRadius:'var(--radius-pill)',border:'1px solid transparent',cursor:disabled?'not-allowed':'pointer',opacity:disabled?0.5:1,transition:'transform var(--duration-fast) var(--ease-standard),background var(--duration-fast) var(--ease-standard)',display:'inline-flex',alignItems:'center',gap:'8px'};
const variants={
primary:{background:'var(--color-teal)',color:'var(--color-cream)'},
accent:{background:'var(--color-cyan)',color:'var(--color-navy)'},
secondary:{background:'transparent',color:'var(--color-teal)',borderColor:'var(--color-teal)'},
ghost:{background:'transparent',color:'var(--color-teal)'}
};
return React.createElement('button',{style:{...base,...variants[variant]},disabled,onClick,
onMouseDown:e=>{if(!disabled)e.currentTarget.style.transform='scale(0.97)'},
onMouseUp:e=>{e.currentTarget.style.transform='scale(1)'},
onMouseLeave:e=>{e.currentTarget.style.transform='scale(1)'}},children);
}
