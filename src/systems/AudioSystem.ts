import {useGame} from "../store/gameStore";
let ctx:AudioContext|undefined,last=0;
export const unlock=()=>{ctx??=new AudioContext();ctx.resume();};
export function tone(freq:number,strength:number,len=.08,type:OscillatorType="triangle"){
const v=useGame.getState().volume*Math.min(strength,1);
if(!ctx||v<.02||ctx.currentTime-last<.025)return;last=ctx.currentTime;
const o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.value=freq;
g.gain.setValueAtTime(v*.3,last);g.gain.exponentialRampToValueAtTime(.001,last+len);
o.connect(g).connect(ctx.destination);o.start();o.stop(last+len);}
