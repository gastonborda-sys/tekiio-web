/* @ds-bundle: {"format":4,"namespace":"TekiioDesignSystem_6d691f","components":[{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Card","sourcePath":"components/core/Card.jsx"},{"name":"IconButton","sourcePath":"components/core/IconButton.jsx"},{"name":"Metrica","sourcePath":"components/core/Metrica.jsx"},{"name":"Tag","sourcePath":"components/core/Tag.jsx"},{"name":"Dialog","sourcePath":"components/feedback/Dialog.jsx"},{"name":"Toast","sourcePath":"components/feedback/Toast.jsx"},{"name":"Tooltip","sourcePath":"components/feedback/Tooltip.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Radio","sourcePath":"components/forms/Radio.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"},{"name":"Switch","sourcePath":"components/forms/Switch.jsx"},{"name":"Paneles","sourcePath":"components/navigation/Paneles.jsx"}]} */

(() => {

const __ds_ns = (window.TekiioDesignSystem_6d691f = window.TekiioDesignSystem_6d691f || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Badge.jsx
try { (() => {
function Badge({tone='cyan',children}){
const tones={
cyan:{background:'var(--color-cyan-25)',color:'var(--color-accent-strong)'},
teal:{background:'var(--color-teal-25)',color:'var(--color-teal)'},
navy:{background:'var(--color-navy)',color:'var(--color-cream)'},
danger:{background:'var(--color-danger)',color:'var(--color-cream)'}
};
return React.createElement('span',{style:{...tones[tone],font:'var(--text-annotation)',textTransform:'uppercase',letterSpacing:'var(--tracking-annotation)',padding:'5px 12px',borderRadius:'var(--radius-pill)',display:'inline-block'}},children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function Arrow(){
return React.createElement('svg',{width:16,height:16,viewBox:'0 0 16 16','aria-hidden':'true'},React.createElement('path',{d:'M3 8h9M8.5 4l4 4-4 4',fill:'none',stroke:'currentColor',strokeWidth:1.8,strokeLinecap:'round',strokeLinejoin:'round'}));
}
function Spinner(){
return React.createElement('svg',{width:16,height:16,viewBox:'0 0 18 18','aria-hidden':'true',style:{animation:'tkSpin .9s linear infinite'}},
React.createElement('circle',{cx:9,cy:9,r:7,fill:'none',stroke:'currentColor',strokeOpacity:0.25,strokeWidth:2.2}),
React.createElement('path',{d:'M9 2a7 7 0 0 1 7 7',fill:'none',stroke:'currentColor',strokeWidth:2.2,strokeLinecap:'round'}));
}
function Button({variant='primary',size='md',disabled=false,loading=false,children,onClick}){
const pad={sm:'6px 6px 6px 18px',md:'8px 8px 8px 24px',lg:'10px 10px 10px 30px'}[size];
const minH={sm:44,md:52,lg:60}[size];
const node={sm:30,md:36,lg:42}[size];
const variants={
primary:{background:'var(--color-teal)',color:'var(--color-cream-light)',borderColor:'transparent',node:{background:'var(--color-cyan)',color:'var(--color-navy)'}},
accent:{background:'var(--color-cyan)',color:'var(--color-navy)',borderColor:'transparent',node:{background:'var(--color-navy)',color:'var(--color-cyan)'}},
secondary:{background:'transparent',color:'var(--color-teal)',borderColor:'var(--color-teal)',node:{background:'transparent',color:'var(--color-teal)',boxShadow:'inset 0 0 0 1.5px var(--color-teal)'}},
ghost:{background:'transparent',color:'var(--color-teal)',borderColor:'transparent',node:{background:'var(--color-cyan-25)',color:'var(--color-teal)'}}
};
const v=variants[variant]||variants.primary;
const off=disabled||loading;
return React.createElement('button',{
type:'button',disabled,onClick,'aria-busy':loading?'true':undefined,
style:{display:'inline-flex',alignItems:'center',gap:'14px',minHeight:minH,boxSizing:'border-box',padding:pad,borderRadius:'var(--radius-pill)',
fontFamily:'var(--font-body)',fontWeight:500,fontSize:size==='sm'?'15px':'16px',lineHeight:1,
background:disabled?'var(--color-cream)':v.background,color:disabled?'var(--color-ink-muted)':v.color,
border:`1.5px solid ${disabled?'var(--color-border)':v.borderColor}`,
cursor:off?'not-allowed':'pointer',
transition:'background var(--duration-med) var(--ease-standard),border-color var(--duration-med) var(--ease-standard)'}},
React.createElement('span',null,children),
React.createElement('span',{'aria-hidden':'true',style:{width:node,height:node,flex:'none',borderRadius:'50%',display:'inline-flex',alignItems:'center',justifyContent:'center',
...(disabled?{background:'var(--color-border)',color:'var(--color-ink-muted)'}:v.node),
transition:'transform var(--duration-med) var(--ease-standard)'}},loading?React.createElement(Spinner):React.createElement(Arrow)));
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Card.jsx
try { (() => {
function Motif({seed=0,tone='light'}){
const dark=tone==='dark';
const c1=dark?'#C9EDF1':'#27B7C7';
const c2=dark?'#93DBE3':'#93DBE3';
const c3=dark?'#FFFFFF':'#C9EDF1';
const id='tkm'+seed+(dark?'d':'l');
return React.createElement('svg',{viewBox:'0 0 260 180',width:260,height:180,'aria-hidden':'true',focusable:'false',style:{position:'absolute',right:0,bottom:0,display:'block',pointerEvents:'none'}},
React.createElement('defs',null,
React.createElement('linearGradient',{id:id+'a',x1:'0',y1:'0',x2:'1',y2:'1'},
React.createElement('stop',{offset:'0',stopColor:c2,stopOpacity:0.55}),
React.createElement('stop',{offset:'1',stopColor:c3,stopOpacity:0.05})),
React.createElement('linearGradient',{id:id+'b',x1:'1',y1:'0',x2:'0',y2:'1'},
React.createElement('stop',{offset:'0',stopColor:c1,stopOpacity:0.38}),
React.createElement('stop',{offset:'1',stopColor:c3,stopOpacity:0})),
React.createElement('clipPath',{id:id+'c'},React.createElement('rect',{x:0,y:0,width:260,height:180}))),
React.createElement('g',{clipPath:`url(#${id}c)`},
React.createElement('circle',{cx:200+seed*6,cy:150-seed*4,r:92+seed*8,fill:`url(#${id}a)`}),
React.createElement('circle',{cx:120-seed*5,cy:186+seed*3,r:78+seed*6,fill:`url(#${id}b)`}),
React.createElement('path',{d:`M -20 ${150-seed*10} C 60 ${96-seed*6}, 150 ${120-seed*4}, 280 ${40-seed*8}`,fill:'none',stroke:c1,strokeOpacity:0.45,strokeWidth:1}),
React.createElement('path',{d:`M -20 ${176-seed*6} C 80 ${150-seed*4}, 170 ${160-seed*2}, 280 ${96-seed*6}`,fill:'none',stroke:c1,strokeOpacity:0.28,strokeWidth:1}),
React.createElement('circle',{cx:150+seed*14,cy:72+seed*10,r:120+seed*10,fill:'none',stroke:c1,strokeOpacity:0.35,strokeWidth:1}),
React.createElement('circle',{cx:64+seed*20,cy:104-seed*6,r:5,fill:c1})));
}
function Arrow(){
return React.createElement('svg',{width:20,height:20,viewBox:'0 0 20 20','aria-hidden':'true'},React.createElement('path',{d:'M4 10h11M10.5 5l5 5-5 5',fill:'none',stroke:'currentColor',strokeWidth:1.8,strokeLinecap:'round',strokeLinejoin:'round'}));
}
function Card({title,children,icon,tone='light',seed=0,href,motif=true,padding='32px',onClick}){
const dark=tone==='dark';
const cream=tone==='cream';
const surface=dark?{background:'linear-gradient(145deg,var(--color-teal) 0%,var(--color-navy) 100%)'}
:{background:cream?'var(--color-cream)':'var(--color-bg)',boxShadow:'inset 0 0 0 1px var(--color-border)'};
const fg=dark?'var(--color-cream-light)':'var(--color-navy)';
const sub=dark?'var(--color-cyan-pale)':'var(--color-ink-muted)';
const Tag=href?'a':'div';
return React.createElement(Tag,{href,onClick,
style:{position:'relative',display:'flex',flexDirection:'column',minHeight:300,padding,borderRadius:'var(--radius-lg)',overflow:'hidden',textDecoration:'none',
transition:'transform var(--duration-med) var(--ease-standard)',...surface}},
motif&&React.createElement(Motif,{seed,tone:dark?'dark':'light'}),
icon&&React.createElement('img',{src:icon,alt:'','aria-hidden':'true',style:{position:'absolute',right:22,top:18,width:92,height:92,display:'block'}}),
React.createElement('span',{style:{position:'relative',display:'flex',flexDirection:'column',gap:'12px',maxWidth:'72%'}},
title&&React.createElement('span',{style:{fontFamily:'var(--font-display)',fontWeight:700,fontSize:'26px',lineHeight:1.15,textTransform:'uppercase',color:fg}},title),
children&&React.createElement('span',{style:{font:'var(--text-body)',color:dark?sub:'var(--color-teal)'}},children)),
href&&React.createElement('span',{'aria-hidden':'true',style:{position:'relative',marginTop:'auto',display:'inline-flex',alignItems:'center',justifyContent:'center',width:44,height:44,borderRadius:'50%',
color:dark?'var(--color-cyan)':'var(--color-teal)',background:dark?'rgba(255,255,255,0.10)':'var(--color-cream)',
transition:'transform var(--duration-med) var(--ease-standard)'}},React.createElement(Arrow)));
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Card.jsx", error: String((e && e.message) || e) }); }

// components/core/IconButton.jsx
try { (() => {
function IconButton({icon,size=44,variant='ghost',onClick,label}){
const variants={
ghost:{background:'transparent',color:'var(--color-teal)'},
solid:{background:'var(--color-cyan)',color:'var(--color-navy)'},
outline:{background:'transparent',color:'var(--color-teal)',boxShadow:'inset 0 0 0 1.5px var(--color-teal)'}
};
return React.createElement('button',{type:'button','aria-label':label,onClick,
style:{width:size,height:size,minWidth:44,minHeight:44,borderRadius:'var(--radius-pill)',border:'none',display:'inline-flex',alignItems:'center',justifyContent:'center',cursor:'pointer',
transition:'background var(--duration-med) var(--ease-standard)',...variants[variant]}},icon);
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/core/Metrica.jsx
try { (() => {
function Metrica({value,sign='',unit='',label,context,size=128,align='center'}){
const C=size;
return React.createElement('div',{style:{display:'inline-flex',flexDirection:'column',alignItems:align==='center'?'center':'flex-start',gap:0}},
React.createElement('p',{style:{margin:0,display:'flex',alignItems:'flex-start',fontFamily:'var(--font-figure)',fontWeight:700,color:'var(--color-ink-figure)',lineHeight:1,whiteSpace:'nowrap'},
'aria-label':`${sign?'Más de ':''}${value}${unit?' por ciento':''}${label?', '+label:''}`},
sign&&React.createElement('span',{'aria-hidden':'true',style:{fontSize:0.81*C,lineHeight:1,color:'var(--color-cyan)',marginRight:0.03*C}},sign),
React.createElement('span',{'aria-hidden':'true',style:{fontSize:C,lineHeight:1}},value),
unit&&React.createElement('span',{'aria-hidden':'true',style:{fontSize:0.67*C,lineHeight:1,color:'var(--color-cyan)',marginLeft:0.02*C}},unit)),
label&&React.createElement('p',{style:{margin:`${0.14*C}px 0 0`,font:'var(--text-body)',fontWeight:300,fontSize:0.21*C,lineHeight:1.2,textTransform:'uppercase',color:'var(--color-teal)',textAlign:align}},label),
React.createElement('span',{'aria-hidden':'true',style:{marginTop:0.12*C,width:1.02*C,height:0.049*C,borderRadius:'var(--radius-pill)',background:'var(--color-cyan)'}}),
context&&React.createElement('p',{style:{margin:`${0.1*C}px 0 0`,font:'var(--text-body)',fontSize:0.15*C,color:'var(--color-ink-muted)',textAlign:align}},context));
}
Object.assign(__ds_scope, { Metrica });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Metrica.jsx", error: String((e && e.message) || e) }); }

// components/core/Tag.jsx
try { (() => {
function Cross(){
return React.createElement('svg',{width:12,height:12,viewBox:'0 0 12 12','aria-hidden':'true'},React.createElement('path',{d:'M3 3l6 6M9 3l-6 6',fill:'none',stroke:'currentColor',strokeWidth:1.6,strokeLinecap:'round'}));
}
function Tag({children,onRemove}){
return React.createElement('span',{style:{display:'inline-flex',alignItems:'center',gap:'8px',fontFamily:'var(--font-body)',fontWeight:500,fontSize:'15px',color:'var(--color-teal)',background:'var(--color-bg)',boxShadow:'inset 0 0 0 1px var(--color-border)',borderRadius:'var(--radius-pill)',minHeight:36,padding:onRemove?'0 6px 0 16px':'0 16px'}},
children,
onRemove&&React.createElement('button',{type:'button',onClick:onRemove,'aria-label':'Quitar',style:{width:24,height:24,border:'none',background:'transparent',cursor:'pointer',color:'var(--color-ink-muted)',display:'inline-flex',alignItems:'center',justifyContent:'center',borderRadius:'50%'}},React.createElement(Cross)));
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Tag.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Dialog.jsx
try { (() => {
const {useRef,useEffect} = React;
function Dialog({open,onClose,title,children}){
const ref=useRef(null);
const prev=useRef(null);
useEffect(()=>{
if(!open)return;
prev.current=document.activeElement;
const box=ref.current;
if(box){const f=box.querySelector('button,[href],input,select,textarea,[tabindex]:not([tabindex="-1"])');(f||box).focus();}
const onKey=e=>{
if(e.key==='Escape'){e.stopPropagation();onClose&&onClose();return;}
if(e.key!=='Tab'||!box)return;
const items=box.querySelectorAll('button,[href],input,select,textarea,[tabindex]:not([tabindex="-1"])');
if(!items.length)return;
const first=items[0],last=items[items.length-1];
if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
};
document.addEventListener('keydown',onKey,true);
return()=>{document.removeEventListener('keydown',onKey,true);if(prev.current&&prev.current.focus)prev.current.focus();};
},[open,onClose]);
if(!open)return null;
return React.createElement('div',{style:{position:'fixed',inset:0,background:'var(--color-navy-75)',display:'flex',alignItems:'center',justifyContent:'center',zIndex:100},onClick:e=>{if(e.target===e.currentTarget)onClose&&onClose();}},
React.createElement('div',{ref,role:'dialog','aria-modal':'true','aria-label':title,tabIndex:-1,
style:{background:'var(--color-bg)',borderRadius:'var(--radius-lg)',padding:'28px',maxWidth:'460px',width:'90%',boxShadow:'var(--shadow-md)',outline:'none'}},
React.createElement('div',{style:{display:'flex',justifyContent:'space-between',alignItems:'flex-start',gap:'16px',marginBottom:'14px'}},
React.createElement('h2',{style:{font:'var(--text-h3)',textTransform:'uppercase',color:'var(--color-teal)',margin:0}},title),
React.createElement('button',{type:'button',onClick:onClose,'aria-label':'Cerrar',style:{width:44,height:44,flex:'none',border:'none',background:'transparent',cursor:'pointer',color:'var(--color-ink-muted)',borderRadius:'50%',display:'inline-flex',alignItems:'center',justifyContent:'center'}},
React.createElement('svg',{width:16,height:16,viewBox:'0 0 16 16','aria-hidden':'true'},React.createElement('path',{d:'M4 4l8 8M12 4l-8 8',fill:'none',stroke:'currentColor',strokeWidth:1.8,strokeLinecap:'round'})))),
React.createElement('div',{style:{font:'var(--text-body)',color:'var(--color-teal)'}},children)));
}
Object.assign(__ds_scope, { Dialog });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Dialog.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Toast.jsx
try { (() => {
function Toast({tone='navy',children}){
const tones={navy:{background:'var(--color-navy)',color:'var(--color-cream-light)'},cyan:{background:'var(--color-cyan)',color:'var(--color-navy)'},danger:{background:'var(--color-danger)',color:'var(--color-cream-light)'}};
return React.createElement('div',{role:'status',style:{...tones[tone],font:'var(--text-body)',fontSize:'15px',padding:'14px 20px',borderRadius:'var(--radius-md)',boxShadow:'var(--shadow-md)',display:'inline-flex',alignItems:'center',gap:'12px'}},children);
}
Object.assign(__ds_scope, { Toast });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Toast.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Tooltip.jsx
try { (() => {
const {useState} = React;
function Tooltip({label,children}){
const [show,setShow]=useState(false);
return React.createElement('span',{style:{position:'relative',display:'inline-block'},
onMouseEnter:()=>setShow(true),onMouseLeave:()=>setShow(false),
onFocus:()=>setShow(true),onBlur:()=>setShow(false),
onKeyDown:e=>{if(e.key==='Escape')setShow(false);}},
children,
show&&React.createElement('span',{role:'tooltip',style:{position:'absolute',bottom:'125%',left:'50%',transform:'translateX(-50%)',background:'var(--color-navy)',color:'var(--color-cream-light)',font:'var(--text-annotation)',padding:'6px 10px',borderRadius:'var(--radius-sm)',whiteSpace:'nowrap',boxShadow:'var(--shadow-sm)',pointerEvents:'none'}},label));
}
Object.assign(__ds_scope, { Tooltip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Tooltip.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
function Checkbox({checked=false,onChange,label,disabled=false}){
return React.createElement('label',{style:{display:'inline-flex',alignItems:'center',gap:'12px',minHeight:44,font:'var(--text-body)',fontSize:'16px',color:disabled?'var(--color-ink-muted)':'var(--color-teal)',cursor:disabled?'not-allowed':'pointer'}},
React.createElement('span',{style:{position:'relative',width:22,height:22,flex:'none'}},
React.createElement('input',{type:'checkbox',checked,disabled,onChange:e=>onChange&&onChange(e.target.checked),
style:{position:'absolute',inset:0,width:'100%',height:'100%',margin:0,opacity:0,cursor:'inherit'}}),
React.createElement('span',{'aria-hidden':'true',style:{position:'absolute',inset:0,borderRadius:'6px',boxShadow:'inset 0 0 0 1.5px var(--color-teal-light)',background:checked?'var(--color-cyan)':'var(--color-bg)',display:'flex',alignItems:'center',justifyContent:'center',transition:'background var(--duration-fast) var(--ease-standard)'}},
checked&&React.createElement('svg',{width:14,height:14,viewBox:'0 0 14 14'},React.createElement('path',{d:'M3 7.3l2.6 2.6L11 4.4',fill:'none',stroke:'var(--color-navy)',strokeWidth:2,strokeLinecap:'round',strokeLinejoin:'round'})))),
label);
}
Object.assign(__ds_scope, { Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
const {useState} = React;
function Input({placeholder,type='text',value,onChange,label,error,disabled=false}){
const [f,setF]=useState(false);
return React.createElement('label',{style:{display:'flex',flexDirection:'column',gap:'8px',fontFamily:'var(--font-body)'}},
label&&React.createElement('span',{style:{fontSize:'15px',fontWeight:500,color:'var(--color-teal)'}},label),
React.createElement('input',{type,placeholder,value,onChange,disabled,
onFocus:()=>setF(true),onBlur:()=>setF(false),
'aria-invalid':error?'true':undefined,
style:{font:'var(--text-body)',height:48,padding:'0 16px',borderRadius:'var(--radius-md)',border:'none',
background:disabled?'var(--color-cream)':'var(--color-bg)',color:'var(--color-teal)',outline:'none',
boxShadow:error?'inset 0 0 0 1.5px var(--color-danger)':(f?'inset 0 0 0 2px var(--color-teal), 0 0 0 4px var(--color-cyan-pale)':'inset 0 0 0 1.5px var(--color-teal-light)'),
transition:'box-shadow var(--duration-fast) var(--ease-standard)'}}),
error&&React.createElement('span',{role:'alert',style:{fontSize:'13px',color:'var(--color-danger)'}},error));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Radio.jsx
try { (() => {
function Radio({checked=false,onChange,label,name,disabled=false}){
return React.createElement('label',{style:{display:'inline-flex',alignItems:'center',gap:'12px',minHeight:44,font:'var(--text-body)',fontSize:'16px',color:disabled?'var(--color-ink-muted)':'var(--color-teal)',cursor:disabled?'not-allowed':'pointer'}},
React.createElement('span',{style:{position:'relative',width:22,height:22,flex:'none'}},
React.createElement('input',{type:'radio',name,checked,disabled,onChange:()=>onChange&&onChange(),
style:{position:'absolute',inset:0,width:'100%',height:'100%',margin:0,opacity:0,cursor:'inherit'}}),
React.createElement('span',{'aria-hidden':'true',style:{position:'absolute',inset:0,borderRadius:'50%',boxShadow:'inset 0 0 0 1.5px var(--color-teal-light)',display:'flex',alignItems:'center',justifyContent:'center'}},
checked&&React.createElement('span',{style:{width:11,height:11,borderRadius:'50%',background:'var(--color-cyan)'}}))),
label);
}
Object.assign(__ds_scope, { Radio });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Radio.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
const {useState} = React;
function Select({label,options=[],value,onChange,disabled=false}){
const [f,setF]=useState(false);
return React.createElement('label',{style:{display:'flex',flexDirection:'column',gap:'8px',fontFamily:'var(--font-body)'}},
label&&React.createElement('span',{style:{fontSize:'15px',fontWeight:500,color:'var(--color-teal)'}},label),
React.createElement('select',{value,onChange,disabled,onFocus:()=>setF(true),onBlur:()=>setF(false),
style:{font:'var(--text-body)',height:48,padding:'0 16px',borderRadius:'var(--radius-md)',border:'none',background:disabled?'var(--color-cream)':'var(--color-bg)',color:'var(--color-teal)',outline:'none',
boxShadow:f?'inset 0 0 0 2px var(--color-teal), 0 0 0 4px var(--color-cyan-pale)':'inset 0 0 0 1.5px var(--color-teal-light)',
transition:'box-shadow var(--duration-fast) var(--ease-standard)'}},
options.map(o=>React.createElement('option',{key:o,value:o},o))));
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// components/forms/Switch.jsx
try { (() => {
function Switch({checked=false,onChange,label,disabled=false}){
return React.createElement('label',{style:{display:'inline-flex',alignItems:'center',gap:'12px',minHeight:44,font:'var(--text-body)',fontSize:'16px',color:disabled?'var(--color-ink-muted)':'var(--color-teal)',cursor:disabled?'not-allowed':'pointer'}},
React.createElement('span',{style:{position:'relative',width:42,height:24,flex:'none'}},
React.createElement('input',{type:'checkbox',role:'switch',checked,disabled,onChange:e=>onChange&&onChange(e.target.checked),
style:{position:'absolute',inset:0,width:'100%',height:'100%',margin:0,opacity:0,cursor:'inherit'}}),
React.createElement('span',{'aria-hidden':'true',style:{position:'absolute',inset:0,borderRadius:'var(--radius-pill)',background:checked?'var(--color-cyan)':'var(--color-teal-pale)',transition:'background var(--duration-fast) var(--ease-standard)'}},
React.createElement('span',{style:{position:'absolute',top:3,left:checked?21:3,width:18,height:18,borderRadius:'50%',background:'var(--color-cream-light)',transition:'left var(--duration-fast) var(--ease-standard)'}}))),
label);
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Switch.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Paneles.jsx
try { (() => {
const {useState} = React;
function Paneles({items=[],defaultIndex=0,height=600,size=125}){
const [sel,setSel]=useState(defaultIndex);
return React.createElement('div',{style:{display:'flex',height,borderRadius:'var(--radius-xl)',overflow:'hidden',background:'var(--color-bg)',boxShadow:'inset 0 0 0 1px var(--color-border)'}},
items.map((it,i)=>{
const on=sel===i;
const pick=()=>setSel(i);
return React.createElement('button',{key:it.number||i,type:'button','aria-pressed':on?'true':'false',
onClick:pick,onMouseEnter:pick,onFocus:pick,
style:{flex:on?1.9:1,minWidth:0,position:'relative',border:0,padding:0,background:'transparent',cursor:'pointer',fontFamily:'inherit',textAlign:'left',overflow:'hidden',
transition:'flex var(--duration-slow) var(--ease-standard)'}},
it.image&&React.createElement('img',{src:it.image,alt:'','aria-hidden':'true',style:{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'cover',opacity:on?1:0,transition:'opacity var(--duration-med) var(--ease-standard)'}}),
React.createElement('span',{'aria-hidden':'true',style:{position:'absolute',inset:0,background:'linear-gradient(180deg,rgba(12,17,35,0.25) 0%,rgba(12,17,35,0.82) 100%)',opacity:on?1:0,transition:'opacity var(--duration-med) var(--ease-standard)'}}),
React.createElement('span',{style:{position:'relative',display:'flex',flexDirection:'column',height:'100%',boxSizing:'border-box',padding:'44px 36px 40px'}},
React.createElement('span',{style:{fontFamily:'var(--font-figure)',fontWeight:700,fontSize:size,lineHeight:0.92,color:on?'var(--color-cream-light)':'var(--color-navy)',transition:'color var(--duration-med)'}},it.number),
React.createElement('span',{'aria-hidden':'true',style:{margin:`${0.22*size}px 0 0`,width:on?0.77*size:0.22*size,height:3,borderRadius:2,background:'var(--color-cyan)',transition:'width var(--duration-slow) var(--ease-standard)'}}),
React.createElement('span',{style:{marginTop:'auto',display:'flex',flexDirection:'column',gap:'14px'}},
React.createElement('span',{style:{fontFamily:'var(--font-display)',fontWeight:700,fontSize:0.25*size,lineHeight:1.1,textTransform:'uppercase',color:on?'var(--color-cream-light)':'var(--color-navy)',transition:'color var(--duration-med)'}},it.title),
it.subtitle&&React.createElement('span',{style:{fontFamily:'var(--font-body)',fontWeight:300,fontSize:0.18*size,lineHeight:1.3,textTransform:'uppercase',color:on?'var(--color-cyan-pale)':'var(--color-ink-muted)',transition:'color var(--duration-med)'}},it.subtitle),
it.description&&React.createElement('span',{style:{font:'var(--text-body)',fontSize:0.16*size,color:on?'var(--color-cream-light)':'var(--color-teal)',maxHeight:on?240:0,opacity:on?1:0,overflow:'hidden',transition:'opacity var(--duration-med),max-height var(--duration-slow) var(--ease-standard)'}},it.description))));
}));
}
Object.assign(__ds_scope, { Paneles });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Paneles.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.Metrica = __ds_scope.Metrica;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.Dialog = __ds_scope.Dialog;

__ds_ns.Toast = __ds_scope.Toast;

__ds_ns.Tooltip = __ds_scope.Tooltip;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Radio = __ds_scope.Radio;

__ds_ns.Select = __ds_scope.Select;

__ds_ns.Switch = __ds_scope.Switch;

__ds_ns.Paneles = __ds_scope.Paneles;

})();
