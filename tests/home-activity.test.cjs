const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const context=vm.createContext({Date,Map,Math,Number,Array});
vm.runInContext(fs.readFileSync(require('node:path').join(__dirname,'../js/welcome.js'),'utf8'),context);
const week=(logs,reference)=>context.homeWeekActivity(logs,reference);
test('activity chart uses only the selected local Monday-to-Sunday week',()=>{
 const monday=new Date(2026,10,30),sunday=new Date(2026,11,6,23,59),outside=new Date(2026,11,7);
 const result=week([{date:monday,minutes:20},{date:monday,minutes:15.5},{date:sunday,minutes:30},{date:outside,minutes:999},{date:new Date(2026,10,29),minutes:999}],new Date(2026,11,4));
 assert.deepEqual(Array.from(result,day=>day.minutes),[35.5,0,0,0,0,0,30]);assert.equal(result[0].sessions,2);
});
test('an empty week contains real zero values, without invented activity',()=>{
 const reference=new Date(2026,11,4,19,30),before=reference.getTime(),result=week([],reference);
 assert.equal(result.length,7);assert.ok(result.every(day=>day.minutes===0&&day.sessions===0));assert.equal(result[0].date.getDay(),1);assert.equal(result[6].date.getDay(),0);assert.equal(reference.getTime(),before);
});
test('invalid dates and non-finite or negative durations do not poison the chart',()=>{
 const date=new Date(2026,11,4),logs=[{date,minutes:-20},{date,minutes:Infinity},{date,minutes:'bad'},{date,minutes:'25'},{date:'invalid',minutes:100}];
 const result=week(logs,date);assert.equal(result[4].minutes,25);assert.equal(result[4].sessions,4);assert.ok(result.every(day=>Number.isFinite(day.minutes)));
});
