import {useCallback,useEffect,useLayoutEffect,useReducer,useRef} from 'react';

export type PreviewCommand={seq:number;active:boolean;restart?:boolean;demo?:boolean};
export type PlaybackControl={speed:number;pause:()=>void;play:()=>void;stop:()=>void;state?:string;animations?:{state?:string}[]};

/** Demonstrate an inspector edit after the renderer has received its new settings.
 * The caller scopes this to the adjusted detail preview; transport and gallery
 * changes do not count as configuration edits. Paused previews stay paused. */
export function useInspectorChange<T>(value:T,enabled:boolean,onChange:(previous:T)=>void){
 const previous=useRef(value);
 useLayoutEffect(()=>{
  const old=previous.current;previous.current=value;
  if(old!==value&&enabled)onChange(old);
 },[value,enabled,onChange]);
}

/** Pause the actual Motion clocks, including procedural tracks and delayed phases. */
export function usePreviewClock<C extends PlaybackControl>(controls:{current:C[]},speed:number,enabled=true,paused=false){
 const suspended=useRef(new Set<C>()),settings=useRef({speed,enabled,paused});
 settings.current={speed,enabled,paused};
 const register=useCallback((control:C)=>{
  control.speed=settings.current.speed;
  if(!settings.current.enabled||settings.current.paused||document.hidden){control.pause();suspended.current.add(control)}
  controls.current.push(control);return control;
 },[controls]);
 const clear=useCallback(()=>{controls.current.forEach(control=>control.stop());controls.current=[];suspended.current.clear()},[controls]);
 const forget=useCallback((control:C)=>{suspended.current.delete(control);controls.current=controls.current.filter(item=>item!==control)},[controls]);
 useLayoutEffect(()=>{
  const sync=()=>controls.current.forEach(control=>{
   control.speed=settings.current.speed;
   if(settings.current.enabled&&!settings.current.paused&&!document.hidden){if(suspended.current.delete(control))control.play()}
   else if(Array.isArray(control.animations)?control.animations.some(child=>child?.state==='running'):control.state==='running'){control.pause();suspended.current.add(control)}
  });
  sync();document.addEventListener('visibilitychange',sync);return()=>document.removeEventListener('visibilitychange',sync);
 },[controls,speed,enabled,paused]);
 return {register,clear,forget};
}

type DetailSession={identity:string;compare:boolean;seq:number;beforeSeq:number;paused:boolean;before:boolean;after:boolean};
type DetailAction=
 | {type:'reset';identity:string;autoPlay:boolean}
 | {type:'compare';compare:boolean}
 | {type:'report';identity:string;side:string;running:boolean}
 | {type:'toggle'};

/** Only mounted previews can keep the toolbar active. A comparison change
 * leaves the adjusted preview's command and playback position untouched. */
export function detailPlaybackReducer(state:DetailSession,action:DetailAction):DetailSession{
 switch(action.type){
  case 'reset':{
   const seq=action.autoPlay?state.seq+1:0;
   return {identity:action.identity,compare:state.compare,seq,beforeSeq:state.compare?seq:0,paused:false,
    before:state.compare&&action.autoPlay,after:action.autoPlay};
  }
  case 'compare':
   if(state.compare===action.compare)return state;
   // A remounted preset may join an active demo, but must not repeat an
   // already completed one. Keep the command stable when either side ends.
   return {...state,compare:action.compare,before:false,paused:state.paused&&state.after,
    beforeSeq:action.compare&&state.after?state.seq:0};
  case 'report':{
   const {identity,side,running}=action;
   if(identity!==state.identity||(side!=='after'&&!(side==='before'&&state.compare))||state[side]===running)return state;
   // Native engines report false when paused as well as when finished.
   // Keep ownership of a paused side when the comparison is toggled.
   if (state.paused && !running) return state;
   return {...state,[side]:running};
  }
  case 'toggle':
   if(state.paused||state.before||state.after)return {...state,paused:!state.paused};
   return {...state,seq:state.seq+1,beforeSeq:state.compare?state.seq+1:0,before:state.compare,after:true};
 }
}

function previewCommand(seq:number):PreviewCommand{
 return {seq,active:seq>0,restart:true,demo:seq>0};
}

export function useDetailPlayback(identity:string,autoPlay=false,compare=true){
 const idle={identity,compare,seq:0,beforeSeq:0,paused:false,before:false,after:false};
 const [session,dispatch]=useReducer(detailPlaybackReducer,idle);
 // Reconcile before rendering the children. A newly mounted before preview
 // can report from its layout effect, before the parent's effects run.
 if(session.compare!==compare)dispatch({type:'compare',compare});
 useEffect(()=>dispatch({type:'reset',identity,autoPlay}),[identity,autoPlay]);
 const report=useCallback((side:string,running:boolean)=>dispatch({type:'report',identity,side,running}),[identity]);
 const toggle=useCallback(()=>dispatch({type:'toggle'}),[]);
 const current=session.identity===identity?session:idle;
 return {command:previewCommand(current.seq),beforeCommand:previewCommand(current.beforeSeq),
  paused:current.paused,playing:!current.paused&&(current.before||current.after),report,toggle};
}
