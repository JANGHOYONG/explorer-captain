'use strict';
/* 1주차: 10 만들기 + 긴 모음(a_e, i_e). 하루 = 배우기 → 같이 풀기 → 혼자 풀기 → 영어 */

/* ---------- 배우기: 손으로 눌러 보는 단계 ---------- */
// 10칸 상자. base개는 이미 있고, add개를 눌러서 채운다.
function frame(base, add=0, onTap){
  const cells=[];
  for(let i=0;i<Math.max(10,Math.ceil((base+add)/10)*10);i++){
    const empty=i>=base;
    const cell=h(empty&&onTap?'button':'div',{class:'cell','aria-label':empty?'빈칸':'알'}, empty?'':'🥚');
    if(empty&&onTap) cell.onclick=()=>{ if(!cell.textContent) onTap(cell); };
    cells.push(cell);
  }
  const frames=[];
  for(let i=0;i<cells.length;i+=10) frames.push(h('div',{class:'frame'}, cells.slice(i,i+10)));
  return h('div',{class:'frames'}, frames);
}
function learnFill(base, add, q, before, after){
  return {q, learn(ready){
    const note=h('p',{class:'sentence'},before); let n=0;
    return [frame(base,add,cell=>{
      cell.textContent='🐣'; n++; tone([500+n*60]);
      note.textContent=`${base} + ${n} = ${base+n}`;
      if(n===add){ note.textContent=after; ready(); }
    }), note];
  }};
}
// total개 중에서 part개를 눌러 색을 바꾸며 가르기
function learnSplit(total, part){
  return {q:`알 ${total}개 중에서 ${part}개를 눌러 봐`, learn(ready){
    const note=h('p',{class:'sentence'},`${total}개를 두 모둠으로 나눠 보자`); let n=0;
    const eggs=Array.from({length:total},()=>h('button',{class:'cell','aria-label':'알',onclick:ev=>{
      const b=ev.currentTarget; if(n===part||b.textContent==='🐣') return;
      b.textContent='🐣'; n++; tone([500+n*60]);
      if(n===part){ note.textContent=`${total}은 ${part}와 ${total-part}로 가를 수 있어!`; ready(); }
    }},'🥚'));
    return [h('div',{class:'frames'},h('div',{class:'frame'},eggs)), note];
  }};
}
// 단어 카드: 눌러서 모두 들어 보기
function learnWords(q, words){
  return {q, learn(ready){
    const heard=new Set();
    return [h('div',{class:'row'}, words.map(([w,pic])=>h('button',{class:'flash',onclick:ev=>{
      ev.currentTarget.classList.add('right'); en(w); heard.add(w); if(heard.size===words.length) ready();
    }}, h('span',null,pic), w)))];
  }};
}
// 끝에 e를 붙이면 소리가 달라진다
function learnMagicE(pairs){
  return {q:'끝에 e를 붙여 봐. 소리가 어떻게 달라질까?', learn(ready){
    const done=new Set();
    return [h('div',{class:'row'}, pairs.map(([a,pa,b,pb])=>{
      const pic=h('span',null,pa), word=h('b',null,a), add=h('b',{class:'add'},'+ e');
      const card=h('button',{class:'flash',onclick:()=>{
        if(done.has(b)){ en(b); return; }
        if(!card.dataset.heard){ card.dataset.heard='1'; en(a); add.textContent='e 붙이기'; return; }
        pic.textContent=pb; word.textContent=b; add.textContent=''; card.classList.add('right'); en(b); done.add(b);
        if(done.size===pairs.length) ready();
      }}, pic, word, add);
      return card;
    })), h('p',null,'카드를 한 번 눌러 듣고, 한 번 더 눌러 e를 붙여요.')];
  }};
}

/* ---------- 풀기 ---------- */
const nums = (ans) => {
  const s=new Set([ans]);
  while(s.size<4){ const n=ans+pick([-3,-2,-1,1,2,3]); if(n>=0) s.add(n); }
  return [...s].sort((a,b)=>a-b).map(v=>({label:String(v),ok:v===ans}));
};
const mq = (q, expr, ans, help, visual) => ({subject:'math', q, help, choices:nums(ans), body:[visual||null, h('div',{class:'big'},expr)]});
const tenPair = (a, help) => mq('10이 되려면 몇 개가 더 필요할까?', `${a} + ? = 10`, 10-a, '빈칸의 수를 세어 봐.', help&&frame(a));
const split = (t, a, help) => mq(`${t}은 ${a}와 몇으로 가를 수 있을까?`, `${t} = ${a} + ?`, t-a, `${a} 다음부터 ${t}까지 세어 봐.`, help&&h('div',{class:'big'},'🥚'.repeat(t)));
const teen = (u, help) => mq('10개 한 상자와 낱개를 합치면?', `10 + ${u}`, 10+u, `10 다음부터 ${u}번 세어 봐.`, help&&frame(10+u));
const three = (a, b, help) => mq('앞의 두 수로 10을 먼저 만들어 봐!', `${a} + ${10-a} + ${b}`, 10+b, `${a}와 ${10-a}를 더하면 10이야.`, help&&frame(10+b));

