(() => {
 const sceneDescriptions={3:'찻집 식탁에서 주전자로 차를 따르는 두 사람',4:'비 내리는 현관과 우산꽂이',5:'책장이 있는 도서관에서 책을 주고받는 두 사람',6:'부엌에서 식사를 준비하는 어르신',8:'채소와 먹거리를 진열한 시장 가게',9:'수화기를 귀에 대고 이야기하는 어르신'};
 const A={L:['말','260e','부탁과 뜻을 알아봐요'],S:['자리','1f68f','물건의 위치와 길을 찾아요'],O:['오늘','1f4c5','시간과 주변을 살펴요'],M:['기억','1f511','본 그림을 떠올려요'],A:['집중','1f453','필요한 것을 골라요'],E:['계획','1f45c','할 일과 순서를 정해요']};
 function contextFor(slot){
  if(slot.scene.startsWith('scene:'))return '';
  const byArea={L:1,S:7,O:15,M:2,A:12,E:7};
  const byItem={'BG-A1-02':8,'BG-A2-01':8,'BG-A3-01':8,'BG-E2-03':8,'BG-E3-03':8,'BG-M2-02':8,'BG-M2-03':11,'BG-S2-01':8,'BG-L3-01':1,'BG-O1-01':11,'BG-O3-02':11,'BG-E2-02':5};
  return '<div class="board-setting">'+PICTURE_BOOK.img(byItem[slot.id]||byArea[slot.code],true)+'</div>';
 }
 const levels=['','쉬움','보통','도전'];
 const tabs=[['home','홈','1f3e0'],['learn','학습','1f4d7'],['record','내 기록','1f4c5'],['chat','AI 챗봇','260e'],['data','내 정보','270e']];
 const loc=()=>location.hash.slice(1).split('/').filter(Boolean);
 const markup=html=>html;
 const main=document.querySelector('#main'), nav=document.querySelector('#navigation'), dialog=document.querySelector('#dialog');
 const items={
  tofu:['두부','tofu.webp'],apple:['사과','apple.webp'],milk:['우유','milk.webp'],onion:['양파','onion.webp'],
  umbrella:['우산','umbrella.webp'],basket:['장바구니','basket.webp'],mirror:['손거울','mirror.webp'],coat:['우비','coat.webp'],
  mat:['돗자리','mat.webp'],hat:['모자','hat.webp'],parasol:['양산','parasol.webp'],ladle:['주걱','ladle.webp']
 };
 const templates={
  practice:{title:'장보기 연습',intro:'사과와 우유를 골라 보세요.',pool:['tofu','apple','milk','onion'],limit:2},
  rain:{title:'비 오는 날 장보기',intro:'비를 피하고 장을 담을 물건을 하나씩 골라 주세요.',pool:['umbrella','basket','mirror','coat'],limit:2,compare:[
   ['비를 피할 물건을 하나 골라 주세요.',['umbrella','mirror']],['장을 담을 물건을 하나 골라 주세요.',['basket','mirror']]]},
  picnic:{title:'햇빛 아래 소풍',intro:'햇빛을 가릴 물건과 바닥에 깔 물건을 하나씩 골라 주세요.',pool:['mat','hat','parasol','ladle'],limit:2,compare:[
   ['햇빛을 가릴 물건을 하나 골라 주세요.',['parasol','ladle']],['바닥에 깔 물건을 하나 골라 주세요.',['ladle','mat']]]}
 };
 const initial=()=>({
   schedule:[{id:'walk',time:'14:00',title:'동네 산책',done:false},{id:'call',time:'16:00',title:'가족과 안부 전화',done:false}],
   profile:{alias:'봄',pace:'큰 그림을 천천히',family:'',relation:'',sharing:false,preferences:''},learn:{},results:[],mandatory:{},tests:[],test:null,quiz:null,chat:[],large:false
 });
 const key='baekgu-concept-step08-v1';
 let saved;
 try{saved=JSON.parse(localStorage.getItem(key));}catch{}
 let state={...initial(),...saved};
 state.garden ||= {};
 state.tutor={ratings:{},practiceIndex:0,...state.tutor};
 const calendar=LEARNING_CALENDAR;
 const legacySchedule=state.schedule.some(item=>!AGENDA.parse(item.date)||!['study','personal'].includes(item.kind));
 if(legacySchedule)state.schedule=state.schedule.map(item=>({...item,date:AGENDA.parse(item.date)?item.date:AGENDA.key(calendar.today()),kind:item.kind==='study'?'study':'personal'}));
 let agendaBack='schedule', addingSchedule=false;
 let scheduleDraft={};
 // Reset only the old demo offset. Existing weekly submissions and paused work keep their dates.
 const newCalendar=!state.weeklyVersion||!Number.isFinite(state.planStart);
 if(!Number.isFinite(state.planStart)||(!state.weeklyVersion&&!state.quiz?.slot&&
    !Object.keys(state.mandatory).length&&!state.results.some(r=>r.mode==='required'))){
   state.planStart=calendar.defaultStart();
 }
 state.weeklyVersion=1;
 state.weekDrafts ||= {};
 const planWeek=()=>calendar.safeWeek(state.planStart);
 let planDisplay='calendar', shownMonth=null;
 let lastLearning=null;
 let mode=state.planMode||'initial', code='M', level=1, dataTab='self';
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const icon=(id,cls='')=>'<img class="'+cls+'" src="assets/icons/'+id+'.png" alt="">';
 const visualTitle=(tag,label,pic)=>'<'+tag+' class="visual-title">'+icon(pic)+'<span>'+label+'</span></'+tag+'>';
 const avatar=(label='')=>'<span class="baekgu-avatar"><img src="assets/baekgu.png" alt="'+label+'"></span>';
 const art=id=>'<img src="assets/market/'+items[id][1]+'" alt="">';
 const welcome=PICTURE_BOOK.img(14);
 const href=(where,text,kind='btn')=>'<a class="'+kind+'" href="#'+where+'">'+text+'</a>';
 const act=(name,label,kind='btn',attr='')=>'<button class="'+kind+'" type="button" data-action="'+name+'" '+attr+'>'+label+'</button>';
 const pill=(text,tone='')=>'<span class="pill '+tone+'">'+text+'</span>';
 const save=()=>{try{localStorage.setItem(key,JSON.stringify(state));return true;}catch{announce('이 탭에서만 입력을 유지해요.');return false;}};
 const announce=text=>document.querySelector('#live').textContent=text;
 const go=where=>{if(location.hash==='#'+where)render(true);else location.hash=where;};
 const page=(title,description='')=>'<div class="stack tight"><h1>'+title+'</h1>'+(description?'<p class="muted">'+description+'</p>':'')+'</div>';
 const date=()=>new Intl.DateTimeFormat('ko-KR',{month:'long',day:'numeric',weekday:'long',timeZone:'Asia/Seoul'}).format(new Date());
 const modal=(title,body)=>{dialog.innerHTML='<div class="stack"><h2 id="dialog-title">'+title+'</h2>'+body+'</div>';dialog.showModal();};
 const levelItems=(a,n)=>LIFE_BANK.filter(q=>q.code===a&&q.level===n);
 const question=WEEKLY.question;
 const closeFor=(preferred)=>'<div class="row">'+act('close',preferred||'닫기','btn outline')+'</div>';
 function suggestion(){
  const latest=state.results.filter(e=>e.status!=='skip');
  if(!latest.length)return {code:'M',level:1,message:'큰 그림을 보고 천천히 시작해요.'};
  const last=latest.at(-1), group=latest.filter(x=>x.code===last.code&&x.level===last.level).slice(-3);
  if(group.some(x=>x.status==='retry'))return {code:last.code,level:last.level,message:'지난번에 어려웠던 활동을 한 번 더 연습해요.'};
  if(new Set(group.filter(x=>x.status==='done'&&!x.hint).map(x=>x.item)).size===3&&last.level<3)return {code:last.code,level:last.level+1,message:'세 문제를 스스로 풀었어요. 다음 단계도 골라 볼 수 있어요.'};
  return {code:last.code,level:last.level,message:'지난번에 풀던 활동을 같은 단계에서 이어가요.'};
 }
 function home(){
  const rec=suggestion();
  const today=AGENDA.events(state.schedule,calendar.today());
  const remaining=today.filter(e=>!e.done);
  return '<div class="stack home-garden"><div><span class="eyebrow">'+date()+'</span><h1>'+esc(state.profile.alias)+'님, 안녕하세요!</h1></div>'+
  weekCard()+GARDEN.view(state.garden,calendar.today(),act,!!state.gardenPaused,GARDEN_CLOCK.read())+
  '<div class="columns"><section class="card stack tight home-agenda">'+visualTitle('h2','오늘 일정','1f4c5')+
  '<p class="small">오늘 할 일 '+remaining.length+'개 남았어요</p>'+
  AGENDA.list(today,esc,act)+
  href('schedule','일정 달력 열기','agenda-entry')+'<p class="small">일정 추가 · 12주 학습 일정</p></section>'+
  '<section class="card memo stack tight">'+visualTitle('h2','오늘의 추천 활동','1f4d7')+'<div class="rec"><div><h3>'+A[rec.code][0]+' · '+levels[rec.level]+'</h3><p class="small">'+rec.message+'</p>'+href('learn','학습 둘러보기','btn outline')+'</div>'+icon(A[rec.code][1])+'</div></section></div></div>';
 }
 function agenda(param){
  const today=calendar.today(), selected=AGENDA.parse(param)??today;
  const n=calendar.weekFor(state.planStart,selected);
  const planTarget=n>=1&&n<=12?n:planWeek();
  agendaBack='schedule/'+AGENDA.key(selected);
  return '<div class="stack tight agenda-page">'+href('home','← 홈','text-link')+visualTitle('h1','일정 달력','1f4c5')+
   AGENDA.calendar(selected,today,state.planStart,state.schedule,act)+
   '<section class="card stack tight agenda-day-list"><div class="row between"><h2>'+AGENDA.dateName.format(selected)+'</h2>'+
   act('schedule','일정 추가','btn primary','aria-expanded="'+addingSchedule+'"')+'</div>'+
   (addingSchedule?AGENDA.form(selected,act,esc,scheduleDraft):'')+AGENDA.list(AGENDA.events(state.schedule,selected),esc,act)+
   '<div class="agenda-plan"><span class="agenda-tag study">학습 일정</span>'+href('plan/'+planTarget,'12주 학습 일정 보기','agenda-entry')+'</div></section></div>';
 }
 function learn(){
  const phase=levelItems(code,level);
  return '<div class="stack">'+href('learn','← 학습 목록','text-link')+page('생활 테스트와 그림 문제')+
    '<section class="card stack tight"><div class="row between"><h2>생활 테스트</h2>'+pill('그림으로 연습')+'</div>'+
    '<div class="test-list">'+[['practice','장보기 연습','고르고 다시 누르기','apple'],['rain','비 오는 날 장보기','준비물 두 가지','umbrella'],['picnic','햇빛 아래 소풍','새 상황에서 다시 고르기','parasol']].map(([id,title,hint,img])=>href('test/'+id,art(img)+'<span><strong>'+title+'</strong><small>'+hint+'</small></span>','')).join('')+'</div></section>'+
    '<section class="card stack tight"><div class="row between"><h2>큰 그림 문제</h2>'+pill('54문항')+'</div>'+
    '<div class="selector" role="group" aria-label="학습 영역">'+Object.entries(A).map(([id,[name,i]])=>act('area',icon(i)+name,'', 'data-code="'+id+'" aria-pressed="'+(code===id)+'"')).join('')+'</div>'+
    '<div class="row between"><div><strong>'+A[code][0]+'</strong><p class="small">'+A[code][2]+'</p></div><div class="levels" aria-label="난이도">'+[1,2,3].map(n=>act('level',levels[n],'btn outline','data-level="'+n+'" aria-pressed="'+(n===level)+'"')).join('')+'</div></div>'+
    '<div class="row between"><span class="small">'+phase.length+'문항 · 그림을 잘 살펴보고 골라요</span>'+act('start-quiz','그림 문제 시작','btn primary')+'</div></section></div>';
 }
 function testContent(id){
  const t=state.test?.id===id?state.test:null;
  const cfg=templates[id];
  if(!cfg)return learn();
  if(!t)state.test={id,stage:0,picked:[],proof:[],help:false};
  const r=state.test,compare=cfg.compare?.[r.stage-1], stock=compare?compare[1]:cfg.pool, limit=compare?1:cfg.limit;
  const prompt=compare?compare[0]:cfg.intro;
  return '<div class="stack">'+href('learn','← 학습으로','text-link')+
   '<section class="task-card stack"><div class="awning" aria-hidden="true"></div><div class="row between">'+pill(id==='practice'?'고르기 연습':r.stage?'용도별 확인':'생활 테스트')+act('pause','잠시 쉬기','btn outline')+'</div>'+
   '<div><h1>'+cfg.title+'</h1><p>'+prompt+'</p></div>'+PICTURE_BOOK.panel(({practice:8,rain:4,picnic:16})[id])+
   '<div class="choices" style="--choices:'+stock.length+'">'+stock.map(k=>{const on=r.picked.includes(k);return act('test-pick','<span class="art">'+art(k)+'</span><span>'+items[k][0]+'</span><span class="choice-state">'+(on?'✓ 선택함':'')+'</span>','choice','data-id="'+k+'" aria-pressed="'+on+'"');}).join('')+'</div>'+
   '<p class="small">'+r.picked.length+' / '+limit+'개 선택 · 고른 그림은 다시 눌러 바꿀 수 있어요.</p>'+
   (r.help?'<div class="notice">'+(id==='rain'?'비를 피할 때와 물건을 담을 때를 나누어 생각해 보세요.':id==='picnic'?'햇빛을 가릴 때와 앉을 때를 나누어 생각해 보세요.':'그림 아래 이름을 천천히 읽어 보세요.')+'</div>':'')+
   '<div class="row between"><div class="row">'+act('speak','다시 듣기','btn outline')+act('help','도움')+act('skip','건너뛰기','btn outline')+'</div>'+
   act('test-next',r.stage?'확인 마치기':'선택 마치기','btn primary',r.picked.length===limit?'':'disabled aria-describedby="choose-explain"')+'</div>'+(r.picked.length!==limit?'<p class="small" id="choose-explain">그림 '+limit+'개를 고르면 선택을 마칠 수 있어요.</p>':'')+'</section></div>';
 }
 function liveQuestion(){
   const q=state.quiz;
   if(!q)return learn();
   const slot=question(q.ids[q.index]), memory=slot.scene.startsWith('memory:');
   const reveal=!memory||q.reveal;
   const week=q.slot?Number(q.slot.split('-')[0]):0;
   const progress=week?weeklyProgress(week,q.slot):null;
   const counter=week?week+'주차 · '+slot.area+' · '+levels[slot.level]:slot.area+' · '+levels[slot.level]+' · '+(q.index+1)+' / '+q.ids.length;
   const nextLabel=week?(progress.next?'다음 활동':'결과 보기'):'다음으로';
   return '<div class="stack'+(week?' week-quiz':'')+'">'+
    (week?'<div class="week-heading">'+href('plan/'+week,'← 활동 목록','text-link')+'<strong>'+progress.done+' / 6개 제출</strong></div>':href('learn','← 학습으로','text-link'))+
    '<section class="task-card stack tight"><div class="row between">'+pill(counter)+act('pause','잠시 쉬기','btn outline')+'</div>'+
    '<h1>'+esc(slot.title)+'</h1>'+(memory&&reveal?'':'<div class="stimulus" data-picture>'+(week?'':contextFor(slot))+(slot.scene.startsWith('scene:')?slot.visual.replace('alt=""','alt="'+sceneDescriptions[slot.scene.split(':')[1]]+'"'):slot.visual)+PICTURE_BOOK.expand+'</div>')+
    (reveal?'<h2>'+esc(slot.prompt)+'</h2><div class="choices" style="--choices:'+slot.options.length+'">'+slot.options.map((b,i)=>act('quiz-pick','<span class="art">'+b.visual+'</span><span>'+esc(b.text)+'</span><span class="choice-state">'+(q.pick===i?'✓ 선택함':'')+'</span>','choice','data-id="'+i+'" aria-pressed="'+(q.pick===i)+'" '+(q.graded?'disabled':''))).join('')+'</div>':
     '<p>그림을 충분히 살펴본 뒤 보기로 넘어가요.</p>'+act('memory','그림을 봤어요','btn primary'))+
    (q.graded?'<p class="notice" role="status">'+(q.pick===slot.correct?'맞았어요. ':'다시 살펴봐요. ')+esc(slot.feedback)+'</p>':'')+
    (reveal?'<div class="row between">'+(q.graded?'':act('skip','건너뛰기','btn outline'))+(q.graded?act('quiz-next',nextLabel,'btn primary'):act('quiz-grade','답 확인','btn primary',q.pick===null?'disabled':''))
     +'</div>'+(q.pick===null&&!q.graded?'<p class="small">보기 하나를 고르면 답을 확인할 수 있어요.</p>':''):'')+'</section></div>';
 }
 function planTasks(week){
  return WEEKLY.groups(week,mode,state.mandatory);
 }
 function weeklyProgress(week,after){
  const groups=planTasks(week);
  const tasks=groups.flatMap(g=>g.tasks);
  const done=tasks.filter(t=>t.entry).length;
  const index=tasks.findIndex(t=>t.slot===after);
  const ordered=tasks.slice(index+1).concat(tasks.slice(0,index+1));
  const pending=tasks.find(t=>!t.entry&&t.slot===state.quiz?.slot&&!state.quiz.graded&&t.slot!==after)
    ||ordered.find(t=>!t.entry&&state.weekDrafts[t.slot]);
  const next=pending||ordered.find(t=>!t.entry);
  return {groups,tasks,done,next};
 }
 function weekButton(task,label,kind){
  return act('mandatory',label,kind,'data-item="'+task.match.id+'" data-slot="'+task.slot+'" aria-label="'+esc(label+' · '+task.match.title)+'"');
 }
 function progressLine(tasks){
  return '<div class="week-meter" aria-hidden="true">'+tasks.map(t=>'<span class="'+(t.entry?'filled':'')+'"></span>').join('')+'</div>';
 }
 function weekCard(week=planWeek()){
  const {tasks,done,next}=weeklyProgress(week);
  const current=calendar.weekFor(state.planStart,calendar.today());
  const resume=next&&(state.quiz?.slot===next.slot||state.weekDrafts[next.slot]);
  const heading=week===current?'이번 주 학습':week===12?'마지막 주 학습':'주간 학습';
  return '<section class="week-card" aria-label="'+heading+'">'+
   '<div class="week-heading"><h2>'+week+'주차 학습</h2>'+href('plan/'+week,'활동 6개 보기 ›','week-link')+'</div>'+
   '<div class="week-count">'+progressLine(tasks)+'<span>'+done+' / 6개 제출</span></div>'+
   (next?'<div class="week-preview">'+icon(A[next.match.code][1])+'<div><span>'+next.match.area+' · '+levels[next.match.level]+'</span><h3>'+esc(next.match.title)+'</h3></div></div>'+
    weekButton(next,resume?'이어서 풀기':done?'다음 활동 시작':'학습 시작하기','btn primary week-start'):
    '<h3>활동 6개를 모두 마쳤어요.</h3>'+href('evaluation','영역별 결과 보기','btn primary week-start'))+
   '</section>';
 }
 function planDetail(param){
  const n=calendar.safeWeek(state.planStart,param);
  const {groups,tasks,done,next}=weeklyProgress(n);
  const step=task=>{
   const pending=state.quiz?.slot===task.slot&&!state.quiz.graded||state.weekDrafts[task.slot];
   const label=pending?'이어하기':task.entry==='done'?'복습':task.entry?'다시 풀기':'시작';
   return '<div class="activity"><div><strong>'+esc(task.match.title)+'</strong><small>'+levels[task.match.level]+' · '+(task.entry==='done'?'정답':task.entry?'다시 연습':esc(task.match.skill==='A4'?'줄마다 다르게 세기':task.title))+'</small></div>'+
     weekButton(task,label,'btn tick '+(next===task?'primary':'outline'))+'</div>';
  };
  const arrow=(delta,label)=>act('week',delta<0?'‹':'›','plan-nav','aria-label="'+label+'" data-week="'+(n+delta)+'" '+(n+delta<1||n+delta>12?'disabled':''));
  return '<div class="plan-layout stack tight">'+
   '<div class="week-heading"><h1>12주 학습 일정</h1>'+href(agendaBack,'일정 달력 ›','week-link')+'</div>'+
   '<section class="plan-activities stack tight" aria-label="'+n+'주차 활동">'+
   '<div class="week-select">'+arrow(-1,'이전 주')+'<div><h2 id="week-detail" tabindex="-1">'+n+'주차 필수 활동</h2><p>'+calendar.range(state.planStart,n)+'</p></div>'+arrow(1,'다음 주')+'</div>'+
   '<div class="week-count">'+progressLine(tasks)+'<span>'+done+' / 6개 제출</span></div>'+
   groups.map(group=>'<section class="plan-unit">'+visualTitle('h3',A[group.area][0],A[group.area][1])+group.tasks.map(step).join('')+'</section>').join('')+
   '</section><section class="plan-picker" aria-label="학습 일정 고르기">'+calendar.render(state.planStart,n,shownMonth,planDisplay,act,week=>({done:weeklyProgress(week).done}))+'</section>'+
   '<details class="record-more"'+(mode==='updated'?' open':'')+'><summary>학습 계획 설정</summary><div class="row">'+
   [['initial','최초 계획'],['updated','6주 점검 후']].map(([id,label])=>act('version',label,'btn outline','data-mode="'+id+'" aria-pressed="'+(mode===id)+'"')).join('')+'</div></details></div>';
 }
 function recordSummary(){
  const history=[...state.results.map(x=>({title:x.title,at:x.at,status:x.status==='skip'?'건너뜀':x.status==='retry'?'다시 연습':x.hint?'도움 뒤 완료':'완료'})),
    ...state.tests.filter(x=>templates[x.id]).map(x=>({title:templates[x.id].title,at:x.at,status:x.outcome==='skip'?'건너뜀':'완료'}))].sort((a,b)=>b.at.localeCompare(a.at));
  const historyDate=new Intl.DateTimeFormat('ko-KR',{timeZone:'Asia/Seoul',month:'long',day:'numeric'});
  const row=x=>'<li class="history-item"><div><strong>'+esc(x.title)+'</strong><time>'+historyDate.format(new Date(x.at))+'</time></div>'+pill(x.status,'soft')+'</li>';
  const recordLabel=(pic,label)=>icon(pic)+'<span>'+label+'</span><span class="record-arrow" aria-hidden="true">›</span>';
  return '<div class="record-simple">'+visualTitle('h1','내 기록','1f4d7')+weekCard()+
    '<section class="record-hub" aria-label="학습 기록과 일정">'+
    '<details class="record-archive recent-log"><summary class="record-hub-row">'+recordLabel('1f4d7','최근 학습')+'</summary>'+
    (history.length?'<ul class="record-history">'+history.slice(0,2).map(row).join('')+'</ul>':'<p class="record-empty">첫 문제를 풀면 여기에 남아요.</p>')+'</details>'+
    '<details class="record-archive"><summary class="record-hub-row">'+recordLabel('1f514','이전 기록 보기')+'</summary>'+
    (history.length>2?'<ul class="record-history">'+history.slice(2).map(row).join('')+'</ul>':'<p class="record-empty">이전 기록이 아직 없어요.</p>')+'</details></section>'+
    LEARNING_EVALUATION.overview(LEARNING_EVALUATION.summary(state.results,A),visualTitle('h2','여섯 영역 학습 평가','1f453'),href('evaluation','평가 상세보기','btn outline'))+'</div>';
 }
 function chat(){
  const messages=[{speaker:'백구',text:'안녕하세요! 오늘 일정이나 이번 주 학습을 같이 볼까요?'},...state.chat];
  const prompts=[['1f4c5','오늘 일정','오늘 일정 알려줘'],['1f4d7','추천 학습','추천 학습이 뭐예요?'],['1f514','내 기록','이번 주 할 일이 궁금해요']];
  const links={home:'홈에서 일정 보기',schedule:'일정 달력 열기',learn:'학습 열기',record:'이번 주 기록 보기'};
  const clock=new Intl.DateTimeFormat('ko-KR',{timeZone:'Asia/Seoul',hour:'numeric',minute:'2-digit'});
  const bubble=m=>{
   const mine=m.speaker==='나';
   const date=m.at&&new Date(m.at);
   const time=date&&Number.isFinite(+date)?'<time datetime="'+esc(m.at)+'">'+clock.format(date)+'</time>':'';
   const route=m.link==='record/7'?'record':m.link;
   const lesson=/^game\/[a-z]+\/[1-3]$/.test(route)||route==='quiz';
   const caption=lesson?'학습 화면 열기':links[route]||({data:'내 정보 열기'})[route];
   const link=m.schedule?act('schedule','일정 추가','chat-link'):caption?href(route,caption,'chat-link'):'';
   return '<li class="chat-row '+(mine?'sent':'received')+'">'+(mine?'':avatar())+
     '<div class="chat-text"><span class="'+(mine?'sr':'chat-name')+'">'+(mine?'나':'백구')+'</span><div class="message '+(mine?'self':'')+'">'+esc(m.text)+link+'</div>'+time+'</div></li>';
  };
  return '<section class="chat-room" aria-labelledby="chat-heading"><header class="chat-header">'+avatar('흰 강아지 백구')+
   '<div><h1 id="chat-heading">백구와 대화</h1><p>놀이마당 학습 도우미</p></div></header>'+
   '<ol class="chat" role="log" aria-label="대화 내용" tabindex="0">'+messages.map(bubble).join('')+'</ol>'+
   '<div class="chat-controls"><div class="prompt-chips" role="group" aria-label="빠른 질문">'+prompts.map(([pic,label,q])=>act('chat-send',icon(pic)+'<span>'+label+'</span>','quick-question','aria-label="'+q+'" data-message="'+q+'"')).join('')+'</div>'+
   '<form id="chat-form" class="message-form"><label class="sr" for="chat-input">백구에게 할 말</label><input id="chat-input" name="message" type="text" placeholder="메시지를 입력하세요" autocomplete="off" maxlength="180" required><button type="submit" class="btn primary">보내기</button></form></div></section>';
 }
 function data(){
  const d=state.profile;
  return '<div class="stack">'+visualTitle('h1','내 정보','1f45c')+'<p>본인 정보와 가족 정보를 관리해요.</p>' +
   '<div class="row info-tabs">'+[['self','본인'],['family','가족'],['other','기타']].map(([id,label])=>act('data-tab',icon(({self:'1f453',family:'1f3e0',other:'2709'})[id])+label,dataTab===id?'btn':'btn outline','data-tab="'+id+'" aria-pressed="'+(id===dataTab)+'"')).join('')+'</div>'+
   '<form class="card stack" id="profile-form"><h2>'+({self:'본인 정보',family:'가족 정보',other:'학습에 필요한 메모'})[dataTab]+'</h2>'+
   (dataTab==='self'?'<div class="form-two"><label class="field">부를 이름<input name="alias" type="text" value="'+esc(d.alias)+'" maxlength="16" required></label><label class="field">학습 방식<select name="pace"><option>큰 그림을 천천히</option><option '+(d.pace==='일반 안내'?'selected':'')+'>일반 안내</option></select></label></div><p class="small">화면과 챗봇에서 부를 이름입니다.</p>':
    dataTab==='family'?'<div class="form-two"><label class="field">가족 호칭<input name="family" type="text" value="'+esc(d.family)+'" maxlength="16" placeholder="예: 딸"></label><label class="field">관계<input name="relation" type="text" value="'+esc(d.relation)+'" maxlength="16"></label></div><label class="check"><input type="checkbox" name="sharing" '+(d.sharing?'checked':'')+'>가족과 학습 내용을 나누고 싶어요</label>':
    '<label class="field">선호나 필요한 도움<textarea name="preferences" maxlength="120" rows="3">'+esc(d.preferences)+'</textarea></label>')+
   '<p class="notice small">이름 대신 별칭을 써도 좋아요. 연락처와 건강 정보는 입력하지 않아도 돼요.</p>'+
   '<div class="row"><button type="submit" class="btn primary">저장하기</button><span id="saved-label" class="small" role="status"></span></div></form></div>';
 }
 function result(){
  if(loc()[1]==='week'){
   const week=calendar.safeWeek(state.planStart,loc()[2]);
   const {tasks,done}=weeklyProgress(week);
   if(done<6)return planDetail(week);
   const correct=tasks.filter(t=>t.entry==='done').length;
   return '<div class="stack week-finish">'+visualTitle('h1',week+'주차 학습 완료','1f4d7')+
    '<section class="week-card"><h2>6개 모두 제출했어요</h2>'+progressLine(tasks)+
    '<p>정답 '+correct+'개 · 다시 연습 '+(6-correct)+'개</p>'+
    href('plan/'+week,correct===6?'활동 목록 보기':'다시 연습하기','btn primary week-start')+'</section>'+
    href('record','내 기록 보기','btn outline')+href('home','홈으로','btn outline')+'</div>';
  }

  const r=state.results.at(-1), test=state.tests.at(-1), rec=suggestion();
  const info=loc()[1]==='test'&&test ? (test.id==='practice'?'그림을 고르는 연습을 마쳤어요.':test.outcome==='skip'?'응답하지 않은 활동으로 남겼어요.':'두 목적을 고른 기록과 하나씩 확인한 기록을 남겼어요.') :
   (r?.status==='retry'?'같은 영역의 그림 문제를 한 번 더 연습할 수 있어요.':'오늘의 활동 기록을 확인해 보세요.');
  return '<div class="stack"><section class="wide-hero"><div><span class="eyebrow">활동 결과</span><h1>여기까지 했어요</h1><p>'+info+'</p>'+href('record','내 기록 보기','btn primary')+'</div>' +welcome+'</section>'+
   '<section class="card stack tight"><h2>다음 연습</h2><p>'+rec.message+'</p>'+act('recommended','추천 문제 보기','btn outline')+'</section></div>';
 }
 function render(focus=false){
  const [screen='home',value,tier]=loc();
  const parent=['schedule','plan'].includes(screen)?'home':screen==='evaluation'?'record':['test','quiz','result','activities','levels','game'].includes(screen)?'learn':screen;
  document.documentElement.classList.toggle('large',state.large);
  document.querySelector('#text-size').setAttribute('aria-pressed',String(state.large));
  nav.innerHTML=tabs.map(([id,label,pic])=>'<a href="#'+id+'" aria-label="'+label+'" '+(parent===id?'aria-current="page"':'')+'>'+PICTURE_BOOK.navIcon(id)+'<span>'+(id==='data'?'내 정보':label)+'</span></a>').join('');
  if(['game','quiz','test'].includes(screen))lastLearning=screen;
  main.classList.toggle('learning-view',parent==='learn');
  main.classList.toggle('chat-view',screen==='chat');
  if(screen!=='plan')shownMonth=null;
  if(screen!=='schedule'){addingSchedule=false;scheduleDraft={};}
  GARDEN_MOTION.stop();
  const views={home,schedule:()=>agenda(value),learn:()=>weekCard()+ARCADE_UI.catalogue(),activities:learn,levels:()=>ARCADE_UI.level(value),game:()=>ARCADE_UI.game(value,Number(tier)),record:recordSummary,evaluation:()=>LEARNING_EVALUATION.detail(LEARNING_EVALUATION.summary(state.results,A),icon,href),plan:()=>planDetail(value),chat,data,test:()=>testContent(value),quiz:liveQuestion,result};
  main.innerHTML=markup((views[screen]||home)());
  const scene=main.querySelector('.garden-scene');
  if(scene)GARDEN_MOTION.setVisitors(scene,!!state.gardenPaused);
  if(focus){const heading=main.querySelector('h1');if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true});}main.scrollTop=0;scrollTo(0,0);}
  if(screen==='plan'&&planDisplay==='list'){
   const list=main.querySelector('.plan-list'), selected=list.querySelector('[aria-current=true]');
   if(selected)list.scrollTop=selected.offsetTop;
  }
  if(screen==='chat'){const panel=main.querySelector('.chat');panel.scrollTop=panel.scrollHeight;}
 }
 function begin(area,tier,one=null,slot=null,recommended=false){
  let list=one?[one]:levelItems(area,tier).map(q=>q.id);
  if(recommended){
   const rank=id=>state.learn[id]===undefined?0:state.learn[id]==='retry'?1:2;
   list=[...list].sort((a,b)=>rank(a)-rank(b));
  }
  if(!list.length)return;
  const previous=state.quiz;
  if(previous?.slot&&!previous.graded)state.weekDrafts[previous.slot]=previous;
  if(slot&&previous&&!previous.slot)state.freeQuiz=previous;
  state.quiz=(slot&&state.weekDrafts[slot])||{ids:list,index:0,pick:null,reveal:false,graded:false,slot};
  if(slot)delete state.weekDrafts[slot];
  else delete state.freeQuiz;
  save();go('quiz');
 }
 function reply(userText){
  const q=userText.trim();
  if(!q)return;
  const at=new Date().toISOString();
  const response=BAEKGU_CHAT.reply(q,state,{now:at,today:calendar.today(),question,todaySchedule:AGENDA.events(state.schedule,calendar.today()),resume:lastLearning,random:Math.random});
  const entry={speaker:'백구',text:response.text,link:response.link,schedule:response.schedule,at};
  state.chat.push({speaker:'나',text:q,at},entry);
  state.chat=state.chat.slice(-20);
  if(!save()&&response.persisted)entry.text='의견을 이 탭에 남겼어요. 화면을 닫으면 남지 않아요.';
  if(response.open){go(response.open);return;}
  render();
  document.querySelector('#chat-input')?.focus({preventScroll:true});
 }
 function testDone(outcome){
  const t=state.test;
  state.tests.push({id:t.id,selected:t.initial||t.picked,compare:t.proof,help:t.help,outcome,at:new Date().toISOString()});
  state.test=null;save();go('result/test');
 }
 function outcome(status){
  const s=state.quiz, q=question(s.ids[s.index]);
  const event={mode:s.slot?'required':'practice',item:q.id,title:q.title,code:q.code,level:q.level,status,hint:!!s.hint,at:new Date().toISOString()};
  if(s.slot)event.slot=s.slot;
  state.results.push(event);
  if(s.slot){if(status!=='skip')state.mandatory[s.slot]=status;}else state.learn[q.id]=status;
  save();
 }
 function nextQuiz(){
  const s=state.quiz;
  if(s.slot){
   const week=Number(s.slot.split('-')[0]);
   const {next}=weeklyProgress(week,s.slot);
   state.quiz=state.freeQuiz||null;
   delete state.freeQuiz;
   if(next&&next.slot!==s.slot){
    begin(next.match.code,next.match.level,next.match.id,next.slot);
   }else{
    save();go(next?'plan/'+week:'result/week/'+week);
   }
   return;
  }
  if(s.index===s.ids.length-1){state.quiz=null;save();go('result');}
  else {s.index++;s.pick=null;s.reveal=false;s.graded=false;s.hint=false;save();render(true);}
 }
 const refocus=(action,attr,id)=>main.querySelector('[data-action="'+action+'"]'+(attr?'[data-'+attr+'="'+id+'"]':''))?.focus({preventScroll:true});
 function tendGarden(id,button){
  const scene=main.querySelector('.garden-scene');
  const status=main.querySelector('.garden-status');
  if(!scene||!GARDEN.care[id])return;
  const today=calendar.today();
  GARDEN.visit(state.garden,today);
  const actions=state.garden[today];
  const first=!actions[id];
  if(first){actions[id]=true;save();}
  button.querySelector('.care-done').hidden=false;
  GARDEN_MOTION.play(scene,id,idLabel=>{status.textContent=idLabel;},()=>{
   status.textContent=GARDEN.care[id].done;
  },markup);
 }
 document.body.addEventListener('click',e=>{
  const el=e.target.closest('button[data-action]');if(!el||el.disabled)return;
  const d=el.dataset, s=state.quiz, t=state.test;
  switch(d.action){
   case 'close':dialog.close();break;
   case 'care':tendGarden(d.care,el);break;
   case 'garden-motion':
    state.gardenPaused=!state.gardenPaused;
    GARDEN_MOTION.setVisitors(main.querySelector('.garden-scene'),state.gardenPaused);
    el.textContent=state.gardenPaused?'곤충 다시 움직이기':'곤충 움직임 멈추기';
    el.setAttribute('aria-pressed',String(state.gardenPaused));
    save();
    break;
   case 'tick':{const item=state.schedule.find(x=>x.id===d.id);if(item){item.done=!item.done;save();render();refocus('tick','id',d.id);}break;}
   case 'schedule':{
    if(loc()[0]==='schedule'){
     if(!addingSchedule){addingSchedule=true;scheduleDraft={};render();}
     main.querySelector('#schedule-form legend')?.focus();
    }else go('schedule');
    break;
   }
   case 'agenda-cancel':addingSchedule=false;scheduleDraft={};render();refocus('schedule');break;
   case 'agenda-day':case 'agenda-today':case 'agenda-month':{
    const form=main.querySelector('#schedule-form');
    if(form)scheduleDraft=Object.fromEntries(new FormData(form));
    const current=AGENDA.parse(loc()[1])??calendar.today();
    const selected=d.date?AGENDA.parse(d.date):d.offset?AGENDA.monthStep(current,Number(d.offset)):calendar.today();
    if(selected===null)break;
    const dateKey=AGENDA.key(selected);
    history.replaceState(null,'','#schedule/'+dateKey);
    render();
    if(d.offset)refocus('agenda-month','offset',d.offset);
    else refocus('agenda-day','date',dateKey);
    break;
   }
   case 'area':code=d.code;render();refocus('area','code',code);break;
   case 'level':level=Number(d.level);render();refocus('level','level',level);break;
   case 'start-quiz':begin(code,level);break;
   case 'recommended':{if(state.quiz){go('quiz');break;}const r=suggestion();begin(r.code,r.level,null,null,true);break;}
   case 'mandatory':{const q=question(d.item);if(q)begin(q.code,q.level,q.id,d.slot);break;}
   case 'memory':s.reveal=true;save();render();refocus('quiz-pick','id','0');break;
   case 'quiz-pick':
    s.pick=Number(d.id);save();render();refocus('quiz-pick','id',d.id);
    if(s.slot)main.querySelector('[data-action=quiz-grade]').scrollIntoView({block:'nearest'});
    break;
   case 'quiz-grade':
    if(s&&!s.graded&&s.pick!==null){
     s.graded=true;
     outcome(s.pick===question(s.ids[s.index]).correct?'done':'retry');
     render();refocus('quiz-next');
     if(s.slot)main.querySelector('[data-action=quiz-next]').scrollIntoView({block:'nearest'});
    }
    break;
   case 'quiz-next':if(s?.graded)nextQuiz();break;
   case 'test-pick':{
    const at=t.picked.indexOf(d.id), limit=t.stage?1:2;
    if(at>=0)t.picked.splice(at,1);
    else if(limit===1)t.picked=[d.id];
    else if(t.picked.length<limit)t.picked.push(d.id);
    else {announce('고른 그림을 다시 눌러 선택을 풀어 주세요.');break;}
    save();render();refocus('test-pick','id',d.id);break;
   }
   case 'test-next':
    if(t.id==='practice'){testDone('practice');break;}
    if(!t.stage){t.initial=[...t.picked];t.picked=[];t.stage=1;save();render(true);break;}
    t.proof.push(t.picked[0]);
    if(t.stage===1){t.stage=2;t.picked=[];save();render(true);}else testDone('saved');
    break;
   case 'help':t.help=true;save();render();refocus('help');break;
   case 'pause':window.speechSynthesis?.cancel();modal('잠시 쉬어 갈까요?','<p>이 화면에서 고른 내용을 이어서 확인할 수 있어요.</p><div class="row">'+act('close','계속할게요','btn primary')+act('pause-home','나중에 계속','btn outline')+'</div>');break;
   case 'pause-home':dialog.close();save();go('home');break;
   case 'skip':modal('건너뛸까요?','<p>답하지 않은 활동으로 기록해요.</p><div class="row">'+act('close','계속할게요','btn primary')+act('confirm-skip','건너뛰기','btn outline')+'</div>');break;
   case 'confirm-skip':dialog.close();if(loc()[0]==='test')testDone('skip');else if(s&&!s.graded){outcome('skip');nextQuiz();}break;
   case 'speak':if(window.speechSynthesis){speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t.stage?templates[t.id].compare[t.stage-1][0]:templates[t.id].intro);u.lang='ko-KR';u.rate=.82;speechSynthesis.speak(u);}else announce('이 기기에서는 음성 재생을 사용할 수 없어요.');break;
   case 'week':{
    if(planDisplay==='list')shownMonth=null;
    history.replaceState(null,'','#plan/'+d.week);
    render();
    const heading=main.querySelector('#week-detail');
    heading.focus({preventScroll:true});
    main.scrollTop=0;scrollTo(0,0);
    break;
   }
   case 'plan-view':planDisplay=d.view;render();refocus('plan-view','view',planDisplay);break;
   case 'plan-month':{
    const chosen=calendar.safeWeek(state.planStart,loc()[1]);
    shownMonth=(shownMonth??calendar.monthFor(state.planStart,chosen))+Number(d.dir);
    render();
    const arrow=main.querySelector('[data-action=plan-month][data-dir="'+d.dir+'"]');
    (arrow.disabled?main.querySelector('[data-action=plan-month]:not(:disabled)'):arrow)?.focus({preventScroll:true});
    break;
   }
   case 'version':mode=d.mode;state.planMode=mode;save();render();refocus('version','mode',mode);break;
   case 'chat-send':reply(d.message);break;
   case 'data-tab':dataTab=d.tab;render();refocus('data-tab','tab',dataTab);break;
  }
 });
 document.addEventListener('submit',e=>{
  const form=e.target, fields=new FormData(form);
  if(!['chat-form','profile-form','schedule-form'].includes(form.id))return;
  e.preventDefault();
  if(form.id==='chat-form'){reply(String(fields.get('message')));return;}
  if(form.id==='schedule-form'){
   const dateValue=String(fields.get('date')), time=String(fields.get('time')), title=String(fields.get('title')).trim();
   if(AGENDA.parse(dateValue)===null||!/^([01]\d|2[0-3]):[0-5]\d$/.test(time)||!title){
    announce('날짜, 시간, 할 일을 확인해 주세요.');
    return;
   }
   state.schedule.push({id:String(Date.now()),date:dateValue,kind:fields.get('kind')==='study'?'study':'personal',time,title,done:false});
   const stored=save();
   addingSchedule=false;scheduleDraft={};render();refocus('schedule');
   if(stored)announce('일정을 저장했어요.');
   return;
  }
  if(dataTab==='self'){const alias=String(fields.get('alias')).trim();state.profile.alias=alias||'나';state.profile.pace=String(fields.get('pace'));}
  if(dataTab==='family'){state.profile.family=String(fields.get('family')).trim();state.profile.relation=String(fields.get('relation')).trim();state.profile.sharing=fields.has('sharing');}
  if(dataTab==='other')state.profile.preferences=String(fields.get('preferences')).trim();
  form.querySelector('#saved-label').textContent=save()?'이 기기에 저장했어요.':'저장할 수 없어 이 탭에서만 유지해요.';
 });
 document.querySelector('#text-size').addEventListener('click',()=>{state.large=!state.large;save();render();});
 matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',()=>{
  const scene=main.querySelector('.garden-scene');
  if(scene)GARDEN_MOTION.setVisitors(scene,!!state.gardenPaused);
 });
 window.addEventListener('hashchange',()=>{window.speechSynthesis?.cancel();render(true);});
 ARCADE_UI.attach({main,route:loc,get:()=>state,save,render,log:entry=>{
  const title=ARCADE_CONTENT.games.find(g=>g.id===entry.game).title;
  state.results.push({mode:'game',item:'game/'+entry.game+'/'+entry.level+'/'+entry.index,title,code:entry.code,
    level:entry.level,status:entry.status,hint:entry.hint,at:new Date().toISOString()});
 }});
 if(location.protocol!=='file:'&&'serviceWorker' in navigator){
  navigator.serviceWorker.register('./sw.js').catch(()=>{});
 }
 const deviceTime=document.querySelector('#device-time');
 const updateTime=()=>deviceTime.textContent=new Date().toLocaleTimeString('ko-KR',{hour:'2-digit',minute:'2-digit',hour12:false});
 const visitGarden=()=>GARDEN.visit(state.garden,calendar.today());
 const visited=visitGarden();
 if(visited||newCalendar||legacySchedule)save();
 const checkNewDay=()=>{
  if(visitGarden()){
   save();
   if(['home','learn','record','plan',undefined].includes(loc()[0]))render();
  }
 };
 let weatherTimer;
 const refreshGarden=()=>{
  clearTimeout(weatherTimer);
  const scene=main.querySelector('.garden-scene');
  if(scene)GARDEN.refresh(scene,GARDEN_CLOCK.read(),markup,!!state.gardenPaused);
  weatherTimer=setTimeout(refreshGarden,GARDEN_CLOCK.untilNext()+30);
 };
 updateTime();
 setInterval(()=>{updateTime();if(!document.hidden)checkNewDay();},60000);
 document.addEventListener('visibilitychange',()=>{
  if(!document.hidden){checkNewDay();refreshGarden();}
 });
 refreshGarden();
 document.body.addEventListener('click',e=>{
  const opener=e.target.closest('[data-enlarge]');
  if(opener){
   const content=opener.closest('[data-picture]').cloneNode(true);
   content.querySelectorAll('button').forEach(b=>b.remove());
   dialog.classList.add('picture-dialog');
   modal('그림 크게 보기','<div class="picture-tools"><button class="btn outline" type="button" data-zoom aria-pressed="false">더 확대</button>'+act('close','닫기','btn primary')+'</div><div class="picture-viewport" tabindex="0" aria-label="확대한 그림"><div class="picture-copy">'+content.outerHTML+'</div></div>');
  }else if(e.target.closest('[data-zoom]')){
   const b=e.target.closest('[data-zoom]'),zoom=dialog.querySelector('.picture-copy').classList.toggle('magnified');
   b.textContent=zoom?'원래 크기':'더 확대';b.setAttribute('aria-pressed',String(zoom));
  }
 });
 dialog.addEventListener('close',()=>{
  dialog.classList.remove('picture-dialog');
  dialog.replaceChildren();
 });
 render();
})();
