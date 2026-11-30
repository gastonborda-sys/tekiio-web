// Tekiio Design System — tipos como documentación
export declare function Badge(p:{tone?:"cyan"|"teal"|"navy"|"danger";children?:any}):any;
export declare function Button(p:{variant?:"primary"|"accent"|"secondary"|"ghost";size?:"sm"|"md"|"lg";disabled?:boolean;loading?:boolean;children?:any;onClick?:()=>void}):any;
export declare function Card(p:{title?:string;children?:any;icon?:string;tone?:"light"|"cream"|"dark";seed?:number;href?:string;motif?:boolean;padding?:string;onClick?:()=>void}):any;
export declare function Fondo(p:{image?:string;tone?:"light"|"dark";children?:any;minHeight?:number;padding?:string;radius?:string;position?:string}):any;
export declare function IconButton(p:{icon?:any;size?:number;variant?:"ghost"|"solid"|"outline";onClick?:()=>void;label:string}):any;
export declare function Metrica(p:{value:string|number;sign?:string;unit?:string;label?:string;context?:string;size?:number;align?:"center"|"left"}):any;
export declare function Tag(p:{children?:any;onRemove?:()=>void}):any;
export declare function Dialog(p:{open?:boolean;onClose?:()=>void;title?:string;children?:any}):any;
export declare function Toast(p:{tone?:"navy"|"cyan"|"danger";children?:any}):any;
export declare function Tooltip(p:{label:string;children?:any}):any;
export declare function Checkbox(p:{checked?:boolean;onChange?:(v:boolean)=>void;label?:string;disabled?:boolean}):any;
export declare function Input(p:{placeholder?:string;type?:string;value?:string;onChange?:(e:any)=>void;label?:string;error?:string;disabled?:boolean}):any;
export declare function Radio(p:{checked?:boolean;onChange?:()=>void;label?:string;name?:string;disabled?:boolean}):any;
export declare function Select(p:{label?:string;options?:string[];value?:string;onChange?:(e:any)=>void;disabled?:boolean}):any;
export declare function Switch(p:{checked?:boolean;onChange?:(v:boolean)=>void;label?:string;disabled?:boolean}):any;
export declare function Paneles(p:{items?:{number:string;title:string;subtitle?:string;description?:string;image?:string}[];defaultIndex?:number;height?:number;size?:number}):any;
