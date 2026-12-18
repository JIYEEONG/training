// Weekly-only questions fill skill/level gaps without changing the 54-question practice bank.
const WEEKLY = (() => {
  const areas={A:'집중',E:'계획',M:'기억',L:'말',S:'자리',O:'오늘'};
  const images={사과:'1f34e',우유:'1f95b',배:'1f350',열쇠:'1f511',책:'1f4d7',가방:'1f45c',
    모자:'1f9e2',안경:'1f453',전화기:'260e',우산:'2602',편지:'2709',집:'1f3e0',정류장:'1f68f',공원:'1f333',컵:'2615'};
  const pic=name=>'<img class="icon" alt="" src="assets/icons/'+images[name]+'.png">';
  const row=(...names)=>'<div class="tiles">'+names.map(n=>'<div class="tile">'+pic(n)+'<span>'+n+'</span></div>').join('')+'</div>';
  const extra=[];
  function add(skill,level,title,visual,prompt,options,correct,feedback){
    const code=skill[0];
    extra.push({id:'weekly-'+skill+'-'+level,code,area:areas[code],skill,level,title,
      scene:code==='M'?'memory:weekly':'weekly',visual:'<div class="board weekly-board">'+visual+'</div>',
      prompt,options:options.map(([text,...icons])=>({text,visual:icons.map(pic).join('')})),correct,feedback});
  }
  add('A4',2,'찾는 그림을 바꿔요',row('사과','배','사과')+row('우유','우유','배'),
    '윗줄은 사과, 아랫줄은 우유를 세어 보세요. 각각 몇 개인가요?',
    [['사과 2개, 우유 1개'],['사과 2개, 우유 2개']],1,'윗줄 양쪽에 사과가 두 개, 아랫줄 왼쪽에 우유가 두 개 있어요.');
  add('L5',1,'봉투 크기 물어보기',PICTURE_BOOK.img(1)+'<p>손님이 “봉투 하나 주세요.”라고 했어요.</p>',
    '봉투 크기를 알려면 어떻게 물어볼까요?',
    [['어떤 크기로 드릴까요?'],['몇 시에 오셨나요?']],0,'어떤 크기가 필요한지 물어보면 돼요.');
  add('L2',2,'작은 글씨 읽기',row('책','안경','모자'),
    '책의 글씨가 작아 잘 보이지 않아요. 무엇을 쓰면 좋을까요?',
    [['모자','모자'],['안경','안경']],1,'안경을 쓰면 작은 글씨를 읽는 데 도움이 돼요.');
  add('M2',2,'거꾸로 기억하기','<p>왼쪽부터 순서를 기억하세요.</p>'+row('열쇠','모자'),
    '방금 본 물건을 거꾸로 놓으면 어떤 순서인가요?',
    [['열쇠 → 모자','열쇠','모자'],['모자 → 열쇠','모자','열쇠']],1,'열쇠, 모자 순서를 뒤집으면 모자, 열쇠예요.');
  add('M5',2,'집에 도착하면','<p>집에 도착하면 가족에게 전화하기로 했어요. 할 일을 기억하세요.</p>'+row('집','전화기'),
    '산책을 마치고 집에 왔어요. 무엇을 하기로 했나요?',
    [['전화하기','전화기'],['편지 쓰기','편지']],0,'집에 도착하면 가족에게 전화하기로 했어요.');
  add('S1',3,'선반에서 위치 찾기',row('열쇠','안경','책')+row('모자','가방','컵'),
    '가방 바로 위에서 오른쪽으로 한 칸 가면 무엇이 있나요?',
    [['안경','안경'],['책','책'],['컵','컵']],1,'가방 위에는 안경이 있고 그 오른쪽에 책이 있어요.');
  add('S4',2,'동네 길 이어 보기',row('집','공원','정류장'),
    '집에서 오른쪽으로 한 칸씩 가요. 정류장에 가기 전에 어디를 지나나요?',
    [['공원','공원'],['정류장','정류장']],0,'집과 정류장 사이에 공원이 있어요.');
  add('O4',2,'지금 하는 일',PICTURE_BOOK.img(9),
    '그림 속 어르신은 무엇을 하고 계시나요?',
    [['편지 쓰기','편지'],['전화 통화','전화기']],1,'수화기를 귀에 대고 전화로 이야기하고 계세요.');

  const questions=[...LIFE_BANK,...extra];
  function groups(week,mode,submitted){
    const units=ROADMAP[mode==='updated'?1:0];
    return units.slice((week-1)*2,week*2).map((unit,ui)=>({
      area:unit.area,
      tasks:unit.items.map((item,si)=>{
        const skill=item.id.split('-')[0], level='ABC'.indexOf(item.level)+1;
        const slot=week+'-'+ui+'-'+si+'-'+item.id;
        const candidates=questions.filter(q=>q.skill===skill&&q.level===level);
        // Keep existing second-half assignments; vary repeated skills in weeks 1–6.
        const prior=week>6?0:units.slice(0,(week-1)*2).flatMap(u=>u.items)
          .filter(other=>other.id.startsWith(skill+'-')&&other.level===item.level).length;
        const match=candidates[prior%candidates.length];
        if(!match)throw new Error('Missing weekly question: '+item.id);
        return {week,slot,title:item.label,match,entry:submitted[slot]};
      })
    }));
  }
  return {groups,question:id=>questions.find(q=>q.id===id)};
})();
