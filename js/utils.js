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
    "label": "FORGE 1.16.0 · Updateinfos",
    "title": "FORGE · Version 1.16.0",
    "updates": [
      [
        "v1.16.0 · 17.12.2026",
        "Deine Woche direkt im Griff",
        "Tippe auf einen Wochentag, um ihn direkt anzusehen oder zu bearbeiten. Beim Training zeigen größere Bedienelemente und dein letzter vergleichbarer Satz, wo du weitermachst. Gewicht und Ergebnis kannst du übernehmen und vor dem Speichern anpassen. Pausen, Rückgängig und der Verlauf sind verlässlicher. Die Sicherung vor einem Import oder Zurücksetzen kannst du herunterladen."
      ],
      [
        "v1.15.0 · 04.12.2026",
        "Deine Woche. In deinem Tempo.",
        "Afterglow begleitet dich jetzt durch die ganze App: aufklappbare Trainingstage, eine Vorschau vor dem Start und eine ruhigere Ansicht während der Einheit. Beim Wechsel in einen anderen Bereich kannst du deinen Stand für später speichern. Neue Pläne bleiben bis zum Speichern Entwürfe; entfernte Übungen lassen sich zurückholen. Fortschritt, Freunde und Erfolge sind übersichtlicher gegliedert. Fotos, sanfte Übergänge und verständlichere Texte verbinden die Bereiche."
      ],
      [
        "v1.14.0 · 04.12.2026",
        "Afterglow – Bilder im Fokus",
        "FORGE bekommt dein gewähltes Afterglow-Design: große Fotos, warme Pflaumen- und Koralltöne und eine kompakte Trainingskarte. Am Desktop steht die Navigation seitlich, am Handy bleibt sie unten erreichbar. Die Aktivitätsgrafik zeigt deine gespeicherten Trainingsminuten der aktuellen Woche. Sanfte Animationen berücksichtigen „Bewegung reduzieren“; alle Bilder funktionieren offline."
      ]
    ]
  },
  "en": {
    "label": "FORGE 1.16.0 · Update info",
    "title": "FORGE · Version 1.16.0",
    "updates": [
      [
        "v1.16.0 · 17 Dec 2026",
        "Your week, one tap away",
        "Tap a weekday to jump straight to its workout or edit it. Bigger controls and your last comparable set make training easier to pick up. You can reuse the weight and result and edit them before saving. Rest timers, undo and workout history are more reliable, and you can download the backup saved before an import or reset."
      ],
      [
        "v1.15.0 · 4 Dec 2026",
        "Your week. At your pace.",
        "Afterglow now guides you through the whole app: expandable training days, a preview before starting and a calmer workout view. When moving to another section, save your place for later. New plans remain drafts until saved, and removed exercises can be restored. Progress, friends and achievements are organised more clearly, with photos, gentle transitions and friendlier text throughout."
      ],
      [
        "v1.14.0 · 4 Dec 2026",
        "Afterglow – photos in focus",
        "FORGE now uses your chosen Afterglow design: large photos, warm plum and coral tones, and a compact workout card. Navigation sits at the side on desktop and stays at the bottom on mobile. The activity chart shows your saved training minutes for the current week. Gentle animations respect reduced motion, and all photos work offline."
      ]
    ]
  },
  "el": {
    "label": "FORGE 1.16.0 · Πληροφορίες ενημέρωσης",
    "title": "FORGE · Έκδοση 1.16.0",
    "updates": [
      [
        "v1.16.0 · 17.12.2026",
        "Η εβδομάδα σου με ένα πάτημα",
        "Πάτησε μια ημέρα για να δεις ή να επεξεργαστείς την προπόνησή της. Τα μεγαλύτερα κουμπιά διευκολύνουν την καταγραφή. Μπορείς να χρησιμοποιήσεις το βάρος και το αποτέλεσμα από το τελευταίο αντίστοιχο σετ και να τα αλλάξεις πριν από την αποθήκευση. Βελτιώθηκαν τα διαλείμματα, η αναίρεση και το ιστορικό. Μπορείς επίσης να κατεβάσεις το αντίγραφο ασφαλείας πριν από την τελευταία εισαγωγή ή επαναφορά."
      ],
      [
        "v1.15.0 · 04.12.2026",
        "Η εβδομάδα σου. Στον ρυθμό σου.",
        "Το Afterglow σε συνοδεύει πλέον σε όλη την εφαρμογή: αναπτυσσόμενες ημέρες προπόνησης, προεπισκόπηση πριν την έναρξη και πιο ήρεμη προβολή κατά την άσκηση. Όταν αλλάζεις ενότητα, μπορείς να αποθηκεύσεις την πρόοδό σου για αργότερα. Τα νέα πλάνα παραμένουν πρόχειρα μέχρι να αποθηκευτούν και οι ασκήσεις που αφαιρέθηκαν μπορούν να επανέλθουν. Πρόοδος, φίλοι και επιτυχίες οργανώθηκαν πιο καθαρά, με φωτογραφίες, απαλές μεταβάσεις και πιο φιλικά κείμενα."
      ],
      [
        "v1.14.0 · 04.12.2026",
        "Afterglow – με έμφαση στις εικόνες",
        "Το FORGE αποκτά το επιλεγμένο σχέδιο Afterglow: μεγάλες φωτογραφίες, ζεστά χρώματα και μια συμπαγή κάρτα προπόνησης. Η πλοήγηση βρίσκεται στο πλάι στον υπολογιστή και κάτω στο κινητό. Το γράφημα δείχνει τα αποθηκευμένα λεπτά προπόνησης της εβδομάδας. Οι απαλές κινήσεις σέβονται τη μειωμένη κίνηση και όλες οι εικόνες λειτουργούν εκτός σύνδεσης."
      ]
    ]
  }
};
function releaseNotesLocale(){const language=I18n.language();return releaseNotes[language]||releaseNotes.de;}
function updateReleaseNotesLabel(){const button=document.querySelector('.settings-version-badge');if(button)button.textContent=releaseNotesLocale().label;const version=document.querySelector('.version-card strong');if(version)version.textContent='FORGE 1.16.0';}
function openReleaseNotes(){const notes=releaseNotesLocale();const items=notes.updates.map(([version,title,text])=>`<article class="release-note"><div class="release-note-version">${version}</div><b>${title}</b><p>${text}</p></article>`).join('');showInfoModal(notes.title,`<div class="release-notes">${items}</div>`);}
window.addEventListener('forge-language-change',updateReleaseNotesLabel);setTimeout(updateReleaseNotesLabel,0);
function weightUnit(){return data.settings.unit==='lb'?'lb':'kg'}
function toDisplayWeight(kg){return data.settings.unit==='lb'?Math.round(Number(kg||0)*2.2046226218*10)/10:Number(kg||0)}
function fromDisplayWeight(value){return data.settings.unit==='lb'?Math.round(Number(value||0)/2.2046226218*100)/100:Number(value||0)}
function formatWeight(kg){return `${toDisplayWeight(kg)} ${weightUnit()}`}
function weekStart(date=new Date()){const d=new Date(date);d.setHours(0,0,0,0);const day=d.getDay()||7;d.setDate(d.getDate()-day+1);return d}
function weeklyWorkoutCount(){const start=weekStart().getTime();return data.logs.filter(l=>new Date(l.date).getTime()>=start).length}
