/* Each scene is a complete panel. Precise time, position and sequence cues stay in selectable HTML. */
const PICTURE_BOOK = (() => {
  const descriptions = [
    '문구점에서 정희가 봉투를 살펴봐요.', '영수가 집에서 약속을 확인해요.',
    '찻집 식탁에서 차를 따라요.', '현관 밖에는 비가 내려요.',
    '영수가 도서관에서 책을 반납해요.', '정희가 부엌에서 식사를 준비해요.',
    '영수가 현관에서 외출을 준비해요.', '두 사람이 동네 시장에 왔어요.',
    '정희가 집에서 전화로 이야기해요.', '두 사람이 식탁에서 함께 식사해요.',
    '영수가 공원에서 산책을 준비해요.', '작업대에서 천의 무늬를 살펴봐요.',
    '베란다의 화분을 돌봐요.', '정희와 영수가 동네 광장에서 만났어요.',
    '동네 게시판의 안내를 확인해요.', '공원에서 소풍을 준비해요.'
  ];
  const covers = {request:3,pairs:5,plants:13,walk:14,clock:2,notice:15,digits:9,tray:10,find:12,pattern:12,packing:4,order:7};
  const varying = {
    request:[[3,2,14],[1,8,15],[1,11,11]], pairs:[[9,3,7],[5,8,11],[4,7,5]],
    order:[[1,7,10],[5,8,3],[1,7,8]], packing:[[4,11,5],[4,5,3],[4,5,3]]
  };
  const url=n=>'assets/scenes/scene-'+String(n).padStart(2,'0')+'.webp';
  const img=(n,decorative=false)=>'<img src="'+url(n)+'" alt="'+(decorative?'':descriptions[n-1])+'">';
  const expand='<button type="button" class="expand-picture" data-enlarge>크게 보기</button>';
  function panel(n){
    return '<figure class="story-panel" data-picture>'+img(n)+expand+'</figure>';
  }
  function clue(id,level,index,q){
    const n=varying[id]?.[level-1][index]||covers[id];
    if(['clock','notice'].includes(id)){
      const split=q.prompt.lastIndexOf('. ');
      const first=split<0?'':q.prompt.slice(0,split+1);
      const last=split<0?q.prompt:q.prompt.slice(split+2);
      return {prompt:last,scene:'<div class="story-memo" data-picture>'+img(n)+'<div class="memo-lines"><b>'+(id==='clock'?'오늘의 일정':'동네 안내')+'</b><p>'+first+'</p></div>'+expand+'</div>'};
    }
    return {prompt:q.prompt,scene:panel(n)};
  }
  const navPaths={home:'M3 11 12 3l9 8 M5 10v11h5v-7h4v7h5V10',learn:'M12 6C9 4 5 4 2 5v14c4-1 7-1 10 1 3-2 6-2 10-1V5c-3-1-7-1-10 1v14',record:'M5 4h14v17H5z M8 9h8 M8 13h8 M8 17h5',chat:'M4 4h16v13h-9l-6 4v-4H3V5z M7 9h10 M7 13h6',data:'M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0 M4 21c0-8 16-8 16 0'};
  function navIcon(id){return '<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+navPaths[id]+'"/></svg>';}
  return {img,clue,panel,covers,expand,navIcon};
})();
