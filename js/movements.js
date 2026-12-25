// Local, two-dimensional technique plates. Each phase has a separate pose.
// A name maps to a specific illustrated variation, never to an arbitrary substring.
globalThis.ForgeMovements=(()=>{
  const lessons={
    bench:['Bankdrücken','Langhantel und Bank','Füße fest aufstellen. Die Stange mit geschlossenen Händen über der Brust halten.','Stange langsam zur Brust senken. Unterarme senkrecht halten und wieder hochdrücken.'],
    incline:['Schrägbank','Schrägbank und Kurzhanteln','Rücken an die Lehne legen, Füße aufstellen und Hanteln über der oberen Brust halten.','Hanteln seitlich zur Brust senken. Aus dieser Position wieder nach oben drücken.'],
    single:['Kurzhantelrudern','Bank und Kurzhantel','Eine Hand und ein Knie aufstützen. Mit langem Rücken den anderen Arm hängen lassen.','Ellbogen zur Hüfte ziehen. Oberkörper ruhig halten, Hantel langsam senken und Seite wechseln.'],
    row:['Rudern','Langhantel','Knie leicht beugen und Oberkörper aus der Hüfte nach vorn neigen. Arme lang lassen.','Stange zum Bauch ziehen. Ellbogen dicht am Körper führen und die Arme wieder strecken.'],
    cable:['Rudern (Gerät)','Ruderzug am Kabel','Füße abstützen, aufrecht sitzen und den Griff mit beiden Händen fassen.','Griff zum Bauch ziehen. Die Ellbogen gehen nach hinten. Langsam nach vorn führen.'],
    erg:['Rudern (Ausdauer)','Rudergerät','Schienbeine fast senkrecht halten. Oberkörper leicht vor, Arme gestreckt.','Mit den Beinen drücken, Hüfte öffnen und Griff zu den unteren Rippen ziehen. Zurück in umgekehrter Reihenfolge.'],
    press:['Schulterdrücken','Kurzhanteln','Hanteln auf Schulterhöhe halten. Die Handgelenke stehen über den Ellbogen.','Beide Hanteln über den Kopf drücken. Rumpf ruhig halten und langsam absenken.'],
    arnold:['Arnold Press','Kurzhanteln','Hanteln vor den Schultern halten. Die Handflächen zeigen zu dir.','Beim Hochdrücken die Handflächen nach vorn drehen. Auf dem Rückweg die Drehung umkehren.'],
    curl:['Bizeps Curls','Kurzhanteln','Aufrecht stehen, Arme lang lassen. Die Handflächen zeigen nach vorn.','Die Ellbogen beugen und die Hanteln zu den Schultern führen. Ohne Schwung absenken.'],
    hammer:['Hammer Curls','Kurzhanteln','Arme seitlich hängen lassen. Handflächen zeigen zueinander, Daumen nach vorn.','Ellbogen am Körper lassen und Hanteln anheben. Während der ganzen Bewegung im neutralen Griff bleiben.'],
    lateral:['Seitheben','Kurzhanteln','Mit langen Armen starten. Ellbogen etwas beugen, Schultern locker lassen.','Arme seitlich bis etwa Schulterhöhe heben. Handgelenke gerade halten und langsam senken.'],
    plank:['Plank','Matte','Auf den Unterarmen abstützen. Ellbogen unter die Schultern setzen, Knie zunächst ablegen.','Knie abheben. Kopf, Rumpf und Beine in einer Linie halten. Zum Boden schauen und ruhig atmen.'],
    side:['Seitstütz','Matte','Seitlich abstützen. Ellbogen unter die Schulter setzen und Füße übereinanderlegen.','Becken anheben, bis Schultern, Hüfte und Füße eine Linie bilden. Halten, dann die Seite wechseln.'],
    squat:['Kniebeugen','Körpergewicht','Etwa schulterbreit stehen. Gewicht gleichmäßig über die ganzen Füße verteilen.','Knie und Hüfte beugen. Knie in Richtung der Zehen führen. Über den ganzen Fuß wieder aufrichten.'],
    lunge:['Ausfallschritte','Körpergewicht','Mit einem Fuß einen großen Schritt nach vorn machen. Hintere Ferse anheben.','Hinteres Knie Richtung Boden senken. Vorderen Fuß aufgestellt lassen. Hochdrücken und die Seite wechseln.'],
    push:['Liegestütze','Körpergewicht','Hände etwas weiter als schulterbreit aufsetzen. Von den Fersen bis zum Kopf eine Linie halten.','Ellbogen schräg nach hinten beugen. Brust zum Boden senken und den Körper als Einheit hochdrücken.'],
    pull:['Klimmzüge','Klimmzugstange','Stange etwas weiter als schulterbreit greifen. Körperspannung aufbauen, Arme lang lassen.','Ellbogen nach unten ziehen und das Kinn über die Stange bringen. Ohne Schwung langsam absenken.'],
    lat:['Latzug','Latzugmaschine','Sitz und Polster einstellen. Stange etwas weiter als schulterbreit fassen, Brust aufrichten.','Ellbogen nach unten führen. Stange vor dem Kopf zur oberen Brust ziehen und langsam zurückführen.'],
    triceps:['Trizepsdrücken','Kabelzug','Oberarme an den Rumpf legen. Den Griff mit gebeugten Ellbogen vor dem Bauch halten.','Unterarme nach unten strecken. Oberarme ruhig halten, dann kontrolliert zurückführen.'],
    deadlift:['Kreuzheben','Langhantel','Stange über dem Mittelfuß. Knie und Hüfte beugen, Rücken lang halten und die Stange nah am Schienbein greifen.','Knie und Hüfte strecken, Stange körpernah anheben. Aufrecht stehen. Zum Absenken zuerst die Hüfte nach hinten führen.'],
    legpress:['Beinpresse','Sitzende Beinpresse','Rücken und Becken anlehnen. Füße etwa schulterbreit auf die Platte stellen, Knie in Richtung der Zehen führen.','Platte über beide Füße wegdrücken. Knie leicht gebeugt lassen. Nur so weit zurück, wie das Becken anliegt.'],
    calf:['Wadenheben','Körpergewicht','Füße hüftbreit aufstellen. Für mehr Stabilität an einer festen Stütze festhalten.','Beide Fersen anheben. Kurz auf den Fußballen halten und die Fersen langsam absetzen.'],
    dips:['Dips (Stuhl)','Stabiler, rutschfester Stuhl','Hände neben der Hüfte aufstützen. Füße fest aufstellen und Gesäß knapp vor die Sitzkante bewegen.','Ellbogen nach hinten beugen und dicht an der Kante ein Stück absenken. Langsam wieder hochdrücken.'],
    situp:['Sit-Ups','Matte','Auf den Rücken legen, Knie anwinkeln und Füße aufstellen. Arme in Richtung der Knie ausstrecken.','Oberkörper ohne Schwung in Richtung der Knie aufrollen. Kontrolliert zurücklegen.'],
    superman:['Superman','Matte','Auf den Bauch legen, die Arme nach vorn strecken und den Blick auf der Matte lassen.','Arme und Beine nur leicht anheben. Hals lang lassen, kurz halten und wieder ablegen.'],
    burpee:['Burpees','Körpergewicht','In die Hocke gehen und beide Hände vor den Füßen aufsetzen.','Füße nacheinander nach hinten in den hohen Stütz setzen. Dann wieder zu den Händen holen.','Aufrichten und Arme nach oben strecken. Für die nächste Wiederholung zurück in die Hocke gehen.']
  };
  const normalize=s=>String(s).trim().toLowerCase().replace(/[\s-]+/g,' ');
  const names=new Map(Object.entries(lessons).map(([id,[name]])=>[normalize(name),id]));
  for(const [id,nicks] of Object.entries({
    erg:['Rudern (Leicht)','Rudern Intervalle','Ruderergometer','RowErg','Rudergerät'],
    squat:['Kniebeuge','Squats'],push:['Liegestütz','Push-ups'],side:['Side Plank'],plank:['Unterarmstütz'],
    curl:['Bizepscurl','Bizeps-Curl','Bizepscurls'],hammer:['Hammercurls','Hammer Curl'],single:['Einarmiges Kurzhantelrudern'],
    lunge:['Ausfallschritt','Lunges'],pull:['Klimmzug','Pull-ups'],situp:['Situps'],burpee:['Burpee'],
    bench:['Langhantel-Bankdrücken','Bench Press'],deadlift:['Deadlift']
  }))for(const nick of nicks)names.set(normalize(nick),id);
  function lookup([name,,target,,,gear]){
    const id=names.get(normalize(name));
    if(id==='row'&&(/rudergerät|ergometer/i.test(gear||'')||/\d\s*(?:min|sek|s\b|km)/i.test(target||'')))return 'erg';
    return id;
  }
  const point=([x,y])=>x+' '+y;
  const circle=([x,y],r,c,stroke='none',w=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${stroke}" stroke-width="${w}"/>`;
  const line=(a,b,w,c)=>`<path d="M${point(a)} L${point(b)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  const group=(a,angle,content)=>`<g transform="translate(${point(a)}) rotate(${angle})">${content}</g>`;
  const angle=(a,b)=>Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI;
  const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
  const skin='#f4b184',shadow='#bc795e',ink='#272435',denim='#514961',steel='#9991a8',top='#fa7657',sole='#ffece0';
  // Tapered shapes rotate around anatomical joints rather than scaling a flat image.
  function limb(a,b,r,s,color){
    const len=Math.hypot(b[1]-a[1],b[0]-a[0]);
    return group(a,angle(a,b),`<path d="M0 -${r} Q${len*.4} -${r+1} ${len} -${s} A${s} ${s} 0 0 1 ${len} ${s} L0 ${r} A${r} ${r} 0 0 1 0 -${r}" fill="${color}"/>`);
  }
  function shoe(ankle,degrees=0,far=false){
    return group(ankle,degrees,`<path fill="${far?steel:sole}" d="M-5-3Q0 0 5-3L9 1Q18 3 16 7H-6Z"/><path d="M-6 7H16M4 3l4-2" stroke="${denim}" stroke-width="2"/>`);
  }
  function leg(hip,[knee,ankle,rotation],far){
    const c=far?shadow:skin;
    return limb(hip,knee,9,5,c)+limb(knee,ankle,5.6,3.2,c)+limb(hip,mix(hip,knee,.66),10.5,8,far?ink:denim)+line(mix(knee,ankle,.77),ankle,7.6,far?steel:sole)+shoe(ankle,rotation,far);
  }
  function head(shoulder,hip,front){
    const hair=`<path fill="${ink}" d="M-9-17Q-14-31 0-31Q5-32 10-29L9-25L3-26L-4-24L-5-18Z"/>`;
    return group(shoulder,angle(hip,shoulder)+90,
      line([0,-4],[0,-14],9,shadow)+`<path fill="${skin}" d="M-9-22Q-9-30 0-30T9-21${front?'':'L11-17L9-16'}Q8-9 2-10Q-8-11-9-22Z"/>`+hair+
      circle([5,-20],.97,ink)+(front?circle([-4,-20],.97,ink):circle([-6,-18],2.2,skin)));
  }
  function torso(h,s,front){
    const l=Math.hypot(s[0]-h[0],s[1]-h[1]),a=front?18:12,b=front?13:10;
    return group(h,angle(h,s)+90,`<path fill="${top}" d="M-${b} 2L-${a} -${l-3}Q-${a} -${l+8} 0 -${l+7}Q${a} -${l+7} ${a} -${l-3}L${b} 2Z"/><path fill="#ad4648" opacity=".6" d="M-${b} 2L-${a} -${l-3}L-3 -17L-6 2Z"/><path stroke="${sole}" stroke-width="2.1" d="M3 -${l-5}h7m-7 4h4"/><path stroke="${ink}" stroke-width="5" d="M-${b} 2H${b}"/>`);
  }
  function arm(s,[e,w],far){
    const c=far?shadow:skin;
    return limb(s,e,6.2,4.4,c)+limb(e,w,4.9,3,c)+limb(s,mix(s,e,.34),7,6.7,far?'#c95444':'#ff9672')+circle(w,4.4,c);
  }
  function weight(w,kind){
    if(!kind)return '';
    if(kind==='bar'||kind==='bell')return circle(w,kind==='bar'?14:8,ink,steel,2)+circle(w,3,sole);
    return group(w,Number(kind)||0,line([-12,0],[12,0],4,steel)+line([-9,-6],[-9,6],6,ink)+line([9,-6],[9,6],6,ink)+circle([0,0],3.7,skin));
  }
  const rail=(a,b)=>line(a,b,5,'#867d95'),pad=(a,b)=>line(a,b,9,ink);
  const bench=(x,y,x2)=>rail([x+6,y],[x+6,190])+rail([x2-6,y],[x2-6,190])+pad([x,y],[x2,y]);
  const mat=line([14,191],[226,191],4,'#94879f');
  function athlete(h,s,legs,arms,{front=false,load='',layer='',after='',side=false}={}){
    const [left,right]=legs,[back,near]=arms;
    if(side)return leg(h,left,true)+leg(h,right,false)+head(s,h,true)+torso(h,s,true)+
      arm([157,158],back,true)+arm([148,130],near,false);
    const hip=i=>front?[h[0]+i*7,h[1]]:h,shoulder=i=>front?[s[0]+i*16,s[1]]:s;
    return (back&&!front?arm(s,back,true):'')+leg(hip(-1),left,true)+layer+leg(hip(1),right,false)+
      head(s,h,front)+torso(h,s,front)+(back&&front?arm(shoulder(-1),back,false):'')+
      arm(shoulder(1),near,false)+after+(back&&front?weight(back[1],load):'')+weight(near[1],load);
  }
  // The same anchors drive the plates and the local video. Equipment behind
  // the athlete stays independent of the joint trajectories.
  function pose(id,phase,render=athlete){
    const athlete=render;
    const b=phase>0;
    const standing=[[[102,150],[99,184]],[[119,150],[121,184]]],high=[110,113],tall=[110,64];
    function front(arm,load='',equipment='',legs=[[[102,150],[99,184]],[[138,150],[141,184]]],hip=113,shoulder=64){
      const reflect=p=>[240-p[0],p[1]];
      return equipment+athlete([120,hip],[120,shoulder],legs,[arm.map(reflect),arm],{front:true,load});
    }
    const push=low=>mat+athlete(low?[101,162]:[100,146],low?[155,157]:[151,122],
      [[[65,171],[30,174],63],[[66,low?170:160],[31,174],67]],
      [null,low?[[131,177],[159,185]]:[[154,153],[156,185]]],{after:line([155,186],[167,186],6,skin)});
    switch(id){
      case 'bench':
      case 'incline':{
        const flat=id==='bench',s=flat?[70,128]:[75,104],w=b?[s[0]+18,s[1]-25]:[s[0],s[1]-62];
        return bench(flat?42:112,142,146)+(flat?'':pad([47,100],[113,142]))+
          athlete([119,129],s,[[[151,138],[147,184]],[[159,140],[165,184]]],[null,[b?[w[0],s[1]+8]:[s[0],s[1]-31],w]],{load:flat?'bar':'bell'});
      }
      case 'single':
        return bench(56,146,183)+athlete([97,96],[149,106],[[[102,134],[69,136],135],[[84,142],[80,184]]],
          [[[161,122],[171,138]],b?[[119,90],[125,119]]:[[150,136],[152,166]]],{load:'bell'});
      case 'row':
        return athlete([88,119],[133,93],[[[108,148],[93,184]],[[115,148],[107,184]]],
          [null,b?[[103,89],[118,116]]:[[136,125],[137,155]]],{load:'bar'});
      case 'erg':
      case 'cable':{
        const erg=id==='erg',catching=erg&&!b;
        const h=catching?[120,134]:[82,134],s=catching?[139,90]:[b&&erg?71:82,86];
        const w=b?[s[0]+21,115]:[s[0]+60,104],k=catching?[157,108]:[125,140],a=[161,160];
        return rail([26,170],[204,170])+rail([34,170],[34,190])+rail([195,170],[195,190])+rail([156,173],[182,132])+
          rail([h[0],148],[h[0],170])+pad([h[0]-13,148],[h[0]+13,148])+
          (erg?circle([207,144],23,denim)+circle([207,144],15,ink,steel,1.5):rail([215,77],[215,170]))+
          line(w,[211,erg?122:111],2,ink)+athlete(h,s,[[k,a,-53],[k,a,-53]],[null,[b?[s[0]-10,116]:mix(s,w,.5),w]],{after:circle(w,3,ink)});
      }
      case 'press':
      case 'arnold':
        return front(b?[[137,39],[134,13]]:id==='arnold'?[[143,89],[129,58]]:[[165,70],[165,42]],'horizontal');
      case 'lateral':return front(b?[[166,61],[195,65]]:[[144,93],[151,121]],'bell');
      case 'curl':
      case 'hammer':
        return athlete(high,tall,standing,[null,[[113,95],b?[131,70]:[119,126]]],{load:id==='hammer'?(b?'-55':'85'):'bell'});
      case 'plank':
        return mat+athlete(b?[101,152]:[100,163],[151,137],[[[65,b?166:182],[32,176],55],[[65,b?166:182],[32,176],55]],
          [null,[[151,183],[185,184]]],{after:line([182,184],[191,184],5,skin)});
      case 'side':{
        const h=b?[103,160]:[103,175],s=[154,144];
        return mat+athlete(h,s,[[[67,b?172:178],[31,183],-30],[[65,b?165:171],[30,174],-30]],
          [[[157,184],[187,184]],[[118,129],[101,h[1]-11]]],{side:true});
      }
      case 'squat':
        return athlete(b?[84,145]:high,b?[112,103]:tall,b?[[[123,148],[105,184]],[[131,148],[119,184]]]:standing,
          [null,b?[[144,103],[172,102]]:[[111,95],[117,125]]]);
      case 'lunge':
        return athlete(b?[104,137]:[111,118],b?[108,87]:[113,69],b?[[[99,178],[61,176],44],[[148,143],[150,184]]]:[[[89,149],[64,176],43],[[139,148],[150,184]]],
          [null,b?[[92,116],[111,136]]:[[97,96],[117,116]]]);
      case 'push':return push(b);
      case 'pull':
        return front(b?[[149,72],[159,42]]:[[148,68],[159,42]],'',pad([45,42],[195,42]),
          b?[[[109,125],[105,158]],[[131,125],[135,158]]]:[[[109,168],[105,195]],[[131,168],[135,195]]],b?88:144,b?39:95);
      case 'lat':{
        const y=b?85:21;
        return front(b?[[149,109],[165,y]]:[[153,47],[165,y]],'',rail([120,5],[120,y])+pad([61,y],[179,y])+bench(89,136,151),
          [[[96,140],[94,184]],[[144,140],[146,184]]],123,75)+pad([63,y],[177,y]);
      }
      case 'triceps':{
        const w=b?[130,126]:[146,94];
        return rail([190,25],[190,189])+rail([190,25],[160,25])+circle([160,25],6,ink)+line([160,25],w,2,ink)+athlete(high,[118,65],standing,[null,[[117,96],w]],{after:circle(w,3,ink)});
      }
      case 'deadlift':
        return athlete(b?high:[80,130],b?tall:[124,107],b?standing:[[[111,145],[101,184]],[[119,148],[113,184]]],
          [null,b?[[116,95],[122,126]]:[[125,141],[125,174]]],{load:'bar'});
      case 'legpress':{
        const a=b?[183,122]:[157,122],k=b?[138,114]:[119,91];
        return bench(64,144,122)+pad([42,72],[73,144])+rail([109,177],[221,123])+rail([a[0]+11,150],[a[0]+8,83])+
          athlete([91,130],[72,83],[[k,a,-86],[k,a,-86]],[null,[[66,112],[89,133]]]);
      }
      case 'calf':
        return rail([161,64],[161,189])+athlete(b?[110,103]:high,b?[110,54]:tall,b?[[[102,140],[99,174],52],[[119,140],[121,174],52]]:standing,
          [null,b?[[133,77],[161,68]]:[[132,86],[161,76]]]);
      case 'dips':
        return bench(42,128,95)+athlete(b?[112,151]:[112,128],b?[108,102]:[107,78],
          [[[149,143],[158,184]],[[155,144],[171,184]]],[null,b?[[81,92],[88,121]]:[[94,99],[88,121]]]);
      case 'situp':
        return mat+athlete([102,176],b?[127,132]:[53,176],[[[132,143],[162,184]],[[139,144],[169,184]]],
          [null,b?[[146,144],[169,147]]:[[82,160],[111,148]]]);
      case 'superman':
        return mat+athlete([96,175],[143,b?165:171],[[[60,174],[25,b?161:177],-160],[[60,b?169:175],[25,b?160:175],-160]],
          [null,[[174,b?154:170],[207,b?152:170]]]);
      case 'burpee':
        if(phase===1)return push(false);
        if(phase===2)return athlete(high,tall,standing,[null,[[123,37],[137,11]]]);
        return mat+athlete([77,146],[123,128],[[[110,151],[85,182]],[[118,153],[96,182]]],[null,[[135,156],[144,184]]]);
    }
  }
  function images(id){
    return lessons[id].slice(2).map((_,i)=>{
      const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
      const crop=['plank','side','push','superman','situp'].includes(id)?'0 85 240 120':
        ['bench','incline','row','erg','cable','single','legpress','dips'].includes(id)?'14 29 218 175':'0 0 240 210';
      svg.setAttribute('viewBox',crop);svg.setAttribute('class','movement-plate');svg.setAttribute('aria-hidden','true');
      svg.innerHTML='<ellipse cx="120" cy="193" rx="98" ry="5" fill="#58425f" opacity=".14"/>'+pose(id,i);
      return svg;
    });
  }
  function clip(id){
    const frames=lessons[id].slice(2).map((_,i)=>{
      const frame={};
      frame.equipment=pose(id,i,(hip,shoulder,legs,arms,props={})=>{
        Object.assign(frame,{hip,shoulder,legs,arms,props});return '@';
      });
      return frame;
    });
    return {frames,athlete};
  }
  function open(exercise,training=false){
    if(!exercise)return;
    const $=id=>document.getElementById(id);
    const [name,,,,description,gear,note]=exercise,id=lookup(exercise),lesson=lessons[id];
    $('movementName').textContent=name;
    const hint=training?getProgressionSuggestion(exercise):null;
    $('workSuggestion').classList.toggle('hidden',!hint);
    $('workSuggestion').innerHTML=hint?'<b>Tipp</b><div>'+hint.text+'</div>':'';
    $('movementSession').hidden=!training;
    if(training)$('movementMemo').value=state.note||'';
    ForgeClips.mount(id,name);
    const steps=$('movementSteps'),notes=$('movementNotes');
    steps.replaceChildren();notes.replaceChildren();
    function detail(title,body){
      if(!body)return;
      const p=document.createElement('p'),label=document.createElement('b');
      label.textContent=I18n.translate(title);p.append(label,document.createTextNode(body));notes.append(p);
    }
    if(lesson){
      const pictures=images(id);
      lesson.slice(2).forEach((caption,i)=>{
        const card=document.createElement('figure'),text=document.createElement('figcaption'),title=document.createElement('b');
        const phase=i===0?'Ausgangsposition':i===2?'Aufrichten':['plank','side'].includes(id)?'Halten':'Bewegung';
        title.textContent='0'+(i+1)+'   /   '+I18n.translate(phase);
        const zoom=document.createElement('button');
        zoom.type='button';zoom.className='movement-zoom';zoom.setAttribute('aria-expanded','false');
        zoom.setAttribute('aria-label',I18n.translate('Bildgröße ändern')+' · '+title.textContent);
        zoom.innerHTML='<svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#icon-expand"/></svg>';
        zoom.prepend(pictures[i]);
        zoom.onclick=()=>{
          const enlarge=!card.classList.contains('large');
          for(const item of steps.children){
            const expanded=enlarge&&item===card;
            item.classList.toggle('large',expanded);
            item.querySelector('button').setAttribute('aria-expanded',String(expanded));
          }
          card.scrollIntoView({block:'nearest'});
        };
        text.append(title,document.createTextNode(caption));card.append(zoom,text);steps.append(card);
      });
    }
    detail(lesson?'Techniktipp':'Ausführung',description||(!lesson?'Für diese Übung ist noch keine Anleitung hinterlegt.':''));
    detail('Ausrüstung',gear||lesson?.[1]);detail('Deine Notiz',note);
    $('techniqueModal').style.display='flex';
    $('techniqueModal').firstElementChild.scrollTop=0;
  }
  return {lookup,images,open,clip};
})();
