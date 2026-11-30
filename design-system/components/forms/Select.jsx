import React from 'react';
export function Select({label,options=[],value,onChange}){
return React.createElement('label',{style:{display:'flex',flexDirection:'column',gap:'6px',fontFamily:'var(--font-body)'}},
label&&React.createElement('span',{style:{fontSize:'13px',fontWeight:600,color:'var(--color-teal)'}},label),
React.createElement('select',{value,onChange,style:{fontFamily:'var(--font-body)',fontSize:'16px',padding:'11px 14px',borderRadius:'var(--radius-sm)',border:'1px solid var(--color-border)',background:'var(--color-surface)',color:'var(--color-teal)'}},
options.map(o=>React.createElement('option',{key:o,value:o},o))));
}
