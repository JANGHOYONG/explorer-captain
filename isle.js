'use strict';
/* 탐험 섬: 재료를 모두 모으면 앨범에 저장하고 다음 섬으로. 섬마다 영어 미션 세 개. */

/* ---- 배경 그림 (1000x520) ---- */
const grad=(id,...c)=>`<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${c.map((x,i)=>`<stop offset="${i/(c.length-1)}" stop-color="${x}"/>`).join('')}</linearGradient>`;
const scatter=(n,f)=>Array.from({length:n},(_,i)=>f(i,(i*137)%1000,(i*89)%520)).join('');
const puff=(x,y,k,o=.95)=>`<g transform="translate(${x} ${y}) scale(${k})" fill="#fff" opacity="${o}"><ellipse cx="0" cy="0" rx="60" ry="26"/><circle cx="-18" cy="-14" r="26"/><circle cx="20" cy="-18" r="32"/></g>`;
const art=(defs,body)=>`<svg viewBox="0 0 1000 520" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>${defs}</defs>${body}</svg>`;

const BG={
  meadow:()=>art(grad('m1','#8FD3FF','#E8F8FF')+grad('m2','#A6DD8C','#6FBF6A')+grad('m3','#8ED173','#4FA85A')+grad('m4','#7FD0F0','#3FA3D8'),
    `<rect width="1000" height="520" fill="url(#m1)"/><circle cx="880" cy="80" r="70" fill="#FFF3B0" opacity=".6"/>${puff(170,90,1.1)}${puff(520,60,.8,.8)}${puff(720,140,.6,.7)}
    <path d="M0 270 Q150 150 320 250 T640 230 Q820 160 1000 250V520H0Z" fill="#BFE3C0"/>
    <path d="M0 300 Q220 210 460 300 T1000 280V520H0Z" fill="url(#m2)"/>
    <path d="M0 370 Q260 320 520 380 T1000 350V520H0Z" fill="url(#m3)"/>
    <path d="M640 520 Q610 440 760 420 T1000 400V520Z" fill="url(#m4)"/><path d="M700 470h60M800 450h70M860 490h60" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/>
    <path d="M330 520 Q420 430 390 380 Q370 340 450 320" stroke="#EBD9A8" stroke-width="34" fill="none" stroke-linecap="round"/>
    ${scatter(46,(i,x,y)=>`<g transform="translate(${x} ${390+y%120})"><circle r="5" fill="${['#fff','#FFD0E0','#FFE66D'][i%3]}"/><circle r="2" fill="#F2A03D"/></g>`)}`),
  sea:()=>art(grad('s1','#BDEBFF','#5CC4EA')+grad('s2','#48B6E0','#1B6CA8','#123E75')+grad('s3','#F3DCA2','#D9B36C'),
    `<rect width="1000" height="520" fill="url(#s1)"/>${puff(200,45,.7)}${puff(780,50,.9,.8)}
    <path d="M0 110 Q60 90 125 110 T250 110 T375 110 T500 110 T625 110 T750 110 T875 110 T1000 110V520H0Z" fill="url(#s2)"/>
    <g fill="#fff" opacity=".10"><path d="M150 110L60 520H170Z"/><path d="M420 110L380 520H500Z"/><path d="M700 110L760 520H880Z"/></g>
    <path d="M0 450 Q200 410 420 455 T1000 430V520H0Z" fill="url(#s3)"/>
    <g fill="none" stroke="#2E9E6B" stroke-width="16" stroke-linecap="round"><path d="M70 470q-40-50 0-100t0-100"/><path d="M110 480q35-45 0-90t5-70"/><path d="M930 450q-35-55 5-100t-5-90"/></g>
    <g fill="none" stroke="#FF8FA3" stroke-width="18" stroke-linecap="round"><path d="M820 470v-70m0 35l-35-35m35 15l35-40"/></g>
    <g fill="none" stroke="#FFB35C" stroke-width="16" stroke-linecap="round"><path d="M250 485v-55m0 20l-28-30m28 16l30-28"/></g>
    ${scatter(30,(i,x,y)=>`<circle cx="${x}" cy="${140+y%300}" r="${4+i%4*2}" fill="none" stroke="#fff" stroke-width="2" opacity=".55"/>`)}`),
  snow:()=>art(grad('n1','#5B6FB5','#B9CBEF','#EAF2FF')+grad('n2','#FFFFFF','#CFE0F7'),
    `<rect width="1000" height="520" fill="url(#n1)"/>
    <path d="M0 80 Q200 20 400 90 T800 60 T1000 80" stroke="#A8F0D0" stroke-width="30" fill="none" opacity=".45"/><path d="M0 130 Q250 70 500 130 T1000 110" stroke="#C9B6FF" stroke-width="22" fill="none" opacity=".4"/>
    <g fill="#8A9BC9"><path d="M40 320L230 100 420 320Z"/><path d="M330 320L540 140 750 320Z"/><path d="M620 320L820 90 1020 320Z"/></g>
    <g fill="#fff"><path d="M230 100L175 163l30-8 25 22 24-20 32 8Z"/><path d="M540 140L485 187l32-5 24 18 25-19 33 6Z"/><path d="M820 90L762 157l32-9 26 23 25-21 34 9Z"/></g>
    <path d="M0 300 Q250 230 500 310 T1000 290V520H0Z" fill="url(#n2)"/><path d="M0 390 Q300 330 560 400 T1000 380V520H0Z" fill="#fff"/>
    ${[[90,300,1],[150,320,.7],[880,310,1.1],[945,330,.75]].map(([x,y,k])=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M0 -110L40 -45H18L55 10H28L68 65H-68L-28 10H-55L-18 -45H-40Z" fill="#2F7D67"/><path d="M0 -110L22 -75 0 -82 -22 -75Z" fill="#fff"/><rect x="-9" y="65" width="18" height="24" fill="#7A5638"/></g>`).join('')}
    <ellipse cx="620" cy="450" rx="150" ry="40" fill="#BFE2FA"/><path d="M540 445q60-18 130-6" stroke="#fff" stroke-width="5" fill="none"/>
    ${scatter(70,(i,x,y)=>`<circle cx="${x}" cy="${y}" r="${2+i%3}" fill="#fff" opacity=".85"/>`)}`),
  desert:()=>art(grad('d1','#FF9E7A','#FFD29B','#FFF0C9')+grad('d2','#F6C177','#E39B55')+grad('d3','#FFD794','#EDAE62'),
    `<rect width="1000" height="520" fill="url(#d1)"/><circle cx="720" cy="190" r="85" fill="#FFF4C2"/><circle cx="720" cy="190" r="115" fill="#FFF4C2" opacity=".35"/>
    <g fill="#C9805A"><path d="M110 300L230 150 350 300Z"/><path d="M280 300L370 200 460 300Z"/></g><g fill="#A96547"><path d="M230 150L350 300H255Z"/><path d="M370 200L460 300H390Z"/></g>
    <path d="M0 290 Q200 230 420 300 T1000 260V520H0Z" fill="url(#d2)"/><path d="M0 380 Q300 300 600 400 T1000 360V520H0Z" fill="url(#d3)"/>
    <ellipse cx="760" cy="450" rx="130" ry="38" fill="#58C1C9"/><path d="M690 445h90M760 462h60" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/>
    ${[[640,440,1],[885,430,.85]].map(([x,y,k])=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M0 0Q20-60 5-130" stroke="#9A6B3F" stroke-width="16" fill="none" stroke-linecap="round"/><g fill="#3E9B57"><path d="M5-130Q-50-165-85-115Q-40-130 5-130Z"/><path d="M5-130Q60-170 95-118Q50-132 5-130Z"/><path d="M5-130Q-25-200-70-180Q-20-170 5-130Z"/><path d="M5-130Q30-200 75-182Q35-168 5-130Z"/></g></g>`).join('')}
    <path d="M40 440q60-15 120 0M200 490q80-20 170 0M430 430q50-12 100 0" stroke="#D2904F" stroke-width="5" fill="none" stroke-linecap="round"/>`),
  space:()=>art(grad('p1','#0F1240','#2C2470','#5A3A8C')+grad('p2','#C9C3E6','#8E86B8'),
    `<rect width="1000" height="520" fill="url(#p1)"/><path d="M-20 260 Q250 80 520 170 T1030 60" stroke="#B9A6FF" stroke-width="70" fill="none" opacity=".13"/><path d="M-20 270 Q260 110 520 190 T1030 80" stroke="#FFD1F0" stroke-width="24" fill="none" opacity=".14"/>
    ${scatter(110,(i,x,y)=>`<circle cx="${x}" cy="${(y*3+i*7)%420}" r="${1+i%3*.8}" fill="#fff" opacity="${.45+i%5*.12}"/>`)}
    <circle cx="840" cy="100" r="55" fill="#FFB27A"/><ellipse cx="840" cy="100" rx="100" ry="22" fill="none" stroke="#FFE2B8" stroke-width="9" transform="rotate(-18 840 100)"/>
    <circle cx="120" cy="130" r="34" fill="#7FD4D0"/><circle cx="108" cy="120" r="10" fill="#5DB8B4"/>
    <path d="M0 400 Q250 330 500 390 T1000 370V520H0Z" fill="url(#p2)"/>
    ${[[130,450,34],[360,420,18],[560,470,42],[790,430,24],[920,485,30]].map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="${r*1.5}" ry="${r*.55}" fill="#7A72A6"/><ellipse cx="${x}" cy="${y+3}" rx="${r*1.2}" ry="${r*.38}" fill="#9B94C4"/>`).join('')}`),
  olympus:()=>art(grad('o1','#FFC8E0','#FFE6C7','#FFF9EC')+grad('o2','#FFFFFF','#E6D6F0'),
    `<rect width="1000" height="520" fill="url(#o1)"/><g fill="#FFE9A0" opacity=".45">${scatter(9,i=>`<path d="M500 60L${i*130-60} 520H${i*130}Z"/>`)}</g><circle cx="500" cy="60" r="55" fill="#FFF3B0"/>
    <path d="M150 400L500 110 850 400Z" fill="#C4B1DB"/><path d="M500 110L850 400H620Z" fill="#AB97C7"/><path d="M500 110l-75 62 40-8 34 26 35-26 41 10Z" fill="#fff"/>
    <g transform="translate(500 235)" fill="#FFFDF7" stroke="#D9B96B" stroke-width="4"><path d="M-95 0L0-48 95 0Z"/><rect x="-92" y="0" width="184" height="14"/>${[-78,-42,-6,30,64].map(x=>`<rect x="${x}" y="14" width="14" height="66"/>`).join('')}<rect x="-100" y="80" width="200" height="14"/></g>
    ${puff(110,330,2)}${puff(330,380,2.6)}${puff(640,390,2.4)}${puff(900,340,2.2)}
    <path d="M0 400 Q120 350 260 400 T520 400 T780 390 T1000 400V520H0Z" fill="url(#o2)"/>
    ${[70,930].map(x=>`<g transform="translate(${x} 290)" fill="#FFFDF7" stroke="#D9B96B" stroke-width="4"><rect x="-26" y="-14" width="52" height="16" rx="6"/><rect x="-18" y="2" width="36" height="150"/><path d="M-6 6v142M8 6v142" fill="none"/></g>`).join('')}`)
};

/* ---- 섬 여섯 개. 재료: [그림, 영어, 값] ---- */
// 미션: ['next',a,b] a를 b 옆에 · ['sky',a] 위쪽에 · ['low',a] 아래쪽에
const ISLES=[
  {name:'초원 섬',bg:'meadow',items:[['tulip','tulip',10],['sunflower','sunflower',10],['mushroom','mushroom',10],['rose','rose',15],['deciduous_tree','tree',15],['sun','sun',20],['tent','tent',25],['playground_slide','slide',30],['house','house',40],['rainbow','rainbow',50]],
    missions:[['sky','sun',null,'Put the sun in the sky.','해를 하늘에 놓아요.'],['next','tulip','deciduous_tree','Put the tulip next to the tree.','튤립을 나무 옆에 놓아요.'],['next','sunflower','house','Put the sunflower next to the house.','해바라기를 집 옆에 놓아요.']]},
  {name:'바닷속',bg:'sea',items:[['fish','fish',10],['spiral_shell','shell',10],['shrimp','shrimp',10],['crab','crab',15],['turtle','turtle',20],['squid','squid',20],['lobster','lobster',25],['seal','seal',30],['sailboat','boat',40],['whale','whale',50]],
    missions:[['sky','sailboat',null,'Put the boat on the water.','배를 물 위에 띄워요.'],['next','crab','spiral_shell','Put the crab next to the shell.','게를 조개 옆에 놓아요.'],['low','lobster',null,'Put the lobster on the sand.','바닷가재를 모래에 놓아요.']]},
  {name:'눈나라',bg:'snow',items:[['snowflake','snowflake',10],['ice','ice',10],['gloves','gloves',15],['scarf','scarf',15],['ice_skate','skate',20],['sled','sled',25],['skis','skis',25],['deer','deer',30],['bear','bear',35],['snowman','snowman',40]],
    missions:[['next','scarf','snowman','Give the scarf to the snowman.','눈사람에게 목도리를 줘요.'],['sky','snowflake',null,'Put the snowflake in the sky.','눈송이를 하늘에 놓아요.'],['next','sled','deer','Put the sled next to the deer.','썰매를 사슴 옆에 놓아요.']]},
  {name:'사막',bg:'desert',items:[['coconut','coconut',10],['watermelon','watermelon',10],['lizard','lizard',15],['snake','snake',15],['diya_lamp','lamp',20],['sun','sun',20],['crescent_moon','moon',20],['tent','tent',25],['elephant','elephant',35],['camel','camel',40]],
    missions:[['sky','crescent_moon',null,'Put the moon in the sky.','달을 하늘에 놓아요.'],['next','coconut','camel','Put the coconut next to the camel.','코코넛을 낙타 옆에 놓아요.'],['next','lizard','tent','Put the lizard next to the tent.','도마뱀을 천막 옆에 놓아요.']]},
  {name:'우주',bg:'space',items:[['star','star',10],['crescent_moon','moon',15],['sun','sun',20],['globe_showing_asia_australia','Earth',25],['ringed_planet','planet',30],['robot','robot',35],['astronaut','astronaut',40],['rocket','rocket',50]],
    missions:[['next','astronaut','rocket','Put the astronaut next to the rocket.','우주비행사를 로켓 옆에 놓아요.'],['sky','star',null,'Put the star at the top.','별을 맨 위에 놓아요.'],['next','robot','globe_showing_asia_australia','Put the robot next to the Earth.','로봇을 지구 옆에 놓아요.']]},
  {name:'올림포스',bg:'olympus',items:[['ring','ring',15],['dove','dove',20],['owl','owl',25],['violin','violin',25],['trophy','trophy',30],['crown','crown',35],['eagle','eagle',40],['horse','horse',40],['lion','lion',45],['castle','castle',80]],
    missions:[['next','crown','lion','Give the crown to the lion.','사자에게 왕관을 줘요.'],['sky','eagle',null,'Put the eagle in the sky.','독수리를 하늘에 놓아요.'],['next','owl','violin','Put the owl next to the violin.','부엉이를 바이올린 옆에 놓아요.']]}
];

const nameOf=o=>(o.pet?PETS:ISLES.flatMap(i=>i.items)).find(x=>x[0]===o.k)[1];
let albumOpen=null; // null: 지금 섬, -1: 앨범 목록, 0..: 저장한 섬
let justDone=false; // 방금 섬을 완성했으면 단추가 '다음 섬으로'

// 섬 그림 한 판. fixed 면 옮길 수 없고 눌러서 듣기만
function islandView(no,items,fixed,moved){
  const land=h('div',{class:'isle'}); land.innerHTML=BG[ISLES[no].bg]();
  items.forEach(o=>{
    const b=btn({class:'thing'+(o.pet?' pet':''),'data-k':o.k,'aria-label':nameOf(o),style:`left:${o.x}%;top:${o.y}%`},thumb(o.k));
    let start=null;
    if(fixed) b.onclick=()=>{ en(nameOf(o)); tone(TAP); };
    else{
      b.onpointerdown=e=>{ start=[e.clientX,e.clientY,o.x,o.y,false]; try{ b.setPointerCapture(e.pointerId); }catch(x){} };
      b.onpointermove=e=>{ if(!start) return; const r=land.getBoundingClientRect(), dx=e.clientX-start[0], dy=e.clientY-start[1];
        if(Math.abs(dx)+Math.abs(dy)>6) start[4]=true;
        o.x=Math.max(0,Math.min(89,start[2]+dx/r.width*100)); o.y=Math.max(0,Math.min(76,start[3]+dy/r.height*100)); b.style.left=o.x+'%'; b.style.top=o.y+'%'; };
      b.onpointerup=()=>{ if(!start) return; const drag=start[4]; start=null; if(drag){ persist(); moved(land,o); } else { en(nameOf(o)); tone(TAP); } };
      b.onpointercancel=()=>{ start=null; persist(); };
    }
    land.append(b); });
  return land;
}

// 지금 화면 위치로 미션이 이루어졌는지
function solved(land,[type,a,b]){
  const box=land.getBoundingClientRect(), mid=k=>{ const e=land.querySelector(`.thing:not(.pet)[data-k="${k}"]`); if(!e) return null; const r=e.getBoundingClientRect(); return [r.x+r.width/2,r.y+r.height/2,r.width]; };
  const p=mid(a); if(!p) return false;
  if(type==='sky') return (p[1]-box.y)/box.height<.3;
  if(type==='low') return (p[1]-box.y)/box.height>.7;
  const q=mid(b); return !!q&&Math.hypot(p[0]-q[0],p[1]-q[1])<p[2]*1.5;
}

const stamps=n=>h('span',{class:'stamps','aria-label':`도장 ${n}개`},[0,1,2].map(i=>h('i',i<n?{class:'on'}:{},i<n?'🌸':'○')));

function isle(s){
  const cur=save.isle;
  const albumBtn=h('button',{'data-album':'1',onclick:()=>{ albumOpen=-1; justDone=false; skyland(); }},`📚 앨범 ${save.album.length}`);
  const back=()=>h('button',{class:'go','data-back':'1',onclick:()=>{ albumOpen=null; justDone=false; skyland(); }},justDone&&cur.no<ISLES.length?'다음 섬으로':'지금 섬으로');
  if(albumOpen===-1){
    s.append(h('div',{class:'albumlist'},save.album.map((a,i)=>{ const card=h('button',{class:'postcard',onclick:()=>{ albumOpen=i; skyland(); }},islandView(a.no,a.items,true),h('b',null,ISLES[a.no].name),stamps(a.done.length)); card.querySelectorAll('.thing').forEach(t=>t.replaceWith(h('span',{class:'thing',style:t.getAttribute('style')},...t.childNodes))); return card; })),
      save.album.length?'':h('div',{class:'note'},'섬을 완성하면 여기에 사진이 모여요'), back());
    return;
  }
  if(albumOpen!==null){
    const a=save.album[albumOpen];
    s.append(h('div',{class:'signname'},ISLES[a.no].name), islandView(a.no,a.items,true), h('div',{class:'row'},stamps(a.done.length),h('button',{onclick:()=>{ albumOpen=-1; skyland(); }},'앨범으로'),back()));
    return;
  }
  if(cur.no>=ISLES.length){ s.append(h('div',{class:'word'},'모든 섬을 완성했어요!'),albumBtn); return; }

  const I=ISLES[cur.no];
  // 새로 만난 친구는 지금 섬에 놀러 온다
  for(const k of save.pets) if(![cur,...save.album].some(a=>a.items.some(o=>o.pet&&o.k===k))) cur.items.push({k,pet:1,x:rand(8,82),y:rand(42,64)});
  persist();
  const owned=k=>cur.items.some(o=>!o.pet&&o.k===k);
  const got=I.items.filter(([k])=>owned(k)).length;

  const mission=h('div',{class:'mission'});
  const now=()=>I.missions.findIndex((m,i)=>!cur.done.includes(i)&&owned(m[1])&&(!m[2]||owned(m[2])));
  const showMission=()=>{
    const i=now();
    if(i<0){ mission.replaceChildren(h('span',null,cur.done.length===3?'미션 완료!':'재료를 모으면 영어 미션이 열려요'),stamps(cur.done.length)); return; }
    const line=I.missions[i][3];
    mission.replaceChildren(h('b',{lang:'en'},line), h('button',{class:'spk','aria-label':'미션 듣기',onclick:()=>en(line)},'🔊'), stamps(cur.done.length));
  };
  const moved=(land,o)=>{ const i=now(); if(i<0) return; const m=I.missions[i]; if(o.pet||(o.k!==m[1]&&o.k!==m[2])) return;
    if(!solved(land,m)){ en(m[3]); return; } // 아직이면 다시 들려준다
    cur.done.push(i); persist(); tone(DONE); en('Great job!');
    mission.replaceChildren(h('b',null,'🌸 참 잘했어요! 도장을 받았어요'),stamps(cur.done.length)); later(()=>skyland(),2200); };
  showMission();

  const land=islandView(cur.no,cur.items,false,moved);
  // 열린 미션을 해야 다음 재료를 살 수 있다
  const locked=now()>=0;
  const note=h('div',{class:'note'},`${I.name} · 재료 ${got} / ${I.items.length}${locked?' · 미션을 먼저 해요':''}`);
  let asked=null;
  const finishBtn=got===I.items.length&&cur.done.length===I.missions.length&&h('button',{class:'go glow','data-done':'1',onclick:()=>{
    save.album.push({no:cur.no,items:cur.items,done:cur.done}); save.isle={no:cur.no+1,items:[],done:[]}; persist(); tone(DONE); justDone=true; albumOpen=save.album.length-1; skyland(); }},'🎉 섬 완성!');
  const shop=h('div',{class:'shop'},I.items.map(([k,name,cost])=>{ const have=owned(k);
    const b=btn({'data-item':k,class:have?'have':'',disabled:have||locked||wallet()<cost,'aria-label':have?`${name} 가지고 있음`:name},`${thumb(k)}<small>${have?'✓':'⭐ '+cost}</small>`);
    b.onclick=()=>{ if(asked!==k){ asked=k; shop.querySelectorAll('button').forEach(x=>x.classList.remove('teach')); b.classList.add('teach'); en(name); note.textContent=`${name} · 한 번 더 누르면 섬에 놓아요`; return; }
      if(!spend(cost)) return; cur.items.push({k,x:rand(8,82),y:rand(40,58)}); persist(); tone(GOOD); skyland(); };
    return b; }));
  s.append(mission,land,h('div',{class:'row'},note,finishBtn||null,albumBtn),shop);
}
