/* Local tutoring rules based on the supplied Baekgu brief. */
const BAEKGU_CHAT=(()=>{
  const C=ARCADE_CONTENT;
  const interests=[
    [/장보기|시장|가게/,'packing'],[/화분|가드닝|식물/,'plants'],
    [/산책|동네|길 찾/,'walk'],[/책|도서관|읽기/,'pairs'],
    [/숫자|번호/,'digits'],[/무늬|모양/,'find'],[/약속|달력|시간/,'clock']
  ];
  const hints={
    request:'무엇을 부탁하는 상황인지 먼저 떠올려 보세요.',
    pairs:'물건이 어디에 쓰이는지 하나씩 생각해 보세요.',
    plants:'화분이 놓였던 선반을 왼쪽부터 떠올려 보세요.',
    walk:'출발이라고 적힌 칸부터 한 칸씩 움직여 보세요.',
    clock:'시간 앞에 오전인지 오후인지 먼저 보세요.',
    notice:'묻는 요일이 적힌 줄을 먼저 찾아보세요.',
    digits:'숫자판에서 처음에 본 자리부터 떠올려 보세요.',
    tray:'맨 처음 봤던 물건부터 떠올려 보세요.',
    find:'보기와 같은지 모양과 무늬를 하나씩 살펴보세요.',
    pattern:'맨 왼쪽 무늬부터 차례로 비교해 보세요.',
    packing:'나가서 어떤 일을 할지 먼저 생각해 보세요.',
    order:'다른 일을 하기 전에 준비할 것부터 생각해 보세요.'
  };
  const practice=[
    {question:'비가 와요. 밖에 나갈 때 무엇을 챙길까요?',choices:['우산','수건'],answer:0,hint:'머리와 몸이 비에 젖지 않게 가리는 물건이에요.',why:'우산을 펼치면 비를 피할 수 있어요.'},
    {question:'책을 읽다가 글씨가 작아서 잘 안 보여요. 무엇을 찾을까요?',choices:['장갑','안경'],answer:1,hint:'두 눈 앞에 쓰는 물건을 생각해 보세요.',why:'안경은 작은 글씨를 읽을 때 도움이 돼요.'},
    {question:'산책은 오전 9시, 도서관은 오전 11시예요. 먼저 할 일은 무엇일까요?',choices:['도서관 가기','산책하기','점심 먹기'],answer:1,hint:'오전의 두 시각 중 먼저 오는 때를 생각해 보세요.',why:'오전 9시가 오전 11시보다 빨라요.'},
    {question:'점심을 먹고 식탁을 정리해요. 그릇을 싱크대로 옮기기 전에 무엇부터 할까요?',choices:['문을 잠그기','다음 날 일정 보기','그릇 모으기'],answer:2,hint:'식탁 위에 놓인 것부터 살펴보세요.',why:'그릇을 한곳에 모으면 옮기기 편해요.'}
  ];
  const say=(text,link)=>({text,link});
  const clean=s=>s.replace(/[^\p{L}\p{N}]/gu,'').toLowerCase();
  const gameOf=id=>C.games.find(g=>g.id===id);
  const matches=s=>interests.find(([pattern])=>pattern.test(s||''))?.[1];
  const attempts=state=>state.results.filter(r=>r.status==='done'||r.status==='retry');
  const linkFor=(id,level)=>'game/'+id+'/'+level;
  function active(state,prefer){
    const run=state.gameResume, quiz=state.quiz;
    if(quiz&&(!run||prefer==='quiz'))return {quiz:true,link:'quiz'};
    if(run&&!run.done&&gameOf(run.game))return {run,link:linkFor(run.game,run.level)};
    return quiz?{quiz:true,link:'quiz'}:null;
  }
  function recommend(state,topic=''){
    const latest=attempts(state).at(-1), priorId=latest?.mode==='game'?latest.item.split('/')[1]:null;
    const preferred=matches(topic)||state.tutor.interest||matches(state.profile.preferences);
    const game=gameOf(preferred)||gameOf(priorId)||C.games.find(g=>g.area===latest?.code)||gameOf('pairs');
    const related=attempts(state).filter(r=>r.mode==='game'&&r.item.split('/')[1]===game.id);
    const ratings=state.tutor.ratings;
    const last=related.at(-1), rating=ratings[game.id]||ratings['area/'+game.area];
    let level=last?.level||rating?.level||1, why=preferred?'관심 있는 장면으로 연습해 봐요.':'쉬운 문제부터 천천히 해봐요.';
    if(last){
      const same=[...new Map(related.filter(r=>r.level===level).map(r=>[r.item,r])).values()].slice(-3);
      if(same.some(r=>r.status==='retry'||r.hint)){
        level=Math.max(1,level-1);why='지난번에 어려웠던 부분을 천천히 다시 볼 수 있어요.';
      }else if(same.length===3&&level<3){
        level++;why='지난번 같은 단계의 세 문제를 스스로 풀었어요.';
      }else why='지난번에 풀었던 학습을 같은 단계에서 이어가요.';
    }
    if(rating?.value==='어려웠어요'&&(!last||rating.at>=last.at)){
      level=Math.max(1,rating.level-1);why='어렵다고 남겨 주신 내용을 반영했어요.';
    }
    if(/더 어렵|한 단계 높/.test(topic)&&last?.status==='done'&&!last.hint){
      level=Math.min(last.level+1,3);why='보기나 단계가 조금 늘어난 문제를 골랐어요.';
    }else if(/쉽|한 단계 낮/.test(topic)){
      level=Math.max(1,(last?.level||level)-1);why='쉬운 단계에서 천천히 연습해 봐요.';
    }
    return {game,level,why,link:linkFor(game.id,level)};
  }
  function bark(state,text,random){
    const previous=state.chat.at(-1)?.text||'';
    return random()<1/15&&!/(멍멍|왈왈)$/.test(previous)?text+' '+(random()<.5?'멍멍':'왈왈'):text;
  }
  function practiceText(p){return p.question+'\n'+p.choices.map((x,i)=>(i+1)+'. '+x).join('\n');}
  function record(state,now,today,q){
    const start=today-9*3600000;
    const recent=attempts(state).filter(r=>Date.parse(r.at)>=start&&Date.parse(r.at)<=Date.parse(now));
    if(/자기효능감|자신감/.test(q)){
      const solo=recent.filter(r=>r.status==='done'&&!r.hint).length;
      const self=state.tutor.confidence;
      return say((recent.length?'오늘 도움 표시 없이 맞힌 문제가 '+solo+'개 있어요. ':'오늘 확인할 수 있는 학습 기록이 아직 없어요. ')+
        (self?'직접 알려 주신 말씀도 기록했어요. ':'')+'자신감 점수를 계산할 기준은 아직 없어요.','record');
    }
    return say(recent.length?'오늘 답한 문제는 '+recent.length+'개예요. 최근 학습은 내 기록에서 볼 수 있어요.':'내 기록에서 이번 주에 할 학습과 지난 활동을 볼 수 있어요.','record');
  }
  function reply(q,state,tools){
    const t=state.tutor, now=tools.now;
    const yes=/^(네|예|좋아요|그래요|할게요|해볼게요|해 볼게요|시작해 주세요)[.! ]*$/.test(q);
    const sensitive=/복용량|놓친 약|약을.*(깜빡|잊|먹어도)|약.*(늘려|줄여|두 알)|치매|진단|의사|건강|아프|복약.*(어떻게|바꿔)/.test(q);
    if(/보호자|관리자|기관|리포트|보고서/.test(q)&&/기록|조회|보여|리포트|보고서|공유/.test(q)){
      return say('학습 리포트는 조회 권한을 확인한 뒤 볼 수 있어요. 내 학습 기록은 여기에서 확인할 수 있어요.','record');
    }
    if(sensitive)return say('걱정되실 수 있어요. 건강이나 약 복용은 담당 의료진이나 약사에게 확인해 주세요.');
    if(/알림/.test(q)&&/등록|추가|변경|바꿔|설정|보내|울려/.test(q)){
      return say('자동 알림을 설정하는 기능은 없어요. 달력에서 일정으로 남길 수 있어요.','schedule');
    }
    if(/(?:일정|할 일).*(?:추가|등록)/.test(q)){
      return say('달력에서 날짜를 고른 뒤 일정 추가를 눌러 주세요.','schedule');
    }
    if(/(?:일정|할 일).*(?:변경|바꿔)/.test(q)){
      return say('오늘 일정을 홈에서 확인할 수 있어요.','home');
    }
    if(/쉬고 싶|쉴래|쉬었다|그만할|그만하|건너뛰|^(쉬기|그만|됐어요)[.! ]*$/.test(q)){
      t.pending=null;t.drill=null;
      return say('그렇게 해요. 쉬었다가 원하실 때 다시 시작해도 돼요.');
    }
    if(/속상|불안|힘들|걱정|답답/.test(q)&&!/힌트|정답/.test(q)){
      return say('그렇게 느끼실 수 있어요. 잠깐 쉬어 갈까요?');
    }
    if(/다음에도.*(할 수 있|해볼 수 있)|자신감이 생겼/.test(q)){
      t.confidence={at:now,statement:q};
      return say('다음에도 해볼 수 있다고 느끼셨군요. 그 말씀을 기억해 둘게요.');
    }
    const rating=q.match(/^(쉬웠어요|알맞았어요|어려웠어요|어려웠어|쉬웠어|적당했어요)[.! ]*$/);
    if(rating){
      const last=attempts(state).at(-1);
      const recentDrill=t.lastDrill&&(!last||t.lastDrill.at>=last.at);
      const lastId=recentDrill?'practice':last?.mode==='game'?last.item.split('/')[1]:last?.code?'area/'+last.code:null;
      if(!lastId)return say('어떤 활동을 하셨는지 제가 확인할 수 없어요. 내 기록을 같이 볼까요?','record');
      const value=rating[1].startsWith('어려')?'어려웠어요':rating[1].startsWith('쉬')?'쉬웠어요':'알맞았어요';
      t.ratings[lastId]={value,at:now,level:recentDrill?1:last.level};
      return {...say(value==='어려웠어요'?'의견을 저장했어요. 다음에는 쉬운 단계부터 살펴볼게요.':'의견을 저장했어요. 다음 연습을 고를 때 참고할게요.'),persisted:true};
    }
    const linked=active(state,tools.resume);
    if(yes&&t.pending==='practice'){
      const limit=t.ratings.practice?.value==='어려웠어요'?2:practice.length;
      const index=t.practiceIndex%limit;
      t.practiceIndex++;t.drill={index,hint:false};t.pending=null;
      return say(practiceText(practice[index]));
    }
    if(yes&&typeof t.pending==='string'&&t.pending.startsWith('game/')){
      const open=t.pending;t.pending=null;
      return {...say('학습 화면을 열게요.',open),open};
    }
    if(t.drill){
      const p=practice[t.drill.index];
      if(/힌트|도와줘|모르겠/.test(q)){t.drill.hint=true;return say(p.hint);}
      const number=q.match(/^([1-3])\s*(?:번(?:이에요|이요|요)?)?[.! ]*$/)?.[1];
      const chosen=number?Number(number)-1:p.choices.findIndex(x=>clean(q)===clean(x)||clean(q)===clean(x+'이에요'));
      const explicit=/정답|답이 뭐|답 알려/.test(q);
      if((chosen>=0&&chosen<p.choices.length)||explicit){
        const right=!explicit&&chosen===p.answer;
        const hint=t.drill.hint;
        t.drill=null;t.lastDrill={at:now,right,hint};
        const result=(right?'맞았어요. ':explicit?'정답은 ‘'+p.choices[p.answer]+'’이에요. ':'같이 확인해요. 답은 ‘'+p.choices[p.answer]+'’이에요. ')+p.why;
        return say(result+' 오늘 문제는 쉬웠어요, 알맞았어요, 어려웠어요? 답하기는 건너뛰어도 돼요.');
      }
    }
    if(/힌트|정답|답 알려|도와줘|모르겠/.test(q)){
      if(!linked)return say('어떤 문제를 같이 볼까요? 학습에서 문제를 하나 골라 주세요.','learn');
      const answer=/정답|답 알려/.test(q);
      if(linked.quiz){
        const item=tools.question(state.quiz.ids[state.quiz.index]);
        if(!item)return say('문제를 찾을 수 없어요. 학습에서 다시 열어 주세요.','learn');
        if(!state.quiz.graded)state.quiz.hint=true;
        return say(answer?'답은 ‘'+item.options[item.correct].text+'’이에요. '+item.feedback:
          '문제에서 찾으라는 물건이나 순서를 먼저 확인해 보세요.',linked.link);
      }
      const r=linked.run, item=C.make(r.game,r.level,r.index);
      if(r.status===null)r.hint=true;
      const result=item.mode==='find'?item.answer.map(x=>x+'번 칸').join(', '):item.answer.join(' → ');
      return say(answer?'답은 ‘'+result+'’이에요. 화면에서 문제와 함께 보실 수 있어요.':hints[r.game],linked.link);
    }
    if(/^(여기서|채팅으로|대화로).*문제|짧은 문제|연습 문제 하나|문제 내/.test(q)){
      if(t.drill)return say(practiceText(practice[t.drill.index]));
      t.pending='practice';
      return say('여기서 짧은 생활 문제 하나를 같이 풀어볼까요? 좋으시면 ‘네’라고 답해 주세요.');
    }
    if(/(?:이어|계속).*(?:풀|하|열)|(?:하다|하던).*학습/.test(q)&&linked)return {...say('하던 학습을 열게요.',linked.link),open:linked.link};
    const named=C.games.find(g=>clean(q).includes(clean(g.title)));
    if(named&&/열어|시작|해볼|할래|보여/.test(q)){
      const level=/도전|3단계/.test(q)?3:/보통|2단계/.test(q)?2:1;
      const open=linkFor(named.id,level);
      return {...say('‘'+named.title+'’을 열게요.',open),open};
    }
    if(/일정|할 일|복약|약 먹는 시간/.test(q)&&!/이번 주|주차|추천/.test(q)){
      if(/내일|모레|다음 주|어제/.test(q))return say('홈에서는 오늘 일정만 볼 수 있어요. 주차별 학습 일정은 내 기록에서 확인해 주세요.','record');
      const todos=tools.todaySchedule.filter(x=>!x.done&&(!/복약|약 먹는/.test(q)||/복약|약 먹|약 복용/.test(x.title)));
      const labels=todos.slice(0,3).map(e=>{
        const [h,m]=e.time.split(':').map(Number);
        return (h<12?'오전 ':'오후 ')+(h%12||12)+'시'+(m?' '+m+'분':'')+' '+e.title;
      });
      return say(todos.length?'오늘 남은 일정이에요.\n'+labels.join('\n')+(todos.length>3?'\n나머지 일정은 홈에서 볼 수 있어요.':''):'오늘 남아 있는 해당 일정이 없어요.','schedule');
    }
    if(/기록|주차|이번 주|자기효능감|자신감|몇 개.*풀/.test(q))return record(state,now,tools.today,q);
    if(/다 (?:풀었|했)|마쳤|끝냈/.test(q)&&attempts(state).length)return say('답을 고르신 기록이 남아 있어요. 마지막 활동은 쉬웠어요, 알맞았어요, 어려웠어요? 건너뛰어도 돼요.','record');
    if(/추천|학습|연습|좋아|어렵|쉬운|뭐.*할/.test(q)){
      if(matches(q)&&/좋아|관심/.test(q))t.interest=matches(q);
      const r=recommend(state,q);
      t.pending=r.link;
      return say('‘'+r.game.title+'’ '+C.levels[r.level-1]+' 단계부터 해볼까요? '+r.why,r.link);
    }
    if(/가족|전화/.test(q))return say('가족 정보는 내 정보에서 볼 수 있어요.','data');
    if(/^(안녕|반가|고마|감사)/.test(q)){
      return say(bark(state,/고마|감사/.test(q)?'언제든 말씀해 주세요. 제가 옆에서 함께 볼게요.':'안녕하세요. 오늘은 어떤 활동을 같이 볼까요?',tools.random));
    }
    return say('제가 같이 볼게요. 오늘 일정, 추천 학습, 내 기록 중 무엇을 보고 싶으세요?');
  }
  return {reply,recommend};
})();
