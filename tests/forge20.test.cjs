const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
function setup(){
  const localStorage={getItem(k){return this[k]??null;},setItem(k,v){this[k]=String(v);},removeItem(k){delete this[k];}};
  const window={addEventListener(){}};window.top=window;
  const ctx=vm.createContext({window,localStorage,navigator:{language:'de'},
    document:{addEventListener(){},querySelectorAll:()=>[],getElementById:()=>null},
    I18n:{translate:s=>s,locale:()=>'de-AT'},FORGE_CONFIG:{demo:true},
    setTimeout(){},clearTimeout(){},setInterval:()=>1,clearInterval(){}});
  const run=s=>vm.runInContext(s,ctx);
  for(const name of ['storage','calories','data','validation','utils','xp','plans','workout','timer','progress','cloud','social','journal','session','dashboard']){
    vm.runInContext(fs.readFileSync(path.join(__dirname,'../js',name+'.js'),'utf8'),ctx,{filename:name+'.js'});
  }
  run(fs.readFileSync(path.join(__dirname,'fixtures/demo.js'),'utf8'));
  run('data=normalizeForgePayload(ForgeDemo.sample())');
  return {ctx,run,localStorage,data:run('data'),plan:run('getActivePlan()'),today:run('todayIndex()')};
}
test('calendar uses local dates across New Year and preserves legacy plan colours',()=>{
  const {ctx,plan}=setup(),original=JSON.stringify(plan);
  const nodes={activePlanNameTag:{},fullPlan:{}};
  ctx.document.getElementById=id=>nodes[id];
  ctx.Date=class extends Date{
    constructor(...args){if(args.length)super(...args);else super(2027,0,1,0,5);}
  };
  ctx.renderPlan();
  const html=nodes.fullPlan.innerHTML;
  assert.deepEqual([...html.matchAll(/datetime="([^"]+)"/g)].map(m=>m[1]),
    ['2026-12-28','2026-12-29','2026-12-30','2026-12-31','2027-01-01','2027-01-02','2027-01-03']);
  assert.match(html,/aria-current="date">\s*<time class="week-date" datetime="2027-01-01"/);
  assert.doesNotMatch(html,/class="badge (red|blue|green|yellow)/);
  assert.equal(JSON.stringify(plan),original);
});
test('guest data keeps the production key and supports backup and restore',()=>{
 const {run,localStorage}=setup();
 run("ForgeStore.write(data);ForgeStore.backup('vor-import',data);ForgeStore.write(ForgeCloud.defaults())");
 assert.equal(run("ForgeStore.latestRecovery().payload.logs.length"),10);
 assert.equal(run('ForgeStore.guest().logs.length'),0);
 assert.ok(localStorage.getItem('forgeData'));
});
test('projection strips private notes and unknown metadata without editing the plan',()=>{
  const {ctx,plan,today}=setup();plan.secret='PRIVATE';
  const ex=plan.days[today].ex[0];ex[6]='PRIVATE';
  const result=ctx.planForPublication(plan);
  assert.equal(result.days[today].ex[0].length,6);
  assert.ok(!JSON.stringify(result).includes('PRIVATE'));assert.equal(ex[6],'PRIVATE');
});
test('copy is independent, swapping preserves weekday ids, occupied moves rejected',()=>{
  const {ctx,plan,today:a}=setup(),b=(a+1)%7,c=(a+2)%7;
  const copied=ctx.transferDay(plan,a,b,'copy');
  copied.days[b].ex[0][0]='Test';
  assert.equal(plan.days[b].ex.length,0);assert.notEqual(copied.days[a].ex[0][0],'Test');
  assert.throws(()=>ctx.transferDay(plan,a,c,'move'));
  const swapped=ctx.transferDay(plan,a,c,'swap');
  assert.equal(swapped.days[c].focus,plan.days[a].focus);
  assert.equal(swapped.days[a].focus,plan.days[c].focus);
  assert.equal(swapped.days[c].id,plan.days[c].id);
  assert.throws(()=>ctx.transferDay(plan,-1,c,'copy'));
});
test('paused clocks and undo lengths validated on restore',()=>{
  const {ctx,data,plan,today}=setup();
  const w=data.activeWorkout={day:plan.days[today],exercise:0,set:0,setsDone:0,started:Date.now(),phase:'rest',clock:{paused:true,left:75,max:75,end:0}};
  assert.equal(ctx.normalizeForgePayload(data).activeWorkout.clock.left,75);
  w.clock.left=76;assert.throws(()=>ctx.normalizeForgePayload(data),/Restzeit/);
  w.clock.left=30;w.undo={kind:'completed',currentLength:0,set:0,exercise:0,setsDone:0};
  assert.throws(()=>ctx.normalizeForgePayload(data),/Rückgängig/);
});
test('journal validates dates, decimal kg, timed entries and blank fields',()=>{
  const {ctx}=setup();
  const input={plan:'Test',date:'2024-01-15T12:15',minutes:10,note:'',rows:[{name:'Plank',weight:'0',reps:'0,5 min'},{name:'Drücken',weight:'12.5',reps:'8'}]};
  const next=ctx.revisedLog(input);
  assert.equal(next.entries[0].reps,'30 Sek.');assert.equal(next.entries[1].weight,12.5);
  assert.equal(ctx.localMinute(next.date),input.date);
  for(const change of [{date:'2199-01-01T10:00'},{date:'2025-02-30T12:00'},{rows:[]},{minutes:0}]){
    assert.throws(()=>ctx.revisedLog({...input,...change}));
  }
  for(const change of [{reps:'-1'},{reps:'3.4'},{weight:''},{weight:'1e309'},{reps:'0 min'}]){
    assert.throws(()=>ctx.revisedLog({...input,rows:[{...input.rows[1],...change}]}));
  }
});
test('local midnight, Sunday to Monday boundary and DST',()=>{
  const {run,ctx}=setup();
  assert.equal(run('todayIndex(new Date(2026,2,29,23,59))'),6);
  assert.equal(run('todayIndex(new Date(2026,2,30,0,0))'),0);
  assert.equal(ctx.localMinute(new Date(2026,2,30,0,1)),'2026-03-30T00:01');
  if(Intl.DateTimeFormat().resolvedOptions().timeZone==='Europe/Vienna'){
    const base={plan:'A',date:'2026-03-29T02:25',minutes:30,note:'',rows:[{name:'Test',weight:0,reps:'1'}]};
    assert.throws(()=>ctx.revisedLog(base,null,Date.UTC(2027,0,1)),/Datum/);
    const date='2026-10-25T01:25:37.000Z';
    assert.equal(ctx.revisedLog({...base,date:'2026-10-25T02:25'},{date,minutes:30},Date.UTC(2027,0,1)).date,date);
  }
});
test('volume excludes bodyweight and timed holds, estimates include rest and warmup',()=>{
  const {ctx,data}=setup();
  assert.equal(ctx.entryVolume({weight:0,reps:'10'}),0);
  assert.equal(ctx.entryVolume({weight:10,reps:'30 s'}),0);
  assert.equal(ctx.entryVolume({weight:10,reps:'15'}),150);
  const day={ex:[['A',2,'1 min',0]]};
  assert.equal(ctx.estimatedMinutes(day,{...data.settings,pause:60,warmup:'ja'}),8);
  assert.equal(ctx.estimatedMinutes({ex:[]},data.settings),0);
});
test('progression picks the latest two comparable sessions by date and honours opt-out',()=>{
  const {ctx,data,plan,today}=setup();const ex=plan.days[today].ex[0];
  data.logs.reverse();
  assert.ok(ctx.getProgressionSuggestion(ex).weight>20);
  data.logs.unshift({date:new Date().toISOString(),entries:[{name:ex[0],weight:20,reps:'5'}]});
  assert.equal(ctx.getProgressionSuggestion(ex).weight,20);
  data.settings.progressionEnabled=false;
  assert.equal(ctx.getProgressionSuggestion(ex),null);
});

test('invalid import keeps the current data and recovery snapshot intact',async()=>{
  const {run,localStorage}=setup();
  run("ForgeStore.write(data);ForgeStore.backup('vor-import',data)");
  const before=JSON.stringify(localStorage);
  await assert.rejects(run("ForgeCloud.importPayload({...data,logs:[{date:'not-a-date'}]})"),/Datum/);
  assert.equal(JSON.stringify(localStorage),before);
  assert.equal(run("data.logs.length"),10);
});
test('undo and discard preserve XP earned while another session is suspended',()=>{
  const {ctx,data}=setup();
  data.activeWorkout={xpBaseline:ctx.captureXPState(),undo:{xpState:ctx.captureXPState()}};
  ctx.addXP(10,'Satz');ctx.addXP(50,'Freie Aktivität');ctx.preserveOtherXP(50);
  for(const snapshot of [data.activeWorkout.xpBaseline,data.activeWorkout.undo.xpState]){
    ctx.restoreXPState(snapshot);
    assert.equal(data.xp,1890);
    assert.equal(data.xpHistory.length,1);
    assert.equal(data.xpHistory[0].reason,'Freie Aktivität');
  }
});
test('guest cannot publish or access private social data',async()=>{
 const {run}=setup();
 await assert.rejects(run("ForgeCloud.publicPlans('publish')"));
 await assert.rejects(run("ForgeCloud.social('friends')"),/melde dich/);
 assert.equal(run('ForgeCloud.isSignedIn()'),false);
});
