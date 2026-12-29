import type {SkiperDefinition,SkiperSettings} from './skiper-types';

/** Hide dependent controls and prompt values together, retaining the settings
 * in saved JSON so changing a mode is reversible. */
export function visibleSkiperControls(effect:SkiperDefinition,value:SkiperSettings){
 return effect.controls.filter(({key})=>{
  if(effect.number===30){
   const hidden=value.mode==='canvas'?['galleryHeight','initialProgress']:['canvasScale','canvasAspect','dragSensitivity','momentum','stagger'];
   if(hidden.includes(key))return false;
  }
  if(effect.number===98&&key==='badgeColor')return !!value.badge;
  if(key==='volume')return !value.muted;
  return true;
 });
}
