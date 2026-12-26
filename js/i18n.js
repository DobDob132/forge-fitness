const I18n = (() => {
  const languages = ['de','en','el'];//add polish, french, spanish, italian, russian, portugese, austrobavarian, dutch, chinese, sbk
  const en = {
    'App neu laden':'Reload app',
    'Regenerationstag':'Recovery day','Training auswählen':'Choose a workout','Du kannst heute freiwillig einen anderen Trainingstag aus deinem Plan machen.':'You can optionally complete another workout day from your plan today.','TRAINING AUSWÄHLEN':'CHOOSE WORKOUT','Auswählen →':'Choose →','Übungen':'Exercises',
    'Mit Konto werden deine Pläne, Trainings, Körperdaten und Einstellungen privat in Supabase (Frankfurt) gespeichert. Freunde sehen deinen Benutzernamen und den Fortschritt angenommener Challenges, aber keine Trainingsdetails oder Körperdaten. Eine E-Mail-Bestätigung ist derzeit nicht nötig. Auf diesem Gerät bleibt eine Offline-Kopie.':'With an account, your plans, workouts, body data and settings are stored privately in Supabase (Frankfurt). Friends see your username and progress in accepted challenges, but no workout details or body data. Email confirmation is currently not required. An offline copy remains on this device.',
    'Konto wird geladen …':'Loading account …','Home':'Home','Woche':'Week','Pläne':'Plans','Statistik':'Statistics','Trophäen':'Trophies','📅 Woche':'📅 Week','📚 Pläne':'📚 Plans','📈 Statistik':'📈 Statistics','🏆 Trophäen':'🏆 Trophies','Konto und Freunde':'Account and friends',
    'Gespeichertes Training':'Saved workout','Training fortsetzen':'Continue workout','FORTSETZEN':'CONTINUE','Verwerfen':'Discard','Wochenziel':'Weekly goal','Regenerationstag - Erhalte deinen Streak automatisch aufrecht!':'Recovery day – keep your streak automatically!','HEUTE':'TODAY','Level':'Level',
    'TRAINING STARTEN':'START WORKOUT','Dein Überblick':'Your overview','Trainings':'Workouts','Sätze':'Sets','Minuten':'Minutes','Rekorde':'Records','Nächstes':'Next','Diese Woche':'This week',
    'Aktueller Plan':'Current plan','Bearbeiten':'Edit','Werkzeuge':'Tools','Demodaten':'Demo data','Meine Pläne':'My plans','🌐 Entdecken':'🌐 Discover','👥 Freunde':'👥 Friends','➕ Neuer Plan':'➕ New plan','🤖 KI-Plan erstellen':'🤖 Create AI plan',
    'Entdecke veröffentlichte Pläne. Du kannst sie ansehen oder als eigene Kopie auswählen und sofort damit trainieren.':'Discover published plans. Preview them or choose your own copy and start training immediately.',
    'Vorschau':'Preview','Auswählen':'Choose','Melde dich an, um geteilte Pläne zu sehen.':'Sign in to see shared plans.','📊 Übungs-Verlauf':'📊 Exercise history','Wähle Übung...':'Choose exercise...',
    'Verfolge dein Volumen & Maximalgewicht pro Übung.':'Track volume and maximum weight for each exercise.','⚖️ Körperdaten':'⚖️ Body data','Gewicht (kg)':'Weight (kg)','Körperfett (%)':'Body fat (%)','Brust (cm)':'Chest (cm)','Bauch (cm)':'Waist (cm)','Arme (cm)':'Arms (cm)','Beine (cm)':'Legs (cm)','+ Messung eintragen':'+ Add measurement',
    '📜 Trainings-Historie':'📜 Workout history','Klicke auf ein Training für Details.':'Tap a workout for details.','🔥 Meilensteine':'🔥 Milestones','Erreiche Ziele, um Bonus-XP zu sammeln!':'Reach goals to earn bonus XP!','⭐ XP Protokoll':'⭐ XP log','Deine zuletzt verdienten Erfahrungspunkte.':'Your latest experience points.',
    'Aufwärmen vor dem Training':'Warm-up before training','AUFWÄRMEN BEENDEN & WEITER':'FINISH WARM-UP & CONTINUE','SATZ ABSCHLIESSEN':'FINISH SET','ÜBERSPRINGEN':'SKIP','↩️ Zurück':'↩️ Undo','Pause':'Rest','PAUSE BEENDEN & WEITER':'END REST & CONTINUE','Beenden & speichern':'Stop & save','⛶ Vollbild':'⛶ Full screen','TRAINING COMPLETE':'WORKOUT COMPLETE','ZURÜCK ZU FORGE':'BACK TO FORGE',
    'Wiederholungen':'Repetitions','Plan bearbeiten':'Edit plan','Plan Name':'Plan name','+ Übung / Cardio hinzufügen':'+ Add exercise / cardio','PLAN SPEICHERN':'SAVE PLAN','Abbrechen':'Cancel',
    '🤖 KI Plan erstellen':'🤖 Create AI plan','PROMPT GENERIEREN':'GENERATE PROMPT','📋 Prompt kopieren':'📋 Copy prompt','PLAN ERSTELLEN':'CREATE PLAN','Plan Vorschau':'Plan preview','📲 FORGE installieren':'📲 Install FORGE','LINK KOPIEREN':'COPY LINK','FERTIG':'DONE',
    'Info':'Info','Verstanden':'Got it','Training':'Workout','⚙️ Einstellungen':'⚙️ Settings','App':'App','Sprache':'Language','Training':'Training','Gewichtseinheit':'Weight unit','Kilogramm (kg)':'Kilograms (kg)','Pfund (lb)':'Pounds (lb)','Trainingsziel pro Woche':'Weekly workout goal','Standard-Pause (Sekunden)':'Default rest (seconds)','Pausen Quick-Buttons (Kommagetrennt in Sek.)':'Quick rest buttons (seconds, comma-separated)','Vor dem Training aufwärmen?':'Warm up before training?','Nein':'No','Ja':'Yes','Welches Aufwärmen?':'Warm-up type','Dynamisches Dehnen':'Dynamic stretching','Seilspringen':'Jump rope',
    'Während des Trainings':'During workout','Display aktiv halten':'Keep screen on','Verhindert nach Möglichkeit, dass der Bildschirm ausgeht.':'Prevents the screen from turning off when supported.','Bei Pausenende vibrieren':'Vibrate when rest ends','Funktioniert auf unterstützten Smartphones.':'Works on supported phones.','Signalton bei Pausenende':'Sound when rest ends','Spielt einen kurzen, dezenten Ton ab.':'Plays a short, subtle sound.','SPEICHERN':'SAVE','💾 Export':'💾 Export','📥 Import':'📥 Import','Daten löschen':'Delete data',
    'Willkommen bei FORGE':'Welcome to FORGE','Dein FORGE-Konto':'Your FORGE account','Dein Training. Dein Fortschritt. Auf deinen Geräten.':'Your training. Your progress. On all your devices.','Anmelden':'Sign in','Registrieren':'Register','Konto':'Account','Benutzername (für Freunde sichtbar)':'Username (visible to friends)','Jeder Benutzername kann nur einmal verwendet werden.':'Each username can only be used once.','E-Mail-Adresse':'Email address','Passwort':'Password','ANMELDEN':'SIGN IN','KONTO ERSTELLEN':'CREATE ACCOUNT','OHNE KONTO LOKAL TRAINIEREN':'TRAIN LOCALLY WITHOUT ACCOUNT','📲 App installieren':'📲 Install app','Mit Konto werden deine Pläne, Trainings, Körperdaten und Einstellungen privat in Supabase (Frankfurt) gespeichert. Freunde sehen nur deinen Anzeigenamen. Eine E-Mail-Bestätigung ist derzeit nicht nötig. Auf diesem Gerät bleibt eine Offline-Kopie.':'With an account, your plans, workouts, body data and settings are stored privately in Supabase (Frankfurt). Friends only see your username. Email confirmation is currently not required. An offline copy remains on this device.','Vorhandene Daten aus deiner bisherigen FORGE-Version kannst du nach dem Anmelden über Einstellungen → Import übernehmen.':'After signing in, you can import data from your previous FORGE version through Settings → Import.',
    '👤 Konto & Freunde':'👤 Account & friends','Jetzt synchronisieren':'Sync now','Lokale Gastdaten übernehmen':'Import local guest data','Abmelden':'Sign out','Zwei verschiedene Datenstände':'Two different data versions','Cloud-Stand übernehmen':'Use cloud version','Diesen Gerätestand verwenden':'Use this device version','Dein Anzeigename':'Your username','Dein Benutzername':'Your username','Challenge-Ziel':'Challenge goal','Speichern':'Save','Dein Freundescode':'Your friend code','Teile diesen Code nur mit Personen, die dich hinzufügen dürfen.':'Only share this code with people allowed to add you.','Code kopieren':'Copy code','Freunde':'Friends','Kontakte sehen nur deinen Anzeigenamen. Trainings- und Körperdaten werden nicht geteilt.':'Contacts only see your username. Workout and body data are not shared.','Freundescode einfügen':'Enter friend code','Freundescode':'Friend code','Anfragen':'Request','Aktualisieren':'Refresh','Wochen-Challenges':'Weekly challenges','Teile nur den Fortschritt dieser Challenge, keine Trainingsdetails.':'Only share challenge progress, never workout details.','Starten':'Start',
    'FORGE teilen':'Share FORGE','↗ FORGE teilen':'↗ Share FORGE','Deine Freundschaftseinladung':'Your friend invitation','Der Einladungslink enthält deinen privaten Freundescode. Teile ihn nur mit Personen, die dich hinzufügen dürfen.':'The invitation link contains your private friend code. Only share it with people allowed to add you.','🔗 Einladungslink teilen':'🔗 Share invitation link','Einladungslink erkannt':'Invitation link detected','Prüfe den Freundescode und sende die Anfrage anschließend selbst ab.':'Check the friend code, then send the request yourself.','Freundschaftseinladung geöffnet':'Friend invitation opened','Melde dich an oder registriere dich, um die Anfrage zu senden.':'Sign in or register to send the request.','Trainiere mit FORGE und behalte deine Fortschritte im Blick.':'Train with FORGE and keep track of your progress.','App-Link kopiert.':'App link copied.','Der Link konnte nicht automatisch kopiert werden.':'The link could not be copied automatically.','Deine Freundschaftseinladung ist noch nicht geladen.':'Your friend invitation has not loaded yet.','Freundschaftseinladung zu FORGE':'FORGE friend invitation','Füge mich bei FORGE als Freund hinzu.':'Add me as a friend on FORGE.','Einladungslink kopiert.':'Invitation link copied.','Einladung bereit. Tippe auf „Anfragen“, um sie zu senden.':'Invitation ready. Tap “Request” to send it.','Freundschaftsanfrage gesendet.':'Friend request sent.',
    'Konto löschen':'Delete account','Dein Konto und alle damit gespeicherten Daten werden dauerhaft gelöscht. Diese Aktion kann nicht rückgängig gemacht werden.':'Your account and all stored data will be permanently deleted. This cannot be undone.','KONTO DAUERHAFT LÖSCHEN':'DELETE ACCOUNT PERMANENTLY',
    '👥 Plan teilen':'👥 Share plan','Freund auswählen':'Choose friend','Der Empfänger erhält eine unabhängige Kopie. Spätere Änderungen werden nicht automatisch geteilt.':'The recipient gets an independent copy. Later changes are not shared automatically.','PLAN SENDEN':'SEND PLAN',
    'Dieser Benutzername ist bereits vergeben.':'This username is already taken.','Bitte gib einen Benutzernamen mit 1–40 Zeichen ein.':'Enter a username with 1–40 characters.','Benutzername gespeichert.':'Username saved.','Konto wird gelöscht …':'Deleting account …','Konto gelöscht':'Account deleted','Dein Konto und die gespeicherten Daten wurden gelöscht.':'Your account and stored data were deleted.','Konto jetzt endgültig löschen? Diese Aktion kann nicht rückgängig gemacht werden.':'Delete the account permanently now? This cannot be undone.',
    'Bitte warten …':'Please wait …','E-Mail oder Passwort stimmt nicht.':'Email or password is incorrect.','Keine Verbindung. Deine lokal gespeicherten Trainingsdaten bleiben erhalten.':'No connection. Your locally saved workout data remain available.','In der Cloud gespeichert':'Saved in the cloud','Nur auf diesem Gerät':'Only on this device','Abgemeldet':'Signed out','Gespeichert.':'Saved.','Noch keine Kontakte. Tausche deinen Freundescode persönlich aus.':'No contacts yet. Exchange your friend code in person.','Befreundet':'Friends','Anfrage erhalten':'Request received','Anfrage gesendet':'Request sent','Annehmen':'Accept','Entfernen':'Remove','Ablehnen':'Decline','Zurückziehen':'Withdraw',
    'Einstellungen gespeichert':'Settings saved','Synchronisiert.':'Synced.','Noch nicht synchronisiert. Prüfe Verbindung oder Versionskonflikt.':'Not synced yet. Check the connection or resolve the version conflict.','Name gespeichert.':'Name saved.','Montag':'Monday','Dienstag':'Tuesday','Mittwoch':'Wednesday','Donnerstag':'Thursday','Freitag':'Friday','Samstag':'Saturday','Sonntag':'Sunday','Regeneration':'Recovery','Mein erster Plan':'My first plan','Heute':'Today','Ruhetag':'Rest day',
    'Der erste Schritt':'The first step','Absolviere dein erstes Training.':'Complete your first workout.','Routinier':'Regular','Absolviere 10 Trainings.':'Complete 10 workouts.','Eisenfresser':'Iron eater','Absolviere 50 Trainings.':'Complete 50 workouts.','FORGE Meister':'FORGE master','Absolviere 100 Trainings.':'Complete 100 workouts.','Feuer gefangen':'On fire','Erreiche einen 3-Tage Streak.':'Reach a 3-day streak.','Unaufhaltsam':'Unstoppable','Erreiche einen 14-Tage Streak.':'Reach a 14-day streak.','Rep für Rep':'Rep by rep','Beende insgesamt 100 Sätze.':'Complete 100 sets in total.','Maschine':'Machine','Beende insgesamt 1.000 Sätze.':'Complete 1,000 sets in total.','Tonnen-Beweger':'Tonne mover','Bewege 10.000 kg insgesamt.':'Move 10,000 kg in total.','Schwerkraft besiegt':'Gravity defeated','Bewege 50.000 kg insgesamt.':'Move 50,000 kg in total.','Daten-Analyst':'Data analyst','Trage 5x Körperdaten ein.':'Add body data 5 times.','Noch keine XP gesammelt.':'No XP collected yet.','🏆 Meilenstein erreicht:':'🏆 Milestone reached:',
    '👤 Konto':'👤 Account','👥 Freunde':'👥 Friends','👥 Geteilte Pläne':'👥 Shared plans','⚔️ Challenges':'⚔️ Challenges','Melde dich an, um Freunde hinzuzufügen und Challenges zu starten.':'Sign in to add friends and start challenges.','Kontakte sehen nur deinen Benutzernamen. Trainings- und Körperdaten werden nicht geteilt.':'Contacts only see your username. Workout and body data are not shared.','Freund hinzufügen':'Add friend','Freund':'Friend','Zielart':'Goal type','Laufzeit':'Duration','Ziel':'Goal','Trainingsminuten':'Workout minutes','Kalorien':'Calories','Bewegtes Gewicht':'Weight moved','7 Tage':'7 days','14 Tage':'14 days','30 Tage':'30 days','CHALLENGE SENDEN':'SEND CHALLENGE','Fordere einen Freund über 7, 14 oder 30 Tage heraus. Geteilt wird nur der Fortschritt, niemals einzelne Übungen oder Körperdaten.':'Challenge a friend for 7, 14 or 30 days. Only progress is shared, never exercises or body data.','Noch keine Freunde':'No friends yet','Noch keine Challenges. Erstelle oben deine erste Herausforderung.':'No challenges yet. Create your first challenge above.','Wähle zuerst einen Freund.':'Choose a friend first.','Challenge gesendet.':'Challenge sent.','Mit diesem Freund gibt es bereits dieselbe Challenge für diesen Zeitraum.':'The same challenge already exists with this friend for this period.','Du wurdest herausgefordert.':'You have been challenged.','Einladung gesendet.':'Invitation sent.','Tage verbleibend':'days remaining','Unentschieden':'Draw','hat gewonnen!':'won!','Challenge beenden':'End challenge','Aus Verlauf entfernen':'Remove from history','Melde dich an, um Pläne zu teilen.':'Sign in to share plans.','Füge zuerst einen Freund hinzu.':'Add a friend first.','Plan gesendet.':'Plan sent.','Noch keine geteilten Pläne.':'No shared plans yet.','Trainingsplan':'Workout plan','Von':'From','Übernehmen':'Accept','Der geteilte Plan ist ungültig.':'The shared plan is invalid.','Plan als eigene Kopie übernommen.':'Plan added as your own copy.',
    '🏃 FREIES TRAINING':'🏃 FREE WORKOUT','kcal geschätzt':'estimated kcal','🏃 Freies Training':'🏃 Free workout','Erfasse Joggen, Radfahren oder eine andere spontane Einheit. Kalorien sind ein persönlicher Schätzwert.':'Log running, cycling or another spontaneous session. Calories are a personal estimate.','Joggen':'Running','Gehen':'Walking','Radfahren':'Cycling','Wandern':'Hiking','Schwimmen':'Swimming','Rudern':'Rowing','Sonstiges':'Other','Dauer (Minuten)':'Duration (minutes)','Distanz (km, optional)':'Distance (km, optional)','Intensität':'Intensity','Locker':'Light','Mittel':'Moderate','Intensiv':'Intense','Notiz (optional)':'Note (optional)','Geschätzter Verbrauch':'Estimated burn','TRAINING SPEICHERN':'SAVE WORKOUT','Freies Training':'Free workout','Freies Training gespeichert.':'Free workout saved.','Bitte gib eine Dauer ein.':'Enter a duration.','Berechnet mit':'Calculated using','Jahren und':'years and','Distanz':'Distance','Einheit':'Session','Absolviert am':'Completed on','Ansicht':'View',
    'Kalorien-Schätzung':'Calorie estimate','FORGE nutzt Alter, Größe, Gewicht, Geschlecht, Dauer und Intensität. Das Ergebnis ist eine Schätzung und kein medizinischer Messwert.':'FORGE uses age, height, weight, sex, duration and intensity. The result is an estimate, not a medical measurement.','Alter':'Age','Größe (cm)':'Height (cm)','Geschlecht für Berechnung':'Sex for calculation','Keine Angabe':'Prefer not to say','Weiblich':'Female','Männlich':'Male','Krafttraining-Intensität':'Strength workout intensity','📳 Vibration testen':'📳 Test vibration','🔊 Ton testen':'🔊 Test sound','Vibration ausgelöst.':'Vibration triggered.','Vibration wird von diesem Gerät oder Browser nicht unterstützt.':'Vibration is not supported by this device or browser.','Testton abgespielt.':'Test sound played.','Ton konnte nicht abgespielt werden.':'The sound could not be played.',
    'FORGE Together':'FORGE Together','Gemeinsam dranbleiben':'Stay consistent together','Freunde sehen nur deinen Benutzernamen und den Fortschritt angenommener Challenges.':'Friends only see your username and progress in accepted challenges.','Aktive Challenges':'Active challenges','Deine Freunde':'Your friends','Klare Ziele, Live-Fortschritt und ein sichtbares Ergebnis.':'Clear goals, live progress and a visible result.','+ Neue Challenge':'+ New challenge','Schließen':'Close','Aktiv':'Active','Einladungen':'Invitations','Verlauf':'History','Keine aktive Challenge':'No active challenge','Hier ist noch nichts':'Nothing here yet','Starte eine Challenge und bleibt gemeinsam dran.':'Start a challenge and stay consistent together.','Dieser Bereich füllt sich automatisch.':'This area fills automatically.','Neue Einladung':'New invitation','Du gegen':'You versus','Wartet auf Annahme':'Waiting for acceptance','Live-Fortschritt':'Live progress','TRAINING ABSCHLIESSEN':'FINISH WORKOUT','Für später speichern':'Save for later','Satz':'Set','⚔️ Herausfordern':'⚔️ Challenge','Tausche deinen Freundescode aus, um jemanden einzuladen.':'Exchange your friend code to invite someone.','Freund nicht gefunden.':'Friend not found.'
  };
  const el = {
    'App neu laden':'Επαναφόρτωση εφαρμογής',
    'Regenerationstag':'Ημέρα αποκατάστασης','Training auswählen':'Επιλογή προπόνησης','Du kannst heute freiwillig einen anderen Trainingstag aus deinem Plan machen.':'Μπορείς προαιρετικά να κάνεις σήμερα μια άλλη ημέρα προπόνησης από το πρόγραμμά σου.','TRAINING AUSWÄHLEN':'ΕΠΙΛΟΓΗ ΠΡΟΠΟΝΗΣΗΣ','Auswählen →':'Επιλογή →','Übungen':'Ασκήσεις',
    'Mit Konto werden deine Pläne, Trainings, Körperdaten und Einstellungen privat in Supabase (Frankfurt) gespeichert. Freunde sehen deinen Benutzernamen und den Fortschritt angenommener Challenges, aber keine Trainingsdetails oder Körperdaten. Eine E-Mail-Bestätigung ist derzeit nicht nötig. Auf diesem Gerät bleibt eine Offline-Kopie.':'Με λογαριασμό, τα πλάνα, οι προπονήσεις, τα στοιχεία σώματος και οι ρυθμίσεις αποθηκεύονται ιδιωτικά στο Supabase (Φρανκφούρτη). Οι φίλοι βλέπουν το όνομα χρήστη και την πρόοδο σε αποδεκτές προκλήσεις, αλλά όχι λεπτομέρειες προπόνησης ή στοιχεία σώματος. Δεν απαιτείται προς το παρόν επιβεβαίωση email. Ένα αντίγραφο παραμένει στη συσκευή.',
    'Konto wird geladen …':'Φόρτωση λογαριασμού …','Home':'Αρχική','Woche':'Εβδομάδα','Pläne':'Πλάνα','Statistik':'Στατιστικά','Trophäen':'Τρόπαια','🏠 Home':'🏠 Αρχική','📅 Woche':'📅 Εβδομάδα','📚 Pläne':'📚 Πλάνα','📈 Statistik':'📈 Στατιστικά','🏆 Trophäen':'🏆 Τρόπαια','Konto und Freunde':'Λογαριασμός και φίλοι',
    'Gespeichertes Training':'Αποθηκευμένη προπόνηση','Training fortsetzen':'Συνέχιση προπόνησης','FORTSETZEN':'ΣΥΝΕΧΕΙΑ','Verwerfen':'Απόρριψη','Wochenziel':'Εβδομαδιαίος στόχος','Regenerationstag - Erhalte deinen Streak automatisch aufrecht!':'Ημέρα αποκατάστασης – διατήρησε αυτόματα το σερί σου!','HEUTE':'ΣΗΜΕΡΑ','Level':'Επίπεδο','TRAINING STARTEN':'ΕΝΑΡΞΗ ΠΡΟΠΟΝΗΣΗΣ','Dein Überblick':'Η επισκόπησή σου','Trainings':'Προπονήσεις','Sätze':'Σετ','Minuten':'Λεπτά','Rekorde':'Ρεκόρ','Nächstes':'Επόμενο','Diese Woche':'Αυτή την εβδομάδα',
    'Aktueller Plan':'Τρέχον πλάνο','Bearbeiten':'Επεξεργασία','Werkzeuge':'Εργαλεία','Demodaten':'Δεδομένα επίδειξης','Meine Pläne':'Τα πλάνα μου','🌐 Entdecken':'🌐 Ανακάλυψη','👥 Freunde':'👥 Φίλοι','➕ Neuer Plan':'➕ Νέο πλάνο','🤖 KI-Plan erstellen':'🤖 Δημιουργία πλάνου AI','Vorschau':'Προεπισκόπηση','Auswählen':'Επιλογή','Melde dich an, um geteilte Pläne zu sehen.':'Συνδέσου για να δεις κοινόχρηστα πλάνα.','📊 Übungs-Verlauf':'📊 Ιστορικό ασκήσεων','Wähle Übung...':'Επίλεξε άσκηση...','Verfolge dein Volumen & Maximalgewicht pro Übung.':'Παρακολούθησε τον όγκο και το μέγιστο βάρος κάθε άσκησης.',
    '⚖️ Körperdaten':'⚖️ Στοιχεία σώματος','Gewicht (kg)':'Βάρος (kg)','Körperfett (%)':'Σωματικό λίπος (%)','Brust (cm)':'Στήθος (cm)','Bauch (cm)':'Μέση (cm)','Arme (cm)':'Χέρια (cm)','Beine (cm)':'Πόδια (cm)','+ Messung eintragen':'+ Προσθήκη μέτρησης','📜 Trainings-Historie':'📜 Ιστορικό προπονήσεων','Klicke auf ein Training für Details.':'Πάτησε σε μια προπόνηση για λεπτομέρειες.','🔥 Meilensteine':'🔥 Ορόσημα','Erreiche Ziele, um Bonus-XP zu sammeln!':'Πέτυχε στόχους για μπόνους XP!','⭐ XP Protokoll':'⭐ Αρχείο XP','Deine zuletzt verdienten Erfahrungspunkte.':'Οι τελευταίοι πόντοι εμπειρίας σου.',
    'Aufwärmen vor dem Training':'Προθέρμανση πριν την προπόνηση','AUFWÄRMEN BEENDEN & WEITER':'ΤΕΛΟΣ ΠΡΟΘΕΡΜΑΝΣΗΣ & ΣΥΝΕΧΕΙΑ','SATZ ABSCHLIESSEN':'ΟΛΟΚΛΗΡΩΣΗ ΣΕΤ','ÜBERSPRINGEN':'ΠΑΡΑΛΕΙΨΗ','↩️ Zurück':'↩️ Αναίρεση','Pause':'Διάλειμμα','PAUSE BEENDEN & WEITER':'ΤΕΛΟΣ ΔΙΑΛΕΙΜΜΑΤΟΣ & ΣΥΝΕΧΕΙΑ','Beenden & speichern':'Τέλος & αποθήκευση','⛶ Vollbild':'⛶ Πλήρης οθόνη','TRAINING COMPLETE':'Η ΠΡΟΠΟΝΗΣΗ ΟΛΟΚΛΗΡΩΘΗΚΕ','ZURÜCK ZU FORGE':'ΠΙΣΩ ΣΤΟ FORGE',
    'Wiederholungen':'Επαναλήψεις','Plan bearbeiten':'Επεξεργασία πλάνου','Plan Name':'Όνομα πλάνου','+ Übung / Cardio hinzufügen':'+ Προσθήκη άσκησης / cardio','PLAN SPEICHERN':'ΑΠΟΘΗΚΕΥΣΗ ΠΛΑΝΟΥ','Abbrechen':'Ακύρωση','Plan Vorschau':'Προεπισκόπηση πλάνου','📲 FORGE installieren':'📲 Εγκατάσταση FORGE','LINK KOPIEREN':'ΑΝΤΙΓΡΑΦΗ ΣΥΝΔΕΣΜΟΥ','FERTIG':'ΤΕΛΟΣ',
    'Info':'Πληροφορίες','Verstanden':'Κατάλαβα','Training':'Προπόνηση','⚙️ Einstellungen':'⚙️ Ρυθμίσεις','App':'Εφαρμογή','Sprache':'Γλώσσα','Gewichtseinheit':'Μονάδα βάρους','Kilogramm (kg)':'Κιλά (kg)','Pfund (lb)':'Λίβρες (lb)','Trainingsziel pro Woche':'Στόχος προπονήσεων ανά εβδομάδα','Standard-Pause (Sekunden)':'Τυπικό διάλειμμα (δευτερόλεπτα)','Pausen Quick-Buttons (Kommagetrennt in Sek.)':'Γρήγορα διαλείμματα (δευτ., με κόμμα)','Vor dem Training aufwärmen?':'Προθέρμανση πριν την προπόνηση;','Nein':'Όχι','Ja':'Ναι','Welches Aufwärmen?':'Τύπος προθέρμανσης','Dynamisches Dehnen':'Δυναμικές διατάσεις','Seilspringen':'Σχοινάκι',
    'Während des Trainings':'Κατά την προπόνηση','Display aktiv halten':'Διατήρηση οθόνης ενεργής','Verhindert nach Möglichkeit, dass der Bildschirm ausgeht.':'Αποτρέπει το σβήσιμο της οθόνης όπου υποστηρίζεται.','Bei Pausenende vibrieren':'Δόνηση στο τέλος διαλείμματος','Funktioniert auf unterstützten Smartphones.':'Λειτουργεί σε υποστηριζόμενα κινητά.','Signalton bei Pausenende':'Ήχος στο τέλος διαλείμματος','Spielt einen kurzen, dezenten Ton ab.':'Παίζει έναν σύντομο διακριτικό ήχο.','SPEICHERN':'ΑΠΟΘΗΚΕΥΣΗ','💾 Export':'💾 Εξαγωγή','📥 Import':'📥 Εισαγωγή','Daten löschen':'Διαγραφή δεδομένων',
    'Willkommen bei FORGE':'Καλώς ήρθες στο FORGE','Dein FORGE-Konto':'Ο λογαριασμός σου FORGE','Dein Training. Dein Fortschritt. Auf deinen Geräten.':'Η προπόνησή σου. Η πρόοδός σου. Σε όλες τις συσκευές σου.','Anmelden':'Σύνδεση','Registrieren':'Εγγραφή','Konto':'Λογαριασμός','Benutzername (für Freunde sichtbar)':'Όνομα χρήστη (ορατό στους φίλους)','Jeder Benutzername kann nur einmal verwendet werden.':'Κάθε όνομα χρήστη μπορεί να χρησιμοποιηθεί μόνο μία φορά.','E-Mail-Adresse':'Email','Passwort':'Κωδικός','ANMELDEN':'ΣΥΝΔΕΣΗ','KONTO ERSTELLEN':'ΔΗΜΙΟΥΡΓΙΑ ΛΟΓΑΡΙΑΣΜΟΥ','OHNE KONTO LOKAL TRAINIEREN':'ΤΟΠΙΚΗ ΠΡΟΠΟΝΗΣΗ ΧΩΡΙΣ ΛΟΓΑΡΙΑΣΜΟ','📲 App installieren':'📲 Εγκατάσταση εφαρμογής','Mit Konto werden deine Pläne, Trainings, Körperdaten und Einstellungen privat in Supabase (Frankfurt) gespeichert. Freunde sehen nur deinen Anzeigenamen. Eine E-Mail-Bestätigung ist derzeit nicht nötig. Auf diesem Gerät bleibt eine Offline-Kopie.':'Με λογαριασμό, τα πλάνα, οι προπονήσεις, τα στοιχεία σώματος και οι ρυθμίσεις αποθηκεύονται ιδιωτικά στο Supabase (Φρανκφούρτη). Οι φίλοι βλέπουν μόνο το όνομα χρήστη. Δεν απαιτείται προς το παρόν επιβεβαίωση email. Ένα αντίγραφο παραμένει στη συσκευή.','Vorhandene Daten aus deiner bisherigen FORGE-Version kannst du nach dem Anmelden über Einstellungen → Import übernehmen.':'Μετά τη σύνδεση μπορείς να εισαγάγεις δεδομένα από την προηγούμενη έκδοση FORGE μέσω Ρυθμίσεις → Εισαγωγή.',
    '👤 Konto & Freunde':'👤 Λογαριασμός & φίλοι','Jetzt synchronisieren':'Συγχρονισμός τώρα','Lokale Gastdaten übernehmen':'Εισαγωγή τοπικών δεδομένων επισκέπτη','Abmelden':'Αποσύνδεση','Zwei verschiedene Datenstände':'Δύο διαφορετικές εκδόσεις δεδομένων','Cloud-Stand übernehmen':'Χρήση έκδοσης cloud','Diesen Gerätestand verwenden':'Χρήση έκδοσης συσκευής','Dein Anzeigename':'Το όνομα χρήστη σου','Dein Benutzername':'Το όνομα χρήστη σου','Challenge-Ziel':'Στόχος πρόκλησης','Speichern':'Αποθήκευση','Dein Freundescode':'Ο κωδικός φίλου σου','Teile diesen Code nur mit Personen, die dich hinzufügen dürfen.':'Μοιράσου τον κωδικό μόνο με άτομα που επιτρέπεται να σε προσθέσουν.','Code kopieren':'Αντιγραφή κωδικού','Freunde':'Φίλοι','Kontakte sehen nur deinen Anzeigenamen. Trainings- und Körperdaten werden nicht geteilt.':'Οι επαφές βλέπουν μόνο το όνομα χρήστη. Τα δεδομένα προπόνησης και σώματος δεν κοινοποιούνται.','Freundescode einfügen':'Εισαγωγή κωδικού φίλου','Freundescode':'Κωδικός φίλου','Anfragen':'Αίτημα','Aktualisieren':'Ανανέωση','Wochen-Challenges':'Εβδομαδιαίες προκλήσεις','Teile nur den Fortschritt dieser Challenge, keine Trainingsdetails.':'Κοινοποίησε μόνο την πρόοδο της πρόκλησης, όχι λεπτομέρειες προπόνησης.','Starten':'Έναρξη',
    'FORGE teilen':'Κοινοποίηση FORGE','↗ FORGE teilen':'↗ Κοινοποίηση FORGE','Deine Freundschaftseinladung':'Η πρόσκληση φιλίας σου','Der Einladungslink enthält deinen privaten Freundescode. Teile ihn nur mit Personen, die dich hinzufügen dürfen.':'Ο σύνδεσμος πρόσκλησης περιέχει τον ιδιωτικό κωδικό φίλου σου. Μοιράσου τον μόνο με άτομα που επιτρέπεται να σε προσθέσουν.','🔗 Einladungslink teilen':'🔗 Κοινοποίηση συνδέσμου πρόσκλησης','Einladungslink erkannt':'Εντοπίστηκε σύνδεσμος πρόσκλησης','Prüfe den Freundescode und sende die Anfrage anschließend selbst ab.':'Έλεγξε τον κωδικό φίλου και μετά στείλε εσύ το αίτημα.','Freundschaftseinladung geöffnet':'Άνοιξε πρόσκληση φιλίας','Melde dich an oder registriere dich, um die Anfrage zu senden.':'Συνδέσου ή εγγράψου για να στείλεις το αίτημα.','Trainiere mit FORGE und behalte deine Fortschritte im Blick.':'Προπονήσου με το FORGE και παρακολούθησε την πρόοδό σου.','App-Link kopiert.':'Ο σύνδεσμος της εφαρμογής αντιγράφηκε.','Der Link konnte nicht automatisch kopiert werden.':'Δεν ήταν δυνατή η αυτόματη αντιγραφή του συνδέσμου.','Deine Freundschaftseinladung ist noch nicht geladen.':'Η πρόσκληση φιλίας σου δεν έχει φορτωθεί ακόμη.','Freundschaftseinladung zu FORGE':'Πρόσκληση φιλίας στο FORGE','Füge mich bei FORGE als Freund hinzu.':'Πρόσθεσέ με ως φίλο στο FORGE.','Einladungslink kopiert.':'Ο σύνδεσμος πρόσκλησης αντιγράφηκε.','Einladung bereit. Tippe auf „Anfragen“, um sie zu senden.':'Η πρόσκληση είναι έτοιμη. Πάτησε «Αίτημα» για αποστολή.','Freundschaftsanfrage gesendet.':'Το αίτημα φιλίας στάλθηκε.',
    'Konto löschen':'Διαγραφή λογαριασμού','Dein Konto und alle damit gespeicherten Daten werden dauerhaft gelöscht. Diese Aktion kann nicht rückgängig gemacht werden.':'Ο λογαριασμός και όλα τα αποθηκευμένα δεδομένα θα διαγραφούν οριστικά. Η ενέργεια δεν αναιρείται.','KONTO DAUERHAFT LÖSCHEN':'ΟΡΙΣΤΙΚΗ ΔΙΑΓΡΑΦΗ ΛΟΓΑΡΙΑΣΜΟΥ','👥 Plan teilen':'👥 Κοινοποίηση πλάνου','Freund auswählen':'Επιλογή φίλου','PLAN SENDEN':'ΑΠΟΣΤΟΛΗ ΠΛΑΝΟΥ',
    'Dieser Benutzername ist bereits vergeben.':'Αυτό το όνομα χρήστη χρησιμοποιείται ήδη.','Bitte gib einen Benutzernamen mit 1–40 Zeichen ein.':'Δώσε όνομα χρήστη 1–40 χαρακτήρων.','Benutzername gespeichert.':'Το όνομα χρήστη αποθηκεύτηκε.','Konto wird gelöscht …':'Διαγραφή λογαριασμού …','Konto gelöscht':'Ο λογαριασμός διαγράφηκε','Dein Konto und die gespeicherten Daten wurden gelöscht.':'Ο λογαριασμός και τα δεδομένα διαγράφηκαν.','Konto jetzt endgültig löschen? Diese Aktion kann nicht rückgängig gemacht werden.':'Να διαγραφεί οριστικά ο λογαριασμός; Η ενέργεια δεν αναιρείται.',
    'Bitte warten …':'Περίμενε …','E-Mail oder Passwort stimmt nicht.':'Το email ή ο κωδικός είναι λάθος.','In der Cloud gespeichert':'Αποθηκεύτηκε στο cloud','Nur auf diesem Gerät':'Μόνο σε αυτή τη συσκευή','Abgemeldet':'Αποσυνδέθηκε','Gespeichert.':'Αποθηκεύτηκε.','Noch keine Kontakte. Tausche deinen Freundescode persönlich aus.':'Δεν υπάρχουν επαφές ακόμη. Αντάλλαξε προσωπικά τον κωδικό φίλου.','Befreundet':'Φίλοι','Anfrage erhalten':'Λήφθηκε αίτημα','Anfrage gesendet':'Το αίτημα στάλθηκε','Annehmen':'Αποδοχή','Entfernen':'Αφαίρεση','Ablehnen':'Απόρριψη','Zurückziehen':'Ανάκληση','Einstellungen gespeichert':'Οι ρυθμίσεις αποθηκεύτηκαν','Synchronisiert.':'Συγχρονίστηκε.','Montag':'Δευτέρα','Dienstag':'Τρίτη','Mittwoch':'Τετάρτη','Donnerstag':'Πέμπτη','Freitag':'Παρασκευή','Samstag':'Σάββατο','Sonntag':'Κυριακή','Regeneration':'Αποκατάσταση','Mein erster Plan':'Το πρώτο μου πλάνο','Heute':'Σήμερα','Ruhetag':'Ημέρα ξεκούρασης',
    'Der erste Schritt':'Το πρώτο βήμα','Absolviere dein erstes Training.':'Ολοκλήρωσε την πρώτη σου προπόνηση.','Routinier':'Συνεπής','Absolviere 10 Trainings.':'Ολοκλήρωσε 10 προπονήσεις.','Eisenfresser':'Λάτρης του σιδήρου','Absolviere 50 Trainings.':'Ολοκλήρωσε 50 προπονήσεις.','FORGE Meister':'Δάσκαλος FORGE','Absolviere 100 Trainings.':'Ολοκλήρωσε 100 προπονήσεις.','Feuer gefangen':'Πήρες φωτιά','Erreiche einen 3-Tage Streak.':'Φτάσε σε σερί 3 ημερών.','Unaufhaltsam':'Ασταμάτητος','Erreiche einen 14-Tage Streak.':'Φτάσε σε σερί 14 ημερών.','Rep für Rep':'Επανάληψη με επανάληψη','Beende insgesamt 100 Sätze.':'Ολοκλήρωσε συνολικά 100 σετ.','Maschine':'Μηχανή','Beende insgesamt 1.000 Sätze.':'Ολοκλήρωσε συνολικά 1.000 σετ.','Tonnen-Beweger':'Μετακινητής τόνων','Bewege 10.000 kg insgesamt.':'Μετακίνησε συνολικά 10.000 kg.','Schwerkraft besiegt':'Νίκησες τη βαρύτητα','Bewege 50.000 kg insgesamt.':'Μετακίνησε συνολικά 50.000 kg.','Daten-Analyst':'Αναλυτής δεδομένων','Trage 5x Körperdaten ein.':'Καταχώρισε στοιχεία σώματος 5 φορές.','Noch keine XP gesammelt.':'Δεν έχεις συλλέξει XP ακόμη.','🏆 Meilenstein erreicht:':'🏆 Επίτευξη ορόσημου:',
    '👤 Konto':'👤 Λογαριασμός','👥 Freunde':'👥 Φίλοι','👥 Geteilte Pläne':'👥 Κοινόχρηστα πλάνα','⚔️ Challenges':'⚔️ Προκλήσεις','Melde dich an, um Freunde hinzuzufügen und Challenges zu starten.':'Συνδέσου για να προσθέσεις φίλους και να ξεκινήσεις προκλήσεις.','Kontakte sehen nur deinen Benutzernamen. Trainings- und Körperdaten werden nicht geteilt.':'Οι επαφές βλέπουν μόνο το όνομα χρήστη. Τα δεδομένα προπόνησης και σώματος δεν κοινοποιούνται.','Freund hinzufügen':'Προσθήκη φίλου','Freund':'Φίλος','Zielart':'Τύπος στόχου','Laufzeit':'Διάρκεια','Ziel':'Στόχος','Trainingsminuten':'Λεπτά προπόνησης','Kalorien':'Θερμίδες','Bewegtes Gewicht':'Μετακινημένο βάρος','7 Tage':'7 ημέρες','14 Tage':'14 ημέρες','30 Tage':'30 ημέρες','CHALLENGE SENDEN':'ΑΠΟΣΤΟΛΗ ΠΡΟΚΛΗΣΗΣ','Fordere einen Freund über 7, 14 oder 30 Tage heraus. Geteilt wird nur der Fortschritt, niemals einzelne Übungen oder Körperdaten.':'Προκάλεσε έναν φίλο για 7, 14 ή 30 ημέρες. Κοινοποιείται μόνο η πρόοδος, ποτέ ασκήσεις ή στοιχεία σώματος.','Noch keine Freunde':'Δεν υπάρχουν φίλοι','Noch keine Challenges. Erstelle oben deine erste Herausforderung.':'Δεν υπάρχουν προκλήσεις. Δημιούργησε την πρώτη σου παραπάνω.','Wähle zuerst einen Freund.':'Επίλεξε πρώτα έναν φίλο.','Challenge gesendet.':'Η πρόκληση στάλθηκε.','Mit diesem Freund gibt es bereits dieselbe Challenge für diesen Zeitraum.':'Υπάρχει ήδη η ίδια πρόκληση με αυτόν τον φίλο για αυτή την περίοδο.','Du wurdest herausgefordert.':'Δέχτηκες πρόκληση.','Einladung gesendet.':'Η πρόσκληση στάλθηκε.','Tage verbleibend':'ημέρες απομένουν','Unentschieden':'Ισοπαλία','hat gewonnen!':'κέρδισε!','Challenge beenden':'Τερματισμός πρόκλησης','Aus Verlauf entfernen':'Αφαίρεση από το ιστορικό','Melde dich an, um Pläne zu teilen.':'Συνδέσου για να μοιραστείς πλάνα.','Füge zuerst einen Freund hinzu.':'Πρόσθεσε πρώτα έναν φίλο.','Plan gesendet.':'Το πλάνο στάλθηκε.','Noch keine geteilten Pläne.':'Δεν υπάρχουν κοινόχρηστα πλάνα.','Trainingsplan':'Πλάνο προπόνησης','Von':'Από','Übernehmen':'Αποδοχή','Der geteilte Plan ist ungültig.':'Το κοινόχρηστο πλάνο δεν είναι έγκυρο.','Plan als eigene Kopie übernommen.':'Το πλάνο προστέθηκε ως δικό σου αντίγραφο.',
    '🏃 FREIES TRAINING':'🏃 ΕΛΕΥΘΕΡΗ ΠΡΟΠΟΝΗΣΗ','kcal geschätzt':'εκτιμώμενες kcal','🏃 Freies Training':'🏃 Ελεύθερη προπόνηση','Erfasse Joggen, Radfahren oder eine andere spontane Einheit. Kalorien sind ein persönlicher Schätzwert.':'Κατέγραψε τρέξιμο, ποδήλατο ή άλλη αυθόρμητη άσκηση. Οι θερμίδες είναι προσωπική εκτίμηση.','Joggen':'Τρέξιμο','Gehen':'Περπάτημα','Radfahren':'Ποδηλασία','Wandern':'Πεζοπορία','Schwimmen':'Κολύμβηση','Rudern':'Κωπηλασία','Sonstiges':'Άλλο','Dauer (Minuten)':'Διάρκεια (λεπτά)','Distanz (km, optional)':'Απόσταση (km, προαιρετικά)','Intensität':'Ένταση','Locker':'Χαλαρή','Mittel':'Μέτρια','Intensiv':'Έντονη','Notiz (optional)':'Σημείωση (προαιρετικά)','Geschätzter Verbrauch':'Εκτιμώμενη κατανάλωση','TRAINING SPEICHERN':'ΑΠΟΘΗΚΕΥΣΗ ΠΡΟΠΟΝΗΣΗΣ','Freies Training':'Ελεύθερη προπόνηση','Freies Training gespeichert.':'Η ελεύθερη προπόνηση αποθηκεύτηκε.','Bitte gib eine Dauer ein.':'Δώσε διάρκεια.','Berechnet mit':'Υπολογίστηκε με','Jahren und':'έτη και','Distanz':'Απόσταση','Einheit':'Μονάδα','Absolviert am':'Ολοκληρώθηκε στις','Ansicht':'Προβολή',
    'Kalorien-Schätzung':'Εκτίμηση θερμίδων','FORGE nutzt Alter, Größe, Gewicht, Geschlecht, Dauer und Intensität. Das Ergebnis ist eine Schätzung und kein medizinischer Messwert.':'Το FORGE χρησιμοποιεί ηλικία, ύψος, βάρος, φύλο, διάρκεια και ένταση. Το αποτέλεσμα είναι εκτίμηση και όχι ιατρική μέτρηση.','Alter':'Ηλικία','Größe (cm)':'Ύψος (cm)','Geschlecht für Berechnung':'Φύλο για τον υπολογισμό','Keine Angabe':'Καμία δήλωση','Weiblich':'Γυναίκα','Männlich':'Άνδρας','Krafttraining-Intensität':'Ένταση προπόνησης δύναμης','📳 Vibration testen':'📳 Δοκιμή δόνησης','🔊 Ton testen':'🔊 Δοκιμή ήχου','Vibration ausgelöst.':'Η δόνηση ενεργοποιήθηκε.','Vibration wird von diesem Gerät oder Browser nicht unterstützt.':'Η δόνηση δεν υποστηρίζεται από αυτή τη συσκευή ή τον browser.','Testton abgespielt.':'Ο δοκιμαστικός ήχος αναπαράχθηκε.','Ton konnte nicht abgespielt werden.':'Δεν ήταν δυνατή η αναπαραγωγή ήχου.',
    'FORGE Together':'FORGE Together','Gemeinsam dranbleiben':'Μείνετε συνεπείς μαζί','Freunde sehen nur deinen Benutzernamen und den Fortschritt angenommener Challenges.':'Οι φίλοι βλέπουν μόνο το όνομα χρήστη και την πρόοδο σε αποδεκτές προκλήσεις.','Aktive Challenges':'Ενεργές προκλήσεις','Deine Freunde':'Οι φίλοι σου','Klare Ziele, Live-Fortschritt und ein sichtbares Ergebnis.':'Καθαροί στόχοι, ζωντανή πρόοδος και ορατό αποτέλεσμα.','+ Neue Challenge':'+ Νέα πρόκληση','Schließen':'Κλείσιμο','Aktiv':'Ενεργές','Einladungen':'Προσκλήσεις','Verlauf':'Ιστορικό','Keine aktive Challenge':'Καμία ενεργή πρόκληση','Hier ist noch nichts':'Δεν υπάρχει κάτι εδώ ακόμη','Starte eine Challenge und bleibt gemeinsam dran.':'Ξεκίνα μια πρόκληση και μείνετε συνεπείς μαζί.','Dieser Bereich füllt sich automatisch.':'Αυτή η περιοχή συμπληρώνεται αυτόματα.','Neue Einladung':'Νέα πρόσκληση','Du gegen':'Εσύ εναντίον','Wartet auf Annahme':'Αναμονή αποδοχής','Live-Fortschritt':'Ζωντανή πρόοδος','TRAINING ABSCHLIESSEN':'ΟΛΟΚΛΗΡΩΣΗ ΠΡΟΠΟΝΗΣΗΣ','Für später speichern':'Αποθήκευση για αργότερα','Satz':'Σετ','⚔️ Herausfordern':'⚔️ Πρόκληση','Tausche deinen Freundescode aus, um jemanden einzuladen.':'Αντάλλαξε τον κωδικό φίλου σου για να προσκαλέσεις κάποιον.','Freund nicht gefunden.':'Ο φίλος δεν βρέθηκε.'
  };
  Object.assign(en,{
    'Rangliste':'Leaderboard','Dein Level im Vergleich mit deinen Freunden.':'Your level compared with your friends.','Level':'Level','Du':'You','Noch keine Rangliste.':'No leaderboard yet.','Dein bestes geschätztes 1RM pro Übung sowie deine besten Ausdauerwerte.':'Your best estimated 1RM per exercise plus your best endurance results.','Neuer 1RM-Rekord:':'New 1RM record:','🏆 Neuer 1RM-Rekord!':'🏆 New 1RM record!','Tennis':'Tennis','⚡ Deine Vorlagen':'⚡ Your templates','🏅 Persönliche Rekorde':'🏅 Personal records','Deine besten Werte aus gespeicherten Trainings.':'Your best results from saved workouts.','Noch keine Rekorde.':'No records yet.','Beste Laufpace':'Best running pace',
    'Vorlage':'Template','Neue Einheit':'New session','Name der Vorlage':'Template name','Vorlage speichern':'Save template','Entfernen':'Remove','Vorlage gespeichert.':'Template saved.','Vorlage entfernt.':'Template removed.','Bitte gib einen Vorlagennamen und eine Dauer ein.':'Enter a template name and duration.','Maximal 20 Vorlagen möglich.':'Up to 20 templates are allowed.',
    'Wie anstrengend war es?':'How hard was it?','Wie anstrengend war das Training?':'How hard was the workout?','Deine Einschätzung verfeinert die Kalorien-Schätzung.':'Your rating refines the calorie estimate.','1 = sehr locker · 10 = maximal':'1 = very easy · 10 = maximal',
    '📅 Wochenrückblick':'📅 Weekly recap','Nur Ergebnisse und Fortschritte eurer angenommenen Challenges.':'Only results and progress from your accepted challenges.','Laufende Challenges':'Active challenges','Diese Woche beendet':'Finished this week','Gewonnen':'Won'
  });
  Object.assign(en,{'Wähle Übung':'Choose exercise','Übung auswählen':'Choose exercise','Übung suchen':'Search exercises','Messwert auswählen':'Choose metric','Messwert suchen':'Search metrics','Keine passende Auswahl gefunden.':'No matching option found.','Trainings filtern':'Filter workouts','Alle':'All','Letzte 7 Tage':'Last 7 days','Dieser Monat':'This month','Tag wählen':'Choose day','Monat wählen':'Choose month','Filter zurücksetzen':'Reset filter','Bearbeiten':'Edit','Teilen':'Share','Kopieren':'Duplicate','Löschen':'Delete','Weitere Planaktionen':'More plan actions','Plan kopiert.':'Plan duplicated.'});
  Object.assign(el,{
    'Rangliste':'Κατάταξη','Dein Level im Vergleich mit deinen Freunden.':'Το επίπεδό σου σε σύγκριση με τους φίλους σου.','Level':'Επίπεδο','Du':'Εσύ','Noch keine Rangliste.':'Δεν υπάρχει ακόμη κατάταξη.','Dein bestes geschätztes 1RM pro Übung sowie deine besten Ausdauerwerte.':'Το καλύτερο εκτιμώμενο 1RM ανά άσκηση και οι καλύτερες επιδόσεις αντοχής σου.','Neuer 1RM-Rekord:':'Νέο ρεκόρ 1RM:','🏆 Neuer 1RM-Rekord!':'🏆 Νέο ρεκόρ 1RM!','Tennis':'Τένις','⚡ Deine Vorlagen':'⚡ Τα πρότυπά σου','🏅 Persönliche Rekorde':'🏅 Προσωπικά ρεκόρ','Deine besten Werte aus gespeicherten Trainings.':'Οι καλύτερες επιδόσεις από αποθηκευμένες προπονήσεις.','Noch keine Rekorde.':'Δεν υπάρχουν ακόμη ρεκόρ.','Beste Laufpace':'Καλύτερος ρυθμός τρεξίματος',
    'Vorlage':'Πρότυπο','Neue Einheit':'Νέα δραστηριότητα','Name der Vorlage':'Όνομα προτύπου','Vorlage speichern':'Αποθήκευση προτύπου','Entfernen':'Αφαίρεση','Vorlage gespeichert.':'Το πρότυπο αποθηκεύτηκε.','Vorlage entfernt.':'Το πρότυπο αφαιρέθηκε.','Bitte gib einen Vorlagennamen und eine Dauer ein.':'Δώσε όνομα προτύπου και διάρκεια.','Maximal 20 Vorlagen möglich.':'Επιτρέπονται έως 20 πρότυπα.',
    'Wie anstrengend war es?':'Πόσο δύσκολο ήταν;','Wie anstrengend war das Training?':'Πόσο δύσκολη ήταν η προπόνηση;','Deine Einschätzung verfeinert die Kalorien-Schätzung.':'Η αξιολόγησή σου βελτιώνει την εκτίμηση θερμίδων.','1 = sehr locker · 10 = maximal':'1 = πολύ εύκολο · 10 = μέγιστο',
    '📅 Wochenrückblick':'📅 Εβδομαδιαία ανασκόπηση','Nur Ergebnisse und Fortschritte eurer angenommenen Challenges.':'Μόνο αποτελέσματα και πρόοδος από αποδεκτές προκλήσεις.','Laufende Challenges':'Ενεργές προκλήσεις','Diese Woche beendet':'Ολοκληρώθηκαν αυτή την εβδομάδα','Gewonnen':'Νίκες'
  });
  Object.assign(el,{'Wähle Übung':'Επιλογή άσκησης','Übung auswählen':'Επιλογή άσκησης','Übung suchen':'Αναζήτηση άσκησης','Messwert auswählen':'Επιλογή μέτρησης','Messwert suchen':'Αναζήτηση μέτρησης','Keine passende Auswahl gefunden.':'Δεν βρέθηκε επιλογή.','Trainings filtern':'Φίλτρο προπονήσεων','Alle':'Όλα','Letzte 7 Tage':'Τελευταίες 7 ημέρες','Dieser Monat':'Αυτός ο μήνας','Tag wählen':'Επιλογή ημέρας','Monat wählen':'Επιλογή μήνα','Filter zurücksetzen':'Επαναφορά φίλτρου','Bearbeiten':'Επεξεργασία','Teilen':'Κοινοποίηση','Kopieren':'Αντιγραφή','Löschen':'Διαγραφή','Weitere Planaktionen':'Περισσότερες ενέργειες','Plan kopiert.':'Το πλάνο αντιγράφηκε.'});
  Object.assign(en,{
    'Übung':'Exercise','Ziel:':'Target:','Zeit übernommen. Satz kann abgeschlossen werden.':'Time added. You can now finish the set.','Bitte Ausführung eintragen':'Enter the result first','Nichts zum Rückgängig machen':'Nothing to undo','Training fortgesetzt.':'Workout resumed.','Training gelöscht.':'Workout deleted.',
    'Möchtest du dieses Training wirklich löschen? Die XP bleiben erhalten; Statistiken und Rekorde werden aus den verbleibenden Trainings neu berechnet.':'Delete this workout? XP will remain; statistics and records will be recalculated from the remaining workouts.','🗑️ Dieses Training löschen':'🗑️ Delete this workout','DIESEN PLAN AUSWÄHLEN':'CHOOSE THIS PLAN','Dieser Plan ist leider ungültig.':'This plan is invalid.','Plan aktiviert!':'Plan activated!','Plan erfolgreich aktualisiert! 💾':'Plan updated successfully! 💾','Plan gelöscht 🗑️':'Plan deleted 🗑️','KI Plan erfolgreich importiert! 🎉':'AI plan imported successfully! 🎉','Körperdaten gespeichert! ⚖️':'Body data saved! ⚖️','Bitte mindestens einen Wert eintragen.':'Enter at least one value.'
  });
  Object.assign(el,{
    'Übung':'Άσκηση','Ziel:':'Στόχος:','Zeit übernommen. Satz kann abgeschlossen werden.':'Ο χρόνος καταχωρίστηκε. Μπορείς να ολοκληρώσεις το σετ.','Bitte Ausführung eintragen':'Καταχώρισε πρώτα το αποτέλεσμα','Nichts zum Rückgängig machen':'Δεν υπάρχει κάτι για αναίρεση','Training fortgesetzt.':'Η προπόνηση συνεχίστηκε.','Training gelöscht.':'Η προπόνηση διαγράφηκε.',
    'Möchtest du dieses Training wirklich löschen? Die XP bleiben erhalten; Statistiken und Rekorde werden aus den verbleibenden Trainings neu berechnet.':'Να διαγραφεί αυτή η προπόνηση; Τα XP παραμένουν, ενώ τα στατιστικά και τα ρεκόρ θα υπολογιστούν ξανά.','🗑️ Dieses Training löschen':'🗑️ Διαγραφή προπόνησης','DIESEN PLAN AUSWÄHLEN':'ΕΠΙΛΟΓΗ ΑΥΤΟΥ ΤΟΥ ΠΛΑΝΟΥ','Dieser Plan ist leider ungültig.':'Το πλάνο δεν είναι έγκυρο.','Plan aktiviert!':'Το πλάνο ενεργοποιήθηκε!','Plan erfolgreich aktualisiert! 💾':'Το πλάνο ενημερώθηκε! 💾','Plan gelöscht 🗑️':'Το πλάνο διαγράφηκε 🗑️','KI Plan erfolgreich importiert! 🎉':'Το πλάνο AI εισήχθη επιτυχώς! 🎉','Körperdaten gespeichert! ⚖️':'Τα στοιχεία σώματος αποθηκεύτηκαν! ⚖️','Bitte mindestens einen Wert eintragen.':'Καταχώρισε τουλάχιστον μία τιμή.'
  });
  Object.assign(en,{
    '⚙️ Einstellungen':'⚙️ Settings','Nicht gespeichert':'Not saved','🔎 Einstellungen durchsuchen':'🔎 Search settings','z. B. Vibration, Pause oder Gewicht':'e.g. vibration, rest or weight','Einstellungsbereiche':'Settings sections','Allgemein':'General','Progression':'Progression','Signale':'Alerts','Daten & Info':'Data & info','Tastenkürzel & Steigerung':'Shortcuts & progression','Taste für Minimum':'Minimum key','Taste für Maximum':'Maximum key','Max. Gewichtssteigerung (kg)':'Max. weight increase (kg)','Max. Wiederholungssteigerung':'Max. rep increase','Max. Zeitsteigerung (Sek.)':'Max. time increase (seconds)','Vibrationsmuster':'Vibration pattern','Kurz':'Short','Doppelt':'Double','Kräftig':'Strong','Ton als Ersatz verwenden':'Use sound as fallback','Spielt einen Ton, wenn der Browser keine Vibration auslösen kann.':'Plays a sound when the browser cannot trigger vibration.','Visueller Pausenhinweis':'Visual rest alert','Zeigt bei Pausenende einen gut sichtbaren Hinweis auf dem Bildschirm.':'Shows a prominent on-screen alert when the rest ends.','Geräte-Diagnose':'Device diagnostics','Installierter App-Modus':'Installed app mode','Verfügbar':'Available','Nicht verfügbar':'Unavailable','Aktiv':'Active','Im Browser geöffnet':'Opened in browser','Sicherung & Daten':'Backup & data','Installierte Version':'Installed version','Updateinfos ansehen':'View update info','Alle Änderungen gespeichert':'All changes saved','Änderungen noch nicht gespeichert':'Changes not saved','Pause beendet':'Rest finished','Bereit für den nächsten Satz':'Ready for the next set','Vibrationssignal wurde an das Gerät gesendet.':'Vibration signal sent to the device.','Gewicht':'Weight','Wiederholungen pro Seite':'Repetitions per side','Zeit / Ergebnis':'Time / result','Wiederholungen / Info':'Repetitions / info'
  });
  Object.assign(el,{
    '⚙️ Einstellungen':'⚙️ Ρυθμίσεις','Nicht gespeichert':'Δεν αποθηκεύτηκε','🔎 Einstellungen durchsuchen':'🔎 Αναζήτηση ρυθμίσεων','Einstellungsbereiche':'Ενότητες ρυθμίσεων','Allgemein':'Γενικά','Progression':'Πρόοδος','Signale':'Ειδοποιήσεις','Daten & Info':'Δεδομένα & πληροφορίες','Tastenkürzel & Steigerung':'Συντομεύσεις & πρόοδος','Taste für Minimum':'Πλήκτρο ελάχιστου','Taste für Maximum':'Πλήκτρο μέγιστου','Vibrationsmuster':'Μοτίβο δόνησης','Kurz':'Σύντομο','Doppelt':'Διπλό','Kräftig':'Ισχυρό','Ton als Ersatz verwenden':'Ήχος ως εφεδρεία','Visueller Pausenhinweis':'Οπτική ειδοποίηση διαλείμματος','Geräte-Diagnose':'Διάγνωση συσκευής','Installierter App-Modus':'Εγκατεστημένη εφαρμογή','Verfügbar':'Διαθέσιμο','Nicht verfügbar':'Μη διαθέσιμο','Aktiv':'Ενεργό','Im Browser geöffnet':'Άνοιγμα στον browser','Sicherung & Daten':'Αντίγραφο & δεδομένα','Installierte Version':'Εγκατεστημένη έκδοση','Updateinfos ansehen':'Προβολή ενημέρωσης','Alle Änderungen gespeichert':'Όλες οι αλλαγές αποθηκεύτηκαν','Änderungen noch nicht gespeichert':'Οι αλλαγές δεν αποθηκεύτηκαν','Pause beendet':'Το διάλειμμα τελείωσε','Bereit für den nächsten Satz':'Έτοιμος για το επόμενο σετ','Vibrationssignal wurde an das Gerät gesendet.':'Το σήμα δόνησης στάλθηκε στη συσκευή.','Gewicht':'Βάρος','Wiederholungen pro Seite':'Επαναλήψεις ανά πλευρά','Zeit / Ergebnis':'Χρόνος / αποτέλεσμα','Wiederholungen / Info':'Επαναλήψεις / πληροφορίες'
  });
  let language = languages.includes(data?.settings?.language) ? data.settings.language : 'de';
  Object.assign(en,{
    'Schön, dass du da bist.':'Good to see you.','Guten Morgen.':'Good morning.','Zeit, durchzuatmen.':'Time to take a breath.',
    'Dein Training. In deinem Tempo.':'Your training. At your pace.','Ein Moment für dich':'A moment for yourself',
    'Kleine Schritte. Dein Fortschritt.':'Small steps. Your progress.','Heute darf es ruhiger sein.':'Take it easy today.',
    'Heute ist Zeit zum Erholen. Du entscheidest, was dir guttut.':'Time to recover. Choose what feels good for you.',
    'Deine Woche':'Your week','Jede Einheit zählt. Auch in deinem Tempo.':'Every session counts. At your own pace.',
    'Dein Wochenziel ist geschafft. Schön, dass du dir Zeit genommen hast.':'Weekly goal reached. Glad you made time for yourself.',
    'Auch Pausen bringen dich weiter.':'Rest helps you move forward, too.','Durchatmen, erholen, wieder loslegen. Dein Plan lässt dir Raum dafür.':'Breathe, recover, start again. Your plan makes room for it.',
    'Meine Woche ansehen':'View my week',"Zusammen geht's leichter.":'Better together.',
    'Teile kleine Erfolge und bleibt gemeinsam dran.':'Share small wins and keep going together.','Zu deinen Freunden':'See your friends','Plan ansehen':'View plan',
    'Deine Trainingswoche':'Your training week','Training gespeichert':'Workout saved','Pausentag':'Rest day','Training geplant':'Workout planned',
    'Illustration: entspanntes Training mit einer Kurzhantel':'Illustration: relaxed dumbbell training','Illustration: eine ruhige Pause zum Durchatmen':'Illustration: a quiet moment to breathe'
  });
  Object.assign(el,{
    'Schön, dass du da bist.':'Χαιρόμαστε που είσαι εδώ.','Guten Morgen.':'Καλημέρα.','Zeit, durchzuatmen.':'Ώρα για μια ανάσα.',
    'Dein Training. In deinem Tempo.':'Η προπόνησή σου. Στον ρυθμό σου.','Ein Moment für dich':'Μια στιγμή για σένα',
    'Kleine Schritte. Dein Fortschritt.':'Μικρά βήματα. Η πρόοδός σου.','Heute darf es ruhiger sein.':'Σήμερα μπορείς να χαλαρώσεις.',
    'Heute ist Zeit zum Erholen. Du entscheidest, was dir guttut.':'Ώρα για ξεκούραση. Εσύ αποφασίζεις τι σου κάνει καλό.',
    'Deine Woche':'Η εβδομάδα σου','Jede Einheit zählt. Auch in deinem Tempo.':'Κάθε προπόνηση μετράει. Στον δικό σου ρυθμό.',
    'Dein Wochenziel ist geschafft. Schön, dass du dir Zeit genommen hast.':'Πέτυχες τον εβδομαδιαίο στόχο. Μπράβο που αφιέρωσες χρόνο στον εαυτό σου.',
    'Auch Pausen bringen dich weiter.':'Και η ξεκούραση σε βοηθά να προχωράς.','Durchatmen, erholen, wieder loslegen. Dein Plan lässt dir Raum dafür.':'Πάρε ανάσα, ξεκουράσου, ξεκίνα ξανά. Το πλάνο σου αφήνει χώρο γι’ αυτό.',
    'Meine Woche ansehen':'Δες την εβδομάδα μου',"Zusammen geht's leichter.":'Μαζί είναι πιο εύκολο.',
    'Teile kleine Erfolge und bleibt gemeinsam dran.':'Μοιραστείτε μικρές επιτυχίες και συνεχίστε μαζί.','Zu deinen Freunden':'Δες τους φίλους σου','Plan ansehen':'Δες το πλάνο',
    'Deine Trainingswoche':'Η εβδομάδα προπόνησής σου','Training gespeichert':'Η προπόνηση αποθηκεύτηκε','Pausentag':'Ημέρα ξεκούρασης','Training geplant':'Προγραμματισμένη προπόνηση',
    'Illustration: entspanntes Training mit einer Kurzhantel':'Εικονογράφηση: χαλαρή προπόνηση με αλτήρα','Illustration: eine ruhige Pause zum Durchatmen':'Εικονογράφηση: μια ήρεμη στιγμή ξεκούρασης'
  });
  Object.assign(en,{
    'Heute':'Today','Meine Woche':'My week','Fortschritt':'Progress','Erfolge':'Achievements',
    'FORGE Startseite':'FORGE home','Hauptnavigation':'Main navigation','Dein Training.':'Your training.','In deinem Tempo.':'At your pace.',
    'Einstellungen':'Settings','Training starten':'Start workout','Freie Aktivität':'Free activity',
    'Bewegung, die dir guttut. Für mehr Kraft, Energie und Wohlbefinden in deinem Alltag.':'Movement that feels good. For more strength, energy and wellbeing in everyday life.',
    'Zeit für dich. Auch ein ruhiger Tag darf Teil deines Plans sein.':'Time for yourself. A quiet day can be part of your plan, too.',
    'Entspannt nach dem Training im warmen Abendlicht':'Relaxing after exercise in warm evening light',
    'Deine Aktivität':'Your activity','Deine Trainingsminuten in dieser Woche.':'Your training minutes this week.',
    'Deine erste gespeicherte Einheit erscheint hier.':'Your first saved session will appear here.',
    'Trainingsminuten von Montag bis Sonntag':'Training minutes from Monday to Sunday',
    'Zeit zum Durchatmen':'Time to take a breath','Pausen im Plan':'Rest days in your plan','Gemeinsam dranbleiben':'Keep going together'
  });
  Object.assign(el,{
    'Heute':'Σήμερα','Meine Woche':'Η εβδομάδα μου','Fortschritt':'Πρόοδος','Erfolge':'Επιτεύγματα',
    'FORGE Startseite':'Αρχική σελίδα FORGE','Hauptnavigation':'Κύρια πλοήγηση','Dein Training.':'Η προπόνησή σου.','In deinem Tempo.':'Στον ρυθμό σου.',
    'Einstellungen':'Ρυθμίσεις','Training starten':'Έναρξη προπόνησης','Freie Aktivität':'Ελεύθερη δραστηριότητα',
    'Bewegung, die dir guttut. Für mehr Kraft, Energie und Wohlbefinden in deinem Alltag.':'Κίνηση που σου κάνει καλό. Για περισσότερη δύναμη, ενέργεια και ευεξία στην καθημερινότητά σου.',
    'Zeit für dich. Auch ein ruhiger Tag darf Teil deines Plans sein.':'Χρόνος για σένα. Και μια ήρεμη μέρα μπορεί να είναι μέρος του πλάνου σου.',
    'Entspannt nach dem Training im warmen Abendlicht':'Χαλάρωση μετά την άσκηση στο ζεστό απογευματινό φως',
    'Deine Aktivität':'Η δραστηριότητά σου','Deine Trainingsminuten in dieser Woche.':'Τα λεπτά προπόνησής σου αυτή την εβδομάδα.',
    'Deine erste gespeicherte Einheit erscheint hier.':'Η πρώτη αποθηκευμένη προπόνησή σου θα εμφανιστεί εδώ.',
    'Trainingsminuten von Montag bis Sonntag':'Λεπτά προπόνησης από Δευτέρα έως Κυριακή',
    'Zeit zum Durchatmen':'Ώρα για μια ανάσα','Pausen im Plan':'Ημέρες ξεκούρασης στο πλάνο','Gemeinsam dranbleiben':'Συνεχίζουμε μαζί'
  });
  Object.assign(en,{
  "Gemeinsam dranbleiben": "Keep going together",
  "Mit Menschen, die dich motivieren.": "With people who encourage you.",
  "Freunde hinzufügen, kleine Erfolge teilen und gemeinsam etwas vorhaben.": "Add friends, share small achievements and make plans together.",
  "Freundevergleich ansehen": "See friends comparison",
  "Eine persönliche Einladung teilen": "Share a personal invitation",
  "Freundescode einfügen": "Enter a friend code",
  "Einladung senden": "Send invitation",
  "Ein Plan, der in deinen Alltag passt.": "A plan that fits your life.",
  "Öffne einen Tag, schau dir deine Einheit an und starte, wenn es für dich passt.": "Open a day, preview your session and start when you are ready.",
  "Deine Pläne": "Your plans",
  "Dein Training beginnt mit einer Idee.": "Your training starts with an idea.",
  "Gestalte deine Woche selbst oder entdecke einen Plan aus der Community.": "Shape your own week or discover a community plan.",
  "Dein Fortschritt": "Your progress",
  "Schau, was du dir schon ermöglicht hast.": "See how far you have come.",
  "Einheiten, Bewegung und kleine Erfolge – auf deinem eigenen Weg.": "Sessions, movement and small achievements on your own journey.",
  "Deine Übungen": "Your exercises",
  "Weitere Messwerte": "Other measurements",
  "Einheiten diese Woche": "Sessions this week",
  "Minuten diese Woche": "Minutes this week",
  "Gespeicherte Einheiten": "Saved sessions",
  "Deine Erfolge": "Your achievements",
  "Kleine Schritte dürfen sichtbar werden.": "Small steps deserve to be seen.",
  "Du musst niemanden einholen. Hier zählt, was du selbst schon geschafft hast.": "Follow your own pace. Here you can see what you have achieved.",
  "Alle Erfolge": "All achievements",
  "Schon geschafft": "Already achieved",
  "Noch unterwegs": "Still ahead",
  "Ein Satz nach dem anderen. In deinem Tempo.": "One set at a time. At your pace.",
  "Bereit für die erste Übung": "Ready for the first exercise",
  "Tipps und deine Notiz": "Tips and your note",
  "Satz speichern & Pause": "Save set & rest",
  "Diesen Satz auslassen": "Skip this set",
  "Bereit für den nächsten Satz": "Ready for the next set",
  "Training verwalten": "Manage session",
  "Training beenden & speichern": "Finish & save session",
  "Später weitermachen": "Continue later",
  "Schön, dass du dir Zeit genommen hast.": "Glad you made time for yourself.",
  "So kannst du deine Einheit später besser einordnen.": "This helps you reflect on your session later.",
  "Deine Einheit im Detail": "Your session in detail",
  "Zurück zu deinem Tag": "Back to your day",
  "Plane deine Woche so, dass sie zu deinem Alltag passt. Pausentage dürfen dazugehören.": "Plan a week that fits your life. Include rest days too.",
  "Name deines Plans": "Your plan name",
  "Entfernte Übung zurückholen": "Restore removed exercise",
  "Plan speichern": "Save plan",
  "Was hat dir heute gutgetan? Wähle eine Aktivität und halte deine Zeit fest.": "What felt good today? Choose an activity and record your time.",
  "Zusätzliche Schätzwerte": "Additional estimates",
  "Als Vorlage merken": "Keep as a template",
  "Aktivität speichern": "Save activity",
  "Raum für deinen neuen Plan.": "Room for your new plan.",
  "Gib ihm einen Namen. Danach gestaltest du deine Woche Tag für Tag.": "Give it a name, then shape your week day by day.",
  "Woche gestalten": "Shape your week",
  "Dein Training wartet auf dich.": "Your session will be here.",
  "Du kannst hier weitermachen oder deinen Stand für später speichern.": "Continue here or save your place for later.",
  "Hier weitermachen": "Continue here",
  "Speichern & weiter": "Save & continue",
  "Zeit zum Erholen": "Time to rest",
  "Ein freier Tag gehört zu deinem Plan. Du entscheidest, was dir guttut.": "A free day is part of your plan. Choose what feels right for you.",
  "Einheit ansehen": "Preview session",
  "Übernehmen": "Use values",
  "Wdh.": "reps",
  "Satz abschließen": "Complete set",
  "Bitte eine gültige Distanz von 0 bis 10.000 km eingeben.": "Enter a distance from 0 to 10,000 km.",
  "Bitte eine ganze Zahl für die Wiederholungen eingeben.": "Enter a whole number for repetitions.",
  "Die Pause muss zwischen 1 und 3600 Sekunden liegen.": "Rest must be between 1 and 3,600 seconds.",
  "Worum geht es an diesem Tag?": "What is this day about?",
  "Tagesfarbe anpassen": "Adjust day colour",
  "Farbe des Tages": "Day colour",
  "Kraft": "Strength",
  "Ausdauer": "Endurance",
  "Leicht": "Light",
  "Erholung": "Recovery",
  "Noch Raum für Bewegung.": "Room for movement.",
  "Füge eine Übung hinzu oder lass diesen Tag als Pause frei.": "Add an exercise or keep this as a rest day.",
  "Nach oben": "Move up",
  "Nach unten": "Move down",
  "Name der Übung": "Exercise name",
  "Wiederholungen oder Zeit": "Repetitions or time",
  "Persönliche Notiz": "Personal note",
  "Was hilft dir bei der Ausführung?": "What helps you perform this exercise?",
  "Übung entfernen": "Remove exercise",
  "Dein Plan ist gespeichert.": "Your plan is saved.",
  "Deine Änderungen sind noch nicht gespeichert. Entwurf schließen?": "Your changes are not saved yet. Close this draft?",
  "Wir beginnen mit deinem Aufwärmen.": "We will begin with your warm-up.",
  "Starte ruhig und nimm dir Zeit für die Ausführung.": "Start gently and take your time with each movement.",
  "Gib deinem Plan einen Namen mit höchstens 80 Zeichen.": "Give your plan a name of up to 80 characters.",
  "Jede gespeicherte Einheit ist ein Teil deines Weges.": "Every saved session is part of your journey.",
  "Dein Weg beginnt mit einer Einheit. Hier wird dein Fortschritt sichtbar.": "Your journey starts with one session. Your progress will appear here.",
  "Komm erst einmal in Bewegung.": "Ease into movement.",
  "Durchatmen. Der nächste Satz wartet auf dich.": "Take a breath. Your next set will be here.",
  "Für heute ist Schluss.": "That is it for today.",
  "kcal geschätzt": "estimated kcal",
  "Noch keine Einheit gespeichert.": "No session saved yet.",
  "Deine Einheit ist gespeichert. Jetzt ist Zeit zum Durchatmen.": "Your session is saved. Now take a breath.",
  "Es wurden keine Sätze erfasst. Du kannst später wieder loslegen.": "No sets were recorded. You can start again later.",
  "Nach deiner ersten gespeicherten Übung mit Gewicht siehst du hier deinen Verlauf.": "Your progress will appear after your first saved exercise with weights.",
  "Für diesen Messwert gibt es noch keinen Eintrag. Du kannst ihn freiwillig ergänzen.": "There is no entry for this measurement yet. Adding one is optional.",
  "Hier ist noch Platz für deinen nächsten kleinen Erfolg.": "There is room here for your next small achievement.",
  "Los geht's": "Let’s begin"
});
  Object.assign(el,{
  "Gemeinsam dranbleiben": "Συνεχίζουμε μαζί",
  "Mit Menschen, die dich motivieren.": "Με ανθρώπους που σε ενθαρρύνουν.",
  "Freunde hinzufügen, kleine Erfolge teilen und gemeinsam etwas vorhaben.": "Πρόσθεσε φίλους, μοιράσου μικρές επιτυχίες και κάντε σχέδια μαζί.",
  "Freundevergleich ansehen": "Δες τη σύγκριση με φίλους",
  "Eine persönliche Einladung teilen": "Μοιράσου μια προσωπική πρόσκληση",
  "Freundescode einfügen": "Βάλε κωδικό φίλου",
  "Einladung senden": "Στείλε πρόσκληση",
  "Ein Plan, der in deinen Alltag passt.": "Ένα πλάνο που ταιριάζει στην καθημερινότητά σου.",
  "Öffne einen Tag, schau dir deine Einheit an und starte, wenn es für dich passt.": "Άνοιξε μια μέρα, δες την προπόνησή σου και ξεκίνα όταν είσαι έτοιμος.",
  "Deine Pläne": "Τα πλάνα σου",
  "Dein Training beginnt mit einer Idee.": "Η προπόνησή σου ξεκινά με μια ιδέα.",
  "Gestalte deine Woche selbst oder entdecke einen Plan aus der Community.": "Οργάνωσε την εβδομάδα σου ή ανακάλυψε ένα πλάνο της κοινότητας.",
  "Dein Fortschritt": "Η πρόοδός σου",
  "Schau, was du dir schon ermöglicht hast.": "Δες όσα έχεις ήδη καταφέρει.",
  "Einheiten, Bewegung und kleine Erfolge – auf deinem eigenen Weg.": "Προπονήσεις, κίνηση και μικρές επιτυχίες στη δική σου διαδρομή.",
  "Deine Übungen": "Οι ασκήσεις σου",
  "Weitere Messwerte": "Άλλες μετρήσεις",
  "Einheiten diese Woche": "Προπονήσεις αυτή την εβδομάδα",
  "Minuten diese Woche": "Λεπτά αυτή την εβδομάδα",
  "Gespeicherte Einheiten": "Αποθηκευμένες προπονήσεις",
  "Deine Erfolge": "Οι επιτυχίες σου",
  "Kleine Schritte dürfen sichtbar werden.": "Τα μικρά βήματα αξίζει να φαίνονται.",
  "Du musst niemanden einholen. Hier zählt, was du selbst schon geschafft hast.": "Ακολούθησε τον δικό σου ρυθμό. Εδώ βλέπεις όσα έχεις καταφέρει.",
  "Alle Erfolge": "Όλες οι επιτυχίες",
  "Schon geschafft": "Ήδη ολοκληρωμένα",
  "Noch unterwegs": "Στη διαδρομή",
  "Ein Satz nach dem anderen. In deinem Tempo.": "Ένα σετ τη φορά. Στον ρυθμό σου.",
  "Bereit für die erste Übung": "Έτοιμος για την πρώτη άσκηση",
  "Tipps und deine Notiz": "Συμβουλές και η σημείωσή σου",
  "Satz speichern & Pause": "Αποθήκευση σετ και διάλειμμα",
  "Diesen Satz auslassen": "Παράλειψη αυτού του σετ",
  "Bereit für den nächsten Satz": "Έτοιμος για το επόμενο σετ",
  "Training verwalten": "Διαχείριση προπόνησης",
  "Training beenden & speichern": "Ολοκλήρωση και αποθήκευση προπόνησης",
  "Später weitermachen": "Συνέχεια αργότερα",
  "Schön, dass du dir Zeit genommen hast.": "Ωραία που αφιέρωσες χρόνο στον εαυτό σου.",
  "So kannst du deine Einheit später besser einordnen.": "Έτσι μπορείς να αξιολογήσεις την προπόνησή σου αργότερα.",
  "Deine Einheit im Detail": "Η προπόνησή σου αναλυτικά",
  "Zurück zu deinem Tag": "Πίσω στη μέρα σου",
  "Plane deine Woche so, dass sie zu deinem Alltag passt. Pausentage dürfen dazugehören.": "Οργάνωσε μια εβδομάδα που ταιριάζει στη ζωή σου. Χώρεσε και μέρες ξεκούρασης.",
  "Name deines Plans": "Όνομα πλάνου",
  "Entfernte Übung zurückholen": "Επαναφορά άσκησης",
  "Plan speichern": "Αποθήκευση πλάνου",
  "Was hat dir heute gutgetan? Wähle eine Aktivität und halte deine Zeit fest.": "Τι σου έκανε καλό σήμερα; Διάλεξε δραστηριότητα και σημείωσε τον χρόνο σου.",
  "Zusätzliche Schätzwerte": "Πρόσθετες εκτιμήσεις",
  "Als Vorlage merken": "Αποθήκευση ως πρότυπο",
  "Aktivität speichern": "Αποθήκευση δραστηριότητας",
  "Raum für deinen neuen Plan.": "Χώρος για το νέο σου πλάνο.",
  "Gib ihm einen Namen. Danach gestaltest du deine Woche Tag für Tag.": "Δώσε του ένα όνομα και οργάνωσε την εβδομάδα σου μέρα με τη μέρα.",
  "Woche gestalten": "Οργάνωσε την εβδομάδα",
  "Dein Training wartet auf dich.": "Η προπόνησή σου σε περιμένει.",
  "Du kannst hier weitermachen oder deinen Stand für später speichern.": "Συνέχισε εδώ ή αποθήκευσε την πρόοδό σου για αργότερα.",
  "Hier weitermachen": "Συνέχεια εδώ",
  "Speichern & weiter": "Αποθήκευση και συνέχεια",
  "Zeit zum Erholen": "Ώρα για ξεκούραση",
  "Ein freier Tag gehört zu deinem Plan. Du entscheidest, was dir guttut.": "Μια ελεύθερη μέρα είναι μέρος του πλάνου σου. Διάλεξε αυτό που σου κάνει καλό.",
  "Einheit ansehen": "Προεπισκόπηση προπόνησης",
  "Übernehmen": "Χρήση τιμών",
  "Wdh.": "επαν.",
  "Satz abschließen": "Ολοκλήρωση σετ",
  "Bitte eine gültige Distanz von 0 bis 10.000 km eingeben.": "Εισαγάγετε απόσταση από 0 έως 10.000 χλμ.",
  "Bitte eine ganze Zahl für die Wiederholungen eingeben.": "Πληκτρολόγησε έναν ακέραιο αριθμό επαναλήψεων.",
  "Die Pause muss zwischen 1 und 3600 Sekunden liegen.": "Το διάλειμμα πρέπει να διαρκεί από 1 έως 3600 δευτερόλεπτα.",
  "Worum geht es an diesem Tag?": "Τι περιλαμβάνει αυτή η μέρα;",
  "Tagesfarbe anpassen": "Αλλαγή χρώματος ημέρας",
  "Farbe des Tages": "Χρώμα ημέρας",
  "Kraft": "Δύναμη",
  "Ausdauer": "Αντοχή",
  "Leicht": "Ελαφριά",
  "Erholung": "Ξεκούραση",
  "Noch Raum für Bewegung.": "Χώρος για κίνηση.",
  "Füge eine Übung hinzu oder lass diesen Tag als Pause frei.": "Πρόσθεσε μια άσκηση ή κράτησε αυτή τη μέρα για ξεκούραση.",
  "Nach oben": "Προς τα πάνω",
  "Nach unten": "Προς τα κάτω",
  "Name der Übung": "Όνομα άσκησης",
  "Wiederholungen oder Zeit": "Επαναλήψεις ή χρόνος",
  "Persönliche Notiz": "Προσωπική σημείωση",
  "Was hilft dir bei der Ausführung?": "Τι σε βοηθά να εκτελέσεις την άσκηση;",
  "Übung entfernen": "Αφαίρεση άσκησης",
  "Dein Plan ist gespeichert.": "Το πλάνο σου αποθηκεύτηκε.",
  "Deine Änderungen sind noch nicht gespeichert. Entwurf schließen?": "Οι αλλαγές σου δεν αποθηκεύτηκαν ακόμα. Κλείσιμο πρόχειρου;",
  "Wir beginnen mit deinem Aufwärmen.": "Ξεκινάμε με την προθέρμανσή σου.",
  "Starte ruhig und nimm dir Zeit für die Ausführung.": "Ξεκίνα ήρεμα και πάρε χρόνο για κάθε κίνηση.",
  "Gib deinem Plan einen Namen mit höchstens 80 Zeichen.": "Δώσε στο πλάνο σου όνομα έως 80 χαρακτήρες.",
  "Jede gespeicherte Einheit ist ein Teil deines Weges.": "Κάθε αποθηκευμένη προπόνηση είναι μέρος της διαδρομής σου.",
  "Dein Weg beginnt mit einer Einheit. Hier wird dein Fortschritt sichtbar.": "Η διαδρομή σου ξεκινά με μία προπόνηση. Εδώ θα φαίνεται η πρόοδός σου.",
  "Komm erst einmal in Bewegung.": "Μπες ήρεμα στην κίνηση.",
  "Durchatmen. Der nächste Satz wartet auf dich.": "Πάρε μια ανάσα. Το επόμενο σετ σε περιμένει.",
  "Für heute ist Schluss.": "Τέλος για σήμερα.",
  "kcal geschätzt": "εκτιμώμενες kcal",
  "Noch keine Einheit gespeichert.": "Δεν έχει αποθηκευτεί προπόνηση ακόμα.",
  "Deine Einheit ist gespeichert. Jetzt ist Zeit zum Durchatmen.": "Η προπόνησή σου αποθηκεύτηκε. Ώρα για μια ανάσα.",
  "Es wurden keine Sätze erfasst. Du kannst später wieder loslegen.": "Δεν καταγράφηκαν σετ. Μπορείς να ξεκινήσεις ξανά αργότερα.",
  "Nach deiner ersten gespeicherten Übung mit Gewicht siehst du hier deinen Verlauf.": "Η εξέλιξή σου θα φανεί μετά την πρώτη αποθηκευμένη άσκηση με βάρη.",
  "Für diesen Messwert gibt es noch keinen Eintrag. Du kannst ihn freiwillig ergänzen.": "Δεν υπάρχει καταχώριση για αυτή τη μέτρηση ακόμα. Η προσθήκη είναι προαιρετική.",
  "Hier ist noch Platz für deinen nächsten kleinen Erfolg.": "Εδώ υπάρχει χώρος για την επόμενη μικρή σου επιτυχία.",
  "Los geht's": "Ας ξεκινήσουμε"
});
  Object.assign(en,{'Fortschrittsbereiche':'Progress views','Erfolge filtern':'Filter achievements'});
  Object.assign(el,{'Fortschrittsbereiche':'Προβολές προόδου','Erfolge filtern':'Φίλτρο επιτυχιών'});
  const originals = new WeakMap();
  const attributeOriginals = new WeakMap();
  let observer;

  for(const [de,english,greek] of [
    ['Communitypläne','Community plans','Πλάνα κοινότητας'],
    ['Communitypläne durchsuchen und als eigenen Plan übernehmen.','Browse community plans and save your own copy.','Περιηγήσου στα πλάνα της κοινότητας και αποθήκευσε το δικό σου αντίγραφο.'],
    ['Körperdaten','Body measurements','Στοιχεία σώματος'],
    ['Pausen','Rest periods','Διαλείμματα'],
    ['Zwischen Sätzen (Sekunden)','Between sets (seconds)','Μεταξύ σετ (δευτερόλεπτα)'],
    ['Zwischen Übungen (Sekunden)','Between exercises (seconds)','Μεταξύ ασκήσεων (δευτερόλεπτα)'],
    ['Trainingshistorie','Workout history','Ιστορικό προπονήσεων'],
    ['Trainingsmenü','Workout menu','Μενού προπόνησης'],
    ['Letzten Satz rückgängig machen','Undo last set','Αναίρεση τελευταίου σετ'],
    ['Übungsinfo','Exercise guide','Οδηγίες άσκησης'],
    ['Private Trainingsnotiz','Private workout note','Προσωπική σημείωση προπόνησης'],
    ['Vollbildmodus','Full screen','Πλήρης οθόνη'],['Vollbild beenden','Exit full screen','Έξοδος από πλήρη οθόνη'],
    ['Später auf der Startseite fortsetzen','Resume later from Home','Συνέχισε αργότερα από την αρχική σελίδα'],
    ['Pausieren','Pause','Παύση'],['Beenden','End workout','Τερματισμός'],
    ['Training beenden?','End workout?','Τέλος προπόνησης;'],
    ['Verwerfen','Discard','Απόρριψη'],['Menü schließen','Close menu','Κλείσιμο μενού'],
    ['Timer starten','Start timer','Έναρξη χρονόμετρου'],['Timer pausieren','Pause timer','Παύση χρονόμετρου'],
    ['erhöhen','increase','αύξηση'],['verringern','decrease','μείωση'],
    ['Ausführungsvideo abspielen','Play demonstration','Αναπαραγωγή επίδειξης'],
    ['Ausführungsvideo pausieren','Pause demonstration','Παύση επίδειξης'],
    ['Videoposition','Video position','Θέση βίντεο'],
    ['Zum Sortieren den Griff halten und ziehen oder mit den Pfeiltasten verschieben.','Drag the handle or use the arrow keys to reorder.','Σύρε τη λαβή ή χρησιμοποίησε τα βέλη για αλλαγή σειράς.'],
    ['Einführung erneut ansehen','Replay introduction','Προβολή εισαγωγής ξανά'],
    ['Überspringen','Skip','Παράλειψη'],['Weiter','Next','Επόμενο'],['Zurück','Back','Πίσω'],
    ['Los geht’s','Get started','Ξεκινάμε'],['Übernehmen','Apply','Εφαρμογή'],
    ['Unter „Heute“ siehst du dein nächstes Training. Tippe auf eine Übung, um die Bewegung Schritt für Schritt anzusehen.','Find your next workout under Today. Tap an exercise to see each step.','Στο «Σήμερα» θα βρεις την επόμενη προπόνηση. Πάτησε μια άσκηση για να δεις τα βήματά της.'],
    ['Ein Satz nach dem anderen','One set at a time','Ένα σετ τη φορά'],
    ['Öffne die Vorschau und starte dein Training. Trage Gewicht und Wiederholungen ein. Nach jedem Satz startet die Pause.','Preview your session and start training. Log the weight and reps. A rest timer starts between sets.','Άνοιξε την προεπισκόπηση και ξεκίνα την προπόνηση. Καταχώρισε βάρος και επαναλήψεις. Το χρονόμετρο ξεκούρασης ξεκινά ανάμεσα στα σετ.'],
    ['Dein Wochenziel','Your weekly goal','Ο εβδομαδιαίος στόχος σου'],
    ['Wie viele Einheiten möchtest du pro Woche einplanen? Dein Verlauf zeigt die Gesamtbilanz. Dein Level findest du unter „Erfolge“.','How many sessions would you like to plan each week? Find your totals in History and your level in Achievements.','Πόσες προπονήσεις θέλεις κάθε εβδομάδα; Δες τα σύνολα στο ιστορικό και το επίπεδό σου στα επιτεύγματα.'],
    ['Eine Einheit weniger','One fewer session','Μία προπόνηση λιγότερη'],['Eine Einheit mehr','One more session','Μία προπόνηση επιπλέον'],
    ['Einheit','session','προπόνηση'],['Einheiten','sessions','προπονήσεις'],['Gesamtbilanz','All-time totals','Σύνολα'],
    ['Neues Level','New level','Νέο επίπεδο'],['XP bis Level','XP to level','XP μέχρι το επίπεδο'],
    ['Bonus-XP für Meilensteine','bonus XP for milestones','επιπλέον XP για ορόσημα'],
    ['Training geschafft!','Workout complete!','Η προπόνηση ολοκληρώθηκε!'],
    ['Deine Einheit ist gespeichert. Jetzt ist Zeit zum Durchatmen.','Workout saved. Take a moment to catch your breath.','Η προπόνηση αποθηκεύτηκε. Πάρε μια ανάσα.'],
    ['Ausführung','Technique','Εκτέλεση'],['Ausgangsposition','Starting position','Αρχική θέση'],
    ['Bewegung','Movement','Κίνηση'],['Halten','Hold','Κράτημα'],['Aufrichten','Stand up','Επιστροφή σε όρθια θέση'],
    ['Bildgröße ändern','Resize image','Αλλαγή μεγέθους εικόνας'],['Hinweis aus dem Plan','Plan tip','Συμβουλή πλάνου'],
    ['Ausrüstung','Equipment','Εξοπλισμός'],['Deine Notiz','Your note','Η σημείωσή σου']
  ]){en[de]=english;el[de]=greek;}

  function dictionary(){return language==='en'?en:language==='el'?el:null;}
  function translate(raw){
    if(language==='de' || typeof raw!=='string')return raw;
    const dict=dictionary(), trimmed=raw.trim();
    let value=Object.hasOwn(dict,trimmed)?dict[trimmed]:null;
    if(!value&&trimmed.startsWith('Meilenstein: '))value=`${language==='el'?'Ορόσημο':'Milestone'}: ${translate(trimmed.slice(13))}`;
    if(!value){const levelUp=trimmed.match(/^🎉 LEVEL UP! Du bist jetzt Level (\d+)!$/);if(levelUp)value=language==='el'?`🎉 ΝΕΟ ΕΠΙΠΕΔΟ! Είσαι τώρα επίπεδο ${levelUp[1]}!`:`🎉 LEVEL UP! You are now level ${levelUp[1]}!`;}
    if(!value){
      let match=trimmed.match(/^(\d+) von (\d+) Trainings$/);
      if(match)value=language==='el'?`${match[1]} από ${match[2]} προπονήσεις`:`${match[1]} of ${match[2]} workouts`;
      match ||= trimmed.match(/^Level (\d+)$/);
      if(!value&&match)value=language==='el'?`Επίπεδο ${match[1]}`:`Level ${match[1]}`;
      const replacements=language==='el'
        ? [['Training fortsetzen','Συνέχιση προπόνησης'],[' Trainings diese Woche',' προπονήσεις αυτή την εβδομάδα'],['Noch keine Challenge in dieser Woche.','Δεν υπάρχει πρόκληση αυτή την εβδομάδα.'],['Übungen','ασκήσεις'],['Übung','άσκηση'],['Sätze','σετ'],['Satz','σετ'],['Pause','Διάλειμμα'],['HEUTE','ΣΗΜΕΡΑ'],['MONTAG','ΔΕΥΤΕΡΑ'],['DIENSTAG','ΤΡΙΤΗ'],['MITTWOCH','ΤΕΤΑΡΤΗ'],['DONNERSTAG','ΠΕΜΠΤΗ'],['FREITAG','ΠΑΡΑΣΚΕΥΗ'],['SAMSTAG','ΣΑΒΒΑΤΟ'],['SONNTAG','ΚΥΡΙΑΚΗ']]
        : [['Training fortsetzen','Continue workout'],[' Trainings diese Woche',' workouts this week'],['Noch keine Challenge in dieser Woche.','No challenge this week.'],['Übungen','exercises'],['Übung','exercise'],['Sätze','sets'],['Satz','set'],['Pause','Rest'],['HEUTE','TODAY'],['MONTAG','MONDAY'],['DIENSTAG','TUESDAY'],['MITTWOCH','WEDNESDAY'],['DONNERSTAG','THURSDAY'],['FREITAG','FRIDAY'],['SAMSTAG','SATURDAY'],['SONNTAG','SUNDAY']];
      if(!value){value=trimmed;for(const [from,to] of replacements)value=value.replace(from,to);if(value===trimmed)value=null;}
    }
    if(!value)return raw;
    return raw.replace(trimmed,value);
  }
  function translateAttribute(element,name){
    let map=attributeOriginals.get(element);if(!map){map={};attributeOriginals.set(element,map);}
    if(!(name in map))map[name]=element.getAttribute(name);
    const next=translate(map[name]);if(next!==element.getAttribute(name))element.setAttribute(name,next);
  }
  function translateNode(node){
    if(node.nodeType===Node.TEXT_NODE){
      if(!node.parentElement || /^(SCRIPT|STYLE|TEXTAREA)$/.test(node.parentElement.tagName))return;
      if(!originals.has(node))originals.set(node,node.nodeValue);
      const next=translate(originals.get(node));if(node.nodeValue!==next)node.nodeValue=next;return;
    }
    if(node.nodeType!==Node.ELEMENT_NODE)return;
    for(const name of ['placeholder','title','aria-label'])if(node.hasAttribute(name))translateAttribute(node,name);
    for(const child of node.childNodes)translateNode(child);
  }
  function apply(){
    observer?.disconnect();document.documentElement.lang=language;translateNode(document.body);
    observer?.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['placeholder','title','aria-label']});
  }
  function setLanguage(next){
    language=languages.includes(next)?next:'de';try{localStorage.setItem('forgeLanguage',language);}catch{/* The validated settings remain the source of truth. */}
    if(data?.settings)data.settings.language=language;apply();window.dispatchEvent(new CustomEvent('forge-language-change',{detail:{language}}));
  }
  function deleteWord(){return language==='en'?'DELETE':language==='el'?'ΔΙΑΓΡΑΦΗ':'LÖSCHEN';}
  function deletionPrompt(){const word=deleteWord();return language==='en'?`Type ${word} to permanently delete your account and all stored data.`:language==='el'?`Πληκτρολόγησε ${word} για να διαγράψεις οριστικά τον λογαριασμό και όλα τα δεδομένα.`:`Gib ${word} ein, um dein Konto und alle gespeicherten Daten dauerhaft zu löschen.`;}

  const nativeConfirm=window.confirm.bind(window),nativeAlert=window.alert.bind(window),nativePrompt=window.prompt.bind(window);
  window.confirm=text=>nativeConfirm(translate(String(text)));
  window.alert=text=>nativeAlert(translate(String(text)));
  window.prompt=(text,value)=>nativePrompt(translate(String(text)),value);
  observer=new MutationObserver(records=>{observer.disconnect();for(const record of records){if(record.type==='characterData'){originals.set(record.target,record.target.nodeValue);translateNode(record.target);}else if(record.type==='attributes'){const map=attributeOriginals.get(record.target)||{};map[record.attributeName]=record.target.getAttribute(record.attributeName);attributeOriginals.set(record.target,map);translateAttribute(record.target,record.attributeName);}else for(const node of record.addedNodes)translateNode(node);}observer.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['placeholder','title','aria-label']});});
  apply();
  return {setLanguage,translate,language:()=>language,locale:()=>language==='el'?'el-GR':language==='en'?'en-GB':'de-AT',deleteWord,deletionPrompt};
})();
