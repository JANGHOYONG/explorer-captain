'use strict';
/* 파닉스 "소리 글자": 낱말 만들기, 마법 글자, 같은 소리 친구를 한 판에 섞는다.
   낱소리는 기기 음성이 못 내므로 늘 낱말 전체를 들려준다.
   5~6세 첫소리, 7~8세 짧은 모음, 9~10세 긴 모음·두 글자 소리 */
const PH_PIC={cat:'cat',hat:'top_hat',bat:'bat',dog:'dog',fog:'fog',frog:'frog',box:'package',fox:'fox',hen:'chicken',pen:'pen',nose:'nose',rose:'rose',house:'house',mouse:'mouse',
 boat:'sailboat',goat:'goat',coat:'coat',duck:'duck',truck:'delivery_truck',sock:'socks',rock:'rock',lock:'locked',ring:'ring',wing:'wing',car:'automobile',star:'star',
 cake:'shortcake',snake:'snake',train:'locomotive',brain:'brain',rain:'cloud_with_rain',moon:'crescent_moon',spoon:'spoon',balloon:'balloon',bee:'honeybee',tree:'deciduous_tree',
 bus:'bus',bug:'bug',pig:'pig',pie:'pie',bed:'bed',foot:'foot',boot:'womans_boot',book:'blue_book',ball:'soccer_ball',cow:'cow',kite:'kite',key:'old_key',door:'door',drum:'drum',
 fish:'fish',fly:'fly',horse:'horse',milk:'glass_of_milk',monkey:'monkey',pear:'pear',pizza:'pizza',rabbit:'rabbit',rocket:'rocket',sun:'sun',tiger:'tiger',turtle:'turtle',tent:'tent',
 bag:'backpack',map:'world_map',man:'man',leg:'leg',web:'spider_web',egg:'egg',ship:'ship',lip:'mouth',cup:'cup_with_straw',
 sheep:'ewe',shell:'spiral_shell',shark:'shark',chair:'chair',cheese:'cheese_wedge',cherry:'cherries',chicken:'chicken'};
// 낱말 만들기: "끝 글자 / 앞 글자들"
const FAMILIES=[
 ['at c h b','og d f','ox b f','en h p','ose n r','ouse h m','oat b g c'],
 ['at c h b','og d f fr','ox b f','en h p','uck d tr','ock s r l','ing r w'],
 ['ake c sn','ain tr br r','oon m sp','oat b g c','ee b tr','ar c st','uck d tr'],
];
// 마법 글자: 앞 낱말의 글자를 바꾸면 뒤 낱말이 된다
const MAGIC=[
 'cat>hat hat>bat box>fox dog>fog nose>rose house>mouse goat>boat boat>coat rock>sock ring>wing pen>hen',
 'cat>hat hat>bat car>cat bus>bug pig>pie bed>bee fox>fog dog>fog pen>hen rock>lock lock>sock',
 'train>brain brain>rain truck>duck spoon>moon foot>boot book>boot goat>coat rock>lock house>mouse',
];
// 같은 소리 친구: [무엇이 같은지, 낱말들]
const FRIENDLY=[
 [['첫소리','ball bus bed bee'],['첫소리','cat car cow kite key'],['첫소리','dog duck door drum'],['첫소리','fish fox foot fly'],['첫소리','hat house horse hen'],
  ['첫소리','moon mouse milk monkey'],['첫소리','pig pen pear pizza'],['첫소리','rabbit ring rose rocket'],['첫소리','sun sock snake star'],['첫소리','tiger turtle tent']],
 [['가운데 소리','cat hat bat bag map man'],['가운데 소리','bed hen pen leg web egg'],['가운데 소리','pig fish ship milk lip'],['가운데 소리','dog fox box fog frog sock rock'],['가운데 소리','sun bus bug duck drum cup']],
 [['끝소리','bee tree'],['끝소리','boat goat coat'],['끝소리','moon spoon balloon'],['끝소리','cake snake'],['끝소리','car star'],['끝소리','train brain rain'],
  ['첫소리','sheep ship shell shark'],['첫소리','chair cheese cherry chicken']],
];
const phImg=w=>`<img src="img/${PH_PIC[w]}.png" alt="">`;
// 두 낱말에서 달라지는 부분
function phDiff(a,b){
  let p=0; while(p<a.length&&p<b.length&&a[p]===b[p]) p++;
  let s=0; while(s<a.length-p&&s<b.length-p&&a[a.length-1-s]===b[b.length-1-s]) s++;
  return {head:a.slice(0,p),old:a.slice(p,a.length-s),now:b.slice(p,b.length-s),tail:a.slice(a.length-s)};
}
const phLetters=(right,not,n)=>{ const pool=/^[aeiou]+$/.test(right)?['a','e','i','o','u']:['b','d','f','g','h','l','m','n','p','r','s','t','v','w','z'];
  return shuffle(pool.filter(x=>x!==right&&!not.includes(x))).slice(0,n); };
