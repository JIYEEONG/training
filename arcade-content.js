/* Three rounds per level. All names and situations are fictional. */
const ARCADE_CONTENT = (() => {
  const areas={L:'말',S:'자리',O:'오늘',M:'기억',A:'집중',E:'계획'};
  const levels=['쉬움','보통','도전'];
  const plants=[
    ['선인장','assets/arcade/cactus.webp'],['산세비에리아','assets/arcade/snake.webp'],
    ['몬스테라','assets/arcade/monstera.webp'],['라벤더','assets/arcade/lavender.webp']
  ];
  const get=({name,file}={})=>({name,file});
  const props=Object.fromEntries([
    ['사과','1f34e'],['배','1f350'],['빵','1f35e'],['우유','1f95b'],['당근','1f955'],
    ['컵','2615'],['책','1f4d7'],['모자','1f9e2'],['열쇠','1f511'],['우산','2602'],['장갑','1f9e4'],
    ['가방','1f45c'],['안경','1f453'],['전화기','260e'],['편지','2709'],['연필','270e'],['신발','1f45f'],['표','1f4c6'],
    ['양파','1f9c5'],['꽃','1f33c'],['숟가락','1f944']
  ].map(([name,file])=>[name,get({name,file:'assets/icons/'+file+'.png'})]));
  const games=[
    {id:'request',area:'L',title:'부탁 듣고 고르기',art:'편지',help:'부탁에 맞는 말을 골라요.',steps:['부탁 하나','빠진 특징 알아보기','두 조건 함께 살피기']},
    {id:'pairs',area:'L',title:'말의 짝 찾기',art:'컵',help:'장소와 물건, 쓰임을 연결해요.',steps:['익숙한 쓰임','생활 장면 비교','두 조건으로 골라내기']},
    {id:'plants',area:'S',title:'화분 자리 기억',art:'plant',help:'선반의 화분을 보고 자리를 찾아요.',steps:['화분 2개 기억','화분 3개 기억','화분 4개 기억']},
    {id:'walk',area:'S',title:'동네 길 따라가기',art:'신발',help:'출발점에서 방향을 따라가요.',steps:['한 칸 이동','두 칸 이동','세 칸 이동']},
    {id:'clock',area:'O',title:'오늘 몇 시에?',art:'표',help:'일정의 시간을 읽고 맞춰요.',steps:['시간 읽기','먼저인 일정','지금 이후 일정']},
    {id:'notice',area:'O',title:'안내판 살피기',art:'책',help:'요일과 장소를 확인해요.',steps:['장소 한 가지','요일과 장소','시간까지 함께 비교']},
    {id:'digits',area:'M',title:'숫자 선으로 기억',art:'number',help:'숫자를 차례로 누르면 선이 이어져요.',steps:['숫자 3개','숫자 4개','숫자 5개']},
    {id:'tray',area:'M',title:'쟁반 위 물건 기억',art:'사과',help:'봤던 물건을 순서대로 골라요.',steps:['물건 2개, 보기 3개','물건 3개, 보기 5개','물건 4개, 보기 6개']},
    {id:'find',area:'A',title:'같은 표시 모두 찾기',art:'pattern',help:'모양과 무늬를 살펴 모두 골라요.',steps:['보기 4칸','보기 6칸','보기 9칸']},
    {id:'pattern',area:'A',title:'같은 무늬 줄 찾기',art:'pattern',help:'위의 무늬 줄과 같은 보기를 찾아요.',steps:['두 무늬 비교','세 무늬 비교','네 무늬 비교']},
    {id:'packing',area:'E',title:'외출 가방 꾸리기',art:'가방',help:'할 일마다 필요한 물건을 골라요.',steps:['목적 한 가지','목적 두 가지','목적 세 가지']},
    {id:'order',area:'E',title:'할 일 순서 맞추기',art:'장갑',help:'먼저 할 일부터 차례로 눌러요.',steps:['두 가지 순서','세 가지 순서','네 가지 순서']}
  ];
  const words={
    request:[
      [['차 한 잔을 부탁하려면?','차 한 잔 주세요','창문을 열어 주세요'],['창문을 닫아 달라고 말하려면?','창문을 닫아 주세요','가방을 주세요'],['길을 물어보려면?','정류장이 어디예요?','몇 개 드릴까요?']],
      [['크기가 다른 봉투가 두 개예요. “봉투를 주세요.” 어떤 말을 물어볼까요?','어떤 크기가 필요하세요?','지금 몇 시예요?','책을 읽으세요?'],['우유가 두 종류예요. 어떤 우유인지 확인하려면?','어느 종류의 우유를 드릴까요?','우유는 몇 시에 오나요?','어디에 가세요?'],['약속 장소만 정했어요. 더 필요한 것은?','몇 시에 만날까요?','무슨 색 우산이에요?','누구 집에 사세요?']],
      [['작은 종이 봉투만 필요해요. 두 조건을 모두 말하려면?','작은 종이 봉투 주세요','큰 종이 봉투 주세요','작은 천 가방 주세요'],['산책은 내일 오후로 바꾸려고 해요.','내일 오후에 산책해요','오늘 오후에 산책해요','내일 아침에 산책해요'],['공원 앞에서 3시에 만나고 싶어요.','공원 앞에서 3시에 만나요','공원 안에서 3시에 만나요','공원 앞에서 4시에 만나요']]
    ],
    pairs:[
      [['그림 속 정희가 귀에 댄 물건은 무엇인가요?','전화기','장갑'],['그림 속 영수가 차를 따르고 있어요. 차를 받는 물건은 무엇인가요?','컵','안경'],['그림 속 영수가 나가려고 발에 신는 것은 무엇인가요?','신발','모자']],
      [['읽기 위해 도서관에서 빌릴 수 있는 것은?','책','우유','모자'],['장을 보고 물건을 담기 알맞은 것은?','가방','연필','숟가락'],['겨울에 손을 따뜻하게 하려면?','장갑','모자','안경']],
      [['비를 막고, 손에 들고 펼치는 것은?','우산','우비','가방'],['주머니에 넣어 두고, 잠긴 문을 열 때 바로 쓰는 것은?','열쇠','안경','연필'],['글씨가 작을 때 보고, 코에 걸쳐 쓰는 것은?','안경','장갑','모자']]
    ],
    clock:[
      [['산책은 오전 9시에 해요. 언제 산책하나요?','오전 9시','오후 9시'],['책 모임은 오후 2시예요. 몇 시인가요?','오후 2시','오후 4시'],['차는 오후 4시에 마셔요. 언제 마시나요?','오후 4시','오전 4시']],
      [['산책 오전 9시 · 장보기 오전 11시 · 통화 오후 2시. 첫 일정은?','산책','장보기','통화'],['책 반납 오후 1시 · 차 모임 오전 10시 · 꽃 사기 오후 3시. 먼저 할 일은?','차 모임','책 반납','꽃 사기'],['식사 오후 12시 · 전화 오전 10시 · 산책 오후 4시. 첫 일정은?','전화','식사','산책']],
      [['지금 오후 2시예요. 산책 오전 9시 · 식사 낮 12시 · 통화 오후 4시. 남은 일정은?','통화','식사','산책'],['지금 오전 11시예요. 산책 오전 8시 · 장보기 오전 10시 · 차 모임 오후 3시. 남은 일정은?','차 모임','장보기','산책'],['지금 오후 3시예요. 책 오후 1시 · 연락 오후 2시 · 산책 오후 5시. 남은 일정은?','산책','책 읽기','연락']]
    ],
    notice:[
      [['안내판에 “가족 모임: 공원”이라고 쓰여 있어요. 어디에 가나요?','공원','도서관'],['“책 돌려주기: 도서관”이라고 쓰여 있어요. 어디에 가나요?','도서관','시장'],['“장보기: 시장”이라고 쓰여 있어요. 어디에 가나요?','시장','공원']],
      [['월요일 공원, 수요일 도서관, 금요일 시장이에요. 수요일 장소는?','도서관','공원','시장'],['월요일 통화, 화요일 차 모임, 목요일 책 읽기예요. 목요일 활동은?','책 읽기','통화','차 모임'],['화요일 시장, 수요일 공원, 목요일 복지관이에요. 목요일 장소는?','복지관','시장','공원']],
      [['화요일 10시 시장 · 화요일 2시 공원 · 수요일 2시 복지관. 화요일 오후 2시 장소는?','공원','시장','복지관'],['월요일 9시 산책 · 월요일 오후 3시 차 · 수요일 오후 3시 책 읽기. 수요일 오후 활동은?','책 읽기','산책','차 모임'],['목요일 10시 책 반납 · 금요일 10시 장보기 · 금요일 오후 3시 꽃 사기. 금요일 오전 활동은?','장보기','책 반납','꽃 사기']]
    ]
  };
  const packing=[
    [['비를 피할 것 한 가지',['우산']],['손을 따뜻하게 할 것 한 가지',['장갑']],['책을 읽을 준비물 한 가지',['책']]],
    [['비를 피하고 물건을 담아요',['우산','가방']],['책을 읽고 메모해요',['책','연필']],['차를 담고 과일을 먹어요',['컵','사과']]],
    [['비를 피하고 물건을 담고 잠긴 문을 열어요',['우산','가방','열쇠']],['책을 읽고 메모하고 글씨를 잘 봐요',['책','연필','안경']],['차를 담고 과일을 먹고 손을 따뜻하게 해요',['컵','배','장갑']]]
  ];
  const sequences=[
    [['편지를 보내요','편지 쓰기','우체통에 넣기'],['산책하러 가요','신발 신기','집 나서기'],['빵을 먹어요','빵 꺼내기','빵 먹기']],
    [['책을 반납하러 가요','책 챙기기','도서관에 가기','책 반납하기'],['가게에서 장을 봐요','가방 챙기기','가게에 가기','물건 담기'],['차를 마셔요','컵 준비하기','차 따르기','차 마시기']],
    [['편지를 부쳐요','편지 쓰기','봉투에 넣기','봉투 닫기','우체통에 넣기'],['집을 나서요','열쇠 챙기기','신발 신기','집 밖으로 나가기','문 잠그기'],['장 본 물건을 정리해요','가게에서 물건 담기','값 치르기','집에 가기','물건 정리하기']]
  ];
  function shift(list,n){
    const i=((n%list.length)+list.length)%list.length;
    return [...list.slice(i),...list.slice(0,i)];
  }
  function shuffled(list,round){
    // Reproducible order across reloads and independent rounds.
    return shift([...list].reverse(),round+1);
  }
  const symbols=['둥근 무늬','줄무늬','점무늬','네모 무늬'];
  function make(id,level,i){
    const n=level-1;
    if(words[id]){
      const [prompt,answer,...wrong]=words[id][n][i];
      return {mode:'pick',prompt,options:shift([answer,...wrong],(i+n)% (wrong.length+1)),answer:[answer]};
    }
    if(id==='plants'){
      const placement=shift(plants.map(p=>p[0]),i+n).slice(0,level+1);
      const spot=(i+level)%placement.length;
      return {mode:'plants',prompt:placement[spot]+' 화분이 있던 자리를 고르세요.',
        preview:placement,options:placement.map((_,k)=>String(k+1)),answer:[String(spot+1)]};
    }
    if(id==='walk'){
      const routes=[
        [[0,1],[4,5],[5,2]],
        [[0,1,4],[5,4,1],[3,0,1]],
        [[0,1,2,5],[5,4,1,0],[2,5,4,3]]
      ];
      const path=routes[n][i];
      const dirs=path.slice(1).map((v,k)=>({1:'오른쪽','-1':'왼쪽',3:'아래','-3':'위'}[v-path[k]]));
      return {mode:'route',prompt:dirs.join(' → ')+' 순서로 한 칸씩 움직이면 어디인가요?',start:path[0],
        options:['우리 집','꽃집','정류장','빵집','도서관','공원'],answer:[['우리 집','꽃집','정류장','빵집','도서관','공원'][path.at(-1)]]};
    }
    if(id==='digits'){
      const numbers=[[2,5,4,7,8],[1,4,5,6,9],[3,2,5,8,7]][i].slice(0,level+2).map(String);
      return {mode:'digits',prompt:'방금 본 숫자를 처음부터 차례로 눌러요.',preview:numbers,
        options:['1','2','3','4','5','6','7','8','9'],answer:numbers};
    }
    if(id==='tray'){
      const p=shift(['컵','책','모자','열쇠','사과','빵','우산','장갑','연필'],i*2+n);
      return {mode:'sequence',prompt:'봤던 물건을 처음부터 차례로 골라요.',
        preview:p.slice(0,level+1),options:shuffled(p.slice(0,[3,5,6][n]),i),answer:p.slice(0,level+1)};
    }
    if(id==='find'){
      const target=(n+i)%symbols.length, count=[4,6,9][n];
      const correctFrom=[[1],[1,4],[0,4,7]][n].map(x=>(x+i)%count);
      return {mode:'find',prompt:'위와 같은 무늬가 있는 칸을 모두 골라요.',target,
        options:Array.from({length:count},(_,k)=>String(k+1)),
        shows:Array.from({length:count},(_,k)=>correctFrom.includes(k)?target:(target+1+k%3)%4),
        answer:correctFrom.map(x=>String(x+1))};
    }
    if(id==='pattern'){
      const target=shift([0,1,3,2],i).slice(0,level+1);
      const options=Array.from({length:level+1},(_,k)=>
        k===0?target:[...target.slice(0,-1),(target.at(-1)+k)%4]);
      const order=shift(options,i+1);
      return {mode:'pattern',prompt:'위에 보이는 줄과 같은 순서의 무늬를 고르세요.',
        target,options:order.map((_,k)=>String(k+1)),shows:order,answer:[String(order.indexOf(target)+1)]};
    }
    if(id==='packing'){
      const [prompt,answer]=packing[n][i];
      const other=shift(Object.keys(props).filter(x=>!answer.includes(x)),i*3+n).slice(0,[2,3,3][n]);
      return {mode:'set',prompt:prompt+'. 필요한 물건을 '+answer.length+'가지 골라요.',
        options:shuffled([...answer,...other],i+n),answer};
    }
    if(id==='order'){
      const [name,...answer]=sequences[n][i];
      return {mode:'sequence',prompt:name+'. 가장 먼저 할 일부터 차례로 눌러요.',
        options:shuffled(answer,i),answer};
    }
    return null;
  }
  return {areas,levels,plants,props,games,symbols,make};
})();
