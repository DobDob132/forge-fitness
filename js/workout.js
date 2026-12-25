function startWorkoutFlow(dayOverride=null) {
  if(data.activeWorkout){resumeWorkout();return;}
  preparePauseSignals();
  let d = dayOverride ? JSON.parse(JSON.stringify(dayOverride)) : today();
  if (!d.ex.length) { openRestDayWorkoutPicker(); return; }
  state = { day: d, exercise: 0, set: 0, setsDone: 0, started: Date.now(), timer: data.settings.pause, timerMax: data.settings.pause, timerEndsAt:0, interval: null, paused: false, finishing:false, nextWeight:null, exerciseTimer:0, exerciseTimerMax:0, exerciseTimerEndsAt:0, exerciseTimerInterval:null, exerciseTimerPaused:true, workoutXp:0, xpBaseline:captureXPState() };
  data.current=[];
  lastSetBackup = null;
  document.getElementById("undoBtn").style.display="none";
  show("workout");globalThis.ForgeSession?.render();globalThis.ForgeControls?.progress();
  if(data.settings.keepAwake!==false) requestWakeLock();

  if(data.settings.warmup === "ja") {
      document.getElementById("activePhase").classList.add("hidden");
      document.getElementById("pausePhase").classList.add("hidden");
      document.getElementById("warmupPhase").classList.remove("hidden");
      document.getElementById("warmupMethodText").textContent = data.settings.warmupType;
      globalThis.ForgeControls?.progress();snapshotWorkout('warmup');
  } else {
      beginLifting();
  }
}

function closeRestDayWorkoutPicker(){document.getElementById('restDayWorkoutModal').style.display='none';}
function openRestDayWorkoutPicker(){
  if(data.activeWorkout){resumeWorkout();return;}
  const list=document.getElementById('restDayWorkouts');
  const days=getActiveDays().filter(day=>Array.isArray(day.ex)&&day.ex.length);
  list.replaceChildren();
  days.forEach(day=>{
    const button=document.createElement('button');
    button.type='button';button.className='rest-day-workout';
    const title=document.createElement('b');title.textContent=day.name;
    const detail=document.createElement('span');detail.textContent=`${day.focus} · ${day.ex.length} Übungen`;
    const action=document.createElement('small');action.textContent='Auswählen →';
    button.append(title,detail,action);
    button.onclick=()=>{closeRestDayWorkoutPicker();ForgeExperience.openWorkoutPreview(day);};
    list.append(button);
  });
  document.getElementById('restDayWorkoutModal').style.display='flex';
}

function finishWarmup() {
    document.getElementById("warmupPhase").classList.add("hidden");
    beginLifting();
}

function beginLifting(persist=true) {
    document.getElementById("activePhase").classList.remove("hidden");
    document.getElementById("pausePhase").classList.add("hidden");
    renderWorkout();
    if(persist)snapshotWorkout('lifting');
}

