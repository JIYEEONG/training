/* Movement is drawn in the flower image's square coordinate space. */
const GARDEN_MOTION=(()=>{
  const motionPreference=matchMedia('(prefers-reduced-motion: reduce)');
  const tops=[206,186,168,150,82,67,60,38,44,39,32,25];
  const labels={water:'물을 주고 있어요.',soil:'새 흙을 담고 있어요.',food:'영양을 보태고 있어요.',song:'노래를 들려주고 있어요.'};
  let interaction, audio;
  const careImage=id=>'assets/garden/care-'+id+'.webp';
  const tool=(id,x,y,w,h)=>'<image class="garden-tool-art" href="'+careImage(id)+'" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'"/>';
  const sprite=(name,w,h,cls='')=>'<image class="'+cls+'" href="assets/garden/'+name+'-sprite.webp" x="'+(-w/2)+'" y="'+(-h/2)+'" width="'+w+'" height="'+h+'"/>';
  const trail='<path class="flight-streak" d="M-15 -2Q-28 -6 -34 1M-19 6Q-26 5 -31 10"/><circle class="flight-glint" cx="-38" cy="-2" r="2"/><circle class="flight-glint" cx="-45" cy="6" r="1.3"/>';
  function flier(id,enter,loop,duration,w,h){
    return '<g class="garden-flier '+id+'">'+
      '<animateMotion id="'+id+'-arrival" data-entry begin="indefinite" dur="3.2s" fill="freeze" rotate="auto" path="'+enter+'"/>'+
      '<animateMotion begin="'+id+'-arrival.end+0.001s" dur="'+duration+'s" repeatCount="indefinite" rotate="auto" path="'+loop+'"/>'+
      '<g aria-hidden="true">'+trail+'</g><g transform="rotate(90)">'+sprite(id,w,h,'flutter')+'</g></g>';
  }
  function visitors(stage,bugs){
    const top=tops[stage-1], around=Math.max(26,top-12), below=Math.min(239,top+105);
    const left=stage>=10?48:stage>=6?82:112;
    const beePath='M292 '+(around+40)+' C273 '+around+' 228 '+(around+8)+' 187 '+(around+14)+
      ' S'+left+' '+(around+10)+' '+(left-9)+' '+(around+62)+' Q'+(left-4)+' '+(below+15)+' 160 '+(below+17)+
      ' Q250 '+(below+31)+' 286 '+(below+6)+' Q318 '+(below-18)+' 292 '+(around+40)+' Z';
    const butterflyPath='M'+(left-5)+' '+(around+35)+' C'+(left-10)+' '+(around-3)+' 155 '+Math.max(20,around-32)+' 200 '+Math.max(25,around-15)+
      ' S301 '+(around-3)+' 312 '+(around+47)+' Q330 '+(below+21)+' 271 '+(below+28)+
      ' C213 '+(below+48)+' '+(left-32)+' '+(below+55)+' '+(left-5)+' '+(around+35)+' Z';
    return '<svg class="garden-creatures" data-bugs="'+bugs.join(',')+'" viewBox="0 0 358 358" aria-hidden="true" '+(bugs.length?'':'hidden')+'>'+
      '<g class="garden-rest">'+(bugs.includes('bee')?'<g transform="translate(299 95)">'+sprite('bee',39,33)+'</g>':'')+
      (bugs.includes('butterfly')?'<g transform="translate(65 67)">'+sprite('butterfly',50,38)+'</g>':'')+
      (bugs.includes('ladybug')?'<g transform="translate(229 236)">'+sprite('ladybug-walk',21,22)+'</g>':'')+'</g>'+
      '<g class="garden-moving">'+
      (bugs.includes('bee')?flier('bee','M327 45 Q313 29 315 '+around+' T292 '+(around+40),beePath,25,39,32):'')+
      (bugs.includes('butterfly')?flier('butterfly','M32 99 Q37 39 '+(left-5)+' '+(around+35),butterflyPath,34,49,37):'')+
      (bugs.includes('ladybug')?'<g class="garden-ladybug">'+
      '<animateMotion id="ladybug-arrival" data-entry begin="indefinite" dur="4.8s" fill="freeze" rotate="auto" path="M329 159 C320 103 302 163 288 180 Q275 217 228 225"/>'+
      '<animateMotion begin="ladybug-arrival.end+0.95s" dur="30s" repeatCount="indefinite" rotate="auto" calcMode="linear" keyTimes="0;.30;.45;.82;1" keyPoints="0;.37;.37;.83;1" path="M228 225 C198 214 143 214 118 227 Q98 242 124 254 C151 273 216 275 236 252 Q249 239 228 225 Z"/>'+
      '<g><set attributeName="opacity" to="0" begin="ladybug-arrival.end+0.001s" dur="0.05s" fill="freeze"/>'+trail+'<g transform="rotate(90)">'+sprite('ladybug-fly',34,24,'flutter')+'</g></g>'+
      '<g opacity="0"><set attributeName="opacity" to="1" begin="ladybug-arrival.end+0.001s" dur="0.05s" fill="freeze"/>'+
      '<path class="landing-ring" d="M-15 0a15 8 0 1 0 30 0a15 8 0 1 0-30 0"><animate attributeName="opacity" from=".9" to="0" begin="ladybug-arrival.end+0.001s" dur="0.75s" fill="freeze"/></path>'+
      '<g class="walk-tracks"><ellipse cx="-15" cy="-5" rx="2.1" ry="1.1"/><ellipse cx="-19" cy="4" rx="2.1" ry="1.1"/><ellipse cx="-24" cy="-4" rx="1.5" ry=".9"/></g>'+
      '<g transform="rotate(90)">'+sprite('ladybug-walk',22,23,'walking')+'</g></g></g>':'')+'</g></svg>';
  }
  function setVisitors(scene,paused){
    const svg=scene.querySelector('.garden-creatures');
    const entry=svg.querySelector('[data-entry]');
    const supported=typeof svg.pauseAnimations==='function'&&typeof entry?.beginElement==='function';
    const reduced=motionPreference.matches||!supported;
    svg.dataset.quiet=String(reduced);
    if(svg.hasAttribute('hidden')||!supported)return;
    if(reduced){svg.pauseAnimations();return;}
    if(!svg.dataset.started){
      svg.unpauseAnimations();
      svg.dataset.started='true';
      for(const entry of svg.querySelectorAll('[data-entry]'))entry.beginElement();
    }
    svg[paused?'pauseAnimations':'unpauseAnimations']();
    svg.classList.toggle('motion-paused',paused);
  }
  function effect(id,stage){
    const y=Math.max(72,Math.min(145,tops[stage-1]-24));
    const start='<svg class="garden-effect effect-'+id+'" viewBox="0 0 358 358" aria-hidden="true"><g class="effect-arrival">';
    if(id==='water'){
      const left=57, width=108, height=84;
      return start+'<g transform="rotate(22 111 '+(y+42)+')">'+tool(id,left,y,width,height)+'</g>'+
        '<g class="water-flow"><path d="M166 '+(y+30)+'Q185 '+(y+48)+' 170 229"/><path d="M168 '+(y+31)+'Q197 '+(y+44)+' 188 231"/>'+
        '<path d="M171 '+(y+33)+'Q212 '+(y+50)+' 207 230"/></g>'+
        '<ellipse class="water-ripple" cx="184" cy="229" rx="19" ry="5"/></g></svg>';
    }
    if(id==='soil'){
      return start+'<g class="soil-tool">'+tool(id,74,109,96,102)+'</g>'+
        '<g class="soil-grains"><path d="M155 188l4 -4 5 3 1 4-9 2z"/><path d="M171 190l5 -3 4 4-3 4-7 -1z"/>'+
        '<circle cx="169" cy="184" r="3"/><circle cx="181" cy="187" r="2.7"/></g></g></svg>';
    }
    if(id==='food'){
      return start+'<g class="food-tool">'+tool(id,217,100,61,99)+'</g>'+
        '<g class="food-grains"><circle cx="219" cy="181" r="4"/><circle cx="211" cy="188" r="4"/><circle cx="200" cy="191" r="3"/><circle cx="197" cy="184" r="3"/></g></g></svg>';
    }
    const note='<path d="M0 14V-10L15-15V-9L0-5 M0 12C0 18-13 21-13 16S0 8 0 12Z"/>';
    return start+tool(id,231,223,97,100)+'<g class="song-notes"><g transform="translate(218 195)">'+note+'</g><g transform="translate(257 154)">'+note+'</g>'+
      '<g transform="translate(285 183)">'+note+'</g></g></g></svg>';
  }
  function stop(){
    if(!interaction)return;
    interaction.cancel.abort();
    clearTimeout(interaction.timer);
    interaction.layer.replaceChildren();
    interaction=null;
  }
  async function song(signal){
    const Audio=window.AudioContext||window.webkitAudioContext;
    if(!Audio)return;
    try{
      audio ||= new Audio();
      await audio.resume();
      if(signal.aborted)return;
      const notes=[392,440,523.25,440,392,329.63,392];
      const voices=[], start=audio.currentTime+.025;
      signal.addEventListener('abort',()=>{
        for(const [tone,gain] of voices){
          tone.disconnect();gain.disconnect();tone.stop();
        }
      },{once:true});
      notes.forEach((frequency,i)=>{
        const time=start+i*.24,tone=audio.createOscillator(), gain=audio.createGain();
        tone.type='sine';tone.frequency.value=frequency;
        gain.gain.setValueAtTime(.0001,time);
        gain.gain.exponentialRampToValueAtTime(.045,time+.035);
        gain.gain.exponentialRampToValueAtTime(.0001,time+.27);
        tone.connect(gain);gain.connect(audio.destination);
        voices.push([tone,gain]);tone.start(time);tone.stop(time+.28);
      });
    }catch{/* The note animation still works if the browser cannot play audio. */}
  }
  function play(scene,id,onStart,onEnd,markup){
    stop();
    const layer=scene.querySelector('.garden-effect-slot');
    const cancel=new AbortController();
    layer.innerHTML=markup(effect(id,Number(scene.dataset.stage)));
    onStart(labels[id]);
    if(id==='song')void song(cancel.signal);
    const duration=id==='song'?1900:id==='water'?1700:1500;
    interaction={layer,cancel,timer:setTimeout(()=>{stop();onEnd();},duration)};
  }
  return {visitors,setVisitors,play,stop,careImage};
})();
