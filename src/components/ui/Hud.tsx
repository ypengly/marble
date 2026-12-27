import {useState} from "react";
import {useGame,COLORS,Mode,Cam,Kind,Piece} from "../../store/gameStore";
import {unlock} from "../../systems/AudioSystem";

const kinds:Kind[]=["ramp","funnel","spinner","finish"];
const modes:Mode[]=["free","race","challenge","sandbox"];
const cameras:Cam[]=["overview","follow","first","cinematic"];
function isPieceList(value:unknown):value is Piece[]{
if(!Array.isArray(value))return false;
const ids=new Set<string>();
for(const item of value){
if(typeof item!=="object"||item===null)return false;
const piece=item as Record<string,unknown>;
if(typeof piece.id!=="string"||ids.has(piece.id)||!kinds.some(kind=>kind===piece.kind))return false;
if(!Array.isArray(piece.p)||piece.p.length!==3||!piece.p.every((v:unknown)=>typeof v==="number"&&Number.isFinite(v)))return false;
if(typeof piece.r!=="number"||!Number.isFinite(piece.r))return false;
ids.add(piece.id);
}
return true;
}
export default function Hud(){
const s=useGame(),x=s.pieces.find(p=>p.id===s.sel);
const [storageMessage,setStorageMessage]=useState("");
const challengeOver=s.mode==="challenge"&&(s.done.length>=10||s.time>=60);
const raceOver=s.mode==="race"&&s.started&&(s.done.length>0||s.marbles.length===0);
const canRelease=s.marbles.length<60&&!challengeOver&&!raceOver;
const slide=(label:string,k:"speed"|"gravity"|"volume",min:number,max:number)=><label className="flex items-center gap-2 whitespace-nowrap">{label}<input aria-label={label} type="range" min={min} max={max} step={.05} value={s[k]} onChange={e=>s.set({[k]:+e.target.value})}/></label>;
const pick=<T extends string,>(v:T,list:readonly T[],f:(v:T)=>void,label:string)=><select aria-label={label} value={v} onChange={e=>{const selected=list.find(option=>option===e.currentTarget.value);if(selected)f(selected);}}>{list.map(o=><option key={o}>{o}</option>)}</select>;
const save=()=>{
try{localStorage.setItem("marble",JSON.stringify(s.pieces));setStorageMessage("Machine saved.");}
catch(error){setStorageMessage(`Save failed: ${error instanceof Error?error.message:"storage is unavailable."}`);}
};
const load=()=>{
try{
const saved=localStorage.getItem("marble");
if(saved===null){setStorageMessage("No saved machine found.");return;}
const pieces:unknown=JSON.parse(saved);
if(!isPieceList(pieces)){setStorageMessage("Saved machine data is invalid.");return;}
s.edit(pieces);s.set({sel:null});setStorageMessage("Machine loaded.");
}catch(error){setStorageMessage(`Load failed: ${error instanceof Error?error.message:"saved data could not be read."}`);}
};
const batch=Math.min(s.mode==="race"?6:10,60-s.marbles.length);
const winner=s.marbles.find(m=>m.id===s.done[0]);
return <div onPointerDown={unlock} className="fixed inset-x-0 bottom-0 flex max-h-[45vh] flex-wrap items-center gap-2 border-t border-[#b87333]/50 bg-[#10191fe8] p-3 text-sm text-[#f3ead8] shadow-[0_-10px_35px_#0006] backdrop-blur-md overflow-auto">
<div className="flex w-full flex-wrap items-center gap-2">
{pick(s.mode,modes,(v)=>{s.set({mode:v,sel:null});s.reset();},"Mode")}
{pick(s.cam,cameras,(v)=>s.set({cam:v}),"Camera")}
<button onClick={()=>s.set({running:!s.running})}>{s.running?"⏸ Pause":"▶ Start"}</button><button onClick={s.reset}>↺ Reset</button>
<button disabled={!canRelease} onClick={()=>s.drop(1)}>Release 1</button><button disabled={!canRelease} onClick={()=>s.drop(batch)}>{batch===0?"Limit reached":`Release ${batch}`}</button>
<span className="mx-1 h-6 border-l border-white/20"/>
{COLORS.map(c=><button key={c} aria-label={"Marble color "+c} onClick={()=>s.set({color:c})} style={{background:c,width:24,height:24,padding:0,borderRadius:"50%",outline:s.color===c?"2px solid white":"none"}}/>)}
<span className="mx-1 h-6 border-l border-white/20"/>
{slide("Speed","speed",.1,2)}{slide("Gravity","gravity",1,20)}{slide("Volume","volume",0,1)}
<span className="ml-auto">Marbles {s.marbles.length} · Finished {s.done.length} · {s.time.toFixed(1)}s</span>
</div>
{raceOver&&winner&&<b style={{color:winner.color}}>Marble #{winner.id} wins</b>}
{raceOver&&!winner&&<b role="status">Race over — no marble reached the finish.</b>}
{s.mode==="challenge"&&<b role="status">{s.done.length>=10?"Challenge complete":s.time>=60?"Time up. Reset to retry":"Get 10 marbles home in 60s"}</b>}
{s.mode==="sandbox"&&<>
<span className="w-full text-white/70">Click the floor to add a piece, click a piece to select it. Arrows move, W/S raise and lower, R rotates.</span>
{pick(s.tool,kinds,(v)=>s.set({tool:v}),"Piece to add")}
{x&&<>{([["◀",0,-.5],["▶",0,.5],["Up",1,.5],["Down",1,-.5],["Back",2,-.5],["Front",2,.5]] as const).map(([n,i,d])=><button key={n} onClick={()=>s.edit(s.pieces.map(p=>p===x?{...p,p:p.p.map((v,j)=>v+(i===j?d:0)) as typeof p.p}:p))}>{n}</button>)}
<button onClick={()=>s.edit(s.pieces.map(p=>p===x?{...p,r:p.r+Math.PI/4}:p))}>Rotate</button>
<button onClick={()=>s.edit([...s.pieces,{...x,id:crypto.randomUUID(),p:[x.p[0]+1,x.p[1]+1,x.p[2]+2]}])}>Duplicate</button>
<button onClick={()=>{s.edit(s.pieces.filter(p=>p!==x));s.set({sel:null});}}>Delete</button></>}
<button onClick={s.undo}>Undo</button><button onClick={s.redo}>Redo</button><button onClick={()=>{s.edit([]);s.set({sel:null});}}>Clear</button>
<button onClick={save}>Save</button><button onClick={load}>Load</button>
{storageMessage&&<span role="status" className="text-white/70">{storageMessage}</span>}
</>}
{s.marbles.length>=60&&<span role="status" className="text-amber-200">Marble limit reached (60).</span>}
</div>;
}
