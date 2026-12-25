let pauseAudioContext=null;
function preparePauseSignals(){
  try{const AudioContext=window.AudioContext||window.webkitAudioContext;if(!AudioContext)return false;pauseAudioContext ||= new AudioContext();if(pauseAudioContext.state==='suspended')pauseAudioContext.resume().catch(()=>{});return true;}catch{return false;}
}
function playPauseTone(){
  if(!preparePauseSignals())return false;
  try{const now=pauseAudioContext.currentTime,gain=pauseAudioContext.createGain();gain.gain.setValueAtTime(.0001,now);gain.gain.exponentialRampToValueAtTime(.16,now+.015);gain.gain.exponentialRampToValueAtTime(.0001,now+.55);gain.connect(pauseAudioContext.destination);[659,880].forEach((frequency,index)=>{const osc=pauseAudioContext.createOscillator();osc.type='sine';osc.frequency.value=frequency;osc.connect(gain);osc.start(now+index*.16);osc.stop(now+.55);});return true;}catch{return false;}
}
function pauseVibrationPattern(preview=false){
  const selected=(preview?document.getElementById('vibrationPatternSetting')?.value:null)||data.settings.vibrationPattern||'strong';
  return selected==='short'?[220]:selected==='double'?[250,140,300]:[350,140,350,140,500];
}
function vibratePause(preview=false){try{return typeof navigator.vibrate==='function'&&navigator.vibrate(pauseVibrationPattern(preview))===true;}catch{return false;}}
let pauseAlertTimer=null;
function showPauseEndAlert(){
  if(data.settings.visualPauseAlert===false)return;
  const alert=document.getElementById('pauseEndAlert');if(!alert||!document.body?.classList)return;
  globalThis.clearTimeout?.(pauseAlertTimer);alert.setAttribute?.('aria-hidden','false');alert.classList.add('visible');document.body.classList.remove('pause-alert-flash');void document.body.offsetWidth;document.body.classList.add('pause-alert-flash');
  pauseAlertTimer=globalThis.setTimeout?.(()=>{alert.setAttribute?.('aria-hidden','true');alert.classList.remove('visible');document.body.classList.remove('pause-alert-flash');},4000);
}
function notifyPauseEnd(force=null){
  const wantsVibration=force==='vibration'||(force===null&&data.settings.vibration!==false),vibrated=wantsVibration?vibratePause(force==='vibration'):null;
  const fallback=force===null&&wantsVibration&&!vibrated&&data.settings.vibrationFallbackSound!==false;
  const sounded=(force==='sound'||(force===null&&data.settings.pauseSound===true)||fallback)?playPauseTone():null;
  if(force===null)showPauseEndAlert();
  return {vibrated,sounded};
}
function testPauseSignal(type){
  const result=notifyPauseEnd(type),status=document.getElementById('pauseTestStatus');
  if(type==='vibration')status.textContent=result.vibrated?I18n.translate('Vibrationssignal wurde an das Gerät gesendet.') : I18n.translate('Vibration wird von diesem Gerät oder Browser nicht unterstützt.');
  else status.textContent=result.sounded?I18n.translate('Testton abgespielt.') : I18n.translate('Ton konnte nicht abgespielt werden.');
}
// Keep fractions of a second when pausing. Only the displayed clock rounds up.
function timerRemaining(){
  return Math.max(0,state.paused?state.timer:(state.timerEndsAt-Date.now())/1000);
}
function exerciseTimerRemaining(){
  return Math.max(0,state.exerciseTimerPaused?state.exerciseTimer:(state.exerciseTimerEndsAt-Date.now())/1000);
}
function clockSnapshot(exercise,freeze){
  const max=exercise?state.exerciseTimerMax:state.timerMax;
  const paused=exercise?state.exerciseTimerPaused:state.paused;
  const end=exercise?state.exerciseTimerEndsAt:state.timerEndsAt;
  const leftMs=Math.min(max*1000,Math.round(1000*(exercise?exerciseTimerRemaining():timerRemaining())));
  return {max,left:Math.ceil(leftMs/1000),leftMs,end:freeze||paused?0:end,paused};
}

