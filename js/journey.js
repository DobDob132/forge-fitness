// Introduction. A dismissed tour lives outside the exported training data.
globalThis.ForgeTour=(()=>{
  const $=id=>document.getElementById(id);
  const pages=[
    ['Willkommen bei FORGE','Unter „Heute“ siehst du dein nächstes Training. Tippe auf eine Übung, um die Bewegung Schritt für Schritt anzusehen.'],
    ['Ein Satz nach dem anderen','Öffne die Vorschau und starte dein Training. Trage Gewicht und Wiederholungen ein. Nach jedem Satz startet die Pause.'],
    ['Dein Wochenziel','Wie viele Einheiten möchtest du pro Woche einplanen? Dein Verlauf zeigt die Gesamtbilanz. Dein Level findest du unter „Erfolge“.']
  ];
  let index=0,goal=0,saving=false,replay=false;
  const key=()=>'forgeIntro2:seen:'+(ForgeStore.account()||'guest');
  const seen=()=>{try{return localStorage.getItem(key())==='seen';}catch{return true;}};
  function firstVisit(){
    if(data.activeWorkout||state.day||seen()||document.body.classList.contains('auth-locked')||document.querySelector('.modal[style*="display: flex"]'))return;
    open();
  }
  function open(){
    replay=$('settingsModal').style.display==='flex';
    index=0;goal=replay?Number($('weeklyGoalSetting').value)||data.settings.weeklyGoal:data.settings.weeklyGoal;
    $('tourModal').style.display='flex';$('tourModal').firstElementChild.scrollTop=0;draw();
  }
  function dismiss(){
    if(saving)return;
    try{localStorage.setItem(key(),'seen');}catch{ /* The tour can be replayed. */ }
    $('tourModal').style.display='none';
  }
  function adjust(change){
    goal=Math.min(14,Math.max(1,Math.round(goal+change)));
    $('tourCount').textContent=goal+' '+I18n.translate(goal===1?'Einheit':'Einheiten');
    const [less,more]=$('tourGoal').querySelectorAll('button');
    less.disabled=goal===1;more.disabled=goal===14;
  }
  function draw(){
    const last=index===pages.length-1,visual=$('tourVisual');
    $('tourProgress').textContent='FORGE   /   0'+(index+1)+'   —   03';
    $('tourTitle').textContent=pages[index][0];$('tourText').textContent=pages[index][1];
    $('tourBack').hidden=index===0;$('tourNext').textContent=last?(replay?'Übernehmen':'Los geht’s'):'Weiter';
    $('tourGoal').hidden=!last;adjust(0);
    visual.dataset.page=index;
    visual.replaceChildren();
    if(index===1){
      // A real example from the exercise library, with both phases visible.
      const lesson=ForgeMovements.lookup(['Kniebeugen']);
      for(const image of ForgeMovements.images(lesson))visual.append(image);
    }
    $('tourTitle').focus({preventScroll:true});
    $('tourModal').firstElementChild.scrollTop=0;
  }
  async function step(direction){
    if(saving)return;
    if(index+direction<pages.length){index=Math.max(0,index+direction);draw();return;}
    if(replay){
      const field=$('weeklyGoalSetting');
      if(Number(field.value)!==goal){
        field.value=goal;field.dispatchEvent(new Event('input',{bubbles:true}));field.dispatchEvent(new Event('change',{bubbles:true}));
      }
    }else if(goal!==data.settings.weeklyGoal){
      const previous=data.settings.weeklyGoal;
      saving=true;data.settings.weeklyGoal=goal;
      try{await saveData();renderHome();}
      catch{data.settings.weeklyGoal=previous;toast('Wochenziel konnte nicht gespeichert werden.');return;}
      finally{saving=false;}
    }
    dismiss();
  }
  return {firstVisit,open,dismiss,adjust,step};
})();

// Only the save path presents the celebration. Editing effort never replays it.
globalThis.ForgeFinish=(()=>{
  const $=id=>document.getElementById(id);
  function present(log,workout,bonus=0){
    const box=$('complete'),summary=box.querySelector('details');
    summary.open=false;
    for(const element of [summary,box.querySelector('.effort-panel'),$('completeStats'),$('finishProgress'),box.querySelector('.finish-medal')])element.hidden=!log;
    box.classList.toggle('celebrate',!!log);
    const extra=$('finishBonus');
    extra.hidden=!log||!bonus;
    extra.textContent=bonus?'+'+bonus+' '+I18n.translate('Bonus-XP für Meilensteine'):'';
    if(!log)return;
    const level=data.level,base=(level-1)**2*100,next=level**2*100;
    const percent=xp=>Math.min(100,Math.max(0,(xp-base)*100/(next-base)))+'%';
    const earned=Math.max(0,Number(workout.workoutXp)||0);
    const track=$('finishProgress').querySelector('i');
    track.style.setProperty('--from',percent(data.xp-earned-bonus));
    track.style.width=percent(data.xp);
    const up=earned+bonus>0&&data.xp-earned-bonus<base;
    $('finishLevel').textContent=I18n.translate(up?'Neues Level':'Level')+' '+level;
    $('finishNext').textContent=Math.ceil(next-data.xp)+' '+I18n.translate('XP bis Level')+' '+(level+1);
    const volume=log.entries.some(e=>entryVolume(e)>0);
    summary.querySelector('.chart-container').hidden=!volume;
    const motion=matchMedia('(prefers-reduced-motion: reduce)');
    if(motion.matches)return;
    // Animate after the result is in the DOM. Keep its accessible value stable.
    const xp=$('completeStats').querySelector('.stat:last-child b');
    xp.setAttribute('aria-label',xp.textContent+' XP');
    const start=performance.now()+360;
    function frame(time){
      if(!xp.isConnected||box.classList.contains('hidden')||motion.matches){xp.textContent='+'+Math.round(earned);return;}
      const t=Math.max(0,Math.min(1,(time-start)/720));
      xp.textContent='+'+Math.round(earned*(1-(1-t)**3));
      if(t<1)requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
  return {present};
})();
