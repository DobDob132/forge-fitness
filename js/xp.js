function addXP(amount, reason,notify=true) {
    if(amount <= 0) return;
    data.xp += amount;
    data.xpHistory.unshift({date: new Date().toISOString(), reason, amount});
    if(data.xpHistory.length > 100) data.xpHistory.pop();
    
    // Check Level Up
    let newLevel = Math.floor(Math.pow(data.xp / 100, 0.5)) + 1;
    if(newLevel > data.level) {
        data.level = newLevel;
        if(notify)toast(I18n.translate(`🎉 LEVEL UP! Du bist jetzt Level ${newLevel}!`));
    }
    // The calling operation writes XP and its corresponding record together.
}

function captureXPState() {
    return {
        xp: Number(data.xp) || 0,
        level: Number(data.level) || 1,
        xpHistory: JSON.parse(JSON.stringify(data.xpHistory || []))
    };
}

function restoreXPState(snapshot) {
    if(!snapshot) return;
    data.xp = Number(snapshot.xp) || 0;
    data.level = Math.max(1, Number(snapshot.level) || 1);
    data.xpHistory = Array.isArray(snapshot.xpHistory) ? JSON.parse(JSON.stringify(snapshot.xpHistory)) : [];
}

function renderXP() {
    document.getElementById("levelBadge").textContent = data.level;
    document.getElementById("levelText").textContent = data.level;
    document.getElementById("xpText").textContent = Math.round(data.xp);
    let nextXp = Math.pow(data.level, 2) * 100;
    let prevXp = Math.pow(data.level - 1, 2) * 100;
    document.getElementById("nextXpText").textContent = nextXp;
    
    const label=document.getElementById("levelRemaining");
    if(label)label.textContent=Math.ceil(nextXp-data.xp)+' '+I18n.translate('XP bis Level')+' '+(data.level+1);
    let progress = ((data.xp - prevXp) / (nextXp - prevXp)) * 100;
    document.getElementById("xpBarFill").style.width = Math.min(100, Math.max(0, progress)) + "%";
}

function checkMilestones(persist=true,notify=true) {
    let vol = data.logs.reduce((sum, log) => sum + (log.entries||[]).reduce((s, e) => s + entryVolume(e), 0), 0);
    let stats = {
        workouts: data.logs.length,
        streak: streak(),
        sets: data.logs.reduce((a, l) => a + (l.sets || 0), 0),
        volume: vol,
        minutes: Math.round(data.logs.reduce((a,l)=>a+(Number(l.minutes)||0),0)),
        records: countRecords(),
        body: new Set(data.bodyData.map(item=>String(item.date||'').slice(0,10))).size
    };
    
    let earned = false;
    MILESTONES.forEach(m => {
        if (!data.claimedMilestones.includes(m.id)) {
            let current = stats[m.type] || 0;
            if (current >= m.req) {
                data.claimedMilestones.push(m.id);
                addXP(m.xp, `Meilenstein: ${m.title}`,notify);
                if(notify)toast(`${I18n.translate('🏆 Meilenstein erreicht:')} ${I18n.translate(m.title)}!`);
                earned = true;
            }
        }
    });
    if(earned&&persist)saveData();
}

function renderTrophies() {
    renderXP();
    let vol = data.logs.reduce((sum, log) => sum + (log.entries||[]).reduce((s, e) => s + entryVolume(e), 0), 0);
    let stats = { workouts:data.logs.length,streak:streak(),sets:data.logs.reduce((a,l)=>a+(l.sets||0),0),volume:vol,minutes:Math.round(data.logs.reduce((a,l)=>a+(Number(l.minutes)||0),0)),records:countRecords(),body:new Set(data.bodyData.map(item=>String(item.date||'').slice(0,10))).size };
    
    let html = "";
    MILESTONES.forEach(m => {
        let unlocked = data.claimedMilestones.includes(m.id);
        const filter=globalThis.ForgeExperience?.achievementMode||'all';
        if((filter==='earned'&&!unlocked)||(filter==='next'&&unlocked))return;
        let current = Math.min(m.req, stats[m.type] || 0);
        let perc = (current / m.req) * 100;
        
        html += `
        <div class="ms-card ${unlocked ? 'unlocked' : ''}">
            <button type="button" class="ms-icon" aria-label="${escapeHtml(m.title)} erklären" onclick="showInfoModal(${escapeHtml(JSON.stringify(`${m.icon} ${m.title}`))},${escapeHtml(JSON.stringify(`${m.desc}<br><br>Fortschritt: ${Math.round(current)} von ${m.req}. Belohnung: ${m.xp} XP.`))})">${m.icon}</button>
            <div class="ms-info">
                <div style="display:flex; justify-content:space-between; align-items:flex-start;">
                    <div class="ms-title">${escapeHtml(I18n.translate(m.title))}</div>
                    <div class="ms-reward">+${m.xp} XP</div>
                </div>
                <div class="ms-desc">${escapeHtml(I18n.translate(m.desc))}</div>
                <div class="ms-progress-bg"><div class="ms-progress-fill" style="width:${perc}%"></div></div>
                <div style="font-size:10px; color:var(--muted); text-align:right; margin-top:3px;">${Math.round(current)} / ${m.req}</div>
            </div>
        </div>`;
    });
    document.getElementById("milestonesList").innerHTML = html||`<p class="journey-empty">${I18n.translate("Hier ist noch Platz für deinen nächsten kleinen Erfolg.")}</p>`;
    const achieved=MILESTONES.filter(m=>data.claimedMilestones.includes(m.id)).length;
    document.getElementById('milestoneCount').textContent=`${achieved} von ${MILESTONES.length} erreicht`;
}

// XP earned outside a suspended workout must survive both undo and discard.
function preserveOtherXP(delta){
  if(!(delta>0)||!data.activeWorkout)return;
  const recent=[];
  for(const entry of data.xpHistory){
    recent.push(entry);delta-=entry.amount;if(delta<=0)break;
  }
  for(const snapshot of [data.activeWorkout.xpBaseline,data.activeWorkout.undo?.xpState]){
    if(!snapshot)continue;
    snapshot.xp+=recent.reduce((n,e)=>n+e.amount,0);
    snapshot.level=Math.floor(Math.sqrt(snapshot.xp/100))+1;
    snapshot.xpHistory=[...recent,...snapshot.xpHistory].slice(0,100);
  }
}
