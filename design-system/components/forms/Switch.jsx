import React from 'react';
export function Switch({checked,onChange,label}){
return React.createElement('label',{style:{display:'inline-flex',alignItems:'center',gap:'10px',fontFamily:'var(--font-body)',fontSize:'15px',color:'var(--color-teal)',cursor:'pointer'}},
React.createElement('span',{onClick:()=>onChange&&onChange(!checked),style:{width:38,height:22,borderRadius:'var(--radius-pill)',background:checked?'var(--color-cyan)':'var(--color-border)',position:'relative',transition:'background var(--duration-fast)'}},
React.createElement('span',{style:{position:'absolute',top:2,left:checked?18:2,width:18,height:18,borderRadius:'50%',background:'var(--color-cream-light)',transition:'left var(--duration-fast) var(--ease-standard)'}})),
label);
}
