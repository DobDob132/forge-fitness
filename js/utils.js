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
const todayIndex=()=>{let d=new Date().getDay();return d===0?6:d-1};
const today=()=>{ return JSON.parse(JSON.stringify(getActiveDays()[todayIndex()])); };
function fmt(sec){sec=Math.max(0,Math.round(sec));return String(Math.floor(sec/60)).padStart(2,"0")+":"+String(sec%60).padStart(2,"0")}
function toast(t){let e=document.getElementById("toast");e.textContent=t;e.style.display="block";setTimeout(()=>e.style.display="none",3000)}
function escapeHtml(value){ return String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function normalizeShortcutKey(value,fallback){const key=String(value||'').trim().toLowerCase();return /^[a-z]$/.test(key)?key:fallback;}
function showInfoModal(title, text){ document.getElementById('infoTitle').textContent=title; document.getElementById('infoText').innerHTML=text; document.getElementById('infoModal').style.display='flex'; }
const releaseNotes={
  "de": {
    "label": "FORGE 1.15.0 · Updateinfos",
    "title": "FORGE · Version 1.15.0",
    "updates": [
      [
        "v1.15.0 · 04.12.2026",
        "Deine Woche. In deinem Tempo.",
        "Afterglow begleitet dich jetzt durch die ganze App: aufklappbare Trainingstage, eine Vorschau vor dem Start und eine ruhigere Ansicht während der Einheit. Beim Wechsel in einen anderen Bereich kannst du deinen Stand für später speichern. Neue Pläne bleiben bis zum Speichern Entwürfe; entfernte Übungen lassen sich zurückholen. Fortschritt, Freunde und Erfolge sind übersichtlicher gegliedert. Fotos, sanfte Übergänge und verständlichere Texte verbinden die Bereiche."
      ],
      [
        "v1.14.0 · 04.12.2026",
        "Afterglow – Bilder im Fokus",
        "FORGE bekommt dein gewähltes Afterglow-Design: große Fotos, warme Pflaumen- und Koralltöne und eine kompakte Trainingskarte. Am Desktop steht die Navigation seitlich, am Handy bleibt sie unten erreichbar. Die Aktivitätsgrafik zeigt deine gespeicherten Trainingsminuten der aktuellen Woche. Sanfte Animationen berücksichtigen „Bewegung reduzieren“; alle Bilder funktionieren offline."
      ],
      [
        "v1.13.0 · 25.11.2026",
        "Ein persönlicheres FORGE",
        "Wärmere Farben, eigene Illustrationen und sanfte Animationen machen FORGE persönlicher. Die Startseite begrüßt dich passend zur Tageszeit und zeigt deine Trainingswoche mit gespeicherten Einheiten und Pausentagen. Die Systemeinstellung „Bewegung reduzieren“ wird berücksichtigt. Zusätzlich wurden Synchronisierung, Import und das Fortsetzen gespeicherter Trainings verbessert."
      ]
    ]
  },
  "en": {
    "label": "FORGE 1.15.0 · Update info",
    "title": "FORGE · Version 1.15.0",
    "updates": [
      [
        "v1.15.0 · 4 Dec 2026",
        "Your week. At your pace.",
        "Afterglow now guides you through the whole app: expandable training days, a preview before starting and a calmer workout view. When moving to another section, save your place for later. New plans remain drafts until saved, and removed exercises can be restored. Progress, friends and achievements are organised more clearly, with photos, gentle transitions and friendlier text throughout."
      ],
      [
        "v1.14.0 · 4 Dec 2026",
        "Afterglow – photos in focus",
        "FORGE now uses your chosen Afterglow design: large photos, warm plum and coral tones, and a compact workout card. Navigation sits at the side on desktop and stays at the bottom on mobile. The activity chart shows your saved training minutes for the current week. Gentle animations respect reduced motion, and all photos work offline."
      ],
      [
        "v1.13.0 · 25 Nov 2026",
        "A more personal FORGE",
        "Warmer colors, original illustrations and gentle animations make FORGE more welcoming. The home screen greets you by time of day and shows saved sessions and rest days for your week. The reduced-motion system setting is respected. Synchronization, imports and resuming saved workouts are also more reliable."
      ]
    ]
  },
  "el": {
    "label": "FORGE 1.15.0 · Πληροφορίες ενημέρωσης",
    "title": "FORGE · Έκδοση 1.15.0",
    "updates": [
      [
        "v1.15.0 · 04.12.2026",
        "Η εβδομάδα σου. Στον ρυθμό σου.",
        "Το Afterglow σε συνοδεύει πλέον σε όλη την εφαρμογή: αναπτυσσόμενες ημέρες προπόνησης, προεπισκόπηση πριν την έναρξη και πιο ήρεμη προβολή κατά την άσκηση. Όταν αλλάζεις ενότητα, μπορείς να αποθηκεύσεις την πρόοδό σου για αργότερα. Τα νέα πλάνα παραμένουν πρόχειρα μέχρι να αποθηκευτούν και οι ασκήσεις που αφαιρέθηκαν μπορούν να επανέλθουν. Πρόοδος, φίλοι και επιτυχίες οργανώθηκαν πιο καθαρά, με φωτογραφίες, απαλές μεταβάσεις και πιο φιλικά κείμενα."
      ],
      [
        "v1.14.0 · 04.12.2026",
        "Afterglow – με έμφαση στις εικόνες",
        "Το FORGE αποκτά το επιλεγμένο σχέδιο Afterglow: μεγάλες φωτογραφίες, ζεστά χρώματα και μια συμπαγή κάρτα προπόνησης. Η πλοήγηση βρίσκεται στο πλάι στον υπολογιστή και κάτω στο κινητό. Το γράφημα δείχνει τα αποθηκευμένα λεπτά προπόνησης της εβδομάδας. Οι απαλές κινήσεις σέβονται τη μειωμένη κίνηση και όλες οι εικόνες λειτουργούν εκτός σύνδεσης."
      ],
      [
        "v1.13.0 · 25.11.2026",
        "Ένα πιο προσωπικό FORGE",
        "Πιο ζεστά χρώματα, εικονογραφήσεις και απαλές κινήσεις κάνουν το FORGE πιο φιλικό. Η αρχική οθόνη σε καλωσορίζει ανάλογα με την ώρα και δείχνει τις προπονήσεις και τις ημέρες ξεκούρασης της εβδομάδας. Υποστηρίζεται η μειωμένη κίνηση. Βελτιώθηκαν επίσης ο συγχρονισμός, η εισαγωγή και η συνέχιση προπονήσεων."
      ]
    ]
  }
};
function releaseNotesLocale(){const language=I18n.language();return releaseNotes[language]||releaseNotes.de;}
function updateReleaseNotesLabel(){const button=document.querySelector('.settings-version-badge');if(button)button.textContent=releaseNotesLocale().label;const version=document.querySelector('.version-card strong');if(version)version.textContent='FORGE 1.15.0';}
function openReleaseNotes(){const notes=releaseNotesLocale();const items=notes.updates.map(([version,title,text])=>`<article class="release-note"><div class="release-note-version">${version}</div><b>${title}</b><p>${text}</p></article>`).join('');showInfoModal(notes.title,`<div class="release-notes">${items}</div>`);}
window.addEventListener('forge-language-change',updateReleaseNotesLabel);setTimeout(updateReleaseNotesLabel,0);
function weightUnit(){return data.settings.unit==='lb'?'lb':'kg'}
function toDisplayWeight(kg){return data.settings.unit==='lb'?Math.round(Number(kg||0)*2.2046226218*10)/10:Number(kg||0)}
function fromDisplayWeight(value){return data.settings.unit==='lb'?Math.round(Number(value||0)/2.2046226218*100)/100:Number(value||0)}
function formatWeight(kg){return `${toDisplayWeight(kg)} ${weightUnit()}`}
function weekStart(date=new Date()){const d=new Date(date);d.setHours(0,0,0,0);const day=d.getDay()||7;d.setDate(d.getDate()-day+1);return d}
function weeklyWorkoutCount(){const start=weekStart().getTime();return data.logs.filter(l=>new Date(l.date).getTime()>=start).length}
