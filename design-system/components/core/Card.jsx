import React from 'react';
export function Card({children,padding='24px',elevated=false}){
return React.createElement('div',{style:{background:'var(--color-surface)',borderRadius:'var(--radius-md)',padding,border:'1px solid var(--color-border)',boxShadow:elevated?'var(--shadow-md)':'var(--shadow-sm)'}},children);
}
