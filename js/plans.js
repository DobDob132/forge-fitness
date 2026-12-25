let editPlanSnapshot=null,lastRemovedExercise=null;
const getActivePlan = () => data.allPlans.find(p => p.id === data.activePlanId) || data.allPlans[0];
const getActiveDays = () => getActivePlan().days;

function normalizePlanStructure(plan,{id=plan?.id,archived=plan?.archived===true}={}){
    if(!plan||typeof plan!=='object'||!Array.isArray(plan.days)||plan.days.length!==7)throw Error('Ein Trainingsplan muss genau sieben gültige Tage enthalten.');
    const name=String(plan.name||'').trim();if(!name||name.length>80)throw Error('Der Planname muss 1–80 Zeichen lang sein.');
    const template=emptyWeek();
    const days=plan.days.map((day,dayIndex)=>{
        if(!day||typeof day!=='object'||!Array.isArray(day.ex))throw Error(`Tag ${dayIndex+1} enthält keine gültige Übungsliste.`);
        const dayName=String(day.name||template[dayIndex].name).trim().slice(0,40)||template[dayIndex].name;
        const focus=String(day.focus||template[dayIndex].focus).trim().slice(0,80)||template[dayIndex].focus;
        const color=['red','blue','green','yellow'].includes(day.color)?day.color:template[dayIndex].color;
        if(day.ex.length>100)throw Error('Ein Trainingstag darf höchstens 100 Übungen enthalten.');
        const ex=day.ex.map((exercise,exerciseIndex)=>{
            if(!Array.isArray(exercise)||exercise.length<4)throw Error(`${dayName}: Übung ${exerciseIndex+1} ist unvollständig.`);
            const exerciseName=String(exercise[0]||'').trim(),sets=Number(exercise[1]),target=String(exercise[2]??'').trim(),weight=Number(exercise[3]);
            if(!exerciseName||exerciseName.length>100)throw Error(`${dayName}: Der Übungsname muss 1–100 Zeichen lang sein.`);
            if(!Number.isInteger(sets)||sets<1||sets>100)throw Error(`${exerciseName}: Die Satzanzahl muss zwischen 1 und 100 liegen.`);
            if(!target||target.length>50)throw Error(`${exerciseName}: Das Ziel muss 1–50 Zeichen lang sein.`);
            if(!Number.isFinite(weight)||weight<0||weight>10000)throw Error(`${exerciseName}: Das Gewicht muss zwischen 0 und 10.000 kg liegen.`);
            return [exerciseName,sets,target,weight,String(exercise[4]||'').trim().slice(0,600),String(exercise[5]||'').trim().slice(0,200),String(exercise[6]||'').trim().slice(0,300)];
        });
        return {...template[dayIndex],id:template[dayIndex].id,name:dayName,focus,color,ex};
    });
    const safeId=typeof id==='string'&&id.trim()?id.trim().slice(0,100):`p_${Date.now()}_${Math.random().toString(36).slice(2,7)}`;
    return {id:safeId,name,days,archived};
}

function weekDateTile(date){
  const month=date.toLocaleDateString(I18n.locale(),{month:'short'}).replace(/\.$/,'');
  const label=date.toLocaleDateString(I18n.locale(),{day:'numeric',month:'long'});
  return `<time class="week-date" datetime="${localDateKey(date)}" aria-label="${escapeHtml(label)}"><span>${escapeHtml(month)}</span><b>${date.getDate()}</b></time>`;
}