function snapshotWorkout(phase='lifting',captureInputs=true,freeze=false){
  if(!state.day)return;
  data.activeWorkout={planId:data.activePlanId,dayId:state.day.id,dayName:state.day.name,focus:state.day.focus,exercise:state.exercise,set:state.set,setsDone:state.setsDone,started:state.started,phase,nextWeight:state.nextWeight,draftWeight:captureInputs?(document.getElementById('weightInput')?.value||''):'',draftReps:captureInputs?(document.getElementById('repInput')?.value||''):'',workoutXp:state.workoutXp||0,xpBaseline:state.xpBaseline};
  data.activeWorkout.day=JSON.parse(JSON.stringify(state.day));
  const saved=data.activeWorkout;
  saved.elapsedMs=Math.max(0,Date.now()-state.started);
  saved.note=state.note||'';
  saved.planId=state.planId||saved.planId;
  saved.undo=typeof lastSetBackup==='undefined'?null:lastSetBackup;
  saved.hasDraft=captureInputs&&phase==='lifting';
  saved.draftUnit=data.settings.unit;
  if(phase==='rest')saved.clock=clockSnapshot(false,freeze);
  else if(phase==='lifting'&&captureInputs&&state.exerciseTimerMax>0)
    saved.clock=clockSnapshot(true,freeze);
  return saveData();
}
function saveWorkoutDraftInputs(){if(!state.timerEndsAt&&!state.finishing)snapshotWorkout('lifting')}
function saveLivePhase(freeze=false){
  if(!state.day||state.finishing||state.exercise>=state.day.ex.length)return;
  const phase=state.timerEndsAt?'rest':document.getElementById('warmupPhase').classList.contains('hidden')?'lifting':'warmup';
  return snapshotWorkout(phase,phase==='lifting',freeze);
}
function restoreClock(saved){
  const c=saved.clock;if(!c)return;
  const left=c.end&&!c.paused?Math.max(0,Math.min(c.max,(c.end-Date.now())/1000)):(c.leftMs??c.left*1000)/1000;
  if(saved.phase==='rest'){
    if(left<=0)return;
    startPause(left,false,c.max,c.paused);
  }else if(saved.phase==='lifting'&&state.exerciseTimerMax){
    state.exerciseTimerMax=c.max;state.exerciseTimer=left;
    document.getElementById('exerciseTimerInput').value=c.max;updateExerciseTimerUI();
    if(left===0){
      const input=document.getElementById('repInput');
      if(c.end)input.value=c.max+' Sek.';
      showExerciseTimerConfirmation();
    }else if(!c.paused)toggleExerciseTimer(false);
  }
}
function resumeWorkout(){
  const saved=data.activeWorkout;if(!saved)return startWorkoutFlow();
  preparePauseSignals();
  const plan=data.allPlans.find(p=>p.id===saved.planId),day=saved.day||plan?.days.find(d=>d.id===saved.dayId);
  if(!day){discardWorkout(true);toast('Der gespeicherte Plan ist nicht mehr vorhanden.');return;}
  state={day:JSON.parse(JSON.stringify(day)),exercise:saved.exercise||0,set:saved.set||0,setsDone:saved.setsDone||0,started:saved.started||Date.now(),timer:data.settings.pause,timerMax:data.settings.pause,timerEndsAt:0,interval:null,paused:false,finishing:false,nextWeight:null,exerciseTimer:0,exerciseTimerMax:0,exerciseTimerEndsAt:0,exerciseTimerInterval:null,exerciseTimerPaused:true,workoutXp:Number(saved.workoutXp)||0,xpBaseline:saved.xpBaseline||captureXPState()};
  if(Number.isFinite(saved.elapsedMs))state.started=Date.now()-saved.elapsedMs;
  state.nextWeight=saved.nextWeight??null;state.note=saved.note||'';state.planId=saved.planId;
  lastSetBackup=saved.undo||null;document.getElementById('undoBtn').style.display=lastSetBackup?'inline-flex':'none';
  if(state.exercise>=day.ex.length){finishWorkout();return;}
  show('workout');if(data.settings.keepAwake!==false)requestWakeLock();
  if(saved.phase==='warmup'){document.getElementById('activePhase').classList.add('hidden');document.getElementById('pausePhase').classList.add('hidden');document.getElementById('warmupPhase').classList.remove('hidden');document.getElementById('warmupMethodText').textContent=data.settings.warmupType;}
  else{
    document.getElementById('warmupPhase').classList.add('hidden');beginLifting(false);
    if(saved.phase!=='rest'){
      let weight=saved.draftWeight;
      if(weight&&saved.draftUnit&&saved.draftUnit!==data.settings.unit)weight=toDisplayWeight(Number(weight)/(saved.draftUnit==='lb'?2.2046226218:1));
      if(saved.hasDraft||weight)document.getElementById('weightInput').value=weight??'';
      if(saved.hasDraft||saved.draftReps)document.getElementById('repInput').value=saved.draftReps??'';
    }
    restoreClock(saved);
  }
  globalThis.ForgeSession?.render();globalThis.ForgeControls?.progress();saveLivePhase();
  toast('Training fortgesetzt.');
}
function discardWorkout(silent=false){
  if(!silent&&!confirm('Gespeichertes Training wirklich verwerfen?'))return;
  clearInterval(state.interval);clearExerciseTimer();restoreXPState(data.activeWorkout?.xpBaseline||state.xpBaseline);data.activeWorkout=null;data.current=[];state.day=null;state.finishing=false;releaseWakeLock();saveData();renderHome();
}

