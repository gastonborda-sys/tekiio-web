import React from 'react';
export function Checkbox({checked,onChange,label}){
return React.createElement('label',{style:{display:'inline-flex',alignItems:'center',gap:'10px',fontFamily:'var(--font-body)',fontSize:'15px',color:'var(--color-teal)',cursor:'pointer'}},
React.createElement('span',{onClick:()=>onChange&&onChange(!checked),style:{width:20,height:20,borderRadius:'6px',border:'1.5px solid var(--color-border)',background:checked?'var(--color-cyan)':'var(--color-surface)',display:'inline-flex',alignItems:'center',justifyContent:'center',transition:'background var(--duration-fast)'}},checked&&React.createElement('span',{style:{color:'var(--color-navy)',fontSize:13,lineHeight:1}},'✓')),
label);
}
