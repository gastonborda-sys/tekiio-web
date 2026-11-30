import React from 'react';
export function Input({placeholder,type='text',value,onChange,label,error}){
return React.createElement('label',{style:{display:'flex',flexDirection:'column',gap:'6px',fontFamily:'var(--font-body)'}},
label&&React.createElement('span',{style:{fontSize:'13px',fontWeight:600,color:'var(--color-teal)'}},label),
React.createElement('input',{type,placeholder,value,onChange,style:{fontFamily:'var(--font-body)',fontSize:'16px',padding:'11px 14px',borderRadius:'var(--radius-sm)',border:`1px solid ${error?'var(--color-danger)':'var(--color-border)'}`,background:'var(--color-surface)',color:'var(--color-teal)',outline:'none'}}),
error&&React.createElement('span',{style:{fontSize:'12px',color:'var(--color-danger)'}},error));
}