function exerciseTargetBounds(exercise){
  const target=String(exercise?.[2]||'').trim(),range=target.match(/(\d+)\s*[-–]\s*(\d+)/),single=target.match(/^\s*(\d+)\s*(s|sek\.?|sec\.?|min(?:uten?)?)?\s*(?:pro|je)?/i);
  if(/\bkm\b|\d\s*km\b/i.test(target))return null;
  const isMinutes=/\d\s*min(?:uten?)?\b/i.test(target),isSeconds=!isMinutes&&/(?:\d)\s*(?:s|sek\.?|sec\.?)\b/i.test(target);
  if(range){const factor=isMinutes?60:1;return {min:Number(range[1])*factor,max:Number(range[2])*factor,kind:(isMinutes||isSeconds)?'seconds':'reps',isRange:true};}
  if(single){const factor=isMinutes?60:1,value=Number(single[1])*factor;return {min:value,max:value,kind:(isMinutes||isSeconds)?'seconds':'reps',isRange:false};}
  return null;
}
function setResultNumber(value){const match=String(value??'').match(/\d+(?:[.,]\d+)?/);return match?Number(match[0].replace(',','.')):null;}
function progressionStep(kg){const step=Math.max(.5,Number(data.settings.progressionWeightStep)||1);return Math.round((Number(kg)+step)*2)/2;}
function getProgressionSuggestion(exercise){
  const bounds=exerciseTargetBounds(exercise),expectedSets=Number(exercise[1]);
  if(!bounds?.isRange||!expectedSets)return null;
  if(data.settings.progressionEnabled===false)return null;
  const sessions=[],times=[],now=Date.now();
  const pattern=bounds.kind==='seconds'?/^\d+(?:[.,]\d+)?\s*(s|sek\.?|sec\.?)$/i:/^\d+$/;
  // A single pass also handles unsorted imports and manual backdating.
  for(let i=data.logs.length-1;i>=0;i--){
    const log=data.logs[i],time=Date.parse(log.date);
    if(log.type==='activity'||!Number.isFinite(time)||time>now||time<=times[1])continue;
    const sets=(log.entries||[]).filter(x=>x.name===exercise[0]&&pattern.test(String(x.reps).trim()));
    if(!sets.length)continue;
    const position=!times.length||time>times[0]?0:1;
    sessions.splice(position,0,sets);times.splice(position,0,time);
    if(sessions.length>2){sessions.pop();times.pop();}
  }
  const fallbackWeight=Number(exercise[3])||0;
  if(!sessions.length)return {weight:fallbackWeight,target:bounds.min,kind:bounds.kind,text:`Sanfter Start bei ${formatProgressionTarget(bounds.min,bounds.kind)}. Danach steigert FORGE schrittweise bis ${formatProgressionTarget(bounds.max,bounds.kind)}.`};
  const lastSession=sessions[0],lastWeight=Number(lastSession[lastSession.length-1].weight)||fallbackWeight;
  const sameWeight=sets=>sets.length>=expectedSets&&sets.every(set=>Math.abs((Number(set.weight)||0)-lastWeight)<0.01);
  const reaches= (sets,target)=>sameWeight(sets)&&sets.every(set=>{const result=setResultNumber(set.reps);return result!==null&&result>=target;});
  const weighted=lastWeight>0||fallbackWeight>0,readyForWeight=weighted&&sessions.length>=2&&reaches(sessions[0],bounds.max)&&reaches(sessions[1],bounds.max);
  if(readyForWeight){const nextWeight=progressionStep(lastWeight);return {weight:nextWeight,target:bounds.min,kind:bounds.kind,text:`Oberes Ziel zweimal stabil geschafft: Gewicht auf <strong>${escapeHtml(formatWeight(nextWeight))}</strong>, ${formatProgressionTarget(bounds.min,bounds.kind)} als ruhiger Neustart.`};}
  const results=lastSession.map(set=>setResultNumber(set.reps)).filter(value=>value!==null),lastStable=results.length>=expectedSets?Math.min(...results):bounds.min;
  const step=bounds.kind==='seconds'?Math.max(1,Number(data.settings.progressionSecondsStep)||5):Math.max(1,Number(data.settings.progressionRepStep)||1);
  const target=Math.min(bounds.max,Math.max(bounds.min,lastStable+(reaches(lastSession,lastStable)?step:0)));
  const holding=target>=bounds.max&&reaches(lastSession,bounds.max);
  return {weight:lastWeight,target,kind:bounds.kind,text:holding?`Oberes Ziel erreicht. Noch eine stabile Einheit mit ${formatProgressionTarget(bounds.max,bounds.kind)}, dann darf das Gewicht steigen.`:`Gewicht bleibt bei ${escapeHtml(formatWeight(lastWeight))}; nächster ruhiger Schritt: <strong>${formatProgressionTarget(target,bounds.kind)}</strong>.`};
}
function formatProgressionTarget(value,kind){return kind==='seconds'?`${value} Sek.`:`${value} Wdh.`;}
function targetUpperReps(exercise){return exerciseTargetBounds(exercise)?.max??null;}
function currentWorkoutStepText(){
  const exercise=state.day?.ex?.[state.exercise];
  if(!exercise)return '';
  return `${I18n.translate('Übung')} ${state.exercise+1} / ${state.day.ex.length} · ${I18n.translate('Satz')} ${state.set+1} / ${exercise[1]}`;
}