function phonicsRounds(){
  const L=save.level-1, all=save.phon||(save.phon={}), log=all[save.level]||(all[save.level]={seen:[],miss:[]});
  // 틀렸던 것 먼저, 그다음 안 해 본 것
  const take=(list,n)=>{ const miss=shuffle(list.filter(x=>log.miss.includes(x.id))).slice(0,1);
    let fresh=shuffle(list.filter(x=>!log.seen.includes(x.id)&&!miss.includes(x)));
    if(fresh.length<n-miss.length){ log.seen=log.seen.filter(id=>!list.some(x=>x.id===id)); fresh=[...fresh,...shuffle(list.filter(x=>!miss.includes(x)&&!fresh.includes(x)))]; }
    return shuffle([...miss,...fresh.slice(0,n-miss.length)]); };
  const families=FAMILIES[L].map(t=>{ const [tail,...heads]=t.split(' '); return {id:'F:'+tail,type:'family',tail,heads}; });
  const magics=MAGIC[L].split(' ').map(t=>{ const [from,to]=t.split('>'); return {id:'M:'+t,type:'magic',from,to}; });
  const friends=FRIENDLY[L].flatMap(([what,words],g)=>words.split(' ').map(word=>({id:'S:'+word,type:'friend',what,word,g})));
  const f=take(families,2), m=take(magics,4), s=take(friends,2);
  return {log,rounds:[0,1].flatMap(i=>[f[i],{...m[i*2],steps:[m[i*2],m[i*2+1]]},s[i]])};
}
function phonics(){
  const s=gameFrame('소리 글자'); if(usedUp(s,'phonics')) return;
  const {log,rounds}=phonicsRounds(), total=rounds.length*3; let i=0, stars=0;
  const round=()=>{
    const q=rounds[i]; let miss=0, listen=false, done=false, say='';
    const bar=starBar(total,stars), note=h('div',{class:'note','aria-live':'polite'}), foot=h('div',{class:'row'}), area=h('div',{class:'ph-area'});
    const again=h('button',{class:'listen',onclick:()=>{ en(say); if(!listen) return; listen=false; gate.classList.remove('teach'); note.textContent='이제 다시 골라 보세요'; }},'🔊 듣기');
    let gate=again, ask='🔊 듣기';
    // 고르기: 틀리면 다시 들어야 하고, 두 번째부터 별이 날아간다
    const choose=(b,ok,onRight)=>{
      if(done) return;
      if(listen){ tone(TAP); note.textContent=`먼저 ${ask}를 눌러 주세요`; return; }
      if(!ok){ tone(BAD); b.disabled=true; if(++miss===1&&stars) bar.warn(); if(miss===2&&stars){ stars--; bar.lose(); }
        listen=true; gate.classList.add('teach'); note.textContent=`${ask}를 눌러 소리를 다시 들어 보세요`; return; }
      tone(GOOD); b.style.background='var(--ok)'; note.textContent=''; onRight();
    };
    const finish=text=>{ done=true; const got=starsFor(miss); if(got){ stars+=got; bar.add(got); }
      if(!log.seen.includes(q.id)) log.seen.push(q.id); log.miss=log.miss.filter(x=>x!==q.id); if(miss) log.miss.push(q.id); persist();
      note.textContent=text;
      foot.replaceChildren(h('button',{class:'go','data-next':'1',onclick:()=>++i<rounds.length?round():cheer(s,phonics,stars,total)},'다음')); };
    const title=t=>h('div',{class:'ph-title'},t);
    const tiles=(letters,right,onRight)=>h('div',{class:'row'},letters.map(x=>{ const b=h('button',{class:'sound',lang:'en','data-ok':x===right?'1':false,onclick:()=>choose(b,x===right,()=>onRight(b))},x); return b; }));

    if(q.type==='family'){
      const order=shuffle(q.heads), shelf=h('div',{class:'ph-shelf'}), target=h('div',{class:'ph-pic'}), spell=h('div',{class:'spell',lang:'en'});
      const letters=shuffle([...q.heads,...phLetters(q.heads[0],q.heads,Math.max(2,4-q.heads.length))]);
      let k=0;
      const used=new Set();
      const next=()=>{ const w=order[k]+q.tail; say=w;
        // 앞 낱말에서 틀려 잠긴 글자는 다음 낱말에 필요할 수 있어 다시 연다
        for(const b of row.children) b.disabled=used.has(b.textContent); target.innerHTML=phImg(w); spell.replaceChildren(h('b',{class:'blank'},'?'),q.tail); later(()=>en(w),300); };
      const row=tiles(letters,'',()=>{});
      for(const b of row.children) b.onclick=()=>{ const want=order[k];
        choose(b,b.textContent===want,()=>{ const w=say; used.add(want); b.disabled=true; spell.replaceChildren(h('b',{class:'blank filled'},want),q.tail); later(()=>en(w),200);
          const card=btn({class:'ph-card',onclick:()=>en(w)},`${phImg(w)}<b lang="en">${w}</b>`); shelf.append(card); b.style.background='';
          if(++k<order.length){ done=true; later(()=>{ done=false; next(); },1300); } else finish(`-${q.tail} 낱말을 모두 만들었어요! 눌러서 들어 보세요`); }); };
      area.append(title(`🧩 낱말 만들기: -${q.tail} 앞에 알맞은 글자를 끼워요`), shelf, target, spell, h('div',{class:'row'},again), row);
      next();
    } else if(q.type==='magic'){
      let k=0;
      const step=()=>{ const {from,to}=q.steps[k], d=phDiff(from,to); say=to;
        const line=h('div',{class:'spell',lang:'en'},d.head,h('b',{class:'blank'},d.old),d.tail);
        const pics=h('div',{class:'ph-magic'}); // 두 낱말을 따로 들으며 견줄 수 있게 그림마다 듣기 단추를 둔다
        const side=(w,label)=>h('div',{class:'ph-side'}, btn({class:'ph-face','aria-label':label,onclick:()=>en(w)},phImg(w)), h('button',{class:'spk','data-say':w,'aria-label':label,onclick:()=>en(w)},'🔊'));
        pics.append(side(from,'왼쪽 듣기'), h('i',null,'🪄'), side(to,'오른쪽 듣기'));
        gate=pics.lastChild.querySelector('.spk'); ask='오른쪽 🔊 듣기'; gate.onclick=again.onclick;
        area.replaceChildren(title('🪄 마법 글자: 분홍 글자를 바꿔 오른쪽 그림으로 만들어요'), pics, line, 
          tiles(shuffle([d.now,...phLetters(d.now,[d.old],2)]),d.now,()=>{ done=true; line.replaceChildren(d.head,h('b',{class:'blank filled'},d.now),d.tail); later(()=>en(to),200);
            if(++k<q.steps.length){ note.textContent=`${from} → ${to} 변신!`; later(()=>{ done=false; note.textContent=''; step(); },1600); } else finish(`${from} → ${to} 변신!`); }));
        later(()=>en(to),300); };
      step();
    } else {
      const group=FRIENDLY[save.level-1][q.g][1].split(' ');
      const friend=pick(group.filter(w=>w!==q.word));
      const others=shuffle(FRIENDLY[save.level-1].flatMap(([what,words],g)=>g===q.g?[]:words.split(' ')).filter(w=>!group.includes(w))).slice(0,2);
      say=q.word;
      const head=h('div',{class:'ph-pic'}); head.innerHTML=phImg(q.word);
      const word=h('div',{class:'spell',lang:'en'},q.word), cards=h('div',{class:'row'});
      for(const w of shuffle([friend,...others])){
        const b=btn({class:'card','data-ok':w===friend?'1':false,'aria-label':w},phImg(w));
        b.onclick=()=>choose(b,w===friend,()=>{ later(()=>en(`${q.word}, ${w}`),200); b.insertAdjacentHTML('beforeend',`<b lang="en">${w}</b>`); finish(`${q.word} 와 ${w}, ${q.what}가 같아요!`); });
        cards.append(h('div',{class:'ph-pick'}, b, h('button',{class:'spk','aria-label':`${w} 듣기`,onclick:()=>en(w)},'🔊'))); }
      area.append(title(`👂 ${q.what}가 같은 친구는 누구일까요?`), head, word, h('div',{class:'row'},again), cards);
      later(()=>en(q.word),300);
    }
    s.replaceChildren(area, note, foot, h('div',{class:'row'},bar,h('span',null,`${i+1}/${rounds.length}`)));
  };
  round();
}