function renderPlan(){
  const active=getActivePlan(),week=emptyWeek(),now=new Date(),start=weekStart(now),current=todayIndex(now);
  document.getElementById('activePlanNameTag').textContent=active.name;
  document.getElementById('fullPlan').innerHTML=active.days.map((day,index)=>{
    const date=new Date(start);date.setDate(start.getDate()+index);
    const weekday=week[index].name,isToday=index===current,n=day.ex.length;
    const customName=day.name!==weekday?day.name+' · ':'';
    const focus=!n && day.focus===week[index].focus?I18n.translate('Pausentag'):day.focus;
    const sets=day.ex.reduce((sum,exercise)=>sum+Number(exercise[1]),0);
    const count=n?n+' '+I18n.translate(n===1?'Übung':'Übungen'):'';
    const rows=day.ex.map(([name,total,target,weight,,,note],i)=>`
      <div class="week-exercise"><span>${i+1}</span><div><b>${escapeHtml(name)}</b>
        <small>${total} ${I18n.translate(total===1?'Satz':'Sätze')} · ${escapeHtml(target)}${weight>0?' · '+escapeHtml(formatWeight(weight)):''}</small>
        ${note?'<p>'+escapeHtml(note)+'</p>':''}</div>
        </div>`).join('');
    return `<details class="week-day-card${isToday?' is-today':''}" ${isToday?'open':''}>
      <summary${isToday?' aria-current="date"':''}>
        ${weekDateTile(date)}
        <span class="week-day-copy"><b>${escapeHtml(I18n.translate(weekday))}</b><small>${escapeHtml(customName+focus)}</small></span>
        <span class="week-day-meta">${isToday?'<em>'+I18n.translate('Heute')+'</em>':''}${count}</span>
        <svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><use href="#icon-chevron"/></svg>
      </summary>
      <div class="week-day-content">
        <p class="sub">${n?sets+' '+I18n.translate(sets===1?'Satz':'Sätze'):I18n.translate('Ein freier Tag gehört zu deinem Plan. Du entscheidest, was dir guttut.')}</p>
        ${rows}
      </div>
    </details>`;
  }).join('');
}

function createNewPlan(){
 document.getElementById('newPlanName').value='';document.getElementById('newPlanMessage').textContent='';document.getElementById('newPlanModal').style.display='flex';
}
function beginNewPlanDraft(name){
 editPlanCopy={id:'p_'+Date.now()+'_'+Math.random().toString(36).slice(2,7),name,days:emptyWeek(),archived:false};
 editPlanSnapshot=null;lastRemovedExercise=null;document.getElementById('editPlanName').value=name;
 document.getElementById('planEditModal').style.display='flex';switchEditDay(0);
}

function openPlanEditor(id,dayIndex=0){
 const plan=data.allPlans.find(item=>item.id===id);if(!plan)return;
 editPlanCopy=JSON.parse(JSON.stringify(plan));editPlanSnapshot=JSON.stringify(plan);lastRemovedExercise=null;
 document.getElementById('editPlanName').value=plan.name;document.getElementById('planEditModal').style.display='flex';switchEditDay(dayIndex);
}

function closePlanEditor(force=false){
 if(!force&&editPlanCopy){const draft={...editPlanCopy,name:document.getElementById('editPlanName').value};if(JSON.stringify(draft)!==editPlanSnapshot&&!confirm('Deine Änderungen sind noch nicht gespeichert. Entwurf schließen?'))return;}
 document.getElementById('planEditModal').style.display='none';editPlanCopy=null;editPlanSnapshot=null;lastRemovedExercise=null;
}

function switchEditDay(index) {
    currentEditDayIndex = index;
    document.querySelectorAll(".edit-tab-btn").forEach((b, i) => {
        b.classList.toggle("active", i === index);
    });
    renderEditDay();
}

