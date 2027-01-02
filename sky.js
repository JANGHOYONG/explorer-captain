'use strict';
/* 별 나라: 모은 별로 별자리를 잇고, 알을 깨고, 섬을 꾸민다. index.html 의 h, btn, save 등을 함께 쓴다. */

const CELL=10, EGG=30;
// [이름, 영어, 별 위치(1000x600), 잇는 선, 신화 이야기, 별 이야기]
const SIGNS=[
  ['카시오페이아','Cassiopeia',[[150,200],[320,400],[500,270],[680,430],[850,210]],[[0,1],[1,2],[2,3],[3,4]],
    'W 모양의 이 별자리를 찾으면 북극성을 찾는 데 도움이 돼요.'],
  ['거문고자리','Lyra',[[380,130],[500,220],[640,200],[690,430],[540,460]],[[0,1],[1,2],[2,3],[3,4],[4,1]],
    '가장 밝은 별 베가는 우리가 ‘직녀성’이라고 부르는 별이에요.'],
  ['백조자리','Cygnus',[[500,80],[500,240],[500,370],[500,520],[250,200],[750,300]],[[0,1],[1,2],[2,3],[4,1],[1,5]],
    '백조의 꼬리 별 데네브는 아주 멀리 있는데도 밝게 보이는 커다란 별이에요.'],
  ['독수리자리','Aquila',[[500,230],[420,130],[600,320],[230,110],[760,350],[620,500]],[[0,1],[0,2],[1,3],[2,4],[2,5]],
    '가장 밝은 별 알타이르는 ‘견우성’이에요. 직녀성, 데네브와 함께 여름의 대삼각형이 돼요.'],
  ['큰곰자리','Ursa Major',[[850,170],[840,350],[640,390],[600,250],[450,220],[310,180],[140,270]],[[0,1],[1,2],[2,3],[3,0],[3,4],[4,5],[5,6]],
    '이 일곱 별이 바로 국자 모양의 ‘북두칠성’이에요.'],
  ['작은곰자리','Ursa Minor',[[150,130],[300,190],[440,260],[580,320],[620,460],[830,480],[790,320]],[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,3]],
    '꼬리 끝의 별이 북극성이에요. 언제나 북쪽에 있어서 길을 알려 줘요.'],
  ['오리온자리','Orion',[[350,120],[650,140],[440,310],[500,295],[560,280],[390,500],[680,470]],[[0,1],[0,2],[1,4],[2,3],[3,4],[2,5],[4,6]],
    '어깨의 베텔게우스는 붉은 별, 발의 리겔은 푸르스름한 별이에요.'],
  ['사자자리','Leo',[[720,440],[720,310],[640,230],[690,120],[800,90],[340,230],[140,350],[360,380]],[[0,1],[1,2],[2,3],[3,4],[2,5],[5,6],[6,7],[7,0],[5,7]],
    '사자자리는 봄 밤하늘에서 잘 보여요.'],
  ['쌍둥이자리','Gemini',[[300,90],[490,70],[320,240],[530,220],[330,390],[570,370],[250,520],[640,500]],[[0,1],[0,2],[2,4],[4,6],[1,3],[3,5],[5,7]],
    '나란히 빛나는 두 밝은 별의 이름이 카스토르와 폴룩스예요.'],
  ['페가수스','Pegasus',[[370,150],[660,130],[690,390],[390,420],[250,470],[130,380],[200,90]],[[0,1],[1,2],[2,3],[3,0],[3,4],[4,5],[0,6]],
    '네 별이 만드는 커다란 네모를 ‘가을의 대사각형’이라고 해요.'],
  ['전갈자리','Scorpius',[[800,80],[720,150],[800,250],[600,230],[520,300],[480,420],[420,500],[300,530],[190,470],[240,370]],[[0,1],[1,2],[1,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9]],
    '가슴의 붉은 별 이름은 안타레스예요.']
];
// [그림, 영어, 우리말, 신기한 사실]
const PETS=[
  ['octopus','octopus','문어','문어는 심장이 세 개예요. 피는 파란색이고요.'],
  ['giraffe','giraffe','기린','기린의 긴 목에도 목뼈는 사람처럼 일곱 개예요.'],
  ['penguin','penguin','펭귄','황제펭귄은 아빠가 알을 발 위에 올려놓고 품어요.'],
  ['butterfly','butterfly','나비','나비는 발로 맛을 느껴요.'],
  ['honeybee','bee','꿀벌','꿀벌은 춤을 춰서 꽃이 있는 곳을 친구에게 알려요.'],
  ['ant','ant','개미','개미는 자기 몸무게보다 훨씬 무거운 것도 들 수 있어요.'],
  ['dolphin','dolphin','돌고래','돌고래는 뇌를 반쪽씩 번갈아 재우면서 자요.'],
  ['owl','owl','부엉이','부엉이는 고개를 뒤까지 돌릴 수 있어요.'],
  ['flamingo','flamingo','홍학','홍학이 분홍색인 것은 먹는 먹이 때문이에요.'],
  ['camel','camel','낙타','낙타의 혹에는 물이 아니라 지방이 들어 있어요.'],
  ['jellyfish','jellyfish','해파리','해파리는 뇌가 없어요.'],
  ['sloth','sloth','나무늘보','나무늘보는 너무 느려서 털에 초록 이끼가 끼기도 해요.'],
  ['shark','shark','상어','상어는 이빨이 빠지면 새 이빨이 계속 나와요.'],
  ['koala','koala','코알라','코알라는 하루에 스무 시간 가까이 자기도 해요.'],
  ['zebra','zebra','얼룩말','얼룩말의 줄무늬는 한 마리 한 마리 모두 달라요.'],
  ['frog','frog','개구리','개구리는 피부로도 숨을 쉬어요.'],
  ['whale','whale','고래','흰긴수염고래는 지구에서 가장 큰 동물이에요.'],
  ['lady_beetle','ladybug','무당벌레','무당벌레의 점 개수는 종류마다 달라요.'],
  ['elephant','elephant','코끼리','코끼리는 코로 물을 빨아들인 다음 입에 넣어 마셔요.'],
  ['kangaroo','kangaroo','캥거루','캥거루는 뒤로는 잘 뛰지 못해요.'],
  ['snail','snail','달팽이','달팽이의 껍데기는 태어날 때부터 있고 몸과 함께 자라요.'],
  ['t_rex','T rex','티라노사우루스','티라노사우루스의 큰 이빨은 바나나만큼 길었어요.'],
  ['dragon','dragon','용','용은 상상 속 동물이에요. 옛이야기 속에서 하늘을 날아요.'],
  ['unicorn','unicorn','유니콘','유니콘은 상상 속 동물이에요. 옛날에는 일각돌고래의 긴 이빨을 유니콘 뿔이라고 믿기도 했어요.']
];

