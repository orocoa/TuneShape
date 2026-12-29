import type {ReactNode} from 'react';
import type {BenchoSettings} from './bencho-settings';
import {CardSwap} from './bencho-runtime/blocks/CardSwap';
import {WakeSlider} from './bencho-runtime/blocks/WakeSlider';
import {Compare} from './bencho-runtime/blocks/Compare';
import {LabelInput} from './bencho-runtime/blocks/LabelInput';
import {Carousel} from './bencho-runtime/blocks/Carousel';
import cardCss from './bencho-runtime/blocks/CardSwap.css?raw';
import wakeCss from './bencho-runtime/blocks/WakeSlider.css?raw';
import compareCss from './bencho-runtime/blocks/Compare.css?raw';
import labelCss from './bencho-runtime/blocks/LabelInput.css?raw';
import carouselCss from './bencho-runtime/blocks/Carousel.css?raw';

type View={css:string;render:(s:BenchoSettings,epoch:number,showcase:boolean)=>ReactNode};
export const CardSwapView:View={css:cardCss,render:(s,epoch)=><CardSwap key={epoch} auto={s.auto} every={s.every}/>};
export const WakeSliderView:View={css:wakeCss,render:(s,epoch)=><WakeSlider key={epoch} bars={s.bars} wake={s.wake}/>};
export const CompareView:View={css:compareCss,render:(s,epoch)=><Compare key={epoch} labels={s.labels} corner={s.corner}/>};
export const LabelInputView:View={css:labelCss,render:(s,epoch,showcase)=><LabelInput key={epoch} field={s.field} corner={s.corner} showcase={showcase}/>};
export const CarouselView:View={css:carouselCss,render:(s,epoch)=><Carousel key={epoch} orbit={s.orbit} depth={s.depth} corner={s.corner} float={s.float} sink={s.sink} settle={s.settle}/>};

export function viewFor(kind:BenchoSettings['kind']){
 return {
  'card-swap':CardSwapView,
  'wake-slider':WakeSliderView,
  'image-compare':CompareView,
  'label-input':LabelInputView,
  'carousel':CarouselView,
 }[kind];
}
