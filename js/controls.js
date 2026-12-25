// Training controls and the plan editor use the same pointer and keyboard affordances.
globalThis.ForgeControls=(()=>{
  const $=id=>document.getElementById(id);
  const reduce=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
  const icon=(button,id)=>button.querySelector('use').setAttribute('href','#icon-'+id);
  function timer(id,paused){
    const button=$(id),key=paused?'play':'pause';
    if(button.dataset.mode===key)return;
    button.dataset.mode=key;
    icon(button,key);
    button.title=I18n.translate(paused?'Timer starten':'Timer pausieren');
    button.setAttribute('aria-label',button.title);
  }
  function progress(){
    const d=state.day;if(!d?.ex.length)return;
    const total=d.ex.reduce((n,e)=>n+e[1],0);
    const step=d.ex.slice(0,state.exercise).reduce((n,e)=>n+e[1],0)+state.set;
    // The first sliver means "started". Only logged sets count in the summary.
    const bar=$('workProgress');
    bar.style.width=Math.min(100,5+95*step/total)+'%';
    bar.parentElement.setAttribute('aria-valuemax',total);
    bar.parentElement.setAttribute('aria-valuenow',step);
    bar.parentElement.setAttribute('aria-valuetext',state.setsDone+' von '+total+' Sätzen gespeichert');
    $('workInfoBtn').hidden=state.exercise>=d.ex.length||!$('warmupPhase').classList.contains('hidden');
    $('workDay').textContent=I18n.translate(d.name)+' · '+I18n.translate(d.focus);
  }

  let pendingClose=0,inApp=false,ownsScreen=false;
  function syncScreen(){
    const active=!!document.fullscreenElement||inApp;
    const button=$('fullscreenBtn');
    icon(button,active?'shrink':'expand');
    button.querySelector('span').textContent=I18n.translate(active?'Vollbild beenden':'Vollbildmodus');
    button.setAttribute('aria-pressed',String(active));
    document.body.classList.toggle('workout-wide',active&&!!state.day);
    if(!document.fullscreenElement)ownsScreen=false;
  }
  document.addEventListener('fullscreenchange',syncScreen);
  document.addEventListener('keydown',e=>{
    if(inApp&&e.key==='Escape'&&!document.querySelector('.modal[style*="display: flex"]')){inApp=false;syncScreen();}
  },true);
  function openMenu(){
    if(!state.day||state.finishing)return;
    clearTimeout(pendingClose);syncScreen();
    $('workMenu').classList.remove('closing');$('workMenu').style.display='flex';
    $('workMenuBtn').setAttribute('aria-expanded','true');
  }
  function hideMenu(){
    clearTimeout(pendingClose);
    $('workMenu').style.display='none';$('workMenu').classList.remove('closing');
    $('workMenuBtn').setAttribute('aria-expanded','false');
  }
  function closeMenu(){
    if(reduce())return hideMenu();
    $('workMenu').classList.add('closing');
    clearTimeout(pendingClose);pendingClose=setTimeout(hideMenu,190);
  }
  $('workMenu').addEventListener('click',event=>{if(event.target===$('workMenu'))closeMenu();});
  async function fullscreen(){
    closeMenu();
    if(inApp){inApp=false;syncScreen();return;}
    if(document.fullscreenElement){
      try{await document.exitFullscreen();}catch{toast('Vollbild konnte nicht beendet werden.');}
    }else{
      try{await document.documentElement.requestFullscreen();ownsScreen=true;}
      catch{inApp=true;} // Embedded browsers can still show the distraction-free view.
    }
    syncScreen();
  }
  function leave(){
    releaseRepeat?.();inApp=false;hideMenu();
    globalThis.stopClockBar?.('timerBar');
    globalThis.stopClockBar?.('exerciseTimerBar');
    if(document.fullscreenElement&&ownsScreen)document.exitFullscreen().catch(()=>{});
    document.body.classList.remove('workout-wide');
  }
  function pause(){
    if(!state.day||state.finishing)return;
    hideMenu();saveAndExit();
  }
  function confirmEnd(){
    if(!state.day||state.finishing)return;
    hideMenu();
    const count=(data.current||[]).length;
    $('endSave').disabled=!count;
    $('endMessage').textContent=count?
      count+(count===1?' Satz wird':' Sätze werden')+' im Verlauf gespeichert. Offene Eingaben zählen nicht. Beim Verwerfen gehen die Sätze und XP dieser Einheit verloren.':
      'Noch kein Satz gespeichert. Du kannst weitertrainieren oder die leere Einheit verwerfen.';
    $('endModal').style.display='flex';
  }
  function cancelEnd(){
    $('endModal').style.display='none';$('workMenuBtn').focus({preventScroll:true});
  }
  async function finish(keep){
    if(!state.day||state.finishing||$('endModal').style.display!=='flex')return;
    if(keep&&!data.current?.length)return;
    cancelEnd();
    if(keep){await finishWorkout();return;}
    discardWorkout(true);showHome();toast('Training verworfen.');
  }

  let releaseRepeat=null;
  function steppers(kind){
    releaseRepeat?.();
    for(const id of ['weightInput','repInput']){
      const input=$(id),weight=id==='weightInput',seconds=kind==='seconds'&&!weight;
      const group=document.createElement('span');group.className='value-stepper';
      const field=input.parentElement;
      field.before(group);group.append(field);
      const adjust=direction=>{
        const text=input.value.trim().replace(',','.');
        const parsed=text.match(/^(\d+(?:\.\d+)?)\s*(min\.?|sek\.?|s|sec\.?)?$/i);
        if(text&&!parsed)return;
        let value=Number(parsed?.[1]||0);
        if(seconds&&/^min/i.test(parsed?.[2]))value*=60;
        const scale=weight?10:1,max=weight?toDisplayWeight(10000):seconds?86400:10000;
        const next=Math.max(0,Math.min(max,(Math.round(value*scale)+direction)/scale));
        input.value=String(next)+(seconds?' s':'');
        input.dispatchEvent(new Event('input',{bubbles:true}));
      };
      for(const direction of [1,-1]){
        const button=document.createElement('button');
        button.type='button';button.className=direction===1?'step-more':'step-less';
        const label=weight?'Gewicht':seconds?'Sekunden':'Wiederholungen';
        button.setAttribute('aria-label',I18n.translate(label)+' '+I18n.translate(direction===1?'erhöhen':'verringern'));
        button.innerHTML='<svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#icon-chevron"/></svg>';
        if(direction===1)group.prepend(button);else group.append(button);
        let token=0,repeated=false;
        const stop=()=>{clearTimeout(token);token=0;if(releaseRepeat===stop)releaseRepeat=null;button.classList.remove('held');};
        button.addEventListener('pointerdown',event=>{
          if(event.button!==0||!event.isPrimary)return;
          releaseRepeat?.();repeated=false;releaseRepeat=stop;
          button.setPointerCapture(event.pointerId);
          const start=performance.now();
          const repeat=()=>{
            if(!button.isConnected||!state.day||state.timerEndsAt||document.hidden)return stop();
            repeated=true;button.classList.add('held');adjust(direction);
            const elapsed=performance.now()-start;
            token=setTimeout(repeat,elapsed>1650?45:elapsed>900?85:150);
          };
          token=setTimeout(repeat,360);
        });
        for(const name of ['pointerup','pointercancel','lostpointercapture','blur'])button.addEventListener(name,stop);
        button.addEventListener('contextmenu',event=>event.preventDefault());
        button.addEventListener('click',event=>{if(!repeated||event.detail===0)adjust(direction);repeated=false;});
      }
    }
  }
  window.addEventListener('blur',()=>releaseRepeat?.());
  return {progress,timer,steppers,openMenu,closeMenu,fullscreen,leave,pause,confirmEnd,cancelEnd,finish};
})();

