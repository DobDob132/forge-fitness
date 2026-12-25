function show(id,btn){
  if(id!=="workout")globalThis.ForgeControls?.leave();
  document.querySelectorAll(".app > section").forEach(x=>x.classList.add("hidden"));
  document.getElementById(id).classList.remove("hidden");
  if(btn){document.querySelectorAll(".nav button").forEach(x=>x.classList.remove("active"));btn.classList.add("active")}
  if(id!=="workout") releaseWakeLock();
  if(id==="home") renderHome();
  if(id==="plan") renderPlan();
  if(id==="plans")renderPlansList();
  if(id==="progress") renderProgress();
  if(id==="trophies") renderTrophies();
  if(id==="friends") ForgeSocial.refreshFriendsPage();
  globalThis.ForgeExperience?.screenChanged(id);
  globalThis.ForgeDashboard?.screen(id);
}

function renderHome(){
    const now=new Date(),currentDayIndex=todayIndex(now);
    renderXP();
    const calendar=homeWeekActivity(data.logs,now,now);
    renderHomeWelcome(now,calendar);
    renderActivityTemplates();
    const days=getActiveDays(),d=days[currentDayIndex];
    const startButton=document.getElementById('homeStartWorkout');
    if(d.ex.length){startButton.textContent=I18n.translate('Training starten');startButton.onclick=()=>ForgeExperience.openWorkoutPreview();}
    else{startButton.textContent=I18n.translate('Training auswählen');startButton.onclick=openRestDayWorkoutPicker;}
    const goal=Math.max(1,Number(data.settings.weeklyGoal)||3),done=calendar.reduce((n,day)=>n+day.sessions,0),percent=Math.min(100,Math.round(done/goal*100));
    document.getElementById("weeklyGoalText").textContent=I18n.translate(`${done} von ${goal} Trainings`);
    document.getElementById("weeklyGoalPercent").textContent=`${percent}%`;
    document.getElementById("weeklyGoalBar").style.width=percent+'%';
    
    document.getElementById("weekList").innerHTML=days.map((day,index)=>{
      const date=calendar[index].date;
      const name=date.toLocaleDateString(I18n.locale(),{weekday:'long'});
      const isToday=index===currentDayIndex;
      const description=day.ex.length?[I18n.translate(day.focus),day.ex.length+' '+I18n.translate(day.ex.length===1?'Übung':'Übungen')].join(' · '):I18n.translate('Pausentag');
      return `<button type="button" class="day home-week-day ${isToday?'is-today':''}" ${isToday?'aria-current="date"':''} onclick="openWeekDay(${index})">${weekDateTile(date)}<span class="home-week-copy"><b>${escapeHtml(name)}</b><small>${escapeHtml(description)}</small></span>${isToday?'<span class="tag">'+I18n.translate('Heute')+'</span>':'<svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><use href="#icon-chevron"/></svg>'}</button>`;
    }).join('');
    globalThis.ForgeDashboard?.render(now,d,done);
}

function openWeekDay(index){
  if(!Number.isInteger(index)||index<0||index>6)return;
  const button=document.querySelector('#nav button[data-screen="plan"]');
  if(!ForgeExperience.navigate('plan',button))return;
  const cards=[...document.querySelectorAll('#fullPlan .week-day-card')];
  const day=cards[index];
  if(!day)return;
  cards.forEach((card,i)=>{card.open=i===index;});
  requestAnimationFrame(()=>{day.scrollIntoView({block:'start'});day.querySelector('summary')?.focus({preventScroll:true});});
}

function showHome(){show("home")}

ForgeShare.init();
ForgeExperience.init();
ForgeCloud.boot().catch(()=>{toast('FORGE konnte nicht gestartet werden. Bitte lade die Seite erneut.');});
window.addEventListener('pagehide',()=>{if(state.day)saveLivePhase();});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&state.day)saveLivePhase();});
window.addEventListener('forge-language-change',()=>{renderHome();if(!document.getElementById('trophies').classList.contains('hidden'))renderTrophies();});
