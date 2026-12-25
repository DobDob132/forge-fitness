// Local time input, ISO storage. Reject non-existent wall-clock times (DST gaps).
function localMinute(date){
  const d=new Date(date);
  return localDateKey(d)+'T'+[d.getHours(),d.getMinutes()].map(n=>String(n).padStart(2,'0')).join(':');
}
function revisedLog(input,original=null,now=Date.now()){
  const time=original&&localMinute(original.date)===input.date?new Date(original.date):new Date(input.date);
  if(!Number.isFinite(+time)||localMinute(time)!==input.date||time>now)throw Error('Bitte ein gültiges Datum bis jetzt angeben.');
  const minutes=Number(input.minutes),plan=input.plan.trim(),note=input.note.trim();
  if(!plan||plan.length>80||!Number.isFinite(minutes)||minutes<1||minutes>1440||note.length>500)throw Error('Name, Dauer (1–1440 Minuten) und Notiz prüfen.');
  const activity=original?.type==='activity';
  const next={...original,plan,note,minutes,date:time.toISOString(),type:activity?'activity':'strength',focus:original?.focus||'Nachgetragen',effort:original?.effort??5};
  if(activity){
    const distance=Number(input.distance);
    if(!Number.isFinite(distance)||distance<0||distance>10000)throw Error('Distanz prüfen.');
    next.distance=distance;next.sets=0;
    next.entries=[{name:plan,weight:0,reps:distance?distance.toLocaleString(I18n.locale())+' km':next.effort+' / 10'}];
  }else{
    if(!input.rows.length||input.rows.length>10000)throw Error('Mindestens einen vollständigen Satz eintragen.');
    next.entries=input.rows.map(({name,weight,reps,source},i)=>{
      const result=reps.trim();
      const kg=source&&String(toDisplayWeight(source.weight))===String(weight)?source.weight:fromDisplayWeight(Number(weight));
      const match=result.match(/^(\d+(?:[.,]\d+)?)\s*(s|sek\.?|sec\.?|min\.?)?$/i);
      const n=match?Number(match[1].replace(',','.')):0,seconds=match?.[2]?Math.round(n*(/^min/i.test(match[2])?60:1)):0;
      const unchanged=source?.reps===result;
      if(!name.trim()||name.trim().length>100||String(weight).trim()===''||!Number.isFinite(+weight)||!Number.isFinite(kg)||kg<0||kg>10000||
        (!unchanged&&(!match||n<=0||(match[2]?seconds<1||seconds>86400:!Number.isInteger(n)||n>10000))))throw Error(`Satz ${i+1} prüfen. Gültig sind z. B. 10 oder 30 s. Für Körpergewicht 0 kg eintragen.`);
      return {...source,name:name.trim(),weight:kg,reps:unchanged?result:seconds?seconds+' Sek.':String(n)};
    });
    next.sets=next.entries.length;
  }
  if(!original||minutes!==original.minutes)next.calories=estimateCalories({activity:activity?next.activity:'strength',effort:next.effort,minutes});
  if(next.calories!=null)next.entries=distributeCalories(next.entries,next.calories);
  return next;
}
globalThis.ForgeJournal=(()=>{
  const $=id=>document.getElementById(id);
  let current=null,busy=false;
  function row(source=null){
    const line=document.createElement('div');line.className='entry-row';line.source=source;
    for(const [text,field,value] of [['Übung','name',source?.name||''],[weightUnit(),'weight',source?toDisplayWeight(source.weight):0],['Wdh. / Zeit','reps',source?.reps||'']]){
      const label=document.createElement('label'),input=document.createElement('input');
      input.className='input';input.name=field;input.value=value;input.required=true;
      if(field==='weight'){input.type='number';input.inputMode='decimal';input.min=0;input.step='any';}
      else input.maxLength=field==='name'?100:500;
      label.append(text,input);line.append(label);
    }
    const remove=document.createElement('button');remove.type='button';remove.className='icon';remove.textContent='×';remove.ariaLabel='Satz entfernen';remove.onclick=()=>line.remove();line.append(remove);$('entryRows').append(line);
  }
  function open(log=null){
    if(busy)return;
    const activity=log?.type==='activity';
    current=log;$('entryTitle').textContent=log?'Einheit bearbeiten':'Krafttraining nachtragen';
    $('entryDate').max=localMinute(Date.now());$('entryDate').value=localMinute(log?.date||Date.now());
    $('entryPlan').value=log?.plan||'';$('entryMinutes').value=log?.minutes??30;$('entryNote').value=log?.note||'';
    $('entryDistance').value=log?.distance??'';$('distanceLabel').hidden=!activity;
    $('strengthFields').hidden=activity;$('entryRows').replaceChildren();$('entryError').textContent='';
    if(!activity){if(log)log.entries.forEach(row);else row();}
    $('historyModal').style.display='none';$('entryModal').style.display='flex';
  }
  function close(){if(!busy){$('entryModal').style.display='none';current=null;}}
  async function save(){
    if(busy)return;
    busy=true;$('entrySave').disabled=true;
    try{
      if(current&&!data.logs.includes(current))throw Error('Einheit wurde geändert. Verlauf neu öffnen.');
      const rows=Array.from($('entryRows').children,line=>{
        const [name,weight,reps]=line.querySelectorAll('input');
        return {name:name.value,weight:weight.value,reps:reps.value,source:line.source};
      });
      const next=revisedLog({date:$('entryDate').value,plan:$('entryPlan').value,minutes:$('entryMinutes').value,note:$('entryNote').value,distance:$('entryDistance').value,rows},current);
      if(data.logs.some(l=>l!==current&&localMinute(l.date)===localMinute(next.date)&&l.plan===next.plan))throw Error('Diese Einheit existiert bereits in derselben Minute.');
      const logs=current?data.logs.map(l=>l===current?next:l):[...data.logs,next];
      logs.sort((a,b)=>Date.parse(a.date)-Date.parse(b.date));
      await ForgeCloud.save({...data,logs});data.logs=logs;
      $('entryModal').style.display='none';current=null;clearHistoryFilters();renderProgress();renderHome();
      toast('Gespeichert. Rekorde und Volumen neu berechnet.');ForgeSocial.syncProgress().catch(()=>{});
    }catch(error){$('entryError').textContent=error.message;}finally{busy=false;$('entrySave').disabled=false;}
  }
  return {open,close,row,save};
})();
