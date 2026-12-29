export type EmbeddedImage={id:string;label:string;src:string};

/** Shared image schema for decks and the mechanical arm. No renderer or
 * preset dependency is required to validate user-supplied content. */
export function validateEmbeddedImages(images:unknown,paired=false):asserts images is EmbeddedImage[]{
 const exact=(v:unknown,keys:string[])=>{if(!v||typeof v!=='object'||Array.isArray(v)||Object.getPrototypeOf(v)!==Object.prototype||Reflect.ownKeys(v).length!==keys.length||keys.some(k=>!Object.hasOwn(Object.getOwnPropertyDescriptor(v,k)??{},'value')))throw Error('图片设置字段缺失或含未知内容。')};
 if(!Array.isArray(images)||images.length<1||images.length>8||(paired&&images.length!==2)||Object.getPrototypeOf(images)!==Array.prototype||Reflect.ownKeys(images).length!==images.length+1||Array.from({length:images.length},(_,i)=>i).some(i=>!Object.hasOwn(Object.getOwnPropertyDescriptor(images,String(i))??{},'value')))throw Error('图片须为 1–8 张；图片比较固定两张。');const ids=new Set();
 images.forEach(item=>{exact(item,['id','label','src']);if(typeof item.id!=='string'||!/^[\w-]{1,48}$/.test(item.id)||ids.has(item.id))throw Error('图片 ID 须独立且有效。');ids.add(item.id);if(typeof item.label!=='string'||!item.label.trim()||item.label.length>32||/[\u0000-\u001f<>]/.test(item.label))throw Error('图片标签无效。');if(typeof item.src!=='string'||item.src.length>900000||!/^data:image\/(?:png|jpeg|webp|avif|svg\+xml)[;,]/i.test(item.src))throw Error('请使用嵌入图片。')});
 if(new TextEncoder().encode(JSON.stringify(images)).byteLength>2800000)throw Error('图片总量过大，请缩小图片后重试，以便完整导出和重新导入配置。');
}