// A single compositor animation runs to the deadline, independently of text updates.
const clockBars=new Map();
function stopClockBar(id){
  clockBars.get(id)?.animation.cancel();
  clockBars.delete(id);
}
function drawClockBar(id,left,max,end){
  const bar=document.getElementById(id);
  const running=clockBars.get(id);
  if(running&&running.end===end&&running.max===max&&left>0)return;
  stopClockBar(id);
  const fraction=Math.min(1,Math.max(0,left/(max||1)));
  const start='scaleX('+fraction+')';
  bar.style.transform=start;
  if(!end||left<=0||!bar.animate||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)return;
  const animation=bar.animate([{transform:start},{transform:'scaleX(0)'}],{
    duration:left*1000,easing:'linear',fill:'forwards'
  });
  clockBars.set(id,{animation,end,max});
}
function persistClock(){
  if(typeof saveLivePhase==='function'&&state.day)saveLivePhase();
}
function startPause(sec,persist=true,max=Math.ceil(sec),paused=false){
  clearExerciseTimer();
  document.getElementById('activePhase').classList.add('hidden');document.getElementById('pausePhase').classList.remove('hidden');
  const pauseStep=document.getElementById('pauseWorkStep');if(pauseStep&&typeof currentWorkoutStepText==='function')pauseStep.textContent=currentWorkoutStepText();
  preparePauseSignals();state.timer=Math.max(0,Number(sec)||0);state.timerMax=Math.max(1,max);
  state.timerEndsAt=Date.now()+state.timer*1000;state.paused=paused;
  globalThis.ForgeControls?.timer('timerBtn',paused);
  clearInterval(state.interval);state.interval=setInterval(tickPauseTimer,250);tickPauseTimer();if(persist)persistClock();
}
function tickPauseTimer(){
  if(!state.timerEndsAt&&!state.paused)return;
  state.timer=timerRemaining();updateTimerUI();
  if(state.timer<=0){endPauseEarly();notifyPauseEnd();}
}
function updateTimerUI(){
  document.getElementById('pauseTime').textContent=fmt(Math.ceil(state.timer));
  drawClockBar('timerBar',state.timer,state.timerMax,state.paused?0:state.timerEndsAt);
}
function toggleTimer(){
  if(state.paused){state.paused=false;state.timerEndsAt=Date.now()+state.timer*1000;}else{state.timer=timerRemaining();state.paused=true;}
  globalThis.ForgeControls?.timer('timerBtn',state.paused);updateTimerUI();persistClock();
}
function adjustTimer(sec){state.timer=Math.min(86400,Math.max(0,timerRemaining()+sec));state.timerMax=Math.min(86400,Math.max(1,state.timerMax+sec));if(!state.paused)state.timerEndsAt=Date.now()+state.timer*1000;updateTimerUI();if(state.timer<=0)endPauseEarly();else persistClock();}
function endPauseEarly(){stopClockBar('timerBar');clearInterval(state.interval);state.interval=null;state.timerEndsAt=0;state.timer=0;state.paused=false;renderWorkout();persistClock();}

