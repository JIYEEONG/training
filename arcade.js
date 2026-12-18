/* Mobile learning games. The existing app owns persistence and records. */
const ARCADE_UI = (() => {
  const C=ARCADE_CONTENT;
  let host,filter='all';
  const groups=Object.keys(C.areas);
  const filterPictures={all:'1f4d7',L:'260e',S:'1f68f',O:'1f4c5',M:'1f511',A:'1f453',E:'1f45c'};
  const getGame=id=>C.games.find(game=>game.id===id);
  const text=value=>String(value).replace(/[<>&"']/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'}[c]));
  const action=(name,label,attrs='',cls='arc-btn')=>'<button type="button" class="'+cls+'" data-arc="'+name+'" '+attrs+'>'+label+'</button>';
  const to=(route,label,cls='arc-btn')=>'<a class="'+cls+'" href="#'+route+'">'+label+'</a>';
  const form=(shape,label='')=>'<span class="ink-mark mark-'+shape+'" aria-hidden="true"></span>'+(label?'<span>'+text(label)+'</span>':'');
  const optionLabel=(name,allow=true)=>image(name)+(allow?'<span class="arc-option-label">'+text(name)+'</span>':'');
  const art=id=>PICTURE_BOOK.img(PICTURE_BOOK.covers[id],true);
  function image(name){
    const src=C.props[name]?.file||C.plants.find(p=>p[0]===name)?.[1];
    return src?'<img src="'+src+'" alt="">':'';
  }
  function catalogue(){
    const shown=C.games.filter(g=>filter==='all'||g.area===filter);
    const {gameResume,quiz,test}=host.get();
    const resume=gameResume?'game/'+gameResume.game+'/'+gameResume.level:test?'test/'+test.id:quiz&&!quiz.slot?'quiz':null;
    return '<div class="arc-root arc-library"><section class="arc-hero"><div class="arc-art"><img src="assets/scenes/scene-14.webp" alt="동네 광장에서 만난 정희와 영수"></div><div class="arc-hero-text"><span class="arc-eyebrow">놀이마당</span><h1>생활 속 그림 학습</h1><p>한 번에 세 문제, 내 속도로 풀어요.</p>'+
      (resume?to(resume,'하던 학습 이어하기','arc-btn main'):'')+'</div></section>'+
      '<div class="arc-section-head"><h2>학습 고르기</h2><span>'+shown.length+'가지</span></div>'+
      '<div class="arc-filter" role="group" aria-label="학습 영역">'+['all',...groups].map(code=>action('filter','<img alt="" src="assets/icons/'+filterPictures[code]+'.png">'+(code==='all'?'전체':C.areas[code]),
        'data-code="'+code+'" aria-pressed="'+(filter===code)+'"','arc-chip')).join('')+'</div>'+
      '<div class="arc-deck">'+shown.map((game,i)=>to('levels/'+game.id,'<div class="arc-thumbnail color-'+(groups.indexOf(game.area)%6)+'">'+art(game.id)+'</div><div class="arc-card-copy"><span class="arc-kicker">'+C.areas[game.area]+'</span><h3>'+game.title+'</h3><span class="arc-arrow" aria-hidden="true">›</span></div>',
        'arc-game-card')).join('')+'</div>'+
      '<section class="arc-other"><h2>생활 테스트와 그림 문제</h2><p>큰 그림 54문항과 생활 테스트도 열 수 있어요.</p>'+to('activities','생활 테스트와 그림 문제 열기')+'</section></div>';
  }
  const intro={
    request:['시장에 왔어요',['정희','가게에서 원하는 물건을 어떻게 부탁할까요?'],['영수','무엇이 필요한지 한 가지씩 말해 봐요.']],
    pairs:['도서관에 가요',['영수','책을 읽으러 같이 가요.'],['정희','장소마다 어떤 물건을 쓰는지 생각해 봐요.']],
    clock:['오늘 약속을 확인해요',['정희','오늘 언제 만나기로 했지요?'],['영수','메모를 보며 시간을 하나씩 확인해요.']],
    notice:['시장 앞 안내판',['영수','여기에 다음 모임 안내가 있어요.'],['정희','요일과 장소를 함께 살펴봐요.']],
    packing:['외출을 준비해요',['정희','나가서 어떤 일을 할지 먼저 정해 볼까요?'],['영수','그 일에 필요한 물건을 가방에 담아요.']],
    order:['집에서 할 일을 살펴요',['영수','할 일이 여러 가지예요.'],['정희','먼저 할 일부터 하나씩 골라 봐요.']]
  };
  function roles(id){
    if(id==='plants')return '<aside class="arc-role"><img src="assets/scenes/scene-13.webp" alt=""><div><b>선반 한쪽에 놓인 화분</b><p>물 주기 전에 어느 칸에 무엇이 있는지 살펴봐요.</p></div></aside>';
    const prompt=intro[id];
    if(!prompt)return PICTURE_BOOK.panel(PICTURE_BOOK.covers[id]);
    return '<aside class="arc-role">' + art(id) + '<div><b>'+prompt[0]+'</b>'+
      prompt.slice(1).map(([name,line])=>'<p><strong>'+name+'</strong> '+line+'</p>').join('')+'</div></aside>';
  }
  function level(id){
    const g=getGame(id);if(!g)return catalogue();
    return '<div class="arc-root arc-steps">'+to('learn','← 학습 목록','arc-back')+
      '<div class="arc-step-head"><div class="arc-sticker">'+art(g.id)+'</div><div><span class="arc-eyebrow">'+C.areas[g.area]+'</span><h1>'+g.title+'</h1><p>'+g.help+'</p></div></div>'+
      roles(g.id)+'<h2>단계를 골라요</h2><div class="arc-levels">'+C.levels.map((label,i)=>{
        const saved=host.get().gameRuns?.[id+'/'+(i+1)];
        return to('game/'+id+'/'+(i+1),'<b>'+label+'</b><span>'+g.steps[i]+'</span><span class="arc-level-action">'+(saved&&!saved.done?'이어하기':'시작')+' ›</span>','arc-level level-'+i);
      }).join('')+'</div></div>';
  }
  function getRun(id,lvl){
    const s=host.get();
    s.gameRuns ||= {};
    const tag=id+'/'+lvl;
    if(!s.gameRuns[tag])s.gameRuns[tag]={game:id,level:lvl,index:0,picks:[],reveal:false,status:null,correct:0,attempted:0,hint:false,done:false};
    return s.gameRuns[tag];
  }
  function memorize(q,run){
    if(!q.preview||run.reveal)return '';
    if(q.mode==='digits'){
      return '<section class="arc-paper"><h2>이 번호를 기억하세요</h2><p class="arc-digits">'+q.preview.join(' → ')+'</p><p>실제 전화번호는 아니에요. 선의 모양으로 기억해 보세요.</p>'+
        keypad(q.preview,true)+action('reveal','기억했어요','','arc-btn main full')+'</section>';
    }
    const columns=q.mode==='plants'?'plant-grid':'tray-grid';
    return '<section class="arc-paper"><h2>'+ (q.mode==='plants'?'화분이 놓인 자리를 보세요':'물건을 순서대로 살펴봐요')+'</h2>'+
      '<div class="'+columns+'">'+q.preview.map((name,i)=>'<div class="arc-still"><strong>'+(i+1)+(q.mode==='plants'?'번':'번째')+'</strong>'+optionLabel(name)+'</div>').join('')+'</div>'+
      action('reveal','기억했어요','','arc-btn main full')+'</section>';
  }
  function lines(seq){
    const pos=d=>[Number(d-1)%3,Math.floor(Number(d-1)/3)].map(n=>(n+0.5)*100/3);
    return seq.slice(1).map((digit,i)=>{
      const [x,y]=pos(seq[i]),[x2,y2]=pos(digit);
      return '<span class="number-line" style="--x:'+x+'%;--y:'+y+'%;--len:'+Math.hypot(x2-x,y2-y)+'%;--a:'+Math.atan2(y2-y,x2-x)+'rad"></span>';
    }).join('');
  }
  function keypad(seq,staticMode=false,disabled=false){
    return '<div class="arc-keypad" aria-label="숫자판"><div class="ink-lines" aria-hidden="true">'+lines(seq)+'</div>'+
      ['1','2','3','4','5','6','7','8','9'].map(x=>'<div class="arc-key-cell">'+(staticMode?
        '<span class="arc-key '+(seq.includes(x)?'marked':'')+'">'+x+'</span>':
        action('pick',x,'data-value="'+x+'" aria-pressed="'+seq.includes(x)+'" '+(disabled?'disabled':''),'arc-key'))+'</div>').join('')+'</div>';
  }
  function choices(q,run){
    const blocked=run.status!==null;
    if(q.mode==='digits')return keypad(run.picks,false,blocked);
    let css='arc-options';
    if(q.mode==='plants')css+=' plant-grid';
    if(q.mode==='route'||q.mode==='find')css+=' arc-board';
    if(q.mode==='pattern')css+=' pattern-options';
    const base='<div class="'+css+'">'+q.options.map((value,i)=>{
      const chosen=run.picks.includes(value);
      let body=optionLabel(value);
      if(q.mode==='plants')body='<span class="vacant-shelf">'+value+'번 자리</span>';
      if(q.mode==='route')body='<span class="arc-map-name">'+text(value)+'</span>'+(q.start===i?'<strong>출발</strong>':'');
      if(q.mode==='find')body=form(q.shows[i]);
      if(q.mode==='pattern')body='<div class="pattern-row">'+q.shows[i].map(s=>form(s)).join('')+'</div><span>'+value+'번 보기</span>';
      const alt=q.mode==='find'?value+'번째 '+C.symbols[q.shows[i]]:q.mode==='pattern'?value+'번 보기 '+q.shows[i].map(s=>C.symbols[s]).join(', '):'';
      const ord=chosen&&q.mode==='sequence'?'<span class="pick-order">'+(run.picks.indexOf(value)+1)+'</span>':'';
      return action('pick',ord+body,'data-value="'+text(value)+'" aria-pressed="'+chosen+'" '+(alt?'aria-label="'+text(alt)+'" ':'')+
        (q.mode==='route'&&q.start===i?'data-start="true" ':'')+(blocked?'disabled':''),'arc-choice');
    }).join('')+'</div>';
    if(q.mode==='find')return '<div class="arc-model">'+form(q.target,C.symbols[q.target])+'</div>'+base;
    if(q.mode==='pattern')return '<div class="arc-model pattern-row" aria-label="기준 무늬: '+q.target.map(s=>C.symbols[s]).join(', ')+'">'+q.target.map(s=>form(s)).join('')+'</div>'+base;
    return base;
  }
  function game(id,lvl){
    const g=getGame(id);
    if(!g)return catalogue();
    if(![1,2,3].includes(lvl))return level(id);
    const s=host.get(),run=getRun(id,lvl);
    if(!run.done){s.gameResume=run;host.save();}
    if(run.done){
      return '<div class="arc-root arc-steps">'+to('levels/'+id,'← 단계 고르기','arc-back')+
        '<section class="arc-paper arc-result"><div class="arc-sticker">'+art(g.id)+'</div><h1>세 문제를 마쳤어요</h1><p>'+g.title+' · '+C.levels[lvl-1]+'</p><strong>'+run.correct+' / '+run.attempted+'문제 맞았어요</strong><p>건너뛴 문제 '+(3-run.attempted)+'개</p>'+
         '<div class="arc-row">'+action('replay','다시 하기','','arc-btn main')+to('learn','다른 학습')+to('record','기록 보기')+'</div></section></div>';
    }
    const q=C.make(id,lvl,run.index);
    const preview=q.preview&&!run.reveal;
    const clue=PICTURE_BOOK.clue(id,lvl,run.index,q);
    const response=run.status!==null;
    const limit=q.answer.length;
    const sentence=q.mode==='find'?C.symbols[q.target]+' 칸 '+q.answer.length+'개':q.answer.join(q.mode==='sequence'||q.mode==='digits'?' → ':' · ');
    return '<div class="arc-root arc-playing">'+to('levels/'+id,'← 단계 고르기','arc-back')+
      '<div class="arc-progress"><span>'+C.levels[lvl-1]+'</span><span>'+(run.index+1)+' / 3</span><progress value="'+(run.index+1)+'" max="3" aria-label="학습 진행"></progress></div>'+
      '<h1>'+g.title+'</h1>'+
      (preview ? '<div class="study-surface" data-picture>'+PICTURE_BOOK.img(PICTURE_BOOK.covers[id],true)+memorize(q,run)+PICTURE_BOOK.expand+'</div>':'<section class="arc-paper"><h2>'+text(clue.prompt)+'</h2>'+
        (q.preview?'':clue.scene)+
        (q.mode==='route'?'<p class="arc-note">표시된 출발 칸에서 시작해요.</p>':'')+choices(q,run)+
        (['find','set','sequence','digits'].includes(q.mode)?'<p class="arc-count">선택 '+run.picks.length+' / '+limit+'</p>':'')+
        (run.hint&&!response?'<p class="arc-note hint">'+(q.preview?'그림을 다시 보면 그 문제는 복습으로 기록해요.':'첫 조건부터 천천히 확인해 보세요.')+'</p>':'')+
        (response?'<p class="arc-feedback '+(run.status==='done'?'good':'try')+'" role="status">'+(run.status==='done'?'맞았어요!':'함께 확인해요.')+' <strong>'+text(sentence)+'</strong></p>'+
         action('next',run.index===2?'결과 보기':'다음 문제','','arc-btn main full') :
         '<div class="arc-row">'+action('submit','답 확인',run.picks.length===limit?'':'disabled','arc-btn main full')+
          (q.mode==='sequence'||q.mode==='digits'?action('undo','한 번 지우기',run.picks.length?'':'disabled'):'')+
          (q.preview?action('review','다시 보기'):action('hint','도움 보기'))+'</div>')+'</section>')+
      (!response?'<div class="arc-row">'+to('learn','잠시 쉬기')+action('skip','건너뛰기')+'</div>':'')+'</div>';
  }
  function attach(env){
    host=env;
    host.main.addEventListener('click',ev=>{
      const b=ev.target.closest('[data-arc]');if(!b||b.disabled)return;
      const a=b.dataset.arc;
      if(a==='filter'){
        filter=b.dataset.code;host.render();
        host.main.querySelector('[data-arc=filter][aria-pressed=true]')?.focus({preventScroll:true});
        return;
      }
      const [page,id,n]=host.route(),lvl=Number(n);
      if(page!=='game'||!getGame(id)||![1,2,3].includes(lvl))return;
      const s=host.get(),r=getRun(id,lvl);
      const question=C.make(id,lvl,r.index);
      const ordered=question.mode==='sequence'||question.mode==='digits';
      function finish(){
        r.done=true;
        if(s.gameResume?.game===id&&s.gameResume.level===lvl)s.gameResume=null;
      }
      if(a==='replay'&&r.done){delete s.gameRuns[id+'/'+lvl];host.save();host.render(true);return;}
      if(r.done)return;
      if(a==='reveal'){r.reveal=true;}
      if(a==='review'&&question.preview&&r.status===null){r.reveal=false;r.hint=true;r.picks=[];}
      if(a==='hint'){r.hint=true;}
      if(a==='pick'&&r.status===null){
        const value=b.dataset.value,found=r.picks.indexOf(value);
        if(!question.options.includes(value))return;
        if(question.answer.length===1)r.picks=found===0?[]:[value];
        else if(found>=0&&!ordered)r.picks.splice(found,1);
        else if(found<0&&r.picks.length<question.answer.length)r.picks.push(value);
        else return;
      }
      if(a==='undo'&&r.status===null)r.picks.pop();
      if(a==='submit'&&r.status===null&&r.picks.length===question.answer.length){
        const correct=ordered ? r.picks.every((x,i)=>x===question.answer[i]) : r.picks.every(x=>question.answer.includes(x));
        r.status=correct?'done':'retry';
        r.attempted++;
        if(correct)r.correct++;
        host.log({game:id,code:getGame(id).area,level:lvl,index:r.index,status:r.status,hint:r.hint});
      }
      if(a==='skip'&&r.status===null){
        host.log({game:id,code:getGame(id).area,level:lvl,index:r.index,status:'skip',hint:r.hint});
        if(r.index===2)finish();else Object.assign(r,{index:r.index+1,picks:[],reveal:false,status:null,hint:false});
      }
      if(a==='next'&&r.status!==null){
        if(r.index===2)finish();else Object.assign(r,{index:r.index+1,picks:[],reveal:false,status:null,hint:false});
      }
      host.save();
      host.render(['reveal','review','next','skip'].includes(a));
      if(a==='pick') [...host.main.querySelectorAll('[data-arc=pick]')].find(x=>x.dataset.value===b.dataset.value)?.focus({preventScroll:true});
      if(a==='submit')host.main.querySelector('[data-arc=next]')?.focus({preventScroll:true});
    });
  }
  return {catalogue,level,game,attach};
})();