const expandedExercises=new WeakSet();
function exerciseSummary(exercise){
  return exercise[1]+' × '+exercise[2]+(exercise[3]>0?' · '+toDisplayWeight(exercise[3])+' '+weightUnit():'');
}
function toggleEditExercise(index){
  const item=editPlanCopy.days[currentEditDayIndex].ex[index],panel=document.getElementById('editFields'+index);
  if(panel.hidden)expandedExercises.add(item);else expandedExercises.delete(item);
  panel.hidden=!panel.hidden;
  document.getElementById('editToggle'+index).setAttribute('aria-expanded',String(!panel.hidden));
}
function renderEditDay(){
 const day=editPlanCopy.days[currentEditDayIndex];
 let html=`<div class="editor-day-intro"><label for="editDayFocus">${I18n.translate('Worum geht es an diesem Tag?')}<input class="input" id="editDayFocus" value="${escapeHtml(day.focus)}" oninput="editPlanCopy.days[currentEditDayIndex].focus=this.value"></label></div>`;
 if(!day.ex.length)html+=`<div class="journey-empty"><b>${I18n.translate('Noch Raum für Bewegung.')}</b><p>${I18n.translate('Füge eine Übung hinzu oder lass diesen Tag als Pause frei.')}</p></div>`;
 if(day.ex.length)html+=`<button type="button" id="editTransfer" class="text-action" onclick="ForgeSession.openTransfer(currentEditDayIndex)">Einheit verschieben oder kopieren</button>`;
 day.ex.forEach((exercise,index)=>{
  const expanded=expandedExercises.has(exercise);
  html+=`<article class="edit-ex" data-order="${index}">
    <div class="edit-ex-heading">
      <button class="drag-handle" id="editGrip${index}" type="button" data-index="${index}" title="Halten und verschieben" aria-label="${escapeHtml(exercise[0])} verschieben" aria-describedby="orderHelp" aria-keyshortcuts="ArrowUp ArrowDown Home End"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#icon-grip"/></svg></button>
      <button type="button" id="editToggle${index}" class="edit-toggle" aria-expanded="${expanded}" aria-controls="editFields${index}" onclick="toggleEditExercise(${index})"><span><b>${escapeHtml(exercise[0])}</b><small>${escapeHtml(exerciseSummary(exercise))}</small></span><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#icon-chevron"/></svg></button>
    </div>
    <div class="edit-fields" id="editFields${index}" ${expanded?'':'hidden'}><label for="editExName${index}">${I18n.translate('Name der Übung')}<input class="input" id="editExName${index}" value="${escapeHtml(exercise[0])}" maxlength="100" oninput="updateEditEx(${index},0,this.value)"></label><div class="editor-ex-fields"><label for="editExSets${index}">${I18n.translate('Sätze')}<input class="input" id="editExSets${index}" type="number" min="1" max="100" step="1" value="${exercise[1]}" oninput="updateEditEx(${index},1,this.value)"></label><label for="editExTarget${index}">${I18n.translate('Wiederholungen oder Zeit')}<input class="input" id="editExTarget${index}" maxlength="50" value="${escapeHtml(exercise[2])}" placeholder="8–12 / 30s" oninput="updateEditEx(${index},2,this.value)"></label><label for="editExWeight${index}">${I18n.translate('Gewicht')} (${weightUnit()})<input class="input" id="editExWeight${index}" type="number" min="0" max="22046" step="0.1" value="${toDisplayWeight(exercise[3])}" oninput="updateEditEx(${index},3,fromDisplayWeight(this.value))"></label></div><details class="journey-details"><summary>${I18n.translate('Persönliche Notiz')}</summary><label for="editExNote${index}">${I18n.translate('Was hilft dir bei der Ausführung?')}<textarea class="input exercise-note-input" id="editExNote${index}" maxlength="300" oninput="updateEditEx(${index},6,this.value)">${escapeHtml(exercise[6]||'')}</textarea></label></details><button class="text-action editor-remove" type="button" onclick="removeEditEx(${index})">${I18n.translate('Übung entfernen')}</button></div></article>`;
 });
 document.getElementById('editDayContainer').innerHTML=html;document.getElementById('restoreEditExercise')?.classList.toggle('hidden',!lastRemovedExercise);
}

function updateEditEx(exIdx, fieldIdx, val) {
    if(fieldIdx === 1 || fieldIdx === 3) val = Number(val) || 0;
    const item=editPlanCopy.days[currentEditDayIndex].ex[exIdx];
    item[fieldIdx]=val;
    const toggle=document.getElementById('editToggle'+exIdx);
    if(toggle?.querySelector){
      toggle.querySelector('b').textContent=item[0]||I18n.translate('Übung');
      toggle.querySelector('small').textContent=exerciseSummary(item);
      document.getElementById('editGrip'+exIdx).setAttribute('aria-label',item[0]+' verschieben');
    }
}
function removeEditEx(index){
 const day=editPlanCopy.days[currentEditDayIndex];if(!day.ex[index])return;
 lastRemovedExercise={day:currentEditDayIndex,index,exercise:day.ex.splice(index,1)[0]};renderEditDay();
}
function undoRemoveEditExercise(){
 if(!editPlanCopy||!lastRemovedExercise)return;
 const removed=lastRemovedExercise;lastRemovedExercise=null;
 editPlanCopy.days[removed.day].ex.splice(Math.min(removed.index,editPlanCopy.days[removed.day].ex.length),0,removed.exercise);switchEditDay(removed.day);
}

