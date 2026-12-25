// Afterglow's navigation and guided flows; workout storage stays in its existing modules.
globalThis.ForgeExperience=(()=>{
  const $=id=>document.getElementById(id),t=text=>I18n.translate(text);
  let pendingWorkout=null,pendingDestination=null,achievementMode='all',progressMode='activity';
  const open=id=>{$(id).style.display='flex';},close=id=>{$(id).style.display='none';};
  function navigate(id,button){
    if(state.finishing)return false;
    if(id!=='workout'&&state.day&&!$('workout').classList.contains('hidden')){pendingDestination={id,button};open('leaveWorkoutModal');return false;}
    show(id,button);return true;
  }
  function saveAndNavigate(){const target=pendingDestination;pendingDestination=null;close('leaveWorkoutModal');saveAndExit();if(target&&target.id!=='home')show(target.id,target.button);}
  function openWorkoutPreview(day=null){
    if(data.activeWorkout){resumeWorkout();return;}
    const selected=day||today();if(!selected?.ex?.length){openRestDayWorkoutPicker();return;}
    pendingWorkout=JSON.parse(JSON.stringify(selected));
    $('workoutPreviewTitle').textContent=selected.focus;
    $('workoutPreviewDay').textContent=selected.name;
    $('workoutPreviewCount').textContent=String(selected.ex.length)+' '+t('Übungen');
    const list=$('workoutPreviewList');list.replaceChildren();
    selected.ex.forEach((exercise,index)=>{
      const row=document.createElement('li'),order=document.createElement('span'),copy=document.createElement('div'),name=document.createElement('b'),detail=document.createElement('small');
      order.className='preview-order';order.textContent=index+1;name.textContent=exercise[0];detail.textContent=exercise[1]+' '+t('Sätze')+' · '+exercise[2];copy.append(name,detail);row.append(order,copy);
      const view=document.createElement('button');view.type='button';view.className='technique-link';view.ariaLabel=t('Ausführung')+' · '+exercise[0];
      view.innerHTML='<svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#icon-guide"/></svg>';
      view.onclick=()=>ForgeMovements.open(exercise);row.append(view);list.append(row);
    });
    $('workoutPreviewWarmup').textContent=t(data.settings.warmup==='ja'?'Wir beginnen mit deinem Aufwärmen.':'Starte ruhig und nimm dir Zeit für die Ausführung.');
    open('workoutPreviewModal');
  }
  function beginWorkout(){const selected=pendingWorkout;if(!selected)return;pendingWorkout=null;close('workoutPreviewModal');startWorkoutFlow(selected);}
  function cancelWorkoutPreview(){pendingWorkout=null;close('workoutPreviewModal');}
  function createPlan(){
    const name=$('newPlanName').value.trim();if(!name||name.length>80){$('newPlanMessage').textContent=t('Gib deinem Plan einen Namen mit höchstens 80 Zeichen.');$('newPlanName').focus();return;}
    close('newPlanModal');beginNewPlanDraft(name);
  }
  function progressView(mode){
    progressMode=['activity','exercises','measurements'].includes(mode)?mode:'activity';
    document.querySelectorAll('[data-progress-view]').forEach(button=>{const active=button.dataset.progressView===progressMode;button.classList.toggle('active',active);button.setAttribute('aria-selected',String(active));});
    document.querySelectorAll('[data-progress-panel]').forEach(panel=>panel.classList.toggle('hidden',panel.dataset.progressPanel!==progressMode));
    renderProgress();
  }
  function renderProgressOverview(){
    const root=$('progressStory');if(!root)return;
    const week=homeWeekActivity(data.logs,new Date(),Date.now()),sessions=week.reduce((sum,day)=>sum+day.sessions,0),minutes=week.reduce((sum,day)=>sum+day.minutes,0);
    $('progressWeekSessions').textContent=String(sessions);$('progressWeekMinutes').textContent=Math.round(minutes).toLocaleString(I18n.locale());
    document.getElementById("streak").textContent=streak();
    document.getElementById("sessions").textContent=data.logs.length;
    document.getElementById("sets").textContent=data.logs.reduce((a,l)=>a+(l.sets||0),0);
    document.getElementById("minutes").textContent=Math.round(data.logs.reduce((a,l)=>a+(l.minutes||0),0));
    document.getElementById("calories").textContent=Math.round(data.logs.reduce((a,l)=>a+(l.calories||0),0));
    document.getElementById("records").textContent=countRecords();
    const monday=weekStart().getTime(),now=Date.now();
    const volume=data.logs.reduce((sum,l)=>Date.parse(l.date)>=monday&&Date.parse(l.date)<=now&&l.type!=='activity'?
      sum+l.entries.reduce((n,e)=>n+entryVolume(e),0):sum,0);
    $('progressStoryText').textContent=data.logs.length?'Diese Woche · Gewicht × Wiederholungen':'Dein erstes Training erscheint hier.';
    $('weeklyVolume').textContent=formatWeight(Math.round(volume*10)/10)+' Trainingsvolumen';
  }
  function achievementView(mode){achievementMode=['all','earned','next'].includes(mode)?mode:'all';document.querySelectorAll('[data-achievement-filter]').forEach(button=>{const active=button.dataset.achievementFilter===achievementMode;button.classList.toggle('active',active);button.setAttribute('aria-selected',String(active));});renderTrophies();}
  function screenChanged(id){
    const navId=id==='workout'?'plan':id==='complete'?'home':id;
    document.querySelectorAll('#nav button').forEach(button=>{const active=button.dataset.screen===navId;button.classList.toggle('active',active);if(active)button.setAttribute('aria-current','page');else button.removeAttribute('aria-current');});
    document.body.classList.toggle('training-focus',id==='workout');
    const heading=$(id)?.querySelector('h1,h2,.section-title');if(heading&&!document.body.classList.contains('auth-locked')){heading.setAttribute('tabindex','-1');requestAnimationFrame(()=>{if(!document.querySelector('.modal[style*="display: flex"]'))heading.focus({preventScroll:true});});}
    window.scrollTo({top:0,behavior:'auto'});
  }
  function renderCompletion(log){
    const heading=$('completeHeading');if(heading)heading.textContent=t(log?'Training geschafft!':'Für heute ist Schluss.');
    const detail=$('completeEstimate');if(detail)detail.textContent=log?Math.round(Number(log.calories)||0)+' '+t('kcal geschätzt'):t('Noch keine Einheit gespeichert.');
    if($('completeNote'))$('completeNote').textContent=t(log?'Deine Einheit ist gespeichert. Jetzt ist Zeit zum Durchatmen.':'Es wurden keine Sätze erfasst. Du kannst später wieder loslegen.');
  }
  function init(){
    let activeModal=null;const openers=new WeakMap();
    const visibleModals=()=>[...document.querySelectorAll('.modal')].filter(modal=>modal.style.display==='flex').sort((a,b)=>(parseInt(getComputedStyle(a).zIndex)||0)-(parseInt(getComputedStyle(b).zIndex)||0));
    const focusables=modal=>[...modal.querySelectorAll('button:not(:disabled),input:not(:disabled):not([type="hidden"]),select:not(:disabled),textarea:not(:disabled),a[href],summary,[tabindex="0"]')].filter(element=>element.getClientRects().length);
    const observer=new MutationObserver(records=>{
      for(const {target} of records){if(target.style.display==='flex'&&!openers.has(target))openers.set(target,document.activeElement);}
      const next=visibleModals().at(-1)||null;if(next===activeModal)return;
      const previous=activeModal,opener=previous?openers.get(previous):null;activeModal=next;
      if(previous&&previous.style.display!=='flex')openers.delete(previous);
      if(next)requestAnimationFrame(()=>{if(activeModal===next)(opener?.isConnected&&next.contains(opener)?opener:next.querySelector('[data-dialog-focus]')||focusables(next)[0]||next).focus({preventScroll:true});});
      else if(opener?.isConnected)opener.focus({preventScroll:true});
    });
    document.querySelectorAll('.modal').forEach((modal,index)=>{modal.setAttribute('role','dialog');modal.setAttribute('aria-modal','true');modal.setAttribute('tabindex','-1');const heading=modal.querySelector('h1,h2,.section-title');if(heading){heading.id||='dialogHeading'+index;modal.setAttribute('aria-labelledby',heading.id);}observer.observe(modal,{attributes:true,attributeFilter:['style']});});
    document.addEventListener('keydown',event=>{
      if(['ArrowLeft','ArrowRight','Home','End'].includes(event.key)){
        const group=event.target.closest?.('[role="tablist"]'),tabs=group?[...group.querySelectorAll('[role="tab"]')]:[];
        const current=tabs.indexOf(event.target);if(current>=0){event.preventDefault();const index=event.key==='Home'?0:event.key==='End'?tabs.length-1:(current+(event.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length;tabs[index].focus();tabs[index].click();return;}
      }
      const modal=visibleModals().at(-1);if(!modal)return;
      if(event.key==='Escape'){const button=modal.querySelector('[data-dialog-close]');if(button){event.preventDefault();button.click();}return;}
      if(event.key!=='Tab')return;const nodes=focusables(modal),first=nodes[0],last=nodes.at(-1);
      if(!first){event.preventDefault();modal.focus();return;}
      if(event.shiftKey&&(document.activeElement===first||document.activeElement===modal)){event.preventDefault();last.focus();}
      else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
    });
    window.addEventListener('forge-language-change',()=>{renderProgressOverview();});
  }
  return {init,navigate,saveAndNavigate,openWorkoutPreview,beginWorkout,cancelWorkoutPreview,createPlan,progressView,renderProgressOverview,achievementView,screenChanged,renderCompletion,closeModal:close,get progressMode(){return progressMode;},get achievementMode(){return achievementMode;}};
})();
