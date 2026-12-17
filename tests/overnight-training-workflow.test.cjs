const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const read=file=>fs.readFileSync(path.join(__dirname,'..','js',file),'utf8');

function setup(preserveSnapshot=false){
  const elements={weightInput:{value:'20'},repInput:{value:'8'},undoBtn:{style:{}},workout:{classList:{contains:()=>false}},complete:{classList:{contains:()=>true}}};
  const handlers={};
  const context=vm.createContext({
    console,Date,Math,JSON,setTimeout,clearTimeout,setInterval:()=>1,clearInterval(){},
    document:{querySelector:()=>null,addEventListener:(type,fn)=>handlers[type]=fn,getElementById:id=>elements[id]||(elements[id]={style:{},classList:{add(){},remove(){},contains(){return false;}}})},
    data:{current:[],logs:[],xp:0,level:1,xpHistory:[],settings:{pause:90}},
    state:{day:{ex:[['Bankdrücken',3,'8-12',20]]},exercise:0,set:0,setsDone:0,nextWeight:null,workoutXp:0,finishing:false},
    fromDisplayWeight:x=>x,estimated1RM:()=>null,best1RM:()=>0,saveData:async()=>{},toast(){},ForgeSocial:{syncProgress(){}},checkMilestones(){},releaseWakeLock(){},show(){},I18n:{translate:x=>x}
  });
  vm.runInContext(read('xp.js'),context);vm.runInContext(read('workout.js'),context);
  vm.runInContext('clearExerciseTimer=()=>{};renderWorkout=()=>{};preparePauseSignals=()=>{};startPause=()=>{}',context);if(!preserveSnapshot)vm.runInContext('snapshotWorkout=()=>{}',context);
  return {context,elements,handlers,run:code=>vm.runInContext(code,context)};
}


test('typing shortcut letters into a workout input does not save a set',()=>{
  const {handlers,context}=setup();
  let called=0,prevented=0;
  context.applyWorkoutShortcut=()=>called++;
  context.normalizeShortcutKey=(_,fallback)=>fallback;
  handlers.keydown({key:'d',target:{closest:()=>({})},preventDefault:()=>prevented++});
  assert.equal(called,0);
  assert.equal(prevented,0);
  handlers.keydown({key:'d',target:{closest:()=>null},preventDefault:()=>prevented++});
  assert.equal(called,1);
});

test('blank or malformed repeat entries do not record a set',async()=>{
  const {elements,run}=setup();
  for(const entry of ['   ','12abc','-2','1.5']){
    elements.repInput.value=entry;await run('finishSet()');
  }
  assert.equal(run('data.current.length'),0);
  elements.repInput.value=' 12 ';await run('finishSet()');
  assert.equal(run('data.current[0]?.reps'),'12');
});

test('undo restores the manually entered values instead of suggestions',async()=>{
  const {elements,context,run}=setup();
  elements.weightInput.value='16.5';elements.repInput.value='11';
  context.renderWorkout=()=>{elements.weightInput.value='20';elements.repInput.value='8';};
  await run('finishSet()');await run('undoLastSet()');
  assert.equal(elements.weightInput.value,'16.5');
  assert.equal(elements.repInput.value,'11');
  assert.equal(run('data.current.length'),0);
});

test('a rest timer cannot signal twice after the deadline',()=>{
  const {elements,context,run}=setup();
  let signals=0,renders=0;
  context.window={};context.navigator={vibrate(){signals++;return true}};
  context.fmt=String;context.renderWorkout=()=>renders++;
  vm.runInContext(read('timer.js'),context);
  run("state.timerEndsAt=Date.now()-1;state.timerMax=30;state.interval=1;tickPauseTimer();tickPauseTimer()");
  assert.equal(signals,1);assert.equal(renders,1);assert.equal(elements.pauseTime.textContent,'0');
});

test('resuming after a completed set does not prefill the previous result',async()=>{
  const {elements,run}=setup(true);
  elements.repInput.value='12';await run('finishSet()');
  assert.equal(run('data.activeWorkout.set'),1);
  assert.equal(run('data.activeWorkout.draftWeight'),'');
  assert.equal(run('data.activeWorkout.draftReps'),'');
});
