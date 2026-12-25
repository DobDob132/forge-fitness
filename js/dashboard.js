function estimatedMinutes(day,settings){
  let seconds=settings.warmup==='ja'?300:0,sets=0;
  for(const [,n,target] of day.ex){
    seconds+=n*(Math.min(86400,parseExerciseDuration(target))||45);
    sets+=n;
  }
  seconds+=Math.max(0,sets-day.ex.length)*settings.pause+Math.max(0,day.ex.length-1)*(settings.exercisePause??settings.pause+30);
  return sets?Math.ceil(seconds/60):0;
}
globalThis.ForgeDashboard=(()=>{
  const $=id=>document.getElementById(id);
  let renderedDay;
  function screen(id){
    const selected=document.querySelector('#nav [aria-current="page"]');
    $('pageName').textContent=id==='workout'?'Training':id==='complete'?'Abschluss':selected?.textContent.trim()||'Heute';
  }
  function render(now,day,done){
    renderedDay=localDateKey(now);
    const saved=data.activeWorkout, d=saved?.day||day,ex=d.ex||[],count=ex.reduce((n,e)=>n+e[1],0);
    const hasPlan=getActiveDays().some(d=>d.ex.length);
    $('topDate').textContent=now.toLocaleDateString(I18n.locale(),{day:'numeric',month:'long',year:'numeric'});
    $('todayLabel').textContent=saved?'Training pausiert':now.toLocaleDateString(I18n.locale(),{weekday:'long',day:'numeric',month:'long'});
    $('todayTitle').textContent=ex.length?d.focus:'Pausentag';
    $('todaySub').textContent=ex.length?(saved?`${saved.setsDone} von ${count} Sätzen gespeichert`:`${ex.length} Übungen  ·  ${count} Sätze  ·  ca. ${estimatedMinutes(d,data.settings)} Min.`):hasPlan?'Heute ist keine Einheit geplant.':'Lege eine Einheit in deiner Woche an.';
    const start=$('homeStartWorkout');
    if(saved){start.textContent=I18n.translate('Training fortsetzen');start.onclick=resumeWorkout;}
    else if(!hasPlan){start.textContent='Woche planen';start.onclick=()=>openWeekDay(todayIndex());}
    $('lineupTitle').textContent=saved?'Dein Stand':ex.length?'Deine Übungen':'Nächste Einheit';
    const list=$('lineup'),link=$('seeWorkout');list.replaceChildren();
    link.hidden=!!saved;
    link.onclick=()=>ForgeExperience.openWorkoutPreview(d);link.textContent='Vorschau ↗';
    if(!ex.length){
      const offset=Array.from({length:7},(_,i)=>i+1).find(n=>getActiveDays()[(todayIndex()+n)%7].ex.length);
      const idx=(todayIndex()+(offset||0))%7, next=getActiveDays()[idx];
      list.textContent=offset?`${next.name} · ${next.focus} · ca. ${estimatedMinutes(next,data.settings)} Min.`:'Noch kein Training geplant.';
      link.textContent='Zur Woche ↗';link.onclick=()=>openWeekDay(idx);
    }
    ex.forEach(([name,sets,target,weight],i)=>{
      const row=document.createElement('button');row.className='set-line';row.type='button';
      const order=document.createElement('span'),copy=document.createElement('b'),unit=document.createElement('small'),tip=document.createElement('span');
      order.textContent=String(i+1).padStart(2,'0');copy.textContent=name;
      unit.textContent=`${sets} × ${target}${weight?' · '+formatWeight(weight):''}`;
      tip.textContent='›';tip.ariaHidden='true';
      if(saved&&saved.exercise===i)row.setAttribute('aria-current','step');
      row.append(order,copy,unit,tip);list.append(row);
      row.onclick=()=>ForgeMovements.open(ex[i]);
    });
    const balance=data.settings.weeklyGoal-done;
    $('homeGoalCaption').textContent=balance<=0?'Wochenziel erreicht.':balance===1?'Noch eine Einheit bis zum Wochenziel.':`Noch ${balance} Einheiten bis zum Wochenziel.`;
  }
  function rollover(){
    if(renderedDay&&renderedDay!==localDateKey(new Date())&&!document.hidden){
      renderHome();
      if(!$('plan').classList.contains('hidden'))renderPlan();
      if(!$('progress').classList.contains('hidden'))renderProgress();
    }
  }
  window.addEventListener('focus',rollover);
  document.addEventListener('visibilitychange',rollover);
  setInterval(rollover,30000);
  return {render,screen};
})();
