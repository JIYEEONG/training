const GARDEN_CLOCK=(()=>{
  const slots=10*60*1000;
  const storageKey='norimadang-garden-visitors-v1';
  const bugs=['bee','butterfly','ladybug'];
  const periods=[
    ['dawn','새벽',0],['morning','아침',6],['midday','점심',11],['afternoon','오후',14],['evening','저녁',19]
  ];
  const formatter=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Seoul',hour:'numeric',hourCycle:'h23'});
  let remembered;
  function draw(rand=Math.random){
    const available=[...bugs];
    const count=Math.floor(rand()*4);
    return Array.from({length:count},()=>available.splice(Math.floor(rand()*available.length),1)[0]).sort();
  }
  function read(now=Date.now()){
    const slot=Math.floor(now/slots);
    let stored;
    try{stored=JSON.parse(localStorage.getItem(storageKey));}catch{}
    if(stored?.slot===slot&&Array.isArray(stored.bugs)&&stored.bugs.every(id=>bugs.includes(id))&&new Set(stored.bugs).size===stored.bugs.length){
      remembered=stored;
    }
    if(remembered?.slot!==slot){
      remembered={slot,bugs:draw()};
      try{localStorage.setItem(storageKey,JSON.stringify(remembered));}catch{}
    }
    const hour=Number(formatter.format(now));
    const [theme,name]=periods.findLast(([, ,starts])=>hour>=starts);
    return {slot,bugs:remembered.bugs,theme,name};
  }
  const untilNext=(now=Date.now())=>slots-(now%slots);
  const url=theme=>'assets/garden/window-'+theme+'.webp';
  return {draw,read,untilNext,url};
})();
