import type {ReactNode} from 'react';
import type {BenchoUiSettings} from './bencho-ui-settings';
import {Upload} from './bencho-ui-runtime/blocks/Upload';
import {SlideConfirm} from './bencho-ui-runtime/blocks/SlideConfirm';
import {Aspect} from './bencho-ui-runtime/blocks/Aspect';
import {Create} from './bencho-ui-runtime/blocks/Create';
import {Watcher} from './bencho-ui-runtime/blocks/Watcher';
import {ContextMeter} from './bencho-ui-runtime/blocks/ContextMeter';
import uploadCss from './bencho-ui-runtime/blocks/Upload.css?raw';
import slideCss from './bencho-ui-runtime/blocks/SlideConfirm.css?raw';
import aspectCss from './bencho-ui-runtime/blocks/Aspect.css?raw';
import createCss from './bencho-ui-runtime/blocks/Create.css?raw';
import watcherCss from './bencho-ui-runtime/blocks/Watcher.css?raw';
import contextCss from './bencho-ui-runtime/blocks/ContextMeter.css?raw';

type View={css:string;extra:string;render:(s:BenchoUiSettings,epoch:number,showcase:boolean)=>ReactNode};
export const UploadView:View={extra:`.bencho-ui-effect[data-compact=true] .upl-say b,.bencho-ui-effect[data-compact=true] .upl-name{font-size:calc(12px * var(--bui-ui))}.bencho-ui-effect[data-compact=true] :is(.upl-say>span,.upl-meta,.upl-label){font-size:calc(10px * var(--bui-ui))}.bencho-ui-effect[data-compact=true] .upl-file{max-width:130px}.bencho-ui-effect .upl-tray{flex-wrap:wrap}.bencho-ui-effect .upl-label{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}`,css:uploadCss,render:(s,epoch)=><Upload key={epoch} speed={s.speed} bounce={s.bounce} corner={s.corner}/>};
export const SlideConfirmView:View={extra:`.bencho-ui-effect[data-compact=true] .sld-say{font-size:calc(12px * var(--bui-ui))}`,css:slideCss,render:(s,epoch)=><SlideConfirm key={epoch} speed={s.speed} width={s.width} corner={s.corner}/>};
export const AspectView:View={extra:``,css:aspectCss,render:(s,epoch)=><Aspect key={epoch} morph={s.morph} corner={s.corner}/>};
export const CreateView:View={extra:`.bencho-ui-effect .crt-item button{overflow:hidden;white-space:nowrap;text-overflow:ellipsis}.bencho-ui-effect[data-compact=true] .crt-say,.bencho-ui-effect[data-compact=true] .crt-item button{font-size:calc(12px * var(--bui-ui))}`,css:createCss,render:(s,epoch)=><Create key={epoch} corner={s.corner}/>};
export const WatcherView:View={extra:`.bencho-ui-effect[data-narrow=true] .eyt-say{font-size:13px;left:50%;top:calc(50% + var(--eyt-size) * .25);transform:translateX(-50%);white-space:normal;max-width:230px;text-align:center;padding:8px 12px}`,css:watcherCss,render:(s,epoch)=><Watcher key={epoch} follow={s.follow} bounce={s.bounce} size={s.size} shape={s.shape} eyes={s.eyes}/>};
export const ContextMeterView:View={extra:`.bencho-ui-effect .ctx-seg:not(.ctx-seg-room){background:var(--ctx-colour,var(--fill-on))}.bencho-ui-effect .ctx-chip{max-width:100%}.bencho-ui-effect .ctx-chip-name{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.bencho-ui-effect[data-compact=true] .ctx-title{font-size:calc(12px * var(--bui-ui))}.bencho-ui-effect[data-compact=true] .ctx-chip{font-size:calc(10px * var(--bui-ui));height:calc(22px * var(--bui-ui));gap:calc(4px * var(--bui-ui));padding:0 calc(6px * var(--bui-ui))}.bencho-ui-effect[data-compact=true] .ctx-num{font-size:calc(18px * var(--bui-ui));line-height:1.1}.bencho-ui-effect[data-compact=true] .ctx-of{font-size:calc(9px * var(--bui-ui))}.bencho-ui-effect[data-compact=true] .ctx-act{height:calc(24px * var(--bui-ui));font-size:calc(10px * var(--bui-ui));padding:calc(4px * var(--bui-ui)) calc(7px * var(--bui-ui))}`,css:contextCss,render:(s,epoch)=><ContextMeter key={epoch} style={s.meterStyle} colour={s.colour}/>};

export function viewFor(kind:BenchoUiSettings['kind']){
 return {
  'upload-dropzone':UploadView,
  'slide-confirm':SlideConfirmView,
  'aspect':AspectView,
  'liq-create':CreateView,
  'eye-tracker':WatcherView,
  'context-meter':ContextMeterView,
 }[kind];
}
