async function saveData() { await ForgeCloud.save(data); }
async function requestWakeLock(){
  try{
    if('wakeLock' in navigator&&!document.hidden&&(!wakeLock||wakeLock.released)){
      const sentinel=await navigator.wakeLock.request('screen');wakeLock=sentinel;
      sentinel.addEventListener?.('release',()=>{if(wakeLock===sentinel)wakeLock=null;});
    }
  }catch(e){}
}
function releaseWakeLock(){ if(wakeLock){wakeLock.release().catch(()=>{});wakeLock=null;} }
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&state?.day&&data?.settings?.keepAwake!==false)requestWakeLock();});
const todayIndex=(date=new Date())=>(date.getDay()+6)%7;
const today=(date=new Date())=>JSON.parse(JSON.stringify(getActiveDays()[todayIndex(date)]));
function fmt(sec){sec=Math.max(0,Math.round(sec));return String(Math.floor(sec/60)).padStart(2,"0")+":"+String(sec%60).padStart(2,"0")}
function toast(t){let e=document.getElementById("toast");e.textContent=t;e.style.display="block";setTimeout(()=>e.style.display="none",3000)}
function escapeHtml(value){ return String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function normalizeShortcutKey(value,fallback){const key=String(value||'').trim().toLowerCase();return /^[a-z]$/.test(key)?key:fallback;}
function showInfoModal(title, text){ document.getElementById('infoTitle').textContent=title; document.getElementById('infoText').innerHTML=text; document.getElementById('infoModal').style.display='flex'; }
const releaseNotes={
  "de": {
    "label": "FORGE 2.0.2 · Updateinfos",
    "title": "FORGE · Version 2.0.2",
    "updates": [
      [
        "v2.0.2 · 26.12.2026",
        "Stabilere Anmeldung auf dem Handy",
        "FORGE prüft App-Updates beim Öffnen und bei einer wiederhergestellten Internetverbindung. Eine unterbrochene Kontositzung kann erneut verbunden werden. Der Anmeldebildschirm zeigt die Version und bietet App neu laden, ohne Daten zu löschen."
      ],
      [
        "v2.0.1 · 26.12.2026",
        "Anmeldung wieder möglich",
        "Die Verbindung zu Supabase wurde korrigiert, sodass Anmeldung und Cloud-Synchronisierung wieder funktionieren. Deine lokal gespeicherten Trainingsdaten bleiben erhalten."
      ],
      [
        "v2.0.0 · 25.12.2026",
        "FORGE 2.0",
        "Der neue Trainingsmodus übernimmt Gewicht und Wiederholungen automatisch. Passe sie mit den Pfeilen an, nutze flüssige Pausentimer und öffne Übungsvideos, Tipps und Notizen über die Übungsinfo. Sortiere Übungen per Ziehen, klappe Tage und Historie auf und korrigiere oder ergänze Einheiten im Verlauf. Die Einführung und der animierte Trainingsabschluss begleiten dich. Deine Pläne und Kontodaten bleiben erhalten."
      ]
    ]
  },
  "en": {
    "label": "FORGE 2.0.2 · Update info",
    "title": "FORGE · Version 2.0.2",
    "updates": [
      [
        "v2.0.2 · 26 Dec 2026",
        "More reliable mobile sign-in",
        "FORGE checks for updates on resume and when the internet connection returns. It can recover an interrupted account session. The sign-in screen shows the version and lets you reload without deleting data."
      ],
      [
        "v2.0.1 · 26 Dec 2026",
        "Sign-in connection restored",
        "The Supabase connection has been corrected for sign-in and cloud sync. Your locally stored workout data is preserved."
      ],
      [
        "v2.0.0 · 25 Dec 2026",
        "FORGE 2.0",
        "The new workout mode prefills weight and reps. Adjust with the arrows, enjoy smooth rest timers, and open exercise demonstrations, tips and notes via exercise info. Drag to reorder exercises, expand days and history, and edit or add workouts. A guided introduction and animated workout summary accompany you. Your plans and account data are preserved."
      ]
    ]
  },
  "el": {
    "label": "FORGE 2.0.2 · Πληροφορίες ενημέρωσης",
    "title": "FORGE · Έκδοση 2.0.2",
    "updates": [
      [
        "v2.0.2 · 26.12.2026",
        "Πιο αξιόπιστη σύνδεση στο κινητό",
        "Το FORGE ελέγχει για ενημερώσεις κατά την επιστροφή στην εφαρμογή και όταν επανέρχεται το δίκτυο. Μπορεί να αποκαταστήσει μια διακοπείσα συνεδρία. Η οθόνη σύνδεσης δείχνει την έκδοση και επιτρέπει επαναφόρτωση χωρίς διαγραφή δεδομένων."
      ],
      [
        "v2.0.1 · 26.12.2026",
        "Αποκατάσταση σύνδεσης",
        "Διορθώθηκε η σύνδεση με το Supabase για είσοδο και συγχρονισμό. Τα τοπικά αποθηκευμένα δεδομένα προπόνησης διατηρούνται."
      ],
      [
        "v2.0.0 · 25.12.2026",
        "FORGE 2.0",
        "Η νέα λειτουργία προπόνησης συμπληρώνει αυτόματα το βάρος και τις επαναλήψεις. Ρύθμισέ τα με τα βέλη, χρησιμοποίησε ομαλά χρονόμετρα διαλειμμάτων και δες επιδείξεις ασκήσεων, συμβουλές και σημειώσεις. Άλλαξε τη σειρά των ασκήσεων με σύρσιμο, άνοιξε ημέρες και ιστορικό και διόρθωσε ή πρόσθεσε προπονήσεις. Η εισαγωγή και η κινούμενη σύνοψη σε συνοδεύουν. Τα πλάνα και τα δεδομένα του λογαριασμού σου διατηρούνται."
      ]
    ]
  }
};
function releaseNotesLocale(){const language=I18n.language();return releaseNotes[language]||releaseNotes.de;}
function updateReleaseNotesLabel(){const button=document.querySelector('.settings-version-badge');if(button)button.textContent=releaseNotesLocale().label;const version=document.querySelector('.version-card strong');if(version)version.textContent='FORGE 2.0.2';}
function openReleaseNotes(){const notes=releaseNotesLocale();const items=notes.updates.map(([version,title,text])=>`<article class="release-note"><div class="release-note-version">${version}</div><b>${title}</b><p>${text}</p></article>`).join('');showInfoModal(notes.title,`<div class="release-notes">${items}</div>`);}
window.addEventListener('forge-language-change',updateReleaseNotesLabel);setTimeout(updateReleaseNotesLabel,0);
function weightUnit(){return data.settings.unit==='lb'?'lb':'kg'}
function toDisplayWeight(kg){return data.settings.unit==='lb'?Math.round(Number(kg||0)*2.2046226218*10)/10:Number(kg||0)}
function fromDisplayWeight(value){return data.settings.unit==='lb'?Math.round(Number(value||0)/2.2046226218*100)/100:Number(value||0)}
function formatWeight(kg){return `${toDisplayWeight(kg)} ${weightUnit()}`}
function weekStart(date=new Date()){const d=new Date(date);d.setHours(0,0,0,0);const day=d.getDay()||7;d.setDate(d.getDate()-day+1);return d}
function weeklyWorkoutCount(){const start=weekStart().getTime();const now=Date.now();return data.logs.filter(l=>{const time=Date.parse(l.date);return time>=start&&time<=now;}).length}

function entryVolume(e){
  const reps=String(e.reps??'').trim();
  return /^\d+$/.test(reps)&&Number(reps)<=10000&&Number(e.weight)>0?Number(e.weight)*Number(reps):0;
}
