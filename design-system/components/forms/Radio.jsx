import React from 'react';
export function Radio({checked,onChange,label}){
return React.createElement('label',{style:{display:'inline-flex',alignItems:'center',gap:'10px',fontFamily:'var(--font-body)',fontSize:'15px',color:'var(--color-teal)',cursor:'pointer'}},
React.createElement('span',{onClick:()=>onChange&&onChange(),style:{width:20,height:20,borderRadius:'50%',border:'1.5px solid var(--color-border)',display:'inline-flex',alignItems:'center',justifyContent:'center'}},checked&&React.createElement('span',{style:{width:10,height:10,borderRadius:'50%',background:'var(--color-cyan)'}})),
label);
}
