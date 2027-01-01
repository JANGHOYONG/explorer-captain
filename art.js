'use strict';
/* 직접 그린 그림. 이모지를 쓰지 않아 어느 기기에서나 같게 보인다 */
const S='stroke="#6E3F5C" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"';
const at=(x,y,s,body,cls='')=>`<g transform="translate(${x} ${y}) scale(${s})"><g class="${cls}">${body}</g></g>`;
const eyes=(x1,x2,y)=>[x1,x2].map(x=>`<circle cx="${x}" cy="${y}" r="8" fill="#4A2A40"/><circle cx="${x+3}" cy="${y-3}" r="3" fill="#fff"/>`).join('');
const smile=(x,y)=>`<path d="M${x-14} ${y} q14 14 28 0" fill="none" ${S}/>`;
const E=(cx,cy,rx,ry,f,extra='')=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${f}" ${S} ${extra}/>`;
const C=(cx,cy,r,f)=>`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${f}" ${S}/>`;
const P=(d,f)=>`<path d="${d}" fill="${f}" ${S}/>`;

/* 그림: Microsoft Fluent Emoji 3D (MIT, img/LICENSE.txt) */
const pic=(name,x,y,size)=>`<image href="img/${name}.png" x="${x}" y="${y}" width="${size}" height="${size}"/>`;
const kong=`<g transform="scale(-1 1)">${pic('hedgehog',-95,-110,190)}</g>`;
const FRIENDS=Object.fromEntries(Object.entries({ant:'ant',bee:'honeybee',butterfly:'butterfly',ladybug:'lady_beetle',frog:'frog',turtle:'turtle',owl:'owl',squirrel:'chipmunk',octopus:'octopus',pegasus:'unicorn'}).map(([k,v])=>[k,pic(v,-95,-115,190)]));
const FILE={apple:'red_apple',star:'star',flower:'blossom',ball:'soccer_ball',hat:'top_hat',fish:'fish',key:'old_key',cake:'shortcake',leaf:'fallen_leaf',balloon:'balloon',box:'package',shell:'spiral_shell',nut:'chestnut',egg:'egg',moon:'crescent_moon',sun:'sun',tree:'deciduous_tree',rock:'rock',bush:'herb',book:'blue_book',heart:'red_heart'};
const COLORED={'red apple':'red_apple','green apple':'green_apple','blue book':'blue_book','green book':'green_book','orange book':'orange_book','red heart':'red_heart','blue heart':'blue_heart','yellow heart':'yellow_heart','green heart':'green_heart','purple heart':'purple_heart'};
const item=(kind,color)=>pic(COLORED[`${color} ${kind}`]||FILE[kind],-55,-55,110);
const svgBox=(body,vb='-60 -60 120 120',cls='')=>`<svg class="${cls}" viewBox="${vb}" aria-hidden="true">${body}</svg>`;
const friendBox=name=>svgBox(FRIENDS[name],'-100 -120 200 200');

/* 배경 */
const cloud=(x,y,s)=>at(x,y,s,'<path d="M-70 20 Q-90 -20 -40 -20 Q-30 -60 20 -40 Q70 -55 70 -10 Q100 20 50 25 Z" fill="#fff" opacity=".85"/>','bob');
const PLACES={
 meadow:['#FFE3EF','#D5EFC9','#BDE3AE'], garden:['#FFEAF3','#E6F2C8','#CDE8B0'], flowers:['#F3E6FF','#E9D9F7','#D9C4EE'], leaves:['#E8F6EC','#C7E8CE','#A8DDB5'],
 pond:['#E3F2FF','#D5EFC9','#AEDCF0'], beach:['#E0F4FF','#BFE6F5','#FFE6BF'], night:['#5A4B7C','#6F6096','#857AAE'], forest:['#EAF5E0','#B6DCAE','#9ACB93'], sea:['#CDEBF8','#A9D8EE','#8FC9E4'], sky:['#F8E6FF','#FFE3EF','#FFF6FA']
};
function back(place,ground=400){
  const [sky,hill,floor]=PLACES[place];
  return `<rect x="-900" y="-900" width="3000" height="1900" fill="${sky}"/>`+
    (place==='night'? at(1060,180,1.3,item('moon'))+[[140,150],[330,220],[820,140],[960,260],[520,120]].map(([x,y])=>at(x,y,.35,item('star'))).join('') : `<circle cx="1090" cy="190" r="54" fill="#FFE9A8"/>`+cloud(150,210,1)+cloud(900,160,.7))+
    `<path d="M-900 ${ground-40} Q200 ${ground-170} 520 ${ground-40} T1250 ${ground-70} T1900 ${ground-40} V800 H-900 Z" fill="${hill}"/><rect x="-900" y="${ground}" width="3000" height="1200" fill="${floor}"/>`;
}
