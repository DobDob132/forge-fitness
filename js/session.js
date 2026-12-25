// Resolve by index inside a cloned week, preserving weekday identity and day names.
function transferDay(plan,from,to,operation){
  if(!['swap','copy','move'].includes(operation)||from===to||![from,to].every(n=>Number.isInteger(n)&&n>=0&&n<=6))throw Error('Bitte zwei verschiedene Tage auswählen.');
  const copy=normalizePlanStructure(plan);
  const a=copy.days[from],b=copy.days[to];
  if(!a.ex.length)throw Error('Dieser Tag ist leer.');
  if(operation==='move'&&b.ex.length)throw Error('Am Ziel ist schon eine Einheit. Du kannst beide Tage tauschen.');
  const assign=(dest,source)=>({...dest,focus:source.focus,color:source.color,ex:source.ex.map(ex=>ex.slice())});
  copy.days[to]=assign(b,a);
  if(operation!=='copy')copy.days[from]=assign(a,operation==='swap'?b:emptyWeek()[from]);
  return copy;
}

globalThis.ForgeSession=(()=>{
  const $=id=>document.getElementById(id);
  let transfer=null;
  function openTransfer(index){
    const plan=editPlanCopy;if(!plan||!plan.days[index]?.ex.length)return;
    transfer={index,plan,original:JSON.stringify(plan)};
    const week=emptyWeek();
    $('transferHeading').textContent=week[index].name+' · '+plan.days[index].focus;
    $('transferTarget').replaceChildren();
    plan.days.forEach((day,i)=>{
      if(i!==index)$('transferTarget').add(new Option(week[i].name+' · '+(day.ex.length?day.focus:'frei'),i));
    });
    $('transferMode').value='swap';describe();$('transferModal').style.display='flex';
  }
  function describe(){
    const to=+$('transferTarget').value,mode=$('transferMode').value;
    const target=transfer.plan.days[to],occupied=target.ex.length>0;
    $('transferInfo').textContent=mode==='copy'?(occupied?'Die bisherige Einheit am Ziel wird ersetzt.':'Die Einheit bleibt auch am ursprünglichen Tag.') :
      occupied?'Die beiden Einheiten tauschen die Wochentage.':'Der ursprüngliche Tag wird frei.';
    $('transferApply').textContent=mode==='copy'?(occupied?'Ziel ersetzen':'Kopie speichern'):occupied?'Tage tauschen':'Einheit verschieben';
  }
  async function applyTransfer(){
    if(!transfer)return;
    const {index,plan,original}=transfer, to=+$('transferTarget').value,mode=$('transferMode').value;
    if(plan!==editPlanCopy||JSON.stringify(plan)!==original){toast('Plan geändert. Öffne den Tag erneut.');return;}
    if(mode==='copy'&&plan.days[to].ex.length&&!confirm('Einheit am '+emptyWeek()[to].name+' wirklich ersetzen?'))return;
    let next;
    try{next=transferDay(plan,index,to,mode);}catch(error){toast(error.message);return;}
    editPlanCopy.days=next.days;
    transfer=null;lastRemovedExercise=null;ForgeExperience.closeModal('transferModal');switchEditDay(to);
    toast('Entwurf aktualisiert. Zum Übernehmen den Plan speichern.');
  }
  function render(){
    if(!state.day)return;
    const current=state.day.ex[state.exercise];
    globalThis.ForgeControls?.progress();
    $('restNext').textContent=current?'Danach · '+current[0]:'';
  }
  return {render,openTransfer,describe,applyTransfer};
})();
