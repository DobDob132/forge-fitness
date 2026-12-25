// Separate fixtures, never read an account, access token or real guest record.
const ForgeDemo=(()=>{
  const dateAgo=n=>{const d=new Date();d.setDate(d.getDate()-n);d.setHours(16,0,0,0);return d.toISOString();};
  function sample(){
    const week=emptyWeek(),today=todayIndex(),day=offset=>week[(today+offset)%7];
    const upper=[
      ['Bankdrücken',3,'8–12',20,'Füße stabil aufstellen und die Hantel kontrolliert bewegen.','Langhantel und Bank','Griffbreite vor dem ersten Satz prüfen.'],
      ['Kurzhantelrudern',3,'10–12 pro Seite',9,'Stütze dich ab und ziehe die Hantel ruhig zur Hüfte.','Kurzhantel'],
      ['Schulterdrücken',2,'8–10',7,'Drücke die Hanteln kontrolliert nach oben.','Kurzhanteln'],
      ['Bizeps Curls',2,'10–12',7,'Halte die Oberarme nah am Körper.','Kurzhanteln'],
      ['Plank',2,'30–45 s',0,'Stütze dich auf den Unterarmen ab.','Matte']
    ];
    Object.assign(day(0),{focus:'Oberkörper',ex:upper});
    Object.assign(day(2),{focus:'Beine & Rumpf',ex:[['Kniebeugen',3,'10–12',0],['Ausfallschritte',3,'8 pro Seite',0],['Seitstütz',2,'30 s',0]]});
    Object.assign(day(4),{focus:'Rücken & Arme',ex:[upper[1],upper[3],['Hammer Curls',2,'8–12',7],['Liegestütze',2,'8–12',0]]});
    Object.assign(day(5),{focus:'Ausdauer',ex:[['Rudern',1,'15 min',0,'Gleichmäßig ziehen und kontrolliert zurückrollen.','Rudergerät']]});
    const logs=[23,19,16,14,12,9,7,5,3,2].map((n,i)=>{
      const date=dateAgo(n);
      if(n===2||n===9)return {date,type:'activity',activity:'rowing',plan:'Rudern',focus:'Ausdauer',sets:0,minutes:25,effort:5,distance:4,entries:[{name:'Rudern',weight:0,reps:'4 km'}]};
      const entries=upper.slice(0,4).flatMap(([name,count,,weight])=>Array.from({length:count},()=>({name,weight:i<4?weight-1:weight,reps:String(i>5&&weight===20?12:8+i%3)})));
      return {date,type:'strength',plan:new Date(date).toLocaleDateString('de-AT',{weekday:'long'}),focus:'Oberkörper',sets:entries.length,minutes:32+i,effort:5,entries};
    });
    return {...ForgeCloud.defaults(),allPlans:[{id:'p_demo',name:'Kraft & Ausdauer',days:week}],activePlanId:'p_demo',logs,xp:1840,
      claimedMilestones:['set50'],settings:{...defaultSettings,weeklyGoal:4,pause:75,exercisePause:105,language:'de',vibration:false,vibrationFallbackSound:false}};
  }
  return {sample};
})();
