function show(id,btn){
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
}

function renderHome(){
    const now=new Date(),currentDayIndex=todayIndex(now);
    renderXP();
    renderHomeWelcome(now);
    renderActivityTemplates();
    const d=today(now),days=getActiveDays(),calendar=homeWeekActivity(data.logs,now);
    document.getElementById("todayLabel").textContent=I18n.translate(d.name)+" · "+now.toLocaleDateString(I18n.locale(),{day:"2-digit",month:"2-digit",year:"numeric"});
    document.getElementById("todayTitle").textContent=I18n.translate(d.focus);
    document.getElementById("todaySub").textContent=I18n.translate(d.ex.length?`${d.ex.reduce((a,e)=>a+(Number(e[1])||1),0)} Sätze`:"Heute ist Zeit zum Erholen. Du entscheidest, was dir guttut.");
    const startButton=document.getElementById('homeStartWorkout');
    if(d.ex.length){startButton.textContent=I18n.translate('Training starten');startButton.onclick=()=>ForgeExperience.openWorkoutPreview();}
    else{startButton.textContent=I18n.translate('Training auswählen');startButton.onclick=openRestDayWorkoutPicker;}
    document.getElementById("streak").textContent=streak();
    document.getElementById("sessions").textContent=data.logs.length;
    document.getElementById("sets").textContent=data.logs.reduce((a,l)=>a+(l.sets||0),0);
    document.getElementById("minutes").textContent=Math.round(data.logs.reduce((a,l)=>a+(l.minutes||0),0));
    document.getElementById("calories").textContent=Math.round(data.logs.reduce((a,l)=>a+(l.calories||0),0));
    document.getElementById("records").textContent=countRecords();
    const goal=Math.max(1,Number(data.settings.weeklyGoal)||3),done=weeklyWorkoutCount(),percent=Math.min(100,Math.round(done/goal*100));
    document.getElementById("weeklyGoalText").textContent=I18n.translate(`${done} von ${goal} Trainings`);
    document.getElementById("weeklyGoalPercent").textContent=`${percent}%`;
    document.getElementById("weeklyGoalBar").style.width=percent+'%';
    const resume=document.getElementById("resumeWorkoutCard");resume.classList.toggle("hidden",!data.activeWorkout);
    if(data.activeWorkout)document.getElementById("resumeWorkoutText").textContent=I18n.translate(`${data.activeWorkout.dayName} · Übung ${data.activeWorkout.exercise+1}`);
    
    document.getElementById("weekList").innerHTML=days.map((day,index)=>{
      const date=calendar[index].date;
      const name=date.toLocaleDateString(I18n.locale(),{weekday:'long'});
      const short=date.toLocaleDateString(I18n.locale(),{weekday:'short'}).replace(/\.$/,'');
      const isToday=index===currentDayIndex;
      const description=day.ex.length?[I18n.translate(day.focus),day.ex.length+' '+I18n.translate('Übungen')].join(' · '):I18n.translate('Pausentag');
      return `<button type="button" class="day home-week-day ${isToday?'is-today':''}" ${isToday?'aria-current="date"':''} onclick="openWeekDay(${index})"><span class="badge ${escapeHtml(day.color)}" aria-hidden="true">${escapeHtml(short)}</span><span class="home-week-copy"><b>${escapeHtml(name)}</b><small>${escapeHtml(description)}</small></span><span class="tag">${isToday?I18n.translate('Heute'):escapeHtml(date.toLocaleDateString(I18n.locale(),{day:'2-digit',month:'2-digit'}))}</span></button>`;
    }).join('');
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
ForgeCloud.boot();
window.addEventListener('forge-language-change',()=>{renderHome();if(!document.getElementById('trophies').classList.contains('hidden'))renderTrophies();});
