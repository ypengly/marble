import {useEffect} from "react";
import {Canvas,useFrame} from "@react-three/fiber";
import {Physics,useRapier,RigidBody} from "@react-three/rapier";
import Pieces from "../machines/Pieces";
import Marbles from "../marble/Marbles";
import CameraRig from "../camera/CameraRig";
import Hud from "../components/ui/Hud";
import {useGame} from "../store/gameStore";
function Clock(){const {step}=useRapier();
useFrame((_,d)=>{
const s=useGame.getState();
const finished=s.mode==="challenge"?(s.done.length>=10||s.time>=60):
s.mode==="race"&&s.started&&(s.done.length>0||s.marbles.length===0);
if(!s.running||!s.started||finished)return;
const dt=Math.min(d,.05)*s.speed;
step(dt);
const after=useGame.getState();
if((after.mode==="challenge"&&after.done.length>=10)||
(after.mode==="race"&&(after.done.length>0||after.marbles.length===0)))return;
after.set({time:after.mode==="challenge"?Math.min(60,after.time+dt):after.time+dt});
});return null;}
export default function MainScene(){const {gravity,run,mode,place}=useGame();
useEffect(()=>{const key=(e:KeyboardEvent)=>{const target=e.target;if(target instanceof HTMLElement&&(["INPUT","SELECT","TEXTAREA","BUTTON"].includes(target.tagName)||target.isContentEditable))return;
const s=useGame.getState(),x=s.pieces.find(p=>p.id===s.sel);if(s.mode!=="sandbox"||!x)return;
const m:Record<string,number[]>={ArrowLeft:[-.5,0,0],ArrowRight:[.5,0,0],ArrowUp:[0,0,-.5],ArrowDown:[0,0,.5],w:[0,.5,0],s:[0,-.5,0]},d=m[e.key];
if(d||e.key==="r"){e.preventDefault();s.edit(s.pieces.map(p=>p===x?{...p,p:p.p.map((v,i)=>v+(d?.[i]??0)) as typeof p.p,r:p.r+(e.key==="r"?Math.PI/4:0)}:p));}};
addEventListener("keydown",key);return()=>removeEventListener("keydown",key);},[]);
return <><Canvas shadows camera={{position:[9,12,18],fov:50}}>
<color attach="background" args={["#1d2a33"]}/><hemisphereLight args={["#dbeeff","#4a3520",1]}/>
<directionalLight position={[8,20,10]} intensity={2} castShadow shadow-mapSize={[2048,2048]} shadow-camera-left={-15} shadow-camera-right={15} shadow-camera-top={20} shadow-camera-bottom={-10}/>
<Physics key={run} paused gravity={[0,-gravity,0]}><Clock/><Pieces/><Marbles/>
<RigidBody type="fixed"><mesh position={[0,-.25,0]} receiveShadow onClick={e=>{if(mode==="sandbox"&&e.delta<4)place(e.point.x,e.point.z);}}>
<boxGeometry args={[30,.5,20]}/><meshStandardMaterial color="#3b4b55"/></mesh></RigidBody></Physics><CameraRig/></Canvas><Hud/></>;}
