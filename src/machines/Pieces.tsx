import {useRef} from "react";
import * as THREE from "three";
import {RigidBody,CuboidCollider,RapierRigidBody,useBeforePhysicsStep} from "@react-three/rapier";
import {Piece,useGame} from "../store/gameStore";
import {tone} from "../systems/AudioSystem";
const lathe=[new THREE.Vector2(.6,-.6),new THREE.Vector2(2.2,.6)];
const Box=({p,s,c,o=1}:{p:[number,number,number];s:[number,number,number];c:string;o?:number})=>
<mesh position={p} castShadow receiveShadow><boxGeometry args={s}/><meshStandardMaterial color={c} roughness={.45} metalness={c==="#b87333"?.8:.1} transparent={o<1} opacity={o}/></mesh>;
function Spinner({x}:{x:Piece}){const b=useRef<RapierRigidBody>(null),a=useRef(0);
useBeforePhysicsStep(()=>{a.current+=1.8/60;b.current?.setNextKinematicRotation(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),a.current));});
return <RigidBody ref={b} type="kinematicPosition" position={x.p} colliders="cuboid"><Box p={[0,0,0]} s={[1.4,.4,.12]} c="#b87333"/></RigidBody>;}
function Body({x}:{x:Piece}){
if(x.kind==="spinner")return <Spinner x={x}/>;
if(x.kind==="finish")return <RigidBody type="fixed" colliders={false} position={x.p}>
<CuboidCollider args={[1.5,.3,1.5]} sensor onIntersectionEnter={({other})=>{const id=(other.rigidBodyObject?.userData as {id?:number})?.id,s=useGame.getState();
if(id&&!s.done.includes(id)){s.set({done:[...s.done,id]});tone(880,1,.5,"sine");}}}/>
<Box p={[0,-.2,0]} s={[3,.1,3]} c="#4caf72"/></RigidBody>;
if(x.kind==="funnel")return <RigidBody type="fixed" colliders="trimesh" position={x.p}><mesh castShadow><latheGeometry args={[lathe,48]}/>
<meshPhysicalMaterial color="#9fd8e8" transparent opacity={.45} roughness={.05} side={THREE.DoubleSide}/></mesh></RigidBody>;
return <RigidBody type="fixed" colliders="cuboid" position={x.p} rotation={[0,x.r,0]} friction={.6}><group rotation={[0,0,-.22]}>
<Box p={[0,0,0]} s={[8,.3,1.8]} c="#a9713f"/>
<Box p={[0,.4,.95]} s={[8,.7,.1]} c="#cfeaf2" o={.3}/><Box p={[0,.4,-.95]} s={[8,.7,.1]} c="#cfeaf2" o={.3}/>
<Box p={[-4,.8,0]} s={[.15,1.6,2]} c="#b87333"/></group></RigidBody>;}
export default function Pieces(){const {pieces,sel,mode,set}=useGame();
return <>{pieces.map(x=><group key={x.id+x.p+x.r} onClick={e=>{if(mode==="sandbox"){e.stopPropagation();set({sel:x.id});}}}>
<Body x={x}/>{sel===x.id&&mode==="sandbox"&&<mesh position={x.p}><sphereGeometry args={[.35]}/><meshBasicMaterial color="#f2c14e" wireframe/></mesh>}</group>)}</>;}
