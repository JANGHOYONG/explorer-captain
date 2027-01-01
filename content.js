'use strict';
/* 10개의 장(각 3일) + 마지막 날 = 31일. 하루는 문제 10개 */
const CHAPTERS=[
 {friend:'ant',name:'여왕개미',place:'meadow',story:['여왕개미가 사라졌어요!','개미 굴이 무너졌어요!','개미 마을 잔치를 준비해요!']},
 {friend:'bee',name:'꿀벌 붕붕',place:'garden',story:['붕붕이가 꿀통을 잃어버렸어요!','꽃밭 길이 막혔어요!','꿀빵을 만들어요!']},
 {friend:'butterfly',name:'나비 하늘이',place:'flowers',story:['하늘이의 날개에 색이 사라졌어요!','바람에 편지가 날아갔어요!','꽃 무도회가 열려요!']},
 {friend:'ladybug',name:'무당벌레 점이',place:'leaves',story:['점이의 점이 하나 없어졌어요!','나뭇잎 배가 떠내려가요!','점이의 생일이에요!']},
 {friend:'frog',name:'개구리 퐁',place:'pond',story:['퐁이의 연못이 말라가요!','올챙이들이 길을 잃었어요!','연못 음악회를 열어요!']},
 {friend:'turtle',name:'거북 느림보',place:'beach',story:['느림보의 알이 사라졌어요!','모래성이 무너졌어요!','바닷가 달리기 대회예요!']},
 {friend:'owl',name:'부엉이 밤이',place:'night',story:['밤이의 안경이 없어졌어요!','별이 하나 떨어졌어요!','달빛 도서관이 열려요!']},
 {friend:'squirrel',name:'다람쥐 토토',place:'forest',story:['토토가 도토리 숨긴 곳을 잊었어요!','숲속 다리가 끊어졌어요!','겨울 창고를 채워요!']},
 {friend:'octopus',name:'문어 뭉게',place:'sea',story:['뭉게의 보물 상자가 잠겼어요!','바다 미로에 갇혔어요!','바닷속 파티를 해요!']},
 {friend:'pegasus',name:'유니콘',place:'sky',story:['구름 성의 문이 닫혔어요!','무지개 다리가 흐려졌어요!','별들의 시험을 치러요!']}
];
const FINALE={friend:'pegasus',name:'모든 친구들',place:'sky',story:'모두 모여 탐험대장 임명식을 해요!'};
const dayInfo=d=>{ if(d===31) return {...FINALE,title:FINALE.story}; const c=CHAPTERS[Math.floor((d-1)/3)]; return {...c,title:c.story[(d-1)%3]}; };

/* 영어 */
const NUM_EN=['zero','one','two','three','four','five','six','seven','eight','nine','ten'];
const ANIMALS=[['cat','cats','cat'],['dog','dogs','dog'],['frog','frogs','frog'],['bee','bees','honeybee'],['duck','ducks','duck'],['pig','pigs','pig'],['bear','bears','bear'],['rabbit','rabbits','rabbit'],['owl','owls','owl'],['fox','foxes','fox']];
const SPELL=[ // 하루에 한 낱말: 영어|뜻|그림
 'queen|여왕|ant','ant|개미|ant','cake|케이크|cake','bee|꿀벌|bee','key|열쇠|key','honey|꿀|bee','wing|날개|butterfly','star|별|star','leaf|잎|leaf','red|빨간색|apple',
 'ball|공|ball','gift|선물|box','frog|개구리|frog','fish|물고기|fish','song|노래|frog','shell|조개|shell','sand|모래|shell','run|달리다|turtle','moon|달|moon','night|밤|moon',
 'book|책|owl','nut|도토리|nut','tree|나무|tree','snow|눈|nut','box|상자|box','blue|파란색|balloon','party|파티|balloon','door|문|key','pink|분홍색|flower','sun|해|sun','friend|친구|pegasus'];
const SPOTS={ // 갈림길: 말|그릴 것
 tree:'under the tree', rock:'on the rock', pond:'in the water', bush:'behind the bush', box:'in the box'};