function moveEditEx(exIdx, dir) {
    let arr = editPlanCopy.days[currentEditDayIndex].ex;
    if(exIdx + dir < 0 || exIdx + dir >= arr.length) return;
    const target=exIdx+dir;
    arr.splice(target,0,arr.splice(exIdx,1)[0]);
    renderEditDay();
    document.getElementById('editGrip'+target)?.focus({preventScroll:true});
    const feedback=document.getElementById('orderFeedback');
    if(feedback)feedback.textContent=arr[target][0]+' · Position '+(target+1)+' von '+arr.length;
}
function addExerciseToEdit() {
    const item=["Neue Übung/Cardio",3,"10",0,"","",""];
    expandedExercises.add(item);editPlanCopy.days[currentEditDayIndex].ex.push(item);
    renderEditDay();
    const added=document.getElementById("editExName"+(editPlanCopy.days[currentEditDayIndex].ex.length-1));
    added?.focus();added?.select?.();
}
function savePlanEdit(){
 try{
  editPlanCopy.name=document.getElementById('editPlanName').value||'Mein Plan';
  const normalized=normalizePlanStructure(editPlanCopy,{id:editPlanCopy.id,archived:editPlanCopy.archived});
  const index=data.allPlans.findIndex(plan=>plan.id===normalized.id);if(index>=0)data.allPlans[index]=normalized;else data.allPlans.push(normalized);
  saveData();closePlanEditor(true);renderPlan();renderPlansList();renderHome();toast(I18n.translate('Dein Plan ist gespeichert.'));
 }catch(error){toast(error.message||'Der Trainingsplan ist ungültig.');}
}

function renderPlansList() {
    let container = document.getElementById("plansContainer");
    const activePlans = data.allPlans.filter(p => !p.archived);
    let html = activePlans.map(p => `
        <div class="record plan-library-card" style="align-items:center; ${p.id === data.activePlanId ? 'background:var(--panel2); border-radius:18px; border-left:3px solid var(--accent);' : ''}">
            <div>
                <b>${escapeHtml(p.name)}</b>
                <small style="display:block; color:var(--muted)">${p.days.reduce((acc, d)=>acc+(d.ex.length>0?1:0),0)} Trainingstage</small>
            </div>
            <div class="plan-actions">
                ${p.id !== data.activePlanId ? `<button class="btn secondary" onclick="activatePlan(${escapeHtml(JSON.stringify(p.id))})">Aktivieren</button>` : '<span class="tag">AKTIV</span>'}
                <button class="btn secondary plan-edit-action" onclick="openPlanEditor(${escapeHtml(JSON.stringify(p.id))})"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><use href="#icon-edit"/></svg>Bearbeiten</button>
                <div class="plan-more" onclick="event.stopPropagation()"><button class="icon plan-more-trigger" type="button" aria-label="Weitere Planaktionen" aria-expanded="false" onclick="togglePlanMenu(this)">⋯</button><div class="plan-menu">${`<button type="button" onclick="closePlanMenus();ForgeSocial.openPublish(${escapeHtml(JSON.stringify(p.id))})"><span>🌐</span> Veröffentlichen</button>`}<button type="button" onclick="closePlanMenus();duplicatePlan(${escapeHtml(JSON.stringify(p.id))})"><span>⎘</span> Kopieren</button>${p.id !== data.activePlanId ? `<button type="button" class="danger-option" onclick="closePlanMenus();deleteMyPlan(${escapeHtml(JSON.stringify(p.id))})"><span>🗑️</span> Löschen</button>` : ''}</div></div>
            </div>
        </div>
    `).join("");
    if (!activePlans.length) html += `<div class="sub" style="padding:15px 0;">Keine Pläne vorhanden.</div>`;
    container.innerHTML = html;
}

