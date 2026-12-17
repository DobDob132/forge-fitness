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
  globalThis.clearTimeout?.(pauseAlertTimer);alert.classList.add('visible');document.body.classList.remove('pause-alert-flash');void document.body.offsetWidth;document.body.classList.add('pause-alert-flash');
  pauseAlertTimer=globalThis.setTimeout?.(()=>{alert.classList.remove('visible');document.body.classList.remove('pause-alert-flash');},4000);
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
function timerRemaining(){return state.paused?Math.max(0,state.timer):Math.max(0,Math.ceil((state.timerEndsAt-Date.now())/1000));}
function startPause(sec){
  clearExerciseTimer();
  document.getElementById('activePhase').classList.add('hidden');document.getElementById('pausePhase').classList.remove('hidden');
  const pauseStep=document.getElementById('pauseWorkStep');if(pauseStep&&typeof currentWorkoutStepText==='function')pauseStep.textContent=currentWorkoutStepText();
  const pauseUndoContainer=document.getElementById('pauseUndoContainer'),undoButton=document.getElementById('undoBtn');
  if(pauseUndoContainer?.appendChild&&undoButton)pauseUndoContainer.appendChild(undoButton);
  preparePauseSignals();state.timer=Math.max(0,Number(sec)||0);state.timerMax=Math.max(1,state.timer);state.timerEndsAt=Date.now()+state.timer*1000;state.paused=false;document.getElementById('timerBtn').textContent=I18n.translate('Pause');updateTimerUI();
  clearInterval(state.interval);state.interval=setInterval(tickPauseTimer,250);tickPauseTimer();
}
function tickPauseTimer(){
  if(!state.timerEndsAt&&!state.paused)return;
  state.timer=timerRemaining();updateTimerUI();
  if(state.timer<=0){endPauseEarly();notifyPauseEnd();}
}
function updateTimerUI(){
  document.getElementById('pauseTime').textContent=fmt(state.timer);
  document.getElementById('timerBar').style.width=`${Math.max(0,Math.min(100,state.timer/state.timerMax*100))}%`;
}
function toggleTimer(){
  if(state.paused){state.paused=false;state.timerEndsAt=Date.now()+state.timer*1000;}else{state.timer=timerRemaining();state.paused=true;}
  document.getElementById('timerBtn').textContent=I18n.translate(state.paused?'Weiter':'Pause');updateTimerUI();
}
function adjustTimer(sec){state.timer=Math.max(0,timerRemaining()+sec);state.timerMax=Math.max(1,state.timerMax+sec);if(!state.paused)state.timerEndsAt=Date.now()+state.timer*1000;updateTimerUI();if(state.timer<=0)endPauseEarly();}
function setPauseTime(sec){state.timer=Math.max(0,Number(sec)||0);state.timerMax=Math.max(1,state.timer);if(!state.paused)state.timerEndsAt=Date.now()+state.timer*1000;updateTimerUI();}
function endPauseEarly(){clearInterval(state.interval);state.interval=null;state.timerEndsAt=0;state.timer=0;state.paused=false;renderWorkout();}

function parseExerciseDuration(target){
  const match=String(target).toLowerCase().match(/(\d+(?:[.,]\d+)?)\s*(min(?:ute[ns]?)?|sek(?:unde[ns]?)?|sec(?:ond[sc]?)?|s)\b/);
  if(!match)return 0;
  const value=Number(match[1].replace(',','.'));
  return Math.max(1,Math.round(value*(match[2].startsWith('m')?60:1)));
}
function clearExerciseTimer(){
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
  document.getElementById('exerciseTimerTime').textContent=fmt(Math.max(0,state.exerciseTimer));
  document.getElementById('exerciseTimerBar').style.width=(state.exerciseTimerMax?Math.max(0,state.exerciseTimer/state.exerciseTimerMax*100):0)+'%';
  document.getElementById('exerciseTimerBtn').textContent=state.exerciseTimerPaused?'Start':'Pause';
}
function setExerciseTimer(seconds){
  clearExerciseTimer();resetExerciseTimerCompletionUI();state.exerciseTimer=Math.max(1,Math.round(Number(seconds)||0));state.exerciseTimerMax=state.exerciseTimer;
  document.getElementById('exerciseTimerInput').value=state.exerciseTimer;updateExerciseTimerUI();
}
function setExerciseTimerFromInput(){setExerciseTimer(document.getElementById('exerciseTimerInput').value);}
function exerciseTimerRemaining(){return state.exerciseTimerPaused?Math.max(0,state.exerciseTimer):Math.max(0,Math.ceil((state.exerciseTimerEndsAt-Date.now())/1000));}
function adjustExerciseTimer(seconds){
  state.exerciseTimer=Math.max(0,exerciseTimerRemaining()+seconds);state.exerciseTimerMax=Math.max(state.exerciseTimer,state.exerciseTimerMax+seconds,1);
  if(!state.exerciseTimerPaused)state.exerciseTimerEndsAt=Date.now()+state.exerciseTimer*1000;
  document.getElementById('exerciseTimerInput').value=state.exerciseTimer;updateExerciseTimerUI();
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
function toggleExerciseTimer(){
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
  updateExerciseTimerUI();
}
document.addEventListener('visibilitychange',()=>{
  if(document.hidden)return;
  if(state.timerEndsAt&&!state.paused&&!document.getElementById('pausePhase')?.classList.contains('hidden'))tickPauseTimer();
  if(state.exerciseTimerEndsAt&&!state.exerciseTimerPaused)tickExerciseTimer();
});
