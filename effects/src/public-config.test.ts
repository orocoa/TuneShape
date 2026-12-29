import {strict as assert} from 'node:assert';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import {defaultHistory,parseHistory} from './history-model';
import {defaultConfig,parseConfig} from './model';

const source=(file:string)=>readFileSync(new URL('../'+file,import.meta.url),'utf8');
test('each example loads the same initial configuration as the shared renderer',()=>{
  for(const item of JSON.parse(source('catalog.json')).effects){
    const raw=source(item.config);
    const value=JSON.parse(raw);
    if(value.schemaVersion===2){
      assert.deepEqual(value,defaultHistory(item.id),item.id);
      assert.deepEqual(parseHistory(raw),value,item.id);
    }else{
      assert.deepEqual(value,defaultConfig(value.component),item.id);
      assert.deepEqual(parseConfig(raw),value,item.id);
    }
  }
});