function closePlanMenus(){document.querySelectorAll('.plan-menu.open').forEach(menu=>{menu.classList.remove('open');menu.previousElementSibling?.setAttribute('aria-expanded','false');});}
function togglePlanMenu(button){const menu=button.nextElementSibling,open=!menu.classList.contains('open');closePlanMenus();menu.classList.toggle('open',open);button.setAttribute('aria-expanded',String(open));}
function duplicatePlan(id){
    const source=data.allPlans.find(plan=>plan.id===id);if(!source)return;
    const copy=normalizePlanStructure(JSON.parse(JSON.stringify(source)),{id:'p_copy_'+Date.now(),archived:false});copy.name=`${source.name} · Kopie`.slice(0,80);data.allPlans.push(copy);saveData();renderPlansList();toast('Plan kopiert.');
}
globalThis.document?.addEventListener?.('click',closePlanMenus);

function activatePlan(id) {
    data.activePlanId = id; saveData(); renderPlansList(); toast(I18n.translate("Plan aktiviert!"));
}

function deleteMyPlan(id) {
    if(data.allPlans.length <= 1) return toast("Du musst mindestens einen Plan behalten.");
    if(id === data.activePlanId) return toast("Der aktive Plan kann nicht gelöscht werden.");
    if(confirm("Diesen Plan wirklich dauerhaft löschen?")) {
        data.allPlans = data.allPlans.filter(p => p.id !== id);
        saveData();
        renderPlansList();
        toast(I18n.translate("Plan gelöscht 🗑️"));
    }
}

function switchPlanTab(tab) {
    document.getElementById("tabMyPlans").classList.remove("active");
    document.getElementById("tabPublished").classList.remove("active");
    document.getElementById("myPlansList").classList.add("hidden");
    document.getElementById("publishedPlansPanel").classList.add("hidden");
    
    if(tab === 'my') {
        document.getElementById("tabMyPlans").classList.add("active");
        document.getElementById("myPlansList").classList.remove("hidden");
    } else {
        document.getElementById("tabPublished").classList.add("active");
        document.getElementById("publishedPlansPanel").classList.remove("hidden");
        ForgeSocial.refreshPublishedPlans();
    }
}

function openKiModal() {
    document.getElementById("kiStep1").classList.remove("hidden");
    document.getElementById("kiStep2").classList.add("hidden");
    document.getElementById("kiModal").style.display = "flex";
}

