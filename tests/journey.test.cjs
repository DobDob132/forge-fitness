const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const source=file=>fs.readFileSync(path.join(__dirname,'..','js',file+'.js'),'utf8');
function library(){
  const context=vm.createContext({
    document:{createElementNS(){return {setAttribute(){}};}},
    window:{},navigator:{language:'de'},localStorage:{getItem:()=>null},ForgeCloud:{defaults:()=>({})},todayIndex:()=>0
  });
  const result=vm.runInContext([source('data'),fs.readFileSync(path.join(__dirname,'fixtures/demo.js'),'utf8'),source('movements')].join('\n')+
    '\n;({plans:[...comPlansData,...ForgeDemo.sample().allPlans],...ForgeMovements})',context);
  return result;
}
test('all demo and library exercises have distinct local poses for every instruction',()=>{
  const {plans,images,lookup}=library();
  const exercises=plans.flatMap(p=>p.days.flatMap(d=>d.ex));
  const ids=new Set(exercises.map(item=>{
    const id=lookup(item);assert.ok(id,item[0]);return id;
  }));
  assert.equal(ids.size,26);
  for(const id of ids){
    const stages=images(id).map(el=>el.innerHTML);
    assert.equal(stages.length,id==='burpee'?3:2);
    assert.equal(new Set(stages).size,stages.length);
    for(const svg of stages){
      assert.match(svg,/<path/);assert.doesNotMatch(svg,/undefined|NaN|Infinity|<image|href=|<script/);
    }
  }
});
test('rowing guidance uses the exercise target and equipment',()=>{
  const {lookup}=library();
  assert.equal(lookup(['Rudern',3,'10–12']),'row');
  assert.equal(lookup(['Rudern',1,'15 min']),'erg');
  assert.equal(lookup(['Rudern',1,'Intervalle',0,'','Rudergerät']),'erg');
  assert.equal(lookup(['Rudern (Gerät)',3,'10']),'cable');
});
test('a custom exercise never inherits a picture from a partial name',()=>{
  const {lookup}=library();
  assert.equal(lookup(['  PLANK  ']),'plank');
  assert.equal(lookup(['Plank mit Armheben']),undefined);
  assert.equal(lookup(['<img src=x>']),undefined);
  assert.equal(lookup(['constructor']),undefined);
});
function completion(reduced){
  const nodes=new Map();
  function get(name){
    if(!nodes.has(name))nodes.set(name,{
      hidden:false,style:{setProperty(k,v){this[k]=v;}},classList:{toggle(k,v){this[k]=v;},contains(){return false;}},
      isConnected:true,setAttribute(){},querySelector:get
    });
    return nodes.get(name);
  }
  const frames=[],context=vm.createContext({
    document:{getElementById:get},data:{level:3,xp:435},performance:{now:()=>0},
    entryVolume:()=>0,I18n:{translate:s=>s},matchMedia:()=>({matches:reduced}),requestAnimationFrame:cb=>frames.push(cb)
  });
  vm.runInContext(source('journey'),context);
  return {get,frames,api:context.ForgeFinish,data:context.data};
}
test('an empty finish clears the previous result and hides ratings, rewards and celebration',()=>{
  const {get,api}=completion(true);
  api.present({entries:[{}]},{workoutXp:60},25);
  api.present(null,{workoutXp:0});
  assert.equal(get('complete').classList.celebrate,false);
  for(const name of ['.finish-medal','.effort-panel','finishBonus','finishProgress','completeStats','details'])assert.equal(get(name).hidden,true);
});
test('reduced motion presents the current level and actual bonus without a counter',()=>{
  const {get,frames,api}=completion(true);
  api.present({entries:[{}]},{workoutXp:60},25);
  assert.equal(get('finishLevel').textContent,'Neues Level 3');
  assert.equal(get('finishNext').textContent,'465 XP bis Level 4');
  assert.equal(get('finishBonus').textContent,'+25 Bonus-XP für Meilensteine');
  assert.ok(Math.abs(parseFloat(get('i').style.width)-7)<.001);
  assert.equal(get('.chart-container').hidden,true);
  assert.equal(frames.length,0);
});
test('the XP counter reaches the saved workout reward without modifying XP',()=>{
  const {get,frames,api,data}=completion(false);
  api.present({entries:[{}]},{workoutXp:170});
  const label=get('.stat:last-child b');
  frames.shift()(0);assert.equal(label.textContent,'+0');
  frames.shift()(650);assert.match(label.textContent,/^\+\d+$/);assert.notEqual(label.textContent,'+170');
  frames.shift()(1500);assert.equal(label.textContent,'+170');
  assert.equal(data.xp,435);assert.equal(frames.length,0);
});
