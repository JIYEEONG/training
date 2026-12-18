const AGENDA=(()=>{
  const day=86400000;
  const labels={personal:'내 일정',study:'학습 일정'};
  const rowDays=['월','화','수','목','금','토','일'];
  const key=date=>new Date(date).toISOString().slice(0,10);
  const parse=value=>{
    if(typeof value!=='string'||!/^20\d{2}-\d{2}-\d{2}$/.test(value))return null;
    const time=Date.parse(value+'T00:00:00Z');
    return Number.isFinite(time)&&key(time)===value?time:null;
  };
  const month=new Intl.DateTimeFormat('ko-KR',{timeZone:'UTC',year:'numeric',month:'long'});
  const dateName=new Intl.DateTimeFormat('ko-KR',{timeZone:'UTC',month:'long',day:'numeric',weekday:'long'});
  const monthStep=(date,offset)=>{
    const d=new Date(date);
    const next=Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+offset,1);
    return parse(key(next))===null?date:next;
  };
  const events=(list,date)=>{
    const selected=key(date);
    return list.filter(x=>x.date===selected).sort((a,b)=>a.time.localeCompare(b.time));
  };
  const badge=kind=>'<span class="agenda-tag '+kind+'">'+labels[kind]+'</span>';
  function calendar(date,today,planStart,list,act){
    const first=monthStep(date,0), next=monthStep(first,1);
    const size=next!==first?(next-first)/day:31;
    const offset=(new Date(first).getUTCDay()+6)%7;
    const controls='<div class="month-heading">'+act('agenda-month','‹','plan-nav','data-offset="-1" aria-label="이전 달"')+
      '<h2 aria-live="polite">'+month.format(first)+'</h2>'+act('agenda-month','›','plan-nav','data-offset="1" aria-label="다음 달"')+'</div>';
    const calendarDays=Array.from({length:offset},()=>'<span aria-hidden="true"></span>');
    const map=new Map();
    for(const item of list){
      const values=map.get(item.date)||new Set();
      values.add(item.kind);
      map.set(item.date,values);
    }
    for(let n=0;n<size;n++){
      const current=first+n*day, dateKey=key(current);
      const kinds=new Set(map.get(dateKey));
      const age=(current-planStart)/day;
      if(age>=0&&age<84&&age%7===0)kinds.add('study');
      const status=[...kinds].map(k=>labels[k]).join(', ');
      const marks=[...kinds].map(k=>'<i class="'+k+'"></i>').join('');
      const text=dateName.format(current)+(current===today?', 오늘':'')+(status?', '+status:'');
      calendarDays.push(act('agenda-day','<span>'+String(n+1)+'</span><span class="agenda-marks" aria-hidden="true">'+marks+'</span>','agenda-day'+(current===today?' today':''),
        'data-date="'+dateKey+'" aria-label="'+text+'" aria-pressed="'+(current===date)+'"'));
    }
    return '<section class="agenda-calendar" aria-label="월간 일정 달력">'+controls+
      '<div class="agenda-legend" aria-label="일정 구분">'+badge('study')+badge('personal')+act('agenda-today','오늘','btn outline')+'</div>'+
      '<div class="agenda-grid"><div class="agenda-weekdays" aria-hidden="true">'+rowDays.map(x=>'<span>'+x+'</span>').join('')+'</div>'+
      '<div class="agenda-days" role="group" aria-label="날짜 고르기">'+calendarDays.join('')+'</div></div></section>';
  }
  function list(items,esc,act){
    if(!items.length)return '<p class="agenda-empty">추가한 일정이 없어요.</p>';
    return '<ul class="agenda-items">'+items.map(entry=>'<li class="agenda-item '+entry.kind+'"><div><div class="agenda-meta"><time>'+esc(entry.time)+'</time>'+badge(entry.kind)+'</div><strong>'+esc(entry.title)+'</strong></div>'+
      act('tick',entry.done?'완료함':'완료 표시','btn outline tick','data-id="'+esc(entry.id)+'" aria-pressed="'+entry.done+'"')+'</li>').join('')+'</ul>';
  }
  function form(date,act,esc,draft){
    return '<form id="schedule-form" class="stack tight agenda-form"><input name="date" type="hidden" value="'+key(date)+'">'+
      '<fieldset class="agenda-fieldset"><legend tabindex="-1">어떤 일정인가요?</legend><div class="agenda-categories">'+
      Object.entries(labels).map(([id,name])=>'<label class="'+id+'"><input type="radio" name="kind" value="'+id+'" '+(id===(draft.kind||'personal')?'checked':'')+'>'+name+'</label>').join('')+'</div></fieldset>'+
      '<label class="field">시간<input name="time" type="time" value="'+esc(draft.time??'15:00')+'" required></label>'+
      '<label class="field">할 일<input name="title" type="text" maxlength="28" value="'+esc(draft.title??'')+'" required placeholder="예: 산책, 그림 학습"></label>'+
      '<div class="row"><button class="btn primary" type="submit">저장</button>'+act('agenda-cancel','취소','btn outline')+'</div></form>';
  }
  return {key,parse,monthStep,events,calendar,list,form,dateName};
})();
