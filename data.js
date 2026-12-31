// 한 줄에 생물 하나: 그림|이름|영어|카드 문장|뜻|듣기 문장|정답 그림|틀린 그림|틀린 그림
const ZONES = [
 {name:'작은 친구 마을', icon:'🍄', list:[
  '🐜|개미|ant|Ants can carry very heavy things.|개미는 아주 무거운 것도 옮길 수 있어.|The ant is carrying a leaf.|🐜🍃|🐜🍎|🐝🍃',
  '🐝|꿀벌|bee|Bees dance to show where the flowers are.|꿀벌은 춤으로 꽃이 있는 곳을 알려 줘.|The bee is on the flower.|🐝🌸|🐝🌳|🐞🌸',
  '🦋|나비|butterfly|Butterflies taste with their feet.|나비는 발로 맛을 봐.|Two butterflies are flying.|🦋🦋|🦋|🐝🐝',
  '🐞|무당벌레|ladybug|Ladybugs eat tiny bugs on plants.|무당벌레는 식물에 붙은 작은 벌레를 먹어.|The ladybug is on a leaf.|🐞🍃|🐞🪨|🐜🍃',
  '🦗|귀뚜라미|cricket|Crickets sing with their wings.|귀뚜라미는 날개로 노래해.|The cricket is singing at night.|🦗🎵🌙|🦗🎵☀️|🐸🎵🌙',
  '🪲|장수풍뎅이|beetle|A beetle has a hard shell on its back.|딱정벌레는 등에 단단한 껍데기가 있어.|The beetle is under the tree.|🌳⬇️🪲|🪲⬇️🌳|🌳⬇️🐜',
  '🐌|달팽이|snail|A snail carries its house on its back.|달팽이는 등에 집을 지고 다녀.|The snail is very slow.|🐌🐢|🐌🚀|🐝🚀',
  '🕷️|거미|spider|A spider has eight legs.|거미는 다리가 여덟 개야.|The spider is making a web.|🕷️🕸️|🕷️🍰|🐜🕸️',
  '🦟|모기|mosquito|Only female mosquitoes bite people.|암컷 모기만 사람을 물어.|The mosquito is very small.|🦟🤏|🐘🤏|🦟🐘',
  '🪰|파리|fly|A fly has two wings.|파리는 날개가 두 장이야.|A fly is on my cake.|🪰🍰|🪰🥕|🐝🍰']},
 {name:'파란 바다', icon:'🌊', list:[
  '🐙|문어|octopus|An octopus has three hearts.|문어는 심장이 세 개야.|The octopus is hiding in a box.|🐙📦|🐙⚽|🦀📦',
  '🐬|돌고래|dolphin|Dolphins use sound to find things.|돌고래는 소리로 물건을 찾아.|The dolphin is jumping.|🐬⤴️|🐬💤|🦈⤴️',
  '🐋|고래|whale|The blue whale is huge.|대왕고래는 어마어마하게 커.|The whale is bigger than the fish.|🐋 > 🐟|🐟 > 🐋|🐢 > 🐟',
  '🦈|상어|shark|Sharks grow new teeth again and again.|상어는 이빨이 계속 새로 나.|The shark has many teeth.|🦈🦷🦷🦷|🦈🦷|🐬🦷🦷🦷',
  '🐢|바다거북|turtle|Sea turtles lay eggs in the sand.|바다거북은 모래에 알을 낳아.|The turtle is next to three eggs.|🐢🥚🥚🥚|🐢🥚|🐧🥚🥚🥚',
  '🦀|게|crab|Many crabs walk sideways.|많은 게는 옆으로 걸어.|The crab is walking on the sand.|🦀🏖️|🦀❄️|🐢🏖️',
  '🪼|해파리|jellyfish|A jellyfish has no brain.|해파리는 뇌가 없어.|I can see two jellyfish.|🪼🪼|🪼🪼🪼|🐙🐙',
  '🦭|물범|seal|Seals feel the water with their whiskers.|물범은 수염으로 물의 움직임을 느껴.|The seal is sleeping.|🦭💤|🦭⚽|🐧💤',
  '🐡|복어|pufferfish|A pufferfish can puff up like a ball.|복어는 공처럼 부풀 수 있어.|The fish is round like a ball.|🐡⚪|🐡🔺|🦈⚪',
  '🐧|펭귄|penguin|Penguins are birds, but they cannot fly.|펭귄은 새지만 날지 못해.|The penguin is swimming, not flying.|🐧🌊|🐧☁️|🦅☁️']},
 {name:'초록 숲', icon:'🌲', list:[
  '🦉|부엉이|owl|Owls fly very quietly.|부엉이는 아주 조용히 날아.|The owl is awake at night.|🦉👀🌙|🦉💤🌙|🦉👀☀️',
  '🐿️|다람쥐|squirrel|Squirrels hide nuts to eat later.|다람쥐는 나중에 먹으려고 열매를 숨겨.|The squirrel has a nut.|🐿️🌰|🐿️🍌|🦊🌰',
  '🐸|개구리|frog|A baby frog is called a tadpole.|아기 개구리는 올챙이라고 해.|Three frogs are in the pond.|🐸🐸🐸💧|🐸🐸💧|🐢🐢🐢💧',
  '🦇|박쥐|bat|Bats can fly, but they are not birds.|박쥐는 날 수 있지만 새가 아니야.|The bat is upside down.|🙃🦇|🙂🦇|🙃🦉',
  '🦔|고슴도치|hedgehog|A hedgehog can roll into a ball.|고슴도치는 몸을 공처럼 말 수 있어.|The hedgehog is eating an apple.|🦔🍎|🦔🧀|🐿️🍎',
  '🐻|곰|bear|Bears have a very good nose.|곰은 냄새를 아주 잘 맡아.|The bear is sleeping in winter.|🐻💤❄️|🐻💤🌻|🐻🏃❄️',
  '🦊|여우|fox|A fox can hear a mouse under the snow.|여우는 눈 밑의 쥐 소리를 들을 수 있어.|The fox is looking for a mouse.|🦊🔍🐭|🦊🔍🐟|🐺🔍🐭',
  '🦌|사슴|deer|Deer grow new antlers every year.|사슴은 해마다 새 뿔이 자라.|The deer is running fast.|🦌💨|🦌💤|🦊💨',
  '🦫|비버|beaver|Beavers build dams with wood.|비버는 나무로 댐을 만들어.|The beaver is cutting a tree.|🦫🪵|🦫🪨|🐻🪵',
  '🐺|늑대|wolf|Wolves live together as a family.|늑대는 가족끼리 모여 살아.|The wolf is howling at the moon.|🐺🌕|🐺🌞|🐶🌕']}
];
const MYTHS = [
 {emoji:'🪽🐴', name:'페가수스', line:'Pegasus is a horse with wings.', ko:'페가수스는 날개 달린 말이야.'},
 {emoji:'🏹🐴', name:'켄타우로스', line:'A centaur is half human and half horse.', ko:'켄타우로스는 반은 사람, 반은 말이야.'},
 {emoji:'🐶🐶🐶', name:'케르베로스', line:'Cerberus is a dog with three heads.', ko:'케르베로스는 머리가 셋인 개야.'},
 {emoji:'🐂🌀', name:'미노타우로스', line:'The Minotaur lives in a maze.', ko:'미노타우로스는 미로에 살아.'}
];