function renderWorkout(){
  let d=state.day, e=d.ex[state.exercise];
  globalThis.ForgeSession?.render();
  clearExerciseTimer();state.exerciseTimerMax=0;
  document.getElementById("workStep").textContent=currentWorkoutStepText();
  document.getElementById("workName").textContent=e[0];
  document.getElementById("workTarget").textContent=I18n.translate('Ziel:')+" "+e[2];
  
  const initial=initialSetValues(e,state.exercise,data.current,data.logs,state.nextWeight);
  const target=String(e[2]),isPerSide=/\b(pro|je)\s+(seite|bein|arm)\b/i.test(target),targetSeconds=Math.min(86400,parseExerciseDuration(target));
  const minKey=normalizeShortcutKey(data.settings.shortcutMin,'d').toUpperCase(),maxKey=normalizeShortcutKey(data.settings.shortcutMax,'f').toUpperCase(),bounds=exerciseTargetBounds(e);
  const resultLabel=bounds?.kind==='seconds'?'Zeit / Ergebnis':isPerSide?'Wiederholungen pro Seite':bounds?.kind==='reps'?'Wiederholungen':'Wiederholungen / Info';
  const mobileTargets=bounds?`<div class="mobile-target-buttons" aria-label="Ziel direkt eintragen">${bounds.isRange?`<button type="button" onclick="applyWorkoutShortcut('min')"><b>${formatShortcutButton(bounds.min,bounds.kind)}</b><small>${escapeHtml(minKey)} · ${I18n.translate('Satz abschließen')}</small></button>`:''}<button type="button" onclick="applyWorkoutShortcut('max')"><b>${formatShortcutButton(bounds.max,bounds.kind)}</b><small>${escapeHtml(maxKey)} · ${I18n.translate('Satz abschließen')}</small></button></div>`:'';
  document.getElementById("setInputs").innerHTML=`<div class="inputs">
    <div class="workout-entry-field">
      <label for="weightInput">Gewicht</label>
      <label class="entry-value has-unit">
        <input class="input" id="weightInput" type="number" step="any" min="0" inputmode="decimal" value="${escapeHtml(toDisplayWeight(initial.weight))}" oninput="saveWorkoutDraftInputs()">
        <span class="entry-unit">${weightUnit()}</span>
      </label>
    </div>
    <div class="workout-entry-field">
      <label for="repInput">${resultLabel}</label>
      <label class="entry-value${bounds?.kind==='reps'?' has-unit':''}">
        <input class="input" id="repInput" maxlength="500" type="text" ${bounds?.kind==='reps'?'inputmode="numeric"':''} value="${escapeHtml(initial.result)}" placeholder="${bounds?.kind==='reps'?'':targetSeconds?'Ergebnis / Info':'Wdh. / Info'}" oninput="saveWorkoutDraftInputs()">
        ${bounds?.kind==='reps'?'<span class="entry-unit">Wdh.</span>':''}
      </label>
      ${bounds?`<span class="workout-shortcuts" aria-label="Tastenkürzel"><span><kbd>${escapeHtml(minKey)}</kbd> Minimum &amp; Pause</span><span><kbd>${escapeHtml(maxKey)}</kbd> Maximum &amp; Pause</span></span>`:''}
    </div>
  </div>${mobileTargets}`;
  globalThis.ForgeControls?.steppers(bounds?.kind);
  resetExerciseTimerCompletionUI();
  const exerciseTimer=document.getElementById('exerciseTimer');exerciseTimer.classList.toggle('hidden',!targetSeconds);
  if(targetSeconds){state.exerciseTimer=targetSeconds;state.exerciseTimerMax=targetSeconds;state.exerciseTimerPaused=true;document.getElementById('exerciseTimerInput').value=targetSeconds;updateExerciseTimerUI();}
  
  document.getElementById("activePhase").classList.remove("hidden");
  document.getElementById("pausePhase").classList.add("hidden");
}

