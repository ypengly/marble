import {create} from "zustand";
export type Kind="ramp"|"funnel"|"spinner"|"finish";
export type Piece={id:string;kind:Kind;p:[number,number,number];r:number};
export type Marble={id:number;color:string;spawn:[number,number,number]};
export type Mode="free"|"race"|"challenge"|"sandbox";
export type Cam="overview"|"follow"|"first"|"cinematic";
const mk=(kind:Kind,x:number,y:number,r=0,i=Math.random()):Piece=>({id:String(i),kind,p:[x,y,0],r});
const DEFAULT=[mk("ramp",0,12),mk("ramp",1.5,9.2,Math.PI),mk("ramp",0,6.4),mk("spinner",0,6.85),mk("ramp",1.5,3.6,Math.PI),mk("funnel",-4.2,1.6),mk("finish",-4.2,.3)];
export const COLORS=["#e8503a","#2f9fd0","#f2c14e","#4caf72","#9b6bd1","#f3ead8"];
type S={pieces:Piece[];past:Piece[][];future:Piece[][];sel:string|null;tool:Kind;mode:Mode;cam:Cam;marbles:Marble[];done:number[];
running:boolean;speed:number;gravity:number;color:string;volume:number;time:number;started:boolean;run:number;
set:(s:Partial<S>)=>void;drop:(n:number)=>void;reset:()=>void;edit:(p:Piece[])=>void;undo:()=>void;redo:()=>void;place:(x:number,z:number)=>void};
let next=1;
export const useGame=create<S>((set,get)=>({
pieces:DEFAULT,past:[],future:[],sel:null,tool:"ramp",mode:"free",cam:"overview",marbles:[],done:[],
running:true,speed:1,gravity:9.81,color:COLORS[0],volume:.5,time:0,started:false,run:0,
set:s=>set(s),
drop:n=>set(s=>{
const count=Math.min(Math.max(Math.floor(n),0),60-s.marbles.length);
const roundOver=(s.mode==="challenge"&&(s.done.length>=10||s.time>=60))||
(s.mode==="race"&&s.started&&(s.done.length>0||s.marbles.length===0));
if(!count||roundOver)return {};
return {marbles:[...s.marbles,...Array.from({length:count},(_,i)=>({
id:next++,
color:s.mode==="race"?COLORS[(s.marbles.length+i)%COLORS.length]:s.color,
spawn:[-3+Math.random()*.4,14+((s.marbles.length+i)%5)*.7,(Math.random()-.5)*.6] as [number,number,number]
}))],started:true};
}),
reset:()=>set(s=>({marbles:[],done:[],time:0,started:false,run:s.run+1})),
edit:pieces=>set(s=>({pieces,past:[...s.past,s.pieces].slice(-50),future:[]})),
undo:()=>set(s=>s.past.length?{pieces:s.past.at(-1)!,past:s.past.slice(0,-1),future:[s.pieces,...s.future]}:{}),
redo:()=>set(s=>s.future.length?{pieces:s.future[0],future:s.future.slice(1),past:[...s.past,s.pieces]}:{}),
place:(x,z)=>{const s=get(),n={...mk(s.tool,Math.round(x*2)/2,s.tool==="finish"?.3:3),id:crypto.randomUUID()};n.p[2]=Math.round(z*2)/2;s.edit([...s.pieces,n]);set({sel:n.id});}
}));
