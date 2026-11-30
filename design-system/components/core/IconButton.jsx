import React from 'react';
export function IconButton({icon,size=40,variant='ghost',onClick,label}){
const variants={
ghost:{background:'transparent',color:'var(--color-teal)'},
solid:{background:'var(--color-cyan)',color:'var(--color-navy)'},
outline:{background:'transparent',color:'var(--color-teal)',border:'1px solid var(--color-border)'}
};
return React.createElement('button',{'aria-label':label,onClick,style:{width:size,height:size,borderRadius:'var(--radius-pill)',border:'none',display:'inline-flex',alignItems:'center',justifyContent:'center',cursor:'pointer',transition:'background var(--duration-fast) var(--ease-standard)',...variants[variant]}},icon);
}