function findComparableSet(exercise,logs,current=[],index=-1){
  const bounds=exerciseTargetBounds(exercise);
  const matches=entry=>{
    if(entry.name!==exercise[0])return false;
    const result=String(entry.reps??'').trim();
    if(bounds?.kind==='reps')return /^\d+$/.test(result)&&+result>=1&&+result<=10000;
    if(bounds?.kind==='seconds')return /^\d+(?:[.,]\d+)?\s*(?:s|sek\.?|sec\.?)$/i.test(result)&&setResultNumber(result)>0&&setResultNumber(result)<=86400;
    return !!result;
  };
  // Only the current exercise slot can override a previous workout's values.
  for(let i=current.length-1;i>=0;i--){
    if(current[i].exerciseIndex===index&&matches(current[i]))return current[i];
  }
  let previous=null,newest=-Infinity;
  for(let i=logs.length-1;i>=0;i--){
    const log=logs[i],time=Date.parse(log.date);
    if(log.type==='activity'||!Number.isFinite(time)||time>Date.now()||time<=newest)continue;
    const entries=log.entries||[];
    for(let j=entries.length-1;j>=0;j--){
      if(!matches(entries[j]))continue;
      previous=entries[j];newest=time;break;
    }
  }
  return previous;
}

function initialSetValues(exercise,index,current,logs,nextWeight){
  const last=findComparableSet(exercise,logs,current||[],index);
  if(last)return {weight:last.weight??exercise[3]??0,result:String(last.reps).trim()};
  const suggestion=getProgressionSuggestion(exercise);
  return {
    weight:nextWeight??suggestion?.weight??exercise[3]??0,
    result:suggestion?.target?formatShortcutResult(suggestion.target,suggestion.kind):''
  };
}

function formatShortcutResult(value,kind){return kind==='seconds'?`${value} Sek.`:String(value);}
function formatShortcutButton(value,kind){return kind==='seconds'?`${value} s`:`${value}`;}
let shortcutSubmitting=false;
async function applyWorkoutShortcut(which){
  if(shortcutSubmitting||!state.day||state.exercise>=state.day.ex.length)return false;
  const bounds=exerciseTargetBounds(state.day.ex[state.exercise]);
  if(!bounds){toast("Für dieses Ziel gibt es keinen Zahlenbereich");return false;}
  const input=document.getElementById('repInput');if(!input)return false;
  input.value=formatShortcutResult(which==='max'?bounds.max:bounds.min,bounds.kind);input.dispatchEvent(new Event('input',{bubbles:true}));
  shortcutSubmitting=true;try{await finishSet();}finally{shortcutSubmitting=false;}return true;
}
document.addEventListener?.('keydown',event=>{
  if(event.defaultPrevented||event.repeat||event.isComposing||event.ctrlKey||event.metaKey||event.altKey||!state.day)return;
  // A shortcut must never commit a set while someone is typing its result.
  if(event.target?.isContentEditable||event.target?.closest?.('input, textarea, select, [role="textbox"], [contenteditable="true"]'))return;
  const workout=document.getElementById('workout'),active=document.getElementById('activePhase');
  if(!workout||workout.classList.contains('hidden')||!active||active.classList.contains('hidden')||document.querySelector('.modal[style*="display: flex"]'))return;
  const key=String(event.key||'').toLowerCase(),minimum=normalizeShortcutKey(data.settings.shortcutMin,'d'),maximum=normalizeShortcutKey(data.settings.shortcutMax,'f');
  if(key!==minimum&&key!==maximum)return;
  event.preventDefault();applyWorkoutShortcut(key===maximum?'max':'min');
});

function showExerciseInfo() {
    const exercise=state.day?.ex[state.exercise];
    if(exercise)ForgeMovements.open(exercise,true);
}