function generateKiPrompt() {
    let q1 = document.getElementById("ki_q1").value || "Keine Angabe";
    let q2 = document.getElementById("ki_q2").value || "Keine Angabe";
    let q3 = document.getElementById("ki_q3").value || "Keine Angabe";
    let q4 = document.getElementById("ki_q4").value || "Keine Angabe";
    let q5 = document.getElementById("ki_q5").value || "Keine Angabe";
    let q6 = document.getElementById("ki_q6").value || "Keine Angabe";
    let q7 = document.getElementById("ki_q7").value || "Keine Angabe";
    let q8 = document.getElementById("ki_q8").value || "Keine Angabe";
    let q9 = document.getElementById("ki_q9").value || "Keine Angabe";
    let q10 = document.getElementById("ki_q10").value || "Keine Angabe";
    let q11 = document.getElementById("ki_q11").value || "Keine Angabe";
    let q12 = document.getElementById("ki_q12").value || "Keine Angabe";
    let q13 = document.getElementById("ki_q13").value || "Keine Angabe";
    let q14 = document.getElementById("ki_q14").value || "Keine Angabe";
    let q15 = document.getElementById("ki_q15").value || "Keine Angabe";

    let promptText = `Bitte erstelle mir einen maßgeschneiderten Trainingsplan. Hier sind meine Daten:
1. Grunddaten: ${q1}
2. Trainingsziele: ${q2}
3. Erfahrung: ${q3}
4. Equipment: ${q4}
5. Zeit & Häufigkeit: ${q5}
6. Max. Dauer pro Training: ${q6}
7. Bevorzugter Split: ${q7}
8. Einschränkungen/Verletzungen: ${q8}
9. Lieblingsübungen: ${q9}
10. Hassübungen: ${q10}
11. Fokus-Muskelgruppen: ${q11}
12. Cardio-Präferenzen: ${q12}
13. Alltag/Beruf: ${q13}
14. Schlaf/Regeneration: ${q14}
15. Ernährung: ${q15}

Gib mir ALS EINZIGE ANTWORT einen gültigen JSON-Code in genau folgendem Format zurück, den ich direkt in meine App importieren kann (kein Markdown, keine Erklärungen).
WICHTIG: Das "ex" Array jeder Übung MUSS ab sofort 6 Werte enthalten: [Name, Sätze, Wdh, Startgewicht (0 falls Körpergewicht), "Kurze Erklärung zur Ausführung", "Benötigtes Equipment"].

Beispiel Format:
{
  "name": "Dein KI Plan",
  "days": [
    { "id": "mo", "name": "Montag", "color": "red", "focus": "Brust/Trizeps", "warm": 0, "ex": [ ["Bankdrücken", 3, "8-12", 20, "Lege dich flach auf die Bank, greife die Hantel etwas breiter als schulterbreit und senke sie kontrolliert zur Brust ab. Dann kraftvoll hochdrücken.", "Langhantel, Hantelbank"], ["Liegestütze", 3, "Max", 0, "Hände schulterbreit aufstellen, Körper bildet eine gerade Linie. Brust bis kurz vor den Boden absenken und wieder hochdrücken.", "Kein Equipment"] ] },
    { "id": "di", "name": "Dienstag", "color": "blue", "focus": "Regeneration", "warm": 0, "ex": [] },
    { "id": "mi", "name": "Mittwoch", "color": "green", "focus": "Rücken/Bizeps", "warm": 0, "ex": [ ["Rudern vorgebeugt", 4, "10", 30, "Mit geradem Rücken nach vorne beugen, die Hantel Richtung Bauchnabel ziehen und Schulterblätter zusammenziehen.", "Langhantel"] ] },
    { "id": "do", "name": "Donnerstag", "color": "yellow", "focus": "Regeneration", "warm": 0, "ex": [] },
    { "id": "fr", "name": "Freitag", "color": "red", "focus": "Beine/Schultern", "warm": 0, "ex": [ ["Kniebeugen", 4, "10-12", 40, "Hantel auf dem Nacken ablegen, schulterbreiter Stand. Kontrolliert in die Hocke gehen, bis die Oberschenkel parallel zum Boden sind.", "Langhantel, Squat Rack"] ] },
    { "id": "sa", "name": "Samstag", "color": "blue", "focus": "Regeneration", "warm": 0, "ex": [] },
    { "id": "so", "name": "Sonntag", "color": "green", "focus": "Regeneration", "warm": 0, "ex": [] }
  ]
}
Stelle sicher, dass exakt 7 Tage (mo bis so) vorhanden sind. Wenn an einem Tag nicht trainiert wird, lasse das "ex" Array leer.`;

    document.getElementById("kiPromptOut").value = promptText;
    document.getElementById("kiStep1").classList.add("hidden");
    document.getElementById("kiStep2").classList.remove("hidden");
}

function copyKiPrompt() {
    let copyText = document.getElementById("kiPromptOut");
    copyText.select();
    document.execCommand("copy");
    toast("Prompt kopiert! 📋");
}

function saveKiPlan() {
    try {
        let jsonText = document.getElementById("kiJsonIn").value.trim();
        // Fallback falls KI Markdown mitsendet
        if(jsonText.startsWith("```json")) jsonText = jsonText.substring(7);
        if(jsonText.endsWith("```")) jsonText = jsonText.substring(0, jsonText.length - 3);

        let parsed = JSON.parse(jsonText);
        parsed=normalizePlanStructure(parsed,{id:"p_"+Date.now(),archived:false});
        data.allPlans.push(parsed);
        saveData();
        
        document.getElementById("kiModal").style.display = "none";
        renderPlansList();
        toast(I18n.translate("KI Plan erfolgreich importiert! 🎉"));
    } catch(e) {
        toast(e?.message||"Fehler: JSON ungültig! Stelle sicher, dass nur der Code eingefügt wurde.");
    }
}
