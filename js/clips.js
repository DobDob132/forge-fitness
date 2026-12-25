// Render a silent exercise video locally. No camera, microphone, remote files or upload.
globalThis.ForgeClips=(()=>{
  let dispose=()=>{};
  const clamp=n=>Math.min(1,Math.max(0,n));
  const ease=t=>clamp(t)**2*(3-2*clamp(t));
  const mix=(a,b,t)=>a+(b-a)*t;
  const point=(a,b,t)=>a.map((v,i)=>mix(v,b[i],t));
  // Sweep limb segments around their joints without shrinking them midway through a curl.
  function sweep(origin,a,p,b,q,t){
    const from=Math.atan2(p[1]-a[1],p[0]-a[0]),to=Math.atan2(q[1]-b[1],q[0]-b[0]);
    const theta=from+Math.atan2(Math.sin(to-from),Math.cos(to-from))*t;
    const length=mix(Math.hypot(p[1]-a[1],p[0]-a[0]),Math.hypot(q[1]-b[1],q[0]-b[0]),t);
    return [origin[0]+Math.cos(theta)*length,origin[1]+Math.sin(theta)*length];
  }
  function fixtures(a,b,t){
    if(!a||!b||a===b)return a||'';
    const coords=/-?\d+(?:\.\d+)?/g,targets=b.match(coords)||[];
    let i=0;
    return a.replace(coords,n=>{const dest=targets[i++];return dest==null||n===dest?n:String(mix(+n,+dest,t));});
  }
  function render(id,rig,position){
    const {frames,athlete}=rig;
    let t=ease((1-Math.abs(2*position-1)-.12)/.77),from=0,to=1;
    if(id==='burpee'){
      const seq=[0,1,0,2,0],step=Math.min(3,Math.floor(position*4));
      from=seq[step];to=seq[step+1];t=ease((position*4-step-.06)/.88);
    }
    const a=frames[from],b=frames[to];
    const legsT=id==='erg'?ease(t/.68):t,armsT=id==='erg'?ease((t-.53)/.47):t;
    const h=point(a.hip,b.hip,legsT);
    const s=sweep(h,a.hip,a.shoulder,b.hip,b.shoulder,id==='erg'?ease((t-.33)/.49):t);
    const legs=a.legs.map(([k,f,r],i)=>{
      const [k2,f2,r2]=b.legs[i];
      const foot=point(f,f2,legsT);
      const knee=point(k,k2,legsT);
      if(id==='squat'||id==='lunge'||id==='legpress'||id==='erg')knee[0]+=Math.sin(Math.PI*legsT)*4;
      return [knee,foot,mix(r||0,r2||0,legsT)];
    });
    const arms=a.arms.map((arm,i)=>{
      if(!arm||!b.arms[i])return null;
      const [elbow,hand]=arm,[elbow2,hand2]=b.arms[i];
      const fixed=['push','dips','pull','plank','side','calf','bench','incline','deadlift','lat','single','legpress'].includes(id);
      let e=point(elbow,elbow2,armsT),w=point(hand,hand2,armsT);
      if(!fixed){
        const anchor=p=>[p[0]+(a.props.front?(i?16:-16):0),p[1]];
        e=sweep(anchor(s),anchor(a.shoulder),elbow,anchor(b.shoulder),elbow2,armsT);
        w=sweep(e,elbow,hand,elbow2,hand2,armsT);
      }
      if(id==='push')e[0]-=5*Math.sin(Math.PI*t);
      if(id==='erg')w=point([s[0]+60,s[1]+14],hand2,armsT);
      return [e,w];
    });
    const props={...a.props,after:fixtures(a.props.after,b.props.after,t)};
    if(id==='hammer')props.load=String(mix(+a.props.load,+b.props.load,t));
    if(['erg','cable','triceps'].includes(id)){
      const [x,y]=arms[1][1];
      props.after=`<circle cx="${x}" cy="${y}" r="3" fill="#272435"/>`;
    }
    let background=fixtures(a.equipment,b.equipment,legsT);
    if(['erg','cable','triceps'].includes(id)){
      const [x,y]=arms[1][1];
      background=background.replace(/M[\d.]+ [\d.]+ L(?=211 |160 25)/g,'M'+x+' '+y+' L');
    }
    const flat=['plank','push','side','superman','situp'].includes(id);
    return `<svg xmlns="http://www.w3.org/2000/svg" width="720" height="420" viewBox="${flat?'-4 65 248 145':'-66 -5 372 217'}"><ellipse cx="120" cy="193" rx="98" ry="5" fill="#58425f" opacity=".14"/>${background.replace('@',athlete(h,s,legs,arms,props))}</svg>`;
  }
  function mount(id,name){
    dispose();
    const host=document.getElementById('movementClip');
    host.replaceChildren();host.hidden=!id;
    if(!id)return;
    const rig=ForgeMovements.clip(id),duration=id==='burpee'?7:4.8;
    host.innerHTML=`<div class="clip-stage"><video muted playsinline aria-hidden="true"></video><img alt=""><button type="button" class="clip-toggle" aria-label="Ausführungsvideo abspielen"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#icon-play"/></svg></button></div>
      <div class="clip-strip"><span>Ausführung</span><input type="range" min="0" max="1000" value="0" aria-label="Videoposition"><output>0:00</output></div>`;
    const find=key=>host.querySelector(key);
    const video=find('video'),poster=find('img'),bar=find('input'),toggle=find('button'),clock=find('output');
    const canvas=document.createElement('canvas');canvas.width=720;canvas.height=420;
    const ctx=canvas.getContext('2d');
    let position=0,frame=0,lastPaint=-1,playing=false,stream=null,closed=false,version=0;
    const source=p=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(render(id,rig,p));
    poster.src=source(0);poster.alt='Ausführung · '+name;
    function draw(p){
      const image=new Image(),request=++version;
      image.onload=()=>{
        if(closed||request!==version)return;
        if(!stream||!playing){poster.src=image.src;return;}
        ctx.fillStyle='#f3e7df';ctx.fillRect(0,0,720,420);ctx.drawImage(image,0,0);
      };
      image.src=source(p);
      bar.value=Math.round(1000*p);
      clock.textContent='0:0'+Math.floor(duration*p);
    }
    function play(on){
      cancelAnimationFrame(frame);playing=on;
      toggle.setAttribute('aria-label',on?'Ausführungsvideo pausieren':'Ausführungsvideo abspielen');
      toggle.querySelector('use').setAttribute('href',on?'#icon-pause':'#icon-play');
      host.classList.toggle('playing',on);
      if(!on){poster.hidden=false;video.pause();draw(position);return;}
      if(!stream&&canvas.captureStream){
        try{
          stream=canvas.captureStream(30);video.muted=true;video.srcObject=stream;
          video.onplaying=()=>{if(!closed&&playing)poster.hidden=true;};
        }catch{stream=null;}
      }
      if(stream)video.play().catch(()=>{stream?.getTracks().forEach(t=>t.stop());stream=null;poster.hidden=false;});
      const start=performance.now()-position*duration*1000;
      const tick=time=>{
        if(closed||!playing)return;
        if(document.hidden){play(false);return;}
        position=(Math.max(0,time-start)/(duration*1000))%1;
        if(time-lastPaint>=32){lastPaint=time;draw(position);}
        frame=requestAnimationFrame(tick);
      };
      frame=requestAnimationFrame(tick);
    }
    toggle.onclick=()=>play(!playing);
    bar.oninput=()=>{position=Number(bar.value)/1000;play(false);};
    dispose=()=>{
      closed=true;cancelAnimationFrame(frame);stream?.getTracks().forEach(t=>t.stop());
      video.srcObject=null;host.replaceChildren();dispose=()=>{};
    };
  }
  const modal=document.getElementById('techniqueModal');
  new MutationObserver(()=>{if(modal.style.display!=='flex')dispose();}).observe(modal,{attributes:true,attributeFilter:['style']});
  return {mount,render};
})();
