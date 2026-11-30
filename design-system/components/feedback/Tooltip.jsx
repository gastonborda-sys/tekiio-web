import React,{useState} from 'react';
export function Tooltip({label,children}){
const [show,setShow]=useState(false);
return React.createElement('span',{style:{position:'relative',display:'inline-block'},onMouseEnter:()=>setShow(true),onMouseLeave:()=>setShow(false)},
children,
show&&React.createElement('span',{style:{position:'absolute',bottom:'125%',left:'50%',transform:'translateX(-50%)',background:'var(--color-navy)',color:'var(--color-cream)',fontFamily:'var(--font-mono)',fontSize:'12px',padding:'5px 9px',borderRadius:'var(--radius-sm)',whiteSpace:'nowrap',boxShadow:'var(--shadow-sm)'}},label));
}