function parseExerciseDuration(target){
  const match=String(target).toLowerCase().match(/(\d+(?:[.,]\d+)?)\s*(min(?:ute[ns]?)?|sek(?:unde[ns]?)?|sec(?:ond[sc]?)?|s)\b/);
  if(!match)return 0;
  const value=Number(match[1].replace(',','.'));
  return Math.max(1,Math.round(value*(match[2].startsWith('m')?60:1)));
}
function clearExerciseTimer(){
  stopClockBar('exerciseTimerBar');
  if(state.exerciseTimerInterval)clearInterval(state.exerciseTimerInterval);
  state.exerciseTimerInterval=null;state.exerciseTimerEndsAt=0;state.exerciseTimerPaused=true;
}
function resetExerciseTimerCompletionUI(){
  const timer=document.getElementById('exerciseTimer'),confirmButton=document.getElementById('exerciseTimerConfirm'),setControls=document.getElementById('setControls');
  timer?.classList.remove('exercise-timer-complete');confirmButton?.classList.add('hidden');setControls?.classList.remove('hidden');
}
function showExerciseTimerConfirmation(){
  const timer=document.getElementById('exerciseTimer'),confirmButton=document.getElementById('exerciseTimerConfirm'),setControls=document.getElementById('setControls');
  timer?.classList.add('exercise-timer-complete');confirmButton?.classList.remove('hidden');setControls?.classList.add('hidden');
  confirmButton?.focus?.();
}
function updateExerciseTimerUI(){
  document.getElementById('exerciseTimerTime').textContent=fmt(Math.ceil(state.exerciseTimer));
  drawClockBar('exerciseTimerBar',state.exerciseTimer,state.exerciseTimerMax,state.exerciseTimerPaused?0:state.exerciseTimerEndsAt);
  globalThis.ForgeControls?.timer('exerciseTimerBtn',state.exerciseTimerPaused);
}
function setExerciseTimer(seconds){
  if(!Number.isFinite(+seconds)||seconds<1||seconds>86400){toast('Bitte 1 bis 86.400 Sekunden eingeben.');return;}
  clearExerciseTimer();resetExerciseTimerCompletionUI();state.exerciseTimer=Math.max(1,Math.round(Number(seconds)||0));state.exerciseTimerMax=state.exerciseTimer;
  document.getElementById('exerciseTimerInput').value=state.exerciseTimer;updateExerciseTimerUI();persistClock();
}
function setExerciseTimerFromInput(){setExerciseTimer(document.getElementById('exerciseTimerInput').value);}
function adjustExerciseTimer(seconds){
  resetExerciseTimerCompletionUI();
  state.exerciseTimer=Math.max(1,Math.min(86400,exerciseTimerRemaining()+seconds));state.exerciseTimerMax=Math.min(86400,Math.max(Math.ceil(state.exerciseTimer),state.exerciseTimerMax+seconds,1));
  if(!state.exerciseTimerPaused)state.exerciseTimerEndsAt=Date.now()+state.exerciseTimer*1000;
  document.getElementById('exerciseTimerInput').value=state.exerciseTimer;updateExerciseTimerUI();persistClock();
}
function completeExerciseTimer(){
  clearExerciseTimer();state.exerciseTimer=0;updateExerciseTimerUI();
  const input=document.getElementById('repInput');
  if(input){input.value=`${Math.max(1,Math.round(state.exerciseTimerMax))} Sek.`;input.dispatchEvent(new Event('input',{bubbles:true}));}
  showExerciseTimerConfirmation();notifyPauseEnd();toast(I18n.translate('Zeit übernommen. Satz kann abgeschlossen werden.'));
}
function tickExerciseTimer(){
  state.exerciseTimer=exerciseTimerRemaining();updateExerciseTimerUI();
  if(state.exerciseTimer<=0)completeExerciseTimer();
}
function toggleExerciseTimer(persist=true){
  if(!state.exerciseTimer)return;
  if(state.exerciseTimerPaused){
    state.exerciseTimerPaused=false;
    clearInterval(state.exerciseTimerInterval);
    state.exerciseTimerEndsAt=Date.now()+state.exerciseTimer*1000;
    state.exerciseTimerInterval=setInterval(tickExerciseTimer,250);
    tickExerciseTimer();
  }else{
    state.exerciseTimer=exerciseTimerRemaining();state.exerciseTimerPaused=true;state.exerciseTimerEndsAt=0;clearInterval(state.exerciseTimerInterval);state.exerciseTimerInterval=null;
  }
  updateExerciseTimerUI();if(persist)persistClock();
}
document.addEventListener('visibilitychange',()=>{
  if(document.hidden)return;
  stopClockBar('timerBar');stopClockBar('exerciseTimerBar');
  if(state.timerEndsAt&&!state.paused&&!document.getElementById('pausePhase')?.classList.contains('hidden'))tickPauseTimer();
  if(state.exerciseTimerEndsAt&&!state.exerciseTimerPaused)tickExerciseTimer();
});
