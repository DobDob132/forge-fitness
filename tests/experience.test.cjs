const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const read=file=>fs.readFileSync(path.join(__dirname,'../js',file),'utf8');

function node(){
 const classes=new Set();
 return {style:{},value:'',textContent:'',children:[],dataset:{},focus(){this.focused=true;},append(...children){this.children.push(...children);},replaceChildren(...children){this.children=children;},classList:{contains:x=>classes.has(x),add:x=>classes.add(x),remove:x=>classes.delete(x),toggle(x,force){if(force??!classes.has(x))classes.add(x);else classes.delete(x);}}};
}
function setupExperience(){
 const elements={},calls=[];
 const element=id=>elements[id]||(elements[id]=node());
 const context=vm.createContext({JSON,Math,Date,Number,String,
  document:{getElementById:element,createElement:node,querySelectorAll:()=>[]},
  data:{settings:{warmup:'ja'},logs:[],activeWorkout:null},state:{day:null},I18n:{translate:x=>x,locale:()=> 'de-AT'},
  show:(...args)=>calls.push(['show',...args]),saveAndExit:()=>calls.push(['save']),startWorkoutFlow:day=>calls.push(['start',day]),resumeWorkout:()=>calls.push(['resume']),openRestDayWorkoutPicker:()=>calls.push(['picker']),renderProgress:()=>calls.push(['progress']),renderTrophies(){}
 });
 vm.runInContext(read('experience.js'),context);
 return {context,elements,element,calls,api:context.ForgeExperience};
}

test('workout preview snapshots the selected day and starts only after confirmation',()=>{
 const {api,calls,element}=setupExperience();
 const day={id:'mo',name:'Montag',focus:'Meine Einheit',ex:[['Rudern',3,'10',20]]};
 api.openWorkoutPreview(day);assert.equal(calls.length,0);assert.equal(element('workoutPreviewList').children.length,1);
 day.ex[0][0]='Changed after preview';api.beginWorkout();
 assert.equal(calls.length,1);assert.equal(calls[0][0],'start');assert.equal(calls[0][1].ex[0][0],'Rudern');
 api.beginWorkout();assert.equal(calls.length,1);
});

test('cancelling a preview starts nothing and an existing workout resumes directly',()=>{
 const {api,calls,context}=setupExperience();
 api.openWorkoutPreview({name:'Montag',focus:'Kraft',ex:[['Rudern',3,'10',20]]});api.cancelWorkoutPreview();api.beginWorkout();assert.equal(calls.length,0);
 context.data.activeWorkout={day:{name:'Gespeichert'}};api.openWorkoutPreview();assert.deepEqual(calls,[['resume']]);
});

test('leaving a live workout asks first, then saves before navigating to the requested view',()=>{
 const {api,context,calls,element}=setupExperience();context.state.day={name:'Montag'};
 const button={};assert.equal(api.navigate('plans',button),false);assert.equal(calls.length,0);assert.equal(element('leaveWorkoutModal').style.display,'flex');
 api.saveAndNavigate();assert.deepEqual(calls,[['save'],['show','plans',button]]);assert.equal(element('leaveWorkoutModal').style.display,'none');
 element('workout').classList.add('hidden');assert.equal(api.navigate('progress',button),true);assert.equal(calls.at(-1)[1],'progress');
});

test('saving for later keeps a complete snapshot and ends the live workout state',()=>{
 const {context,element}=setupExperience();context.document.addEventListener=()=>{};
 Object.assign(context,{clearInterval(){},clearExerciseTimer(){},saveData(){},releaseWakeLock(){},showHome(){},toast(){}});
 context.state={day:{id:'mo',name:'Montag',focus:'Kraft',ex:[['Rudern',3,'10',20]]},started:Date.now()-60000,exercise:0,set:1,setsDone:1,workoutXp:10};
 element('warmupPhase').classList.add('hidden');element('weightInput').value='20';element('repInput').value='9';
 vm.runInContext(read('workout.js'),context);vm.runInContext('saveAndExit()',context);
 assert.equal(context.state.day,null);assert.equal(context.state.timerEndsAt,0);assert.equal(context.data.activeWorkout.day.ex[0][0],'Rudern');
 assert.equal(context.data.activeWorkout.phase,'lifting');assert.equal(context.data.activeWorkout.draftReps,'9');assert.ok(context.data.activeWorkout.elapsedMs>=60000);
});