// A drag moves a placeholder only. Commit one array splice on release, never on cancellation.
(()=>{
  const list=document.getElementById('editDayContainer'),scroller=document.querySelector('#planEditModal>.card');
  let drag=null;
  function lift(){
    const d=drag;if(!d||d.ghost||!d.card.isConnected)return;
    const rect=d.card.getBoundingClientRect();
    const ghost=document.createElement('div');ghost.className='order-ghost';
    const heading=d.card.querySelector('.edit-ex-heading').cloneNode(true);
    heading.querySelectorAll('[id]').forEach(n=>n.removeAttribute('id'));
    ghost.append(heading);ghost.setAttribute('aria-hidden','true');ghost.inert=true;
    ghost.style.width=rect.width+'px';ghost.style.left=rect.left+'px';
    document.body.append(ghost);d.ghost=ghost;
    d.offset=Math.max(0,Math.min(d.start-rect.top,ghost.offsetHeight));
    d.card.classList.add('sorting');scroller.classList.add('is-sorting');
    document.getElementById('orderFeedback').textContent='Übung angehoben';
    moveFrame();
  }
  function moveFrame(){
    const d=drag;
    if(!d?.ghost)return;
    if(!d.card.isConnected||!list.getClientRects().length)return finish(false);
    const bounds=scroller.getBoundingClientRect();
    const edge=65;
    const scroll=Math.max(-14,Math.min(14,(Math.max(0,d.y-bounds.bottom+edge)-Math.max(0,bounds.top+edge-d.y))/4));
    if(scroll)scroller.scrollTop+=scroll;
    d.ghost.style.top=Math.min(bounds.bottom-d.ghost.offsetHeight,Math.max(bounds.top,d.y-d.offset))+'px';
    const others=[...list.querySelectorAll('.edit-ex:not(.sorting)')];
    const before=others.find(el=>{const box=el.getBoundingClientRect();return d.y<box.top+box.height/2;})||null;
    if(d.card.nextElementSibling!==before){
      const old=others.map(el=>el.offsetTop);
      list.insertBefore(d.card,before);
      if(!matchMedia('(prefers-reduced-motion: reduce)').matches)others.forEach((el,i)=>{
        const shift=old[i]-el.offsetTop;
        if(shift)el.animate([{transform:'translateY('+shift+'px)'},{transform:'none'}],{duration:135,easing:'ease-out'});
      });
    }
    d.frame=requestAnimationFrame(moveFrame);
  }
  function finish(commit){
    const d=drag;if(!d)return;
    drag=null;clearTimeout(d.timer);cancelAnimationFrame(d.frame);
    if(list.hasPointerCapture(d.pointer))list.releasePointerCapture(d.pointer);
    if(!d.ghost)return;
    d.ghost.remove();d.card.classList.remove('sorting');scroller.classList.remove('is-sorting');
    if(!d.card.isConnected||!editPlanCopy)return;
    const destination=[...list.querySelectorAll('.edit-ex')].indexOf(d.card);
    if(commit&&destination!==d.from)moveEditEx(d.from,destination-d.from);
    else{
      if(!commit)renderEditDay();
      document.getElementById('editGrip'+d.from)?.focus({preventScroll:true});
      document.getElementById('orderFeedback').textContent='';
    }
  }
  list.addEventListener('pointerdown',event=>{
    const button=event.target.closest('.drag-handle');
    if(!button||drag||event.button!==0||!event.isPrimary)return;
    event.preventDefault();
    list.setPointerCapture(event.pointerId);
    drag={from:Number(button.dataset.index),card:button.closest('.edit-ex'),pointer:event.pointerId,start:event.clientY,y:event.clientY,timer:setTimeout(lift,220)};
  });
  list.addEventListener('pointermove',event=>{
    if(drag?.pointer!==event.pointerId)return;
    drag.y=event.clientY;
    if(!drag.ghost&&Math.abs(drag.start-drag.y)>5)lift();
  });
  list.addEventListener('pointerup',e=>{
    if(drag?.pointer!==e.pointerId)return;
    if(drag.ghost){drag.y=e.clientY;cancelAnimationFrame(drag.frame);moveFrame();}
    finish(true);
  });
  for(const name of ['pointercancel','lostpointercapture'])list.addEventListener(name,e=>{if(drag?.pointer===e.pointerId)finish(false);});
  window.addEventListener('blur',()=>finish(false));
  list.addEventListener('contextmenu',event=>{if(drag||event.target.closest('.drag-handle'))event.preventDefault();});
  document.addEventListener('keydown',event=>{
    if(drag&&event.key==='Escape'){event.preventDefault();event.stopImmediatePropagation();finish(false);return;}
    const grip=event.target.closest?.('.drag-handle');if(!grip||drag)return;
    const from=Number(grip.dataset.index),end=editPlanCopy.days[currentEditDayIndex].ex.length-1;
    const steps={ArrowDown:1,ArrowUp:-1,Home:-from,End:end-from};
    if(!Object.hasOwn(steps,event.key))return;
    event.preventDefault();moveEditEx(from,steps[event.key]);
    document.getElementById('editGrip'+(from+steps[event.key]))?.scrollIntoView({block:'nearest'});
  },true);
})();
