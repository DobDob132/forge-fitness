// Presentation only: derive this local calendar week from saved workouts.
function homeWeekActivity(logs,reference=new Date()){
  const monday=new Date(reference);monday.setHours(0,0,0,0);monday.setDate(monday.getDate()-(monday.getDay()||7)+1);
  const days=Array.from({length:7},(_,index)=>{const date=new Date(monday);date.setDate(monday.getDate()+index);return {date,minutes:0,sessions:0};});
  const byDate=new Map(days.map(day=>[day.date.toDateString(),day]));
  for(const log of logs){
    const date=new Date(log.date);if(!Number.isFinite(date.getTime()))continue;
    const day=byDate.get(date.toDateString());if(!day)continue;
    const minutes=Number(log.minutes);day.minutes+=Number.isFinite(minutes)&&minutes>0?minutes:0;day.sessions++;
  }
  return days;
}
function renderHomeActivity(){
  const root=document.getElementById('homeActivityChart');if(!root)return;
  const days=homeWeekActivity(data.logs),total=days.reduce((sum,day)=>sum+day.minutes,0),sessions=days.reduce((sum,day)=>sum+day.sessions,0);
  document.getElementById('homeActivityTotal').textContent=Math.round(total).toLocaleString(I18n.locale())+' '+I18n.translate('Minuten');
  document.getElementById('homeActivityCaption').textContent=I18n.translate(sessions?'Deine Trainingsminuten in dieser Woche.':'Deine erste gespeicherte Einheit erscheint hier.');
  const make=(tag,attrs={})=>{const node=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const [key,value] of Object.entries(attrs))node.setAttribute(key,String(value));return node;};
  const svg=make('svg',{viewBox:'0 0 280 126',role:'img','aria-labelledby':'homeActivityTitle'}),title=make('title',{id:'homeActivityTitle'});
  title.textContent=I18n.translate('Trainingsminuten von Montag bis Sonntag');svg.append(title);
  const defs=make('defs'),gradient=make('linearGradient',{id:'afterglowArea',x1:'0',y1:'0',x2:'0',y2:'1'});
  gradient.append(make('stop',{offset:'0%','stop-color':'#f59982','stop-opacity':'.35'}),make('stop',{offset:'100%','stop-color':'#f59982','stop-opacity':'0'}));defs.append(gradient);svg.append(defs);
  for(const y of [26,59,92])svg.append(make('path',{d:`M14 ${y}H266`,class:'chart-grid'}));
  const max=Math.max(1,...days.map(day=>day.minutes)),points=days.map((day,index)=>[14+index*42,92-day.minutes/max*68]);
  const line=points.map(([x,y],index)=>(index?'L':'M')+x+' '+y).join(' ');
  svg.append(make('path',{d:line+' L266 92 L14 92Z',class:'chart-area'}),make('path',{d:line,class:'chart-line',pathLength:'100'}));
  const todayDate=new Date();todayDate.setHours(0,0,0,0);
  days.forEach((day,index)=>{
    const [x,y]=points[index],label=day.date.toLocaleDateString(I18n.locale(),{weekday:'short'}).replace(/\.$/,'');
    const circle=make('circle',{cx:x,cy:y,r:3.3,class:'chart-dot'+(day.date>todayDate?' is-future':'')}),tooltip=make('title');
    tooltip.textContent=label+': '+Math.round(day.minutes)+' '+I18n.translate('Minuten');circle.append(tooltip);
    const text=make('text',{x,y:116,class:'chart-label'});text.textContent=label;svg.append(circle,text);
  });
  root.replaceChildren(svg);
}
function renderHomeWelcome(now=new Date()){
  const hour=now.getHours();
  const greeting=hour<11?'Guten Morgen.':'Schön, dass du da bist.';
  const setText=(id,text)=>{const element=document.getElementById(id);if(element)element.textContent=I18n.translate(text);};
  setText('homeGreeting',greeting);
  const rest=today(now).ex.length===0;
  setText('homeHeroMessage',rest?'Zeit für dich. Auch ein ruhiger Tag darf Teil deines Plans sein.':'Bewegung, die dir guttut. Für mehr Kraft, Energie und Wohlbefinden in deinem Alltag.');
  const art=document.getElementById('homeHeroArt');
  if(art){
    art.alt=I18n.translate('Entspannt nach dem Training im warmen Abendlicht');
  }
  const goal=Math.max(1,Number(data.settings.weeklyGoal)||3),done=weeklyWorkoutCount();
  setText('homeGoalCaption',done>=goal?'Dein Wochenziel ist geschafft. Schön, dass du dir Zeit genommen hast.':'Jede Einheit zählt. Auch in deinem Tempo.');
  renderHomeActivity();
  const pips=document.getElementById('weekPips');
  if(!pips)return;
  const calendar=homeWeekActivity(data.logs,now),current=todayIndex(now);
  const days=getActiveDays();
  pips.replaceChildren();
  for(let index=0;index<7;index++){
    const {date,sessions}=calendar[index];
    const completed=sessions>0,isRest=!days[index].ex.length,isToday=index===current;
    const pip=document.createElement('button'),label=document.createElement('span'),dot=document.createElement('i');
    pip.className='week-pip'+(completed?' is-done':isRest?' is-rest':'')+(isToday?' is-today':'');
    pip.type='button';
    pip.addEventListener('click',()=>openWeekDay(index));
    if(isToday)pip.setAttribute('aria-current','date');
    label.textContent=date.toLocaleDateString(I18n.locale(),{weekday:'short'}).replace(/\.$/,'');
    dot.textContent=completed?'✓':isRest?'–':'·';
    dot.setAttribute('aria-hidden','true');
    const status=date.toLocaleDateString(I18n.locale(),{weekday:'long'})+': '+I18n.translate(completed?'Training gespeichert':isRest?'Pausentag':'Training geplant');
    pip.setAttribute('aria-label',status);
    pip.title=status;
    pip.append(label,dot);pips.append(pip);
  }
}
