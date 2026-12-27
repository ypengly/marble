import {useRef} from "react";
import {useFrame} from "@react-three/fiber";
import {RigidBody,RapierRigidBody} from "@react-three/rapier";
import {useGame,Marble} from "../store/gameStore";
import {tone} from "../systems/AudioSystem";
export const bodies=new Map<number,RapierRigidBody>();
function Ball({m}:{m:Marble}){const b=useRef<RapierRigidBody|null>(null),removed=useRef(false);
useFrame(()=>{if(!removed.current&&b.current&&b.current.translation().y<-5){removed.current=true;const s=useGame.getState();bodies.delete(m.id);s.set({marbles:s.marbles.filter(k=>k.id!==m.id)});}});
return <RigidBody ref={r=>{b.current=r;if(r)bodies.set(m.id,r);else bodies.delete(m.id);}} userData={{id:m.id}} colliders="ball" ccd canSleep={false}
position={m.spawn} restitution={.35} friction={.5} linearDamping={.05} angularDamping={.05}
onCollisionEnter={()=>{const v=b.current?.linvel();if(v)tone(300+Math.random()*500,Math.hypot(v.x,v.y,v.z)/10);}}>
<mesh castShadow><sphereGeometry args={[.3,24,16]}/><meshPhysicalMaterial color={m.color} metalness={.4} roughness={.15} clearcoat={1}/></mesh></RigidBody>;}
export default function Marbles(){const list=useGame(s=>s.marbles);return <>{list.map(m=><Ball key={m.id} m={m}/>)}</>;}