const earned=()=>save.stars.reduce((a,b)=>a+(b||0),0)+(save.gold||0);
const wallet=()=>earned()-save.spent;
function spend(n){ if(wallet()<n) return false; save.spent+=n; persist(); return true; }
const lack=n=>`별 ${n-wallet()}개만 더 모으면 돼요`;
const thumb=k=>`<img src="img/${k}.png" alt="" draggable="false">`;

let skyTab='sign';
function skyland(tab){
  if(tab){ skyTab=tab; albumOpen=null; justDone=false; }
  const s=gameFrame('별 나라',home); s.classList.add('top','land');
  $('top').lastChild.textContent=`⭐ ${wallet()}`;
  s.append(h('div',{class:'row levels'},[['sign','별자리'],['egg','신기한 알'],['isle','탐험 섬']].map(([k,t])=>h('button',{class:skyTab===k?'on':'','data-tab':k,onclick:()=>skyland(k)},t))));
  ({sign:signs,egg:eggs,isle})[skyTab](s);
}

/* ---------- 별자리 ---------- */
// 놓은 별 수로 지금 잇는 별자리와 칸을 구한다
function progress(){
  let n=save.placed;
  for(let k=0;k<SIGNS.length;k++){ const size=SIGNS[k][2].length; if(n<size) return [k,n]; n-=size; }
  return [SIGNS.length,0];
}
function signs(s,view){
  const [cur,have]=progress(), k=view??Math.min(cur,SIGNS.length-1);
  const [name,name2,pts,lines,fact]=SIGNS[k], n=k<cur?pts.length:k===cur?have:0, full=n===pts.length;
  s.querySelectorAll('.signbox').forEach(e=>e.remove());
  const star=([x,y],i)=>i<n?`<text x="${x}" y="${y+22}" text-anchor="middle" font-size="62" fill="#FFD447">★</text>`
    :`<circle cx="${x}" cy="${y}" r="${i===n?30:16}" fill="${i===n?'#FFFFFF33':'none'}" stroke="#fff" stroke-width="${i===n?6:3}" stroke-dasharray="8 7" ${i===n?'class="next"':''}/>`;
  const svg=`<svg viewBox="0 0 1000 600" role="img" aria-label="${name} 별 ${pts.length}개 중 ${n}개">${lines.filter(([a,b])=>a<n&&b<n).map(([a,b])=>`<line x1="${pts[a][0]}" y1="${pts[a][1]}" x2="${pts[b][0]}" y2="${pts[b][1]}" stroke="#FFE9A8" stroke-width="5"/>`).join('')}${pts.map(star).join('')}</svg>`;
  const place=()=>{ if(k!==cur||!spend(CELL)) return; save.placed++; persist(); const done=progress()[0]>k; tone(done?DONE:GOOD); if(done) en(name2); skyland(); if(done) signs(document.querySelector('.stage'),k); };
  const sky=h('div',{class:'night'}); sky.innerHTML=svg; if(k===cur) sky.onclick=place;
  const chips=h('div',{class:'chips'},SIGNS.map((g,i)=>h('button',{class:i===k?'on':'',disabled:i>cur,onclick:()=>signs(s,i)},`${i<cur?'★ ':i>cur?'🔒 ':''}${g[0]}`)));
  // 놓은 별 수만큼 장면이 열린다
  const scenes=MYTHS[name2], body=h('p',null,n?scenes[n-1]:`별을 하나 놓으면 ${name} 이야기가 시작돼요. 어떤 이야기일까요?`);
  const tale=h('div',{class:'story'},
    h('div',{class:'wordrow'},h('b',{lang:'en'},name2),h('button',{class:'spk','aria-label':'듣기',onclick:()=>en(name2)},'🔊')),
    n?h('small',null,`${n}번째 장면 / ${pts.length}`):null, body,
    full?h('p',{class:'fact'},`✨ ${fact}`):null,
    n>1?h('button',{class:'all',onclick:e=>{ body.replaceChildren(...scenes.slice(0,n).map(t=>h('span',null,t))); e.currentTarget.remove(); }},'처음부터 읽기'):null);
  let foot=null;
  if(k===cur&&!full) foot=h('div',{class:'row'}, h('button',{class:'go',disabled:wallet()<CELL,'data-place':'1',onclick:place},`${n?'다음 장면 열기':'이야기 시작'} (⭐ ${CELL})`), wallet()<CELL?h('span',{class:'note'},lack(CELL)):null);
  s.append(h('div',{class:'signbox'},chips,h('div',{class:'signname'},`${name}  ${n} / ${pts.length}`),h('div',{class:'signrow'},sky,h('div',{class:'side'},tale,foot))));
}

