const test=require('node:test');
const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
const src=f=>fs.readFileSync(require('node:path').join(__dirname,'..','js',f),'utf8');

test('previous set ignores older, differently formatted, and free activity records',()=>{
 const ctx=vm.createContext({});
 const workout=src('workout.js');
 // Evaluate these pure helpers without attaching application UI handlers.
 vm.runInContext(workout.slice(workout.indexOf('function exerciseTargetBounds'),workout.indexOf('function progressionStep'))+workout.slice(workout.indexOf('function findComparableSet'),workout.indexOf('function formatShortcutResult')),ctx);
 const entry=(date,reps,type)=>({date,type,entries:[{name:'Press',reps,weight:16}]});
 const logs=[entry('2026-01-03','12','activity'),entry('2026-01-02','30 s'),entry('2026-01-01','10'),entry('2025-12-31','8')];
 assert.equal(ctx.findComparableSet(['Press',3,'8-12'],logs).reps,'10');
 assert.equal(ctx.findComparableSet(['Press',3,'30 s'],logs).reps,'30 s');
 const press=['Press',3,'8-12',20],current=[{name:'Press',reps:'7',weight:0,exerciseIndex:2}];
 assert.equal(ctx.initialSetValues(press,1,current,logs,null).result,'10');
 assert.equal(ctx.initialSetValues(press,2,current,logs,null).weight,0);
 assert.equal(ctx.initialSetValues(press,2,current,logs,null).result,'7');
 assert.equal(ctx.initialSetValues(['Press',3,'30 s'],2,current,logs,null).result,'30 s');
});
test('recovery uses existing guest storage and never exposes another account’s backup',()=>{
 const store={};
 const localStorage=new Proxy(store,{get:(o,k)=>k==='getItem'?x=>o[x]??null:k==='setItem'?(x,v)=>o[x]=v:k==='removeItem'?x=>delete o[x]:o[k]});
 const ctx=vm.createContext({localStorage,normalizeForgePayload:x=>{if(!x.valid)throw new Error();return x;}});
 vm.runInContext(src('storage.js')+';globalThis.storeAPI=ForgeStore;',ctx);
 ctx.storeAPI.write({valid:true});
 assert.ok(store.forgeData);
 assert.equal(store.forgeDemoData,undefined);
 store['forgeBackup:guest:50:1:vor-import']='{"valid":true,"label":"old"}';
 store['forgeBackup:guest:70:1:vor-reset']='{"valid":true,"label":"new"}';
 store['forgeBackup:guest:80:1:vor-import']='{"invalid":true}';
 store['forgeBackup:account-1:99:1:vor-reset']='{"valid":true,"label":"production"}';
 assert.equal(ctx.storeAPI.latestRecovery().payload.label,'new');
 ctx.storeAPI.select('account-1');
 assert.equal(ctx.storeAPI.latestRecovery().payload.label,'production');
});
