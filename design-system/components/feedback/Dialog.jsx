import React from 'react';
export function Dialog({open,onClose,title,children}){
if(!open)return null;
return React.createElement('div',{style:{position:'fixed',inset:0,background:'color-mix(in srgb,var(--color-navy) 55%,transparent)',display:'flex',alignItems:'center',justifyContent:'center',zIndex:100}},
React.createElement('div',{style:{background:'var(--color-surface)',borderRadius:'var(--radius-lg)',padding:'28px',maxWidth:'420px',width:'90%',boxShadow:'var(--shadow-md)'}},
React.createElement('div',{style:{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:'12px'}},
React.createElement('h3',{style:{font:'var(--text-h2)',fontSize:'22px',color:'var(--color-teal)',margin:0}},title),
React.createElement('button',{onClick:onClose,style:{border:'none',background:'transparent',fontSize:'20px',cursor:'pointer',color:'var(--color-ink-muted)'}},'×')),
React.createElement('div',{style:{font:'var(--text-body)',color:'var(--color-teal)'}},children)));
}
