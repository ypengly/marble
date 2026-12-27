import {useFrame} from "@react-three/fiber";
import {OrbitControls} from "@react-three/drei";
import * as THREE from "three";
import {useGame} from "../store/gameStore";
import {bodies} from "../marble/Marbles";
const look=new THREE.Vector3(0,6,0),pos=new THREE.Vector3(),t=new THREE.Vector3(),dir=new THREE.Vector3(1,0,0);
export default function CameraRig(){const cam=useGame(s=>s.cam);
useFrame(({camera,clock},d)=>{if(cam==="overview")return;const id=useGame.getState().marbles.at(-1)?.id,b=id===undefined?undefined:bodies.get(id),k=1-Math.exp(-4*d);
if(cam==="cinematic"){const a=clock.elapsedTime*.15;t.set(0,3+4.5*(1+Math.sin(a*2)),0);pos.set(Math.sin(a)*12,t.y+3,Math.cos(a)*12);}
else{if(!b)return;t.copy(b.translation() as THREE.Vector3);const v=b.linvel();if(Math.hypot(v.x,v.z)>.5)dir.set(v.x,0,v.z).normalize();
if(cam==="follow")pos.copy(t).add(new THREE.Vector3(0,3,8));else{pos.copy(t).addScaledVector(dir,-.5);pos.y+=.8;t.addScaledVector(dir,3);}}
camera.position.lerp(pos,k);look.lerp(t,k);camera.lookAt(look);});
return cam==="overview"?<OrbitControls makeDefault target={[0,6,0]}/>:null;}