// 단어를 "읽고" 그림 고르기: 먼저 읽게 하고, 맞히면 들려준다
const read = (w, pic, others) => ({subject:'eng', q:'낱말을 읽고 알맞은 그림을 골라 봐', after:w, praise:w,
  body:[h('div',{class:'word'},w)], help:'끝에 e가 있는지 살펴봐.', choices:shuffle([pic,...others]).map(x=>({label:x,ok:x===pic}))});
const spell = (w, pic) => ({subject:'eng', q:'그림을 보고 낱말을 만들어 봐', spell:w, say:w, after:w, praise:w,
  body:[h('div',{class:'huge'},pic), h('div',{class:'word',id:'word'},'_'.repeat(w.length)), listenButton(w)],
  letters:shuffle([...w, pick(['o','u','s','m'].filter(x=>!w.includes(x)))]), help:'빛나는 글자를 눌러 봐.'});
const sentence = (s, ok, wrong) => ({subject:'eng', q:'문장을 읽고 맞는 그림을 골라 봐', after:s,
  body:[h('p',{class:'sentence'},s)], help:'아는 낱말부터 하나씩 읽어 봐.', choices:shuffle([ok,...wrong]).map(x=>({label:x,ok:x===ok}))});

/* ---------- 5일 수업 ---------- */
const LESSONS = [
 {title:'10의 짝꿍 찾기', story:'개미 마을의 알 상자를 채워야 해요!', make:()=>[
  learnFill(7,3,'빈칸을 눌러서 상자를 가득 채워 봐','알이 7개 있어. 빈칸은 몇 개일까?','7 + 3 = 10! 7과 3은 10의 짝꿍이야.'),
  tenPair(9,true), tenPair(8,true), tenPair(6,true),
  tenPair(7), tenPair(5), tenPair(4), tenPair(2),
  learnWords('파닉스 복습! 카드를 모두 눌러 봐',[['cat','🐱'],['pig','🐷'],['bed','🛏️'],['bug','🐛'],['dog','🐶']]),
  read('pig','🐷',['🐱','🐶']), read('bed','🛏️',['🐛','🎩']), spell('cat','🐱'), spell('bug','🐛')]},
 {title:'10 채우기 달인', story:'부화장에 상자가 더 도착했어요!', make:()=>[
  learnFill(6,4,'이번에는 몇 개가 들어갈까? 눌러서 채워 봐','알이 6개 있어.','6 + 4 = 10! 4와 6도 짝꿍이야.'),
  tenPair(5,true), tenPair(3,true), tenPair(1,true),
  tenPair(8), tenPair(6), tenPair(3), tenPair(9),
  learnMagicE([['cap','🧢','cape','🦸'],['tap','🚰','tape','📼']]),
  read('cake','🍰',['🐱','🧢']), read('snake','🐍',['🐌','🐛']), spell('cake','🍰'), sentence('The snake is on the cake.','🐍\n🍰',['🍰\n🐍','🐱\n🍰'])]},
 {title:'가르고 모으기', story:'꿀벌들이 두 모둠으로 나눠 날아가요!', make:()=>[
  learnSplit(8,3),
  split(5,2,true), split(7,4,true), split(9,6,true),
  split(8,5), split(6,2), split(9,4), split(10,7),
  learnMagicE([['pin','📌','pine','🌲'],['kit','🧰','kite','🪁']]),
  read('kite','🪁',['🧰','📌']), read('bike','🚲',['🚗','🍰']), spell('bike','🚲'), sentence('The cat is under the bike.','🚲\n🐱',['🐱\n🚲','🚲\n🐶'])]},
 {title:'10과 몇', story:'알 상자 하나가 꽉 찼어요. 남은 알도 세어 봐요!', make:()=>[
  learnFill(10,4,'두 번째 상자에 알 4개를 넣어 봐','첫 상자는 10개야.','10 + 4 = 14! 열네 개야.'),
  teen(2,true), teen(5,true), teen(7,true),
  teen(3), teen(8), teen(6), mq('14는 10과 몇일까?','14 = 10 + ?',4,'낱개의 수를 봐.'),
  learnWords('a 소리와 i 소리를 모두 들어 봐',[['game','🎮'],['plane','✈️'],['nine','9️⃣'],['five','5️⃣'],['dice','🎲']]),
  read('plane','✈️',['🚲','🚗']), read('five','5️⃣',['9️⃣','4️⃣']), spell('game','🎮'), sentence('I see five grapes.','5️⃣🍇',['9️⃣🍇','5️⃣🍎'])]},
 {title:'페가수스 복습 대결', story:'이번 주에 배운 것으로 페가수스와 겨뤄요!', make:()=>[
  learnFill(8,5,'8에 5를 더해 볼까? 눌러서 넣어 봐','두 개를 넣으면 상자가 꽉 차!','10개와 3개, 8 + 5 = 13!'),
  three(8,3,true), three(7,4,true),
  tenPair(4), split(9,3), teen(9), three(6,5), three(9,2),
  read('tape','📼',['🚰','🧢']), read('pine','🌲',['📌','🪁']), spell('kite','🪁'),
  sentence('A snake is on the bike.','🐍\n🚲',['🚲\n🐍','🐱\n🚲']), sentence('I like cake and ice.','🍰🧊',['🍰🍎','🍕🧊'])]}
];
