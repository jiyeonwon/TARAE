import type {ShuffleMotion} from './gestures';

export interface ShuffleCycleSpec{
 duration:number;
 direction:-1|1;
 strength:number;
}

export interface ShuffleCardPose{
 x:number;
 y:number;
 angle:number;
 z:number;
}

export type DistanceShufflePhase='idle'|'opening'|'closing'|'settling';
export interface DistanceShuffleSnapshot{
 phase:DistanceShufflePhase;
 progress:number;
 spec:ShuffleCycleSpec;
 completed:boolean;
}

const clamp=(value:number,min=0,max=1)=>Math.max(min,Math.min(max,value));
const mix=(from:number,to:number,amount:number)=>from+(to-from)*amount;
const easeOutCubic=(value:number)=>1-Math.pow(1-clamp(value),3);
const easeInOutCubic=(value:number)=>{const t=clamp(value);return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;};

/** Converts a stabilized hand gesture into one finite, non-overlapping shuffle cycle. */
export function createShuffleCycle(motion:ShuffleMotion,reducedMotion=false):ShuffleCycleSpec{
 const energy=clamp(motion.energy*.78+motion.breadth*.22);
 return {
  duration:reducedMotion?1:Math.round(mix(1080,720,energy)),
  direction:motion.x<0?-1:1,
  strength:clamp(.56+energy*.44,.56,1),
 };
}

/**
 * Drives a shuffle from the distance between two hands instead of a clock.
 * The split is held while the hands remain apart, then contraction advances
 * the interleave. Completion is emitted once, only after the hands close.
 */
export class DistanceShuffleController{
 private phase:DistanceShufflePhase='idle';
 private progress=0;
 private filteredBreadth=0;
 private lastBreadth=0;
 private maxBreadth=0;
 private closeBreadth=.18;
 private settleElapsed=0;
 private spec=createShuffleCycle({x:0,y:0,energy:0,breadth:0});

 get state():DistanceShuffleSnapshot{return {phase:this.phase,progress:this.progress,spec:this.spec,completed:false};}

 arm(motion:ShuffleMotion){
  if(this.phase!=='idle')return;
  this.phase='opening';this.progress=0;this.maxBreadth=.12;this.closeBreadth=clamp(motion.breadth,.12,.34);this.filteredBreadth=.1;this.lastBreadth=.1;this.settleElapsed=0;this.spec=createShuffleCycle(motion);
 }

 update(motion:ShuffleMotion,deltaMs:number):DistanceShuffleSnapshot{
  const dt=clamp(deltaMs,8,40);
  if(this.phase==='idle')return this.state;
  if(this.phase==='settling'){
   this.settleElapsed+=dt;
   if(this.settleElapsed>=120)this.reset();
   return this.state;
  }

  const response=1-Math.exp(-dt/72);
  this.filteredBreadth=mix(this.filteredBreadth,clamp(motion.breadth),response);
  const velocity=this.filteredBreadth-this.lastBreadth;this.lastBreadth=this.filteredBreadth;

  if(this.phase==='opening'){
   this.maxBreadth=Math.max(this.maxBreadth,this.filteredBreadth);
   const strength=createShuffleCycle({...motion,breadth:this.maxBreadth}).strength;
   this.spec={...this.spec,strength:Math.max(this.spec.strength,strength)};
   const separation=clamp((this.filteredBreadth-.1)/.58);
   const target=.26*separation;
   this.progress=mix(this.progress,target,response);
   if(this.maxBreadth>=Math.max(.3,this.closeBreadth+.12)&&velocity<-.0015&&this.filteredBreadth<this.maxBreadth-.045)this.phase='closing';
   else if(this.maxBreadth<.3&&motion.breadth<.11&&this.filteredBreadth<.11&&this.progress<.025)this.reset();
   return this.state;
  }

  const contraction=clamp((this.maxBreadth-this.filteredBreadth)/Math.max(.14,this.maxBreadth-this.closeBreadth));
  const target=.26+.74*contraction;
  this.progress=mix(this.progress,target,1-Math.exp(-dt/58));
  if(contraction>=.88&&this.filteredBreadth<=this.closeBreadth+.07&&this.progress>=.9){
   this.phase='settling';this.progress=1;this.settleElapsed=0;
   return {phase:this.phase,progress:1,spec:this.spec,completed:true};
  }
  return this.state;
 }

 reset(){this.phase='idle';this.progress=0;this.filteredBreadth=0;this.lastBreadth=0;this.maxBreadth=0;this.closeBreadth=.18;this.settleElapsed=0;}
}

/**
 * A deterministic split → cross → settle path. The pose is always back at the
 * same tidy stack at progress 1, so repeated cycles cannot accumulate drift.
 */
export function shuffleCardPose(index:number,count:number,progress:number,cycle:ShuffleCycleSpec,maxTravel:number):ShuffleCardPose{
 const safeCount=Math.max(1,count);
 const pair=Math.floor(index/2);
 const pairCount=Math.max(1,Math.ceil(safeCount/2));
 const pairProgress=pairCount===1?0:pair/(pairCount-1);
 const side=(index%2===0?-1:1)*cycle.direction;
 const p=clamp(progress);
 const restX=(index-(safeCount-1)/2)*.13;
 const restY=(index-(safeCount-1)/2)*-.055;
 const restAngle=((index%5)-2)*.09;
 const travel=maxTravel*(.86+cycle.strength*.14)*(1-pairProgress*.045);
 const splitDelay=pairProgress*.035;
 const split=easeOutCubic((p-splitDelay)/Math.max(.01,.26-splitDelay));
 const crossStart=.26+pairProgress*.27;
 const crossDuration=.27;
 const cross=easeInOutCubic((p-crossStart)/crossDuration);
 const crossEnd=crossStart+crossDuration;
 const settle=easeOutCubic((p-crossEnd)/Math.max(.01,1-crossEnd));
 const sideStack=side*(travel+pairProgress*9);
 const crossPoint=-side*travel*.12;

 let x=mix(restX,sideStack,split);
 let angle=mix(restAngle,side*(1.4+pairProgress*.65),split);
 if(p>=crossStart){x=mix(sideStack,crossPoint,cross);angle=mix(side*(1.4+pairProgress*.65),-side*.68,cross);}
 if(p>=crossEnd){x=mix(crossPoint,restX,settle);angle=mix(-side*.68,restAngle,settle);}

 const splitY=restY+(pairProgress-.5)*7-3;
 const crossArc=-Math.sin(cross*Math.PI)*(12+pair%3*2.2)*cycle.strength;
 let y=mix(restY,splitY,split);
 if(p>=crossStart)y=mix(splitY,restY,cross)+crossArc;
 if(p>=crossEnd)y=mix(y,restY,settle);
 const z=p<crossStart?30+index:p<crossEnd?70+pair*2+(index%2):110+index;
 return {x,y,angle,z};
}