/* ---------- 신기한 알 ---------- */
function eggs(s){
  const left=PETS.filter(p=>!save.pets.includes(p[0]));
  const stage=h('div',{class:'eggbox'});
  const count=()=>`만난 친구 ${save.pets.length} / ${PETS.length}`, met=h('div',{class:'note'},count());
  const grid=()=>h('div',{class:'dex'},PETS.map(p=>save.pets.includes(p[0])?btn({class:'got',onclick:()=>show(p)},`${thumb(p[0])}<b>${p[1]}</b><small>${p[2]}</small>`):btn({disabled:true,'aria-label':'아직 모름'},'<span class="q">?</span>')));
  const show=p=>{ en(p[1]); stage.replaceChildren(btn({class:'hatched','aria-label':p[2],onclick:()=>en(p[1])},thumb(p[0])), h('div',{class:'wordrow'},h('b',{lang:'en'},p[1]),h('span',null,p[2]),h('button',{class:'spk','aria-label':'듣기',onclick:()=>en(p[1])},'🔊')), h('p',null,p[3]), h('button',{class:'go',onclick:()=>skyland()},'좋아요')); };
  if(!left.length) stage.append(h('div',{class:'note'},'모든 친구를 만났어요!'));
  else{
    let taps=0;
    const egg=btn({class:'egg','aria-label':'알',disabled:wallet()<EGG},thumb('egg'));
    const note=h('div',{class:'note'},wallet()<EGG?lack(EGG):`알을 세 번 두드려요 (⭐ ${EGG})`);
    egg.onclick=()=>{ taps++; tone([300+taps*150]); egg.classList.remove('shake'); void egg.offsetWidth; egg.classList.add('shake');
      if(taps<3){ note.textContent=[`톡! 두 번 더 두드리면 열려요 (⭐ ${EGG})`,`톡톡! 한 번 더 두드리면 열려요 (⭐ ${EGG})`][taps-1]; return; }
      egg.disabled=true; if(!spend(EGG)) return; const p=pick(left); save.pets.push(p[0]); persist(); tone(DONE);
      later(()=>{ $('top').lastChild.textContent=`⭐ ${wallet()}`; show(p); met.textContent=count(); },500); };
    stage.append(egg,note);
  }
  s.append(stage, met, grid());
}

