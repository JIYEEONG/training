/* All visit dates are Seoul calendar days, regardless of device timezone. */
const GARDEN=(()=>{
  const day=86400000;
  const startOfWeek=date=>date-((new Date(date).getUTCDay()+6)%7)*day;
  const stages=['첫 새싹','떡잎 두 장','어린 잎','잎이 무성해져요','줄기가 자라요','가지가 뻗어요','첫 꽃봉오리','여러 꽃봉오리','노란 꽃잎이 보여요','첫 국화가 열려요','두 송이가 피어요','국화가 활짝 피었어요'];
  const care={
    water:{label:'물 주기',done:'국화에 물을 줬어요.'},
    soil:{label:'흙 바꿔주기',done:'화분에 새 흙을 담았어요.'},
    food:{label:'영양제 주기',done:'국화에 영양을 보탰어요.'},
    song:{label:'노래 들려주기',done:'국화에게 짧은 노래를 들려줬어요.'}
  };
  function visit(garden,date){
    if(garden[date])return false;
    garden[date]={};
    return true;
  }
  function grow(garden,today){
    const thisWeek=startOfWeek(today), counts=new Map();
    for(const raw of Object.keys(garden)){
      const date=Number(raw);
      if(!Number.isFinite(date)||date>today)continue;
      const monday=startOfWeek(date);
      counts.set(monday,(counts.get(monday)||0)+1);
    }
    const passed=[...counts].filter(([monday,n])=>monday<thisWeek&&n>=3).length;
    return {stage:Math.min(stages.length,1+passed),visits:counts.get(thisWeek)||0};
  }
  function plantImage(stage){
    return '<img class="plant-picture" src="assets/garden/plant-'+String(stage).padStart(2,'0')+'.webp" alt="국화 '+stage+'단계, '+stages[stage-1]+'">';
  }
  function view(garden,today,act,paused,weather){
    const actions=garden[today]||{};
    const {stage,visits}=grow(garden,today);
    const complete=stage===stages.length;
    const status=actions.water?'오늘 물을 줬어요.':'오늘도 국화를 돌봐요.';
    const icon=id=>'<span class="care-art"><img src="'+GARDEN_MOTION.careImage(id)+'" alt=""></span>';
    return '<section class="garden-card" aria-labelledby="garden-heading">'+
      '<div class="garden-head"><h2 id="garden-heading">나의 국화</h2><span>'+stage+' / 12단계</span></div>'+
      '<figure class="garden-scene" data-stage="'+stage+'" data-slot="'+weather.slot+'" data-theme="'+weather.theme+'"><div class="garden-frame">'+
      '<div class="garden-backdrop">'+backdrop(weather)+'</div>'+plantImage(stage)+
      '<div class="garden-visitor-slot">'+GARDEN_MOTION.visitors(stage,weather.bugs)+'</div><div class="garden-effect-slot" aria-hidden="true"></div></div></figure>'+
      '<div class="garden-content"><div class="garden-feedback"><p class="garden-status" role="status">'+status+'</p>'+
      act('garden-motion',paused?'곤충 다시 움직이기':'곤충 움직임 멈추기','garden-pause',(weather.bugs.length?'':'hidden')+' aria-pressed="'+paused+'"')+'</div>'+
      '<div class="garden-actions" aria-label="국화 돌보기">'+Object.entries(care).map(([id,item])=>act('care',icon(id)+'<span>'+item.label+'</span>'+
      '<span class="care-done" aria-hidden="true" '+(actions[id]?'':'hidden')+'>✓</span>','care-button','data-care="'+id+'"')).join('')+'</div>'+
      '<p class="garden-week"><strong>이번 주 '+visits+'일 방문</strong><span>'+(complete?'국화가 활짝 피었어요.':visits>=3?'다음 주에 한 단계 자라요.':'주 3일 찾아오면 다음 주에 자라요.')+'</span></p></div></section>';
  }
  function backdrop(weather){
    return '<img class="garden-window" src="'+GARDEN_CLOCK.url(weather.theme)+'" alt=""><span class="garden-period">'+weather.name+'</span>';
  }
  function refresh(scene,weather,markup,paused){
    if(Number(scene.dataset.slot)===weather.slot)return;
    scene.dataset.slot=weather.slot;
    if(scene.dataset.theme!==weather.theme){
      scene.dataset.theme=weather.theme;
      scene.querySelector('.garden-backdrop').innerHTML=markup(backdrop(weather));
    }
    const bus=scene.querySelector('.garden-visitor-slot');
    const key=weather.bugs.join(',');
    if(bus.firstElementChild.dataset.bugs!==key)bus.innerHTML=markup(GARDEN_MOTION.visitors(Number(scene.dataset.stage),weather.bugs));
    scene.closest('.garden-card').querySelector('[data-action=garden-motion]').hidden=!weather.bugs.length;
    GARDEN_MOTION.setVisitors(scene,paused);
  }
  return {visit,grow,view,care,refresh};
})();