let setSubmitting=false;
async function finishSet(){
  if(setSubmitting||state.finishing||state.timerEndsAt||!state.day||state.exercise>=state.day.ex.length)return;
  setSubmitting=true;
  const workout=state;
  try{
  let e=state.day.ex[state.exercise], w=fromDisplayWeight(+document.getElementById("weightInput").value||0), r=document.getElementById("repInput").value.trim();
  if(!r){toast("Bitte Ausführung eintragen");return}
  const weightField=document.getElementById("weightInput");
  if(weightField.value===''||weightField.validity?.badInput||!Number.isFinite(w)||w<0||w>10000||r.length>500){toast('Bitte ein gültiges Gewicht und Satzergebnis eingeben.');return;}
  const kind=exerciseTargetBounds(e)?.kind;
  if(kind==='seconds'){
    const parsed=r.match(/^(\d+(?:[.,]\d+)?)\s*(s|sek\.?|sec\.?|min\.?)?$/i);
    const seconds=parsed?Math.round(Number(parsed[1].replace(',','.'))*(/^min/i.test(parsed[2])?60:1)):0;
    if(seconds<1||seconds>86400){toast('Gib die Dauer in Sekunden ein.');return;}
    r=seconds+' Sek.';
  }
  if(kind==='reps'&&(!/^\d+$/.test(r)||Number(r)<1||Number(r)>10000)){
    toast(I18n.translate('Bitte eine ganze Zahl für die Wiederholungen eingeben.'));
    document.getElementById('repInput').focus?.();return;
  }
  data.current=data.current||[];
  lastSetBackup={ kind:'completed', exercise:state.exercise, set:state.set, setsDone:state.setsDone, nextWeight:state.nextWeight, currentLength:data.current.length, xpState:captureXPState(), workoutXp:state.workoutXp||0, draftWeight:weightField.value, draftReps:r };
  const xpBefore=Number(data.xp)||0;
  
  const current1RM=estimated1RM(w,r),prevBest=best1RM(data.logs,e[0]);
  if(current1RM&&prevBest>0&&current1RM>prevBest+0.01){addXP(25,"Neuer 1RM-Rekord: "+e[0]);toast("🏆 Neuer 1RM-Rekord!");}

  clearExerciseTimer();
  data.current.push({name:e[0], weight:w, reps:r,exerciseIndex:state.exercise});
  addXP(10, `Satz beendet: ${e[0]}`);
  state.workoutXp=(state.workoutXp||0)+((Number(data.xp)||0)-xpBefore);
  
  state.nextWeight=w;
  state.set++; state.setsDone++;
  let isExerciseDone = false;
  if(state.set>=e[1]){state.set=0; state.exercise++; state.nextWeight=null; isExerciseDone = true;}
  
  const completed=state.exercise>=state.day.ex.length;
  if(!completed){
    startPause(isExerciseDone ? (data.settings.exercisePause??data.settings.pause+30) : data.settings.pause,false);
    await snapshotWorkout(state.timerEndsAt?'rest':'lifting',false);
  }
  if(state!==workout||!state.day||state.finishing)return;
  globalThis.ForgeControls?.progress();
  document.getElementById("undoBtn").style.display="inline-flex";
  if(completed){ await finishWorkout(); }
  else{ globalThis.ForgeSession?.render(); }
  }finally{setSubmitting=false;}
}

async function undoLastSet(){
  if(!lastSetBackup){toast("Nichts zum Rückgängig machen");return}
  clearInterval(state.interval);state.timerEndsAt=0;state.paused=false;
  globalThis.stopClockBar?.('timerBar');
  data.current=data.current||[];data.current.length=Math.min(data.current.length,lastSetBackup.currentLength);
  if(lastSetBackup.kind==='completed')restoreXPState(lastSetBackup.xpState);
  state.exercise=lastSetBackup.exercise; state.set=lastSetBackup.set; state.setsDone=lastSetBackup.setsDone; state.nextWeight=lastSetBackup.nextWeight??null;
  state.workoutXp=lastSetBackup.workoutXp||0;
  const {draftWeight,draftReps}=lastSetBackup;
  lastSetBackup=null;
  document.getElementById("undoBtn").style.display="none";
  renderWorkout();
  if(typeof draftWeight==='string')document.getElementById('weightInput').value=draftWeight;
  if(typeof draftReps==='string')document.getElementById('repInput').value=draftReps;
  if(state.exercise<state.day.ex.length)await snapshotWorkout('lifting');
}

