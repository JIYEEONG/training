/* Dates are represented as UTC midnights for Seoul civil days. */
const LEARNING_CALENDAR = (() => {
  const day=86400000, count=12;
  const weekday=['월','화','수','목','금','토','일'];
  const localDate=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit'});
  const today=()=>{
    const parts=Object.fromEntries(localDate.formatToParts().map(({type,value})=>[type,value]));
    return Date.UTC(Number(parts.year),Number(parts.month)-1,Number(parts.day));
  };
  const monday=date=>date-((new Date(date).getUTCDay()+6)%7)*day;
  const defaultStart=()=>monday(today())-6*7*day;
  const weekFor=(start,date)=>Math.floor((date-start)/(7*day))+1;
  const firstDay=(start,week)=>start+(week-1)*7*day;
  const short=date=>new Intl.DateTimeFormat('ko-KR',{timeZone:'UTC',month:'long',day:'numeric'}).format(date);
  const range=(start,week)=>{
    const first=firstDay(start,week);
    return short(first)+' – '+short(first+6*day);
  };
  const monthOf=date=>{
    const d=new Date(date);
    return d.getUTCFullYear()*12+d.getUTCMonth();
  };
  const monthFor=(start,week)=>monthOf(week===weekFor(start,today())?today():firstDay(start,week)+3*day);
  const safeWeek=(start,param)=>Math.min(count,Math.max(1,Number.isInteger(+param)&&+param>0?+param:weekFor(start,today())));
  function render(start, selected, month, display, act, summary){
    const now=today(), current=weekFor(start,now);
    const choice=(id,label)=>act('plan-view',label,'plan-tab','data-view="'+id+'" aria-pressed="'+(display===id)+'"');
    const stateLabel=(index,done)=>index===current?'이번 주':done===6?'모두 제출':index<current?'지난 주':'예정';
    const top='<div class="plan-switch" role="group" aria-label="일정 보기 방식">'+choice('calendar','▦ 달력')+choice('list','☰ 목록')+'</div>';
    if(display==='list'){
      return top+'<div class="plan-list">'+Array.from({length:count},(_,i)=>{
        const index=i+1, s=summary(index);
        return act('week','<strong>'+index+'주차</strong><span>'+range(start,index)+'</span><span class="plan-list-state">'+stateLabel(index,s.done)+'</span>','plan-list-row','data-week="'+index+'" '+(selected===index?'aria-current="true"':''));
      }).join('')+'</div>';
    }
    const minMonth=monthOf(start), maxMonth=monthOf(firstDay(start,count)+6*day);
    month=Math.min(maxMonth,Math.max(minMonth,month??monthFor(start,selected)));
    const first=Date.UTC(Math.floor(month/12),month%12,1), next=Date.UTC(Math.floor(month/12),month%12+1,1);
    const heading=new Intl.DateTimeFormat('ko-KR',{timeZone:'UTC',year:'numeric',month:'long'}).format(first);
    const move=(dir,label,disabled)=>act('plan-month',label,'plan-nav','data-dir="'+dir+'" aria-label="'+(dir<0?'이전 달':'다음 달')+'" '+(disabled?'disabled':''));
    const rows=[];
    for(let row=monday(first);row<next;row+=7*day){
      const index=weekFor(start,row);
      const valid=index>=1&&index<=count;
      const days=Array.from({length:7},(_,i)=>{
        const d=row+i*day;
        if(d<first||d>=next)return '<span class="out-day"></span>';
        return '<span class="date-cell'+(d===now?' today':'')+'">'+new Date(d).getUTCDate()+'</span>';
      }).join('');
      const contents='<span class="cal-week">'+(valid?index+'주':'')+'</span>'+days;
      const label=valid?index+'주차, '+range(start,index)+(index===current?', 이번 주':''):'';
      rows.push(valid?act('week',contents,'cal-row','data-week="'+index+'" aria-label="'+label+'" '+(index===selected?'aria-current="true"':'')):'<div class="cal-row outside" aria-hidden="true">'+contents+'</div>');
    }
    return top+'<div class="month-panel"><div class="month-heading">'+move(-1,'‹',month<=minMonth)+'<h2 aria-live="polite">'+heading+'</h2>'+move(1,'›',month>=maxMonth)+'</div>'+
      '<div class="calendar-days" aria-hidden="true"><span>주차</span>'+weekday.map(d=>'<span>'+d+'</span>').join('')+'</div>'+
      '<div class="calendar-rows">'+rows.join('')+'</div></div>';
  }
  return {today,defaultStart,weekFor,monthFor,range,safeWeek,render};
})();
