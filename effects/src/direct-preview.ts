// These controls only run in response to an actual gesture. Never simulate
// an upload or confirmation just because a playback command was requested.
export const requiresDirectInput = (id:string) =>
  id==='bencho-upload-dropzone' || id==='bencho-slide-confirm' || id==='bencho-wake-slider';

export function waitingForInput(manual:boolean, playback:{playing:boolean; paused:boolean}) {
  return manual && !playback.playing && !playback.paused;
}

export const directPreviewLabel = (language:'zh'|'en') =>
  language==='en' ? 'Interact directly to preview' : '直接操作组件预览';
