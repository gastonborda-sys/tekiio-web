import React,{useState} from 'react';
export function Tabs({tabs=[],defaultIndex=0}){
const [i,setI]=useState(defaultIndex);
return React.createElement('div',null,
React.createElement('div',{style:{display:'flex',gap:'4px',borderBottom:'1px solid var(--color-border)'}},
tabs.map((t,idx)=>React.createElement('button',{key:t.label,onClick:()=>setI(idx),style:{fontFamily:'var(--font-body)',fontWeight:600,fontSize:'14px',padding:'10px 16px',border:'none',background:'transparent',color:idx===i?'var(--color-teal)':'var(--color-ink-muted)',borderBottom:idx===i?'2px solid var(--color-cyan)':'2px solid transparent',cursor:'pointer'}},t.label))),
React.createElement('div',{style:{padding:'16px 4px',fontFamily:'var(--font-body)',color:'var(--color-teal)'}},tabs[i]&&tabs[i].content));
}