function skipSet(){
  if(state.timerEndsAt||Date.now()<(state.skipUntil||0))return;
  state.skipUntil=Date.now()+450;
  if(setSubmitting||state.finishing||!state.day||state.exercise>=state.day.ex.length)return;
  clearExerciseTimer();
  lastSetBackup={ kind:'skipped', exercise:state.exercise, set:state.set, setsDone:state.setsDone, nextWeight:state.nextWeight, currentLength:(data.current||[]).length, workoutXp:state.workoutXp||0 };
  state.set++;
  if(state.set>=state.day.ex[state.exercise][1]){state.set=0; state.exercise++;state.nextWeight=null;}
  if(state.exercise<state.day.ex.length){state.exerciseTimerMax=0;snapshotWorkout('lifting',false);}
  document.getElementById("undoBtn").style.display="inline-flex";
  if(state.exercise>=state.day.ex.length) finishWorkout(); else renderWorkout();
}

let completedWorkoutLog=null;
async function finishWorkout(){
  if(state.finishing||!state.day)return;const workout=state;state.finishing=true;clearInterval(state.interval);state.timerEndsAt=0;clearExerciseTimer();
  completedWorkoutLog=null;
  const finishedDay=state.day,mins=Math.max(1,(Date.now()-state.started)/60000),effort=5,calories=(data.current||[]).length?estimateCalories({activity:'strength',effort,minutes:mins}):0,entries=distributeCalories(data.current||[],calories);
  data.activeWorkout=null;
  if(entries.length>0){
    completedWorkoutLog={date:new Date().toISOString(),type:'strength',note:state.note||'',plan:finishedDay.name,focus:finishedDay.focus,sets:state.setsDone,minutes:mins,calories,effort,entries};
    data.logs.push(completedWorkoutLog);
    const xpBefore=Number(data.xp)||0;addXP(50, "Training beendet!",false);state.workoutXp=(state.workoutXp||0)+((Number(data.xp)||0)-xpBefore);
  }
  data.current=[];
  const beforeBonus=Number(data.xp)||0;
  // The result screen shows these rewards together, without overlapping toasts.
  if(completedWorkoutLog)checkMilestones(false,false);
  const bonus=Math.max(0,(Number(data.xp)||0)-beforeBonus);
  await saveData();
  if(state!==workout)return;
  Promise.resolve(ForgeSocial.syncProgress()).catch(()=>{});
  releaseWakeLock();
  
  show('complete');
  document.getElementById("completeText").textContent=`${finishedDay.name} · ${finishedDay.focus}`;
  document.getElementById('workoutEffort').value=5;document.getElementById('workoutEffortValue').textContent='5 / 10';
  document.getElementById("completeStats").innerHTML=`<div class="stat"><b>${state.setsDone}</b><span>${state.setsDone===1?"Satz":"Sätze"}</span></div><div class="stat"><b>${Math.round(mins)}</b><span>${Math.round(mins)===1?"Minute":"Minuten"}</span></div><div class="stat"><b>+${Math.max(0,Math.round(state.workoutXp||0))}</b><span>XP</span></div>`;
  globalThis.ForgeExperience?.renderCompletion(completedWorkoutLog);
  globalThis.ForgeFinish?.present(completedWorkoutLog,state,bonus);
  state.day=null;state.finishing=false;
  
  setTimeout(renderSummaryChart, 100);
}

async function updateWorkoutEffort(){
  if(!completedWorkoutLog||!data.logs.includes(completedWorkoutLog))return;
  const effort=Number(document.getElementById('workoutEffort').value);
  completedWorkoutLog.effort=effort;
  completedWorkoutLog.calories=estimateCalories({activity:'strength',effort,minutes:completedWorkoutLog.minutes});
  completedWorkoutLog.entries=distributeCalories(completedWorkoutLog.entries,completedWorkoutLog.calories);
  globalThis.ForgeExperience?.renderCompletion(completedWorkoutLog);
  await saveData();ForgeSocial.syncProgress();
}

function saveAndExit(){
  if(!state.day)return;
  saveLivePhase(true);clearInterval(state.interval);state.timerEndsAt=0;clearExerciseTimer();state.day=null;releaseWakeLock();showHome();toast(I18n.translate('Training gespeichert.'));
}
