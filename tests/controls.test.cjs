const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const source=file=>fs.readFileSync(path.join(__dirname,'..',file),'utf8');

test('Alle 26 Technikclips liefern vollständige, bewegte SVG-Bilder über einen ganzen Durchlauf',()=>{
  const context=vm.createContext({
    document:{getElementById:()=>({})},
    MutationObserver:class {observe(){}}
  });
  const lessons=source('js/movements.js');
  vm.runInContext(lessons,context);
  vm.runInContext(source('js/clips.js'),context);
  const names=[...lessons.split('  };')[0].matchAll(/^\s{4}([a-z]+):\['/gm)].map(match=>match[1]);
  assert.equal(names.length,26);
  for(const name of names){
    const rig=context.ForgeMovements.clip(name);
    const frames=new Set();
    for(let i=0;i<=24;i++){
      const svg=context.ForgeClips.render(name,rig,i/24);
      assert.match(svg,/^<svg .*<\/svg>$/s,name);
      assert.ok(!/NaN|Infinity|undefined|@|null/.test(svg),name+' frame '+i);
      assert.ok(svg.includes('<circle')&&svg.includes('<path'),name);
      frames.add(svg);
    }
    assert.ok(frames.size>3,name+' changes through the clip');
  }
});

// Use a virtual clock for the acceleration thresholds and the pointer release.
function inputHarness(){
  const nodes={},pending=new Map();
  let time=0,token=0;
  function element(){
    const listeners={};
    return {
      isConnected:true,classList:{add(){},remove(){}},setAttribute(){},setPointerCapture(){},
      get parentElement(){return this;},before(wrapper){this.wrapper=wrapper;},prepend(child){this.up=child;},append(child){this.down=child;},
      addEventListener(type,listener){listeners[type]=listener;},
      emit(type,detail={}){listeners[type]?.(detail);},
      dispatchEvent(event){if(event.type==='input')this.count=(this.count||0)+1;}
    };
  }
  function advance(ms){
    const end=time+ms;
    while(pending.size){
      const [id,task]=[...pending].sort((a,b)=>a[1].at-b[1].at)[0];
      if(task.at>end)break;
      time=task.at;pending.delete(id);task.fn();
    }
    time=end;
  }
  const doc={getElementById:id=>nodes[id]??=element(),createElement:element,querySelector:element,addEventListener(){}};
  const context=vm.createContext({
    Event,document:doc,window:element(),performance:{now:()=>time},
    state:{day:{},timerEndsAt:0},I18n:{translate:key=>key},toDisplayWeight:v=>v,
    setTimeout(fn,delay){pending.set(++token,{fn,at:time+delay});return token;},
    clearTimeout(id){pending.delete(id);}
  });
  vm.runInContext(source('js/controls.js'),context);
  context.ForgeControls.steppers('reps');
  return {advance,context,...nodes};
}

test('Gedrückter Pfeil beschleunigt, stoppt beim Loslassen und zählt den Klick nicht doppelt',()=>{
  const {weightInput:field,advance}=inputHarness(),button=field.wrapper.up;
  field.value='20';
  button.emit('pointerdown',{button:0,isPrimary:true});
  advance(359);assert.equal(field.value,'20');
  advance(1);assert.equal(field.value,'20.1');
  advance(600);const first=field.count-1;
  advance(900);const before=field.count;
  advance(600);assert.ok(field.count-before>first*2);
  button.emit('pointerup');button.emit('click',{detail:1});
  const stopped=field.value;advance(700);
  assert.equal(field.value,stopped);assert.equal(Number(stopped),(200+field.count)/10);
  button.emit('click',{detail:0});assert.equal(Number(field.value),(200+field.count)/10);
});

test('Abbruch stoppt den Pfeil, negative Werte und das Überschreiben von Freitext werden verhindert',()=>{
  const {weightInput,repInput,advance}=inputHarness();
  weightInput.value='0';weightInput.wrapper.down.emit('click');assert.equal(weightInput.value,'0');
  repInput.value='9';repInput.wrapper.down.emit('click');assert.equal(repInput.value,'8');
  repInput.wrapper.up.emit('pointerdown',{button:0,isPrimary:true});
  advance(420);repInput.wrapper.up.emit('pointercancel');advance(1000);assert.equal(repInput.value,'9');
  repInput.value='nach Gefühl';repInput.wrapper.up.emit('click');assert.equal(repInput.value,'nach Gefühl');
});
