/** Accept retired fields only as complete plain data, then omit them from the
 * current settings. Accessors and unknown remaining fields still get rejected. */
export function omitRetiredFields(value:unknown,fields:Record<string,(value:unknown)=>boolean>):unknown {
 if(!value||typeof value!=='object'||Object.getPrototypeOf(value)!==Object.prototype)return value;
 const keys=Object.keys(fields);
 if(!keys.some(key=>Object.hasOwn(value,key)))return value;
 for(const key of keys){
  const d=Object.getOwnPropertyDescriptor(value,key);
  if(!d?.enumerable||!Object.hasOwn(d,'value')||!fields[key](d.value))throw Error('旧版设置字段无效。');
 }
 return Object.fromEntries(Reflect.ownKeys(value).filter(key=>typeof key!=='string'||!Object.hasOwn(fields,key)).map(key=>{
  const d=Object.getOwnPropertyDescriptor(value,key)!;
  if(typeof key!=='string'||!d.enumerable||!Object.hasOwn(d,'value'))throw Error('设置不能包含访问器或符号。');
  return [key,d.value];
 }));
}

export const retiredBenchoFields={
 sound:(value:unknown)=>typeof value==='boolean',
 volume:(value:unknown)=>typeof value==='number'&&Number.isFinite(value)&&value>=0&&value<=1,
};
