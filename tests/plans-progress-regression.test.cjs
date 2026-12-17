const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
test('custom dates clear preset selection, with accessible pressed states',()=>{
 const states={}, inputs={historyDayFilter:{value:'2020-01-01'},historyMonthFilter:{value:''}};
 const presets=['all','today','last7','month'].map(value=>({dataset:{historyPreset:value},classList:{toggle(_,v){states[value]=v;}},setAttribute(name,pressed){assert.equal(name,'aria-pressed');assert.equal(pressed,String(states[value]));}}));
 const ctx=vm.createContext({historyPreset:'day',document:{getElementById:id=>inputs[id],querySelectorAll:()=>presets},I18n:{locale:()=> 'de-AT'}});
 vm.runInContext(fs.readFileSync('js/progress.js','utf8')+ "\nhistoryPreset='day';updateHistoryFilterUI()",ctx);
 assert.deepEqual(states,{all:false,today:false,last7:false,month:false});
});
test('stale history deletion never removes another row',async()=>{
 const log={date:'2020-01-01'}, state={logs:[log]};
 const ctx=vm.createContext({data:state,document:{getElementById:()=>({style:{}})},I18n:{translate:x=>x},toast(){},confirm(){throw Error('must not ask to delete the wrong record');}});
 vm.runInContext(fs.readFileSync('js/progress.js','utf8')+'\nrenderHistory=()=>{};openedHistoryRecord={date:"2019-01-01"};',ctx);
 await vm.runInContext('deleteHistoryEntry()',ctx);
 assert.deepEqual(state.logs,[log]);
});
