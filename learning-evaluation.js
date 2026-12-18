const LEARNING_EVALUATION=(()=>{
  const activities={
    L:{id:'pairs',skill:'물건을 보고 이름과 쓰임을 연결하는 연습을 해요.'},
    S:{id:'plants',skill:'화분 두 개의 위치를 왼쪽부터 살피고 기억해요.'},
    O:{id:'clock',skill:'하루 일정에서 오전과 오후를 구분해요.'},
    M:{id:'tray',skill:'쟁반 위 물건 두 개를 차례대로 보고 떠올려요.'},
    A:{id:'find',skill:'모양과 무늬를 하나씩 비교하고 같은 그림을 골라요.'},
    E:{id:'order',skill:'익숙한 일의 두 가지 순서를 맞춰 봐요.'}
  };
  function summary(results,areas){
    const unique=new Map();
    for(const row of results){
      if(areas[row.code]&&row.item&&(row.status==='done'||row.status==='retry'))unique.set(row.code+'/'+row.item,row);
    }
    return Object.entries(areas).map(([code,[name,icon]])=>{
      const attempts=[...unique.values()].filter(r=>r.code===code);
      const correct=attempts.filter(r=>r.status==='done').length;
      const hinted=attempts.filter(r=>r.hint).length;
      return {code,name,icon,correct,hinted,count:attempts.length,score:attempts.length?Math.round(100*correct/attempts.length):null};
    });
  }
  const point=(i,scale)=>{
    const theta=-Math.PI/2+i*Math.PI/3;
    return [170+Math.cos(theta)*76*scale,129+Math.sin(theta)*76*scale].map(x=>x.toFixed(2)).join(',');
  };
  function chart(rows){
    const poly=(scale)=>rows.map((_,i)=>point(i,scale)).join(' ');
    const positions=[[170,21],[266,71],[266,155],[170,227],[74,155],[74,71]];
    const axes=rows.map((row,i)=>'<path class="hex-axis" d="M170,129L'+point(i,1)+'"/>').join('');
    const grids=[1/3,2/3,1].map(n=>'<polygon class="hex-grid" points="'+poly(n)+'"/>').join('');
    const all=rows.every(row=>row.score!==null);
    const edges=all?'<polygon class="hex-result" points="'+rows.map((x,i)=>point(i,x.score/100)).join(' ')+'"/>':'';
    const dots=rows.map((row,i)=>{
      if(row.score===null)return '';
      const [x,y]=point(i,row.score/100).split(',');
      return '<circle class="hex-dot" cx="'+x+'" cy="'+y+'" r="4"/>';
    }).join('');
    const labels=rows.map((row,i)=>{
      const [x,y]=positions[i];
      return '<text class="hex-label" x="'+x+'" y="'+y+'" text-anchor="middle">'+row.name+
        '<tspan class="hex-value" x="'+x+'" dy="23">'+(row.score===null?'—':row.score+'%')+'</tspan></text>';
    }).join('');
    const description=rows.map(r=>r.name+' '+(r.score===null?'기록 없음':r.score+'퍼센트')).join(', ');
    return '<svg class="eval-hex" viewBox="0 0 340 258" role="img" aria-label="여섯 학습 영역 정답률. '+description+'">'+grids+axes+edges+dots+labels+'</svg>';
  }
  function overview(rows,label,link){
    const available=rows.some(row=>row.count);
    return '<section class="card eval-card">'+label+chart(rows)+
      '<p class="small">'+(available?'최근 답을 기준으로 계산한 정답률이에요. ‘—’는 풀이 기록이 없는 영역이에요.':'문제를 풀면 영역별 정답률이 표시돼요.')+'</p>'+link+'</section>';
  }
  function detail(rows,icon,href){
    return '<section class="eval-detail stack">'+href('record','← 내 기록','text-link')+'<h1>학습 평가 상세</h1>'+
      '<p>문제마다 가장 최근에 낸 답으로 정답률을 계산했어요. 건너뛴 문제는 빼고, 도움을 받아 푼 문제는 포함했어요.</p>'+
      rows.map(row=>{
        const activity=activities[row.code];
        const plan=row.count===0?'기록이 아직 없어요. 쉬운 문제부터 시작해 보세요.':
          row.correct<row.count?'틀렸던 문제와 비슷한 활동을 한 번 더 연습해 보세요.':
          row.hinted>0?'도움 없이 같은 유형을 한 번 더 풀어 보세요.':
          row.count<3?'한두 문제를 더 풀어 보면 익숙한 부분을 살펴볼 수 있어요.':'지금까지 푼 문제를 모두 맞혔어요. 비슷한 활동으로 연습을 이어가 보세요.';
        const title=ARCADE_CONTENT.games.find(x=>x.id===activity.id).title;
        return '<article class="card eval-area"><div class="row between"><h2 class="visual-title">'+icon(row.icon)+'<span>'+row.name+'</span></h2>'+
          '<strong>'+(row.score===null?'기록 없음':row.score+'%')+'</strong></div>'+
          (row.count?'<p class="small">'+row.count+'문제 중 '+row.correct+'개 정답'+(row.hinted?' · 도움 사용 '+row.hinted+'문제':'')+'</p>':'')+
          '<p>'+plan+'</p><p>'+activity.skill+'</p>'+href('levels/'+activity.id,title+' 열기','btn outline')+'</article>';
      }).join('')+'</section>';
  }
  return {summary,overview,detail};
})();
