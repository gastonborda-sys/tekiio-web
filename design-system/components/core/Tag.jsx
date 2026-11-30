import React from 'react';
export function Tag({children,onRemove}){
return React.createElement('span',{style:{display:'inline-flex',alignItems:'center',gap:'6px',fontFamily:'var(--font-body)',fontSize:'14px',color:'var(--color-teal)',background:'var(--color-surface)',border:'1px solid var(--color-border)',borderRadius:'var(--radius-pill)',padding:'4px 8px 4px 12px'}},children,onRemove&&React.createElement('button',{onClick:onRemove,'aria-label':'Remove',style:{border:'none',background:'transparent',cursor:'pointer',color:'var(--color-ink-muted)',fontSize:'14px',lineHeight:1}},'×'));
}
