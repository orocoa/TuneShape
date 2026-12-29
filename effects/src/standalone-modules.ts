/** Assemble a closed, precompiled module graph. A player has its own cache,
 * shared between dependencies even when a module is imported more than once. */
export function standaloneModules(modules:string[],entry:string,member?:string){
 const run='require('+JSON.stringify(entry)+')';
 return '(()=>{const modules=Object.assign(Object.create(null),'+modules.join(',')+
  '),cache=Object.create(null);function require(id){if(cache[id])return cache[id].exports;'+
  'if(!modules[id])throw Error("Missing offline module "+id);const m=cache[id]={exports:{}};'+
  'modules[id](m,m.exports,require);return m.exports}'+(member?'return '+run+'['+JSON.stringify(member)+']':run)+'})();';
}
export function engineSource(parts:string[],routes:Record<string,number[]>,id:string,name:string,credit:string){
 if(!Object.hasOwn(routes,id))throw Error('Missing engine for '+id);
 return credit+'\nconst '+name+'='+standaloneModules(routes[id].map(i=>parts[i]),'./'+id+'.js',name);
}