function setupPlans(){
 const elements={},element=id=>elements[id]||(elements[id]=node());let saves=0;
 const context=vm.createContext({Date,Math,JSON,Number,String,Array,
  document:{getElementById:element,querySelectorAll:()=>[]},data:{allPlans:[],activePlanId:'original'},
  emptyWeek:()=>Array.from({length:7},(_,i)=>({id:String(i),name:'Tag '+i,focus:'Training',color:'red',ex:[]})),
  I18n:{translate:x=>x},escapeHtml:x=>String(x).replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'),weightUnit:()=> 'kg',toDisplayWeight:x=>x,
  saveData:()=>{saves++;},toast(){},confirm:()=>false,editPlanCopy:null,currentEditDayIndex:0
 });
 vm.runInContext(read('plans.js'),context);
 vm.runInContext('renderPlan=()=>{};renderPlansList=()=>{};renderHome=()=>{}',context);
 const run=source=>vm.runInContext(source,context);
 return {context,element,run,saves:()=>saves};
}

test('a new plan remains a draft until saved, including after a cancelled close',()=>{
 const {context,run,element,saves}=setupPlans();run("beginNewPlanDraft('Meine Woche')");
 assert.equal(context.data.allPlans.length,0);assert.equal(saves(),0);
 run('closePlanEditor()');assert.ok(context.editPlanCopy);assert.equal(element('planEditModal').style.display,'flex');
 run('savePlanEdit()');assert.equal(context.data.allPlans.length,1);assert.equal(context.data.allPlans[0].name,'Meine Woche');assert.equal(saves(),1);assert.equal(context.editPlanCopy,null);
});

test('removing and restoring an exercise only changes the editor copy',()=>{
 const {context,run}=setupPlans();const days=context.emptyWeek();days[0].ex=[['Rudern',3,'10',20],['Drücken',2,'8',10]];
 context.data.allPlans.push({id:'original',name:'Plan',days,archived:false});run("openPlanEditor('original');removeEditEx(0)");
 assert.equal(context.editPlanCopy.days[0].ex.length,1);assert.equal(days[0].ex.length,2);
 run('undoRemoveEditExercise()');assert.equal(context.editPlanCopy.days[0].ex[0][0],'Rudern');assert.equal(context.editPlanCopy.days[0].ex.length,2);
 context.confirm=()=>true;run('updateEditEx(0,0,"Anderer Name");closePlanEditor()');assert.equal(days[0].ex[0][0],'Rudern');
});

test('invalid draft data is not persisted and the editor keeps the unsaved work',()=>{
 const {context,run,saves}=setupPlans();run("beginNewPlanDraft('Plan');addExerciseToEdit();updateEditEx(0,1,0);savePlanEdit()");
 assert.equal(saves(),0);assert.equal(context.data.allPlans.length,0);assert.equal(context.editPlanCopy.days[0].ex[0][1],0);
});

test('changing completion effort refreshes its estimate without overwriting earned XP',async()=>{
 const {context,element,api}=setupExperience();
 context.document.addEventListener=()=>{};context.document.querySelectorAll=()=>{throw Error('XP summary must not be changed');};
 context.saveData=async()=>{};context.ForgeSocial={syncProgress(){}};context.estimateCalories=()=>123;context.distributeCalories=entries=>entries;
 vm.runInContext(read('workout.js'),context);context.log={calories:50,entries:[],minutes:20};context.data.logs.push(context.log);element('workoutEffort').value='7';
 vm.runInContext('completedWorkoutLog=log',context);await vm.runInContext('updateWorkoutEffort()',context);
 assert.equal(element('completeEstimate').textContent,'123 kcal geschätzt');assert.equal(context.log.effort,7);
});

test('removing the last weighted exercise clears the previous progress chart',()=>{
 const {context,element}=setupExperience();let destroyed=0;
 context.exChartInstance={destroy(){destroyed++;}};context.bodyChartInstance=null;context.summaryChartInstance=null;
 vm.runInContext(read('progress.js'),context);element('chartExSelect').value='';vm.runInContext('updateExerciseChart()',context);
 assert.equal(destroyed,1);assert.equal(context.exChartInstance,null);assert.ok(element('exChart').classList.contains('hidden'));assert.equal(element('exerciseChartEmpty').classList.contains('hidden'),false);
});
