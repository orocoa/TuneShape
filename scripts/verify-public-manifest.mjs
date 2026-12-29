import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {resolve} from 'node:path';

const root=resolve(import.meta.dirname,'..');
const sha=bytes=>createHash('sha256').update(bytes).digest('hex');
const manifest=async path=>JSON.parse(await readFile(resolve(root,path),'utf8'));
const main=await manifest('SOURCE_MANIFEST.json');
const effects=await manifest('effects/EXPORT_MANIFEST.json');
const inventory=new Map();
for(const record of main.files){
  const name=record.path;
  assert(!name.startsWith('/')&&!name.includes('\\')&&!name.split('/').includes('..')&&!inventory.has(name),name);
  const bytes=await readFile(resolve(root,name));
  assert.equal(bytes.length,record.bytes,name);
  assert.equal(sha(bytes),record.sha256,name);
  inventory.set(name,record);
}
assert.equal(sha(JSON.stringify(main.files)),main.sourceSha256);
const nested=new Set([...inventory.keys()].filter(name=>name.startsWith('effects/')&&name!=='effects/EXPORT_MANIFEST.json'));
for(const record of effects.files){
  const name='effects/'+record.path;
  assert(nested.delete(name),name);
  assert.deepEqual(inventory.get(name),{...record,path:name},name);
}
assert.deepEqual([...nested],[]);
assert.equal(effects.effects,(await manifest('effects/catalog.json')).effects.length);
console.log('Verified',main.files.length,'published files including',effects.files.length,'effect files');
