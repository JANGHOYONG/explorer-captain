'use strict';
/* 콩이 대화: 난이도마다 100문장. "질문|알맞은 대답|대답의 뜻 그림|질문과 함께 보여 줄 그림"
   #글자 는 대답의 종류. 틀린 대답은 헷갈리지 않는 다른 종류에서 뽑는다.
   그림: 영문은 img 폴더의 파일, 그 밖은 글자 그대로. 이름*3 은 세 개. */
const TALKS=[
/* ---------- 쉬움 ---------- */
`
#A
What is this?|It is a dog.|dog|dog
What is that?|It is a cat.|cat|cat
What is it?|It is a ball.|soccer_ball|soccer_ball
What is on the chair?|It is a bag.|backpack|backpack chair
What is in the box?|It is a cake.|shortcake|package shortcake
What can you see?|I see a star.|star|star
What do you see?|I see a fish.|fish|fish
What is in your hand?|It is a pencil.|pencil|raised_hand pencil
What is this animal?|It is a lion.|lion|lion
What fruit is it?|It is a banana.|banana|banana
What is in the sky?|It is the sun.|sun|sun
What is on your head?|It is a hat.|billed_cap|billed_cap
#C
What color is the apple?|It is red.|red_heart|red_apple
What color is the banana?|It is yellow.|yellow_heart|banana
What color is the frog?|It is green.|green_heart|frog
What color is the whale?|It is blue.|blue_heart|whale
What color is the snowman?|It is white.|⚪|snowman
What color is the spider?|It is black.|⚫|spider
#P
Where is the cat?|It is on the chair.|cat chair ⬆️|
Where is the ball?|It is in the box.|soccer_ball package|
Where is my bag?|It is on the bed.|backpack bed|
Where is the fish?|It is in the water.|fish droplet|
Where is the bird?|It is in the tree.|bird deciduous_tree|
Where is the dog?|It is under the bed.|bed ⬇️ dog|
Where is the baby?|The baby is in the house.|baby house|
Where is the book?|It is in my bag.|blue_book backpack|
Where are you going?|I am going to school.|➡️ school|
#T
What time is it?|It is two o'clock.|🕑|
When do you get up?|At seven o'clock.|🕖|
When do you go to bed?|At nine o'clock.|🕘 bed|
When do you eat lunch?|At twelve o'clock.|🕛 bento_box|
What day is it today?|It is Monday.|📅|
When do you eat breakfast?|In the morning.|sun bread|
When can you see the moon?|At night.|crescent_moon|
#W
Who is he?|He is my dad.|👨|
Who is she?|She is my mom.|woman|
Who is this baby?|It is my brother.|baby boy|
Who is your friend?|My friend is Mia.|girl 👫|
Who teaches you?|My teacher does.|teacher school|
Who can help me?|The police officer can.|police_officer|
#N
How many apples?|Three apples.|red_apple*3|red_apple*3
How many cats?|Two cats.|cat*2|cat*2
How many stars?|Five stars.|star*5|star*5
How many dogs?|One dog.|dog|dog
How many eggs?|Four eggs.|egg*4|egg*4
How many balloons?|Six balloons.|balloon*6|balloon*6
How many ducks?|Two ducks.|duck*2|duck*2
#Y
Do you like apples?|Yes, I do.|⭕ 👍|red_apple
Do you like bugs?|No, I do not.|❌ 👎|bug
Can you swim?|Yes, I can.|⭕ flexed_biceps|
Can you fly?|No, I cannot.|❌ wing|bird
Are you a student?|Yes, I am.|⭕ student|
Are you a baby?|No, I am not.|❌ 🙅|baby
Is it a pig?|Yes, it is.|⭕ ✅|pig
Is it a horse?|No, it is not.|❌ ✖️|cow
Do you have a pencil?|Yes, I have.|⭕ pencil|
May I sit here?|Sure, go ahead.|⭕ chair|chair
Can you jump?|Of course I can.|⭕ 🤸|
Is this your bag?|Yes, it is mine.|⭕ backpack|backpack
#F
How are you?|I am good.|🙂 👍|
How do you feel?|I am happy.|😄|
How do you feel without your toy?|I am sad.|😢|
How is the baby?|The baby is sleepy.|baby 💤|
How are you today?|I am very well.|😀 ✨|
What is the matter?|I am sick.|🤒|
#G
Hello!|Hi, nice to meet you.|🤝|
Goodbye!|See you later.|👋|
Good morning!|Good morning, Mom!|sun woman|
Good night!|Sleep well.|crescent_moon bed|
Here you are.|Thank you.|🙇 wrapped_gift|wrapped_gift
Thank you.|You are welcome.|🤗|
I am sorry.|That is okay.|👌 🙂|
Happy birthday!|Thank you so much.|🎂 🙇|shortcake
Nice to meet you.|Nice to meet you, too.|🤝 👫|
#L
What do you like?|I like ice cream.|red_heart soft_ice_cream|
What color do you like?|I like pink.|red_heart 🩷|
What animal do you like?|I like rabbits.|red_heart rabbit|
What fruit do you like?|I like grapes.|red_heart grapes|
What food do you like?|I like pizza.|red_heart pizza|
What do you like to do?|I like to draw.|red_heart crayon|
What do you want?|I want some water.|droplet 🙏|
#D
What are you doing?|I am reading a book.|👀 books|
What is he doing?|He is running.|boy 🏃|
What is she doing?|She is sleeping.|girl 💤|
What is the dog doing?|It is eating.|dog meat_on_bone|
What is the bird doing?|It is singing.|bird musical_notes|
What is Mom doing?|She is cooking.|woman pot_of_food|
What is the frog doing?|It is jumping.|frog ⬆️|
#M
What is your name?|My name is Kong.|hedgehog 🏷️|
How old are you?|I am seven years old.|🎂 7|
What are you?|I am a hedgehog.|hedgehog|
#K
How is the weather?|It is sunny.|sun 😎|
How is it outside?|It is raining today.|cloud_with_rain ☔|
What is the weather like?|It is snowing.|snowflake snowman|
#H
How do you go to school?|By bus.|bus ➡️ school|
How do you eat soup?|With a spoon.|spoon bowl_with_spoon|
How do you see?|With my eyes.|👀|
#R
Why are you crying?|Because I fell down.|boy ⬇️ 😢|
Why are you laughing?|Because it is funny.|😂|
Why are you tired?|Because I ran a lot.|🏃 running_shoe|
`,
/* ---------- 보통 ---------- */
`
#A
What do you have in your bag?|I have a red book.|backpack 📕|backpack
What is your favorite toy?|It is my teddy bear.|teddy_bear|
What is that in the tree?|It is a little owl.|owl deciduous_tree|owl deciduous_tree
What do you see in the zoo?|I see a tall giraffe.|giraffe|
What is on the table?|There is a big pizza.|pizza ⬆️|
What did you get for your birthday?|I got a new bike.|wrapped_gift bicycle|
What is in the sea?|There are many fish.|fish*3|
What do you write with?|I write with a pencil.|✍️ pencil|
What is that in the sky?|It is a big rainbow.|rainbow|rainbow
What do you wear on your feet?|I wear shoes and socks.|running_shoe socks|
What animal has a long nose?|It is an elephant.|elephant|
What does a cow give us?|It gives us milk.|cow glass_of_milk|
#C
What color is your new dress?|It is pink and white.|dress 🩷|dress
What color is the sky today?|It is light blue.|🟦 cloud|
What color is the panda?|It is black and white.|panda ⚫ ⚪|panda
What color are the leaves?|They are green and brown.|leaf_fluttering_in_wind 🟩|leaf_fluttering_in_wind
What color is the orange?|It is orange, of course.|tangerine 🟧|tangerine
What color is a rainbow?|It has seven colors.|rainbow 7|rainbow
#P
Where is your school?|It is next to the park.|school national_park|
Where do you sleep?|I sleep in my bedroom.|bed 💤|
Where does a fish live?|It lives in the water.|fish droplet 🏠|fish
Where is the library?|It is behind the school.|books school|
Where are my shoes?|They are by the door.|running_shoe door|
Where does a bird live?|It lives in a nest.|bird empty_nest|bird
Where do you wash your hands?|I wash them in the bathroom.|soap bathtub|
Where is the moon?|It is high in the sky.|crescent_moon ⬆️|
Where do you play soccer?|I play on the playground.|soccer_ball playground_slide|
#T
What time do you go to school?|I go at eight thirty.|🕣 school|
When is your birthday?|My birthday is in May.|🎂 📅 5|
When do you brush your teeth?|Before I go to bed.|toothbrush bed|
What season is it now?|It is spring now.|🌸 blossom|blossom
When does it snow?|It snows in winter.|snowflake snowman|
What time is dinner?|Dinner is at six.|🕕 cooked_rice|
When do you play?|I play after school.|school ➡️ soccer_ball|
#W
Who is the girl in pink?|She is my best friend.|girl 👫|girl
Who cooks dinner at home?|My dad cooks dinner.|👨 pot_of_food|
Who teaches you at school?|Mr. Kim teaches us.|teacher school|
Who is that tall man?|He is my uncle.|👨 ⬆️|
Who can fix a sick animal?|An animal doctor can.|health_worker dog|
Who reads you a story?|My grandma reads to me.|old_woman books|
#N
How many legs does a spider have?|It has eight legs.|spider 8|spider
How many days are in a week?|There are seven days.|📅 7|
How many people are in your family?|There are four people.|👨‍👩‍👧‍👦 4|
How many fingers do you have?|I have ten fingers.|raised_hand 10|raised_hand
How many wheels does a bike have?|It has two wheels.|bicycle 2|bicycle
How much is this candy?|It is five hundred won.|candy money_bag|candy
How many legs does a dog have?|It has four legs.|dog 4|dog
#Y
Do you want to play with me?|Yes, let's play!|⭕ soccer_ball|
Can you ride a bike?|No, not yet.|❌ bicycle|bicycle
Does your dog like balls?|Yes, he loves them.|⭕ dog soccer_ball|dog
Is it time for bed?|No, it is still early.|❌ sun|bed
Would you like some juice?|Yes, please.|⭕ beverage_box|beverage_box
Can I use your crayon?|Sure, here it is.|⭕ crayon|crayon
Do you have any brothers?|No, I do not have any.|❌ boy|
Is the soup too hot?|No, it is just right.|❌ steaming_bowl|steaming_bowl
Are you ready to go?|Yes, I am ready.|⭕ backpack ➡️|
Did you finish your homework?|Yes, I did it all.|⭕ notebook ✅|notebook
Can penguins fly?|No, they cannot fly.|❌ penguin wing|penguin
Will you help me, please?|Okay, I will help you.|⭕ 🤝|
#F
How do you feel about the trip?|I am so excited!|🤩 airplane|
How was your day?|It was really fun.|🎉 😄|
How is your tummy now?|I am already full.|🍽️ ✋|
How are your legs after running?|They are very tired.|🦵 💤|
How do you feel in the dark?|I feel a little scared.|😨|
How is your cold today?|I feel much better now.|🤧 ➡️ 🙂|
#G
May I go home now?|See you tomorrow, then.|👋 house|
I made this for you.|Wow, thank you very much!|wrapped_gift 🤩|wrapped_gift
I broke your pencil. Sorry.|Don't worry about it.|🙆 pencil|pencil
Have a nice weekend!|You too!|👋 🎉|
I won the race!|Congratulations!|trophy 👏|trophy
Let me introduce my sister.|Hello, I am glad to meet you.|🤝 girl|
I have a bad cold.|I hope you get well soon.|🤧 🙏|
Welcome to my house!|Thank you for inviting me.|house 🙇|house
Goodnight, my dear.|Sweet dreams, Mom.|crescent_moon 💤|
#L
What is your favorite season?|I like summer the most.|red_heart sun|
What is your favorite subject?|My favorite is math.|red_heart ➕|
What sport do you like?|I like baseball.|red_heart baseball|
What do you want to be?|I want to be a scientist.|scientist ✨|
What is your favorite food?|I love spaghetti.|red_heart spaghetti|
Which pet do you want?|I want a hamster.|hamster 🙏|
What music do you like?|I like piano songs.|red_heart musical_keyboard|
#D
What are you doing now?|I am drawing a picture.|artist_palette framed_picture|
What is your brother doing?|He is playing the violin.|boy violin|
What are the children doing?|They are swimming.|🏊 👧|
What is the monkey doing?|It is eating a banana.|monkey banana|monkey
What do you do on Sunday?|I visit my grandparents.|old_man old_woman|
What is your mom doing?|She is watering the flowers.|woman tulip droplet|
What are the ants doing?|They are carrying food.|ant*3 bread|ant
#M
Can you tell me your name?|Sure, my name is Jenny.|girl 🏷️|
Which grade are you in?|I am in the first grade.|school 1|
Where are you from?|I am from Korea.|🇰🇷|
#K
What is the weather like in winter?|It is cold and snowy.|🥶 snowflake|
How is the weather outside?|It is very windy.|🌬️ kite|
How does the sky look today?|It is cloudy and gray.|cloud*3|
#H
How do you get to the island?|We go there by boat.|sailboat desert_island|
How do you stay warm?|I wear a thick coat.|coat 🔥|
How do you cut the paper?|I use scissors.|scissors page_facing_up|
#R
Why do you need an umbrella?|Because it is raining.|☔ cloud_with_rain|umbrella
Why are you drinking water?|Because I am thirsty.|🥵 droplet|
Why do you like your dog?|Because he is very cute.|dog 🥰|dog
`,
/* ---------- 어려움 ---------- */
`
#A
What did you see at the museum?|I saw huge dinosaur bones.|bone t_rex|
What would you like to have for lunch?|I would like a sandwich, please.|sandwich 🙏|
What did you find on the beach?|I found a beautiful shell.|beach_with_umbrella spiral_shell|
What do bees make in their house?|They make sweet honey.|honeybee honey_pot|honeybee
What did you bring to the picnic?|I brought some strawberries.|backpack strawberry*3|
What do you use to see small things?|I use a magnifying glass.|🔍 ant|
What can you see at night?|I can see the moon and stars.|crescent_moon star*3|
What grows from a tiny seed?|A big tree can grow from it.|seedling ➡️ deciduous_tree|seedling
What is your father reading?|He is reading the newspaper.|👨 📰|
What does a caterpillar become?|It turns into a butterfly.|bug ➡️ butterfly|bug
What is the biggest animal in the sea?|The blue whale is the biggest.|whale 🥇|
What did you make in art class?|I made a paper airplane.|artist_palette airplane|
#C
What color do you get from red and yellow?|You get orange.|🔴 🟡 🟧|
What color do you get from blue and yellow?|You get green.|🔵 🟡 🟩|
What color do leaves turn in fall?|They turn red and yellow.|maple_leaf 🟥 🟨|maple_leaf
What color is a polar bear?|Its fur looks white.|🐻‍❄️ ⚪|
What color was the sunset?|It was a bright orange.|🌇 🟧|
What color are the zebra's stripes?|They are black and white.|zebra ⚫ ⚪|zebra
#P
Where did you put your library book?|I put it on the top shelf.|books ⬆️ 🗄️|
Where does a camel live?|It lives in the hot desert.|camel desert|camel
Where do penguins live?|They live in very cold places.|penguin ice 🥶|penguin
Where can we borrow books?|We can borrow them at the library.|books 🏛️|
Where is the nearest hospital?|Go straight and turn left.|⬆️ ⬅️ hospital|hospital
Where did you go last summer?|I went to the sea with my family.|🌊 👨‍👩‍👧|
Where do frogs lay their eggs?|They lay them in the pond.|frog 🫧 droplet|frog
Where should I hang my coat?|Hang it behind the door.|coat door|
Where does the sun set?|It sets in the west.|🌇 ⬅️|
#T
When did you get your new puppy?|I got him last week.|dog 📅 ⬅️|
What time did you wake up today?|I woke up at half past six.|🕡 ⏰|
When will we go on the trip?|We will leave next Friday.|airplane 📅 ➡️|
How long did you sleep last night?|I slept for nine hours.|bed 9 ⏰|
When do bears take a long sleep?|They sleep all winter long.|bear 💤 snowflake|bear
How often do you take a bath?|I take a bath every day.|bathtub 📅|
When was the last time you saw snow?|It was two months ago.|snowflake 📅 2|
#W
Who was the first to arrive?|My friend Jun was the first.|boy 🥇|
Who do you play with after school?|I play with my neighbor.|👫 house|
Who takes care of sick people?|Doctors and nurses do.|health_worker 🤒|
Who puts out fires?|Brave firefighters do.|firefighter fire|fire
Who flies an airplane?|A pilot flies it.|pilot airplane|airplane
Who gave you that lovely ribbon?|My aunt gave it to me.|woman ribbon|ribbon
#N
How many months are there in a year?|There are twelve months.|📅 12|
How many minutes are in an hour?|There are sixty minutes.|⏰ 60|
How many legs does an insect have?|Every insect has six legs.|ant 6|ant
How many arms does an octopus have?|It has eight long arms.|octopus 8|octopus
How many seasons are there?|There are four seasons.|blossom sun maple_leaf snowflake|
How many books did you read this week?|I read three books.|books 3|
What is seven plus five?|The answer is twelve.|➕ 12|
#Y
Have you ever seen a real tiger?|Yes, I saw one at the zoo.|⭕ tiger|tiger
Would you like some more soup?|No, thank you. I am full.|❌ bowl_with_spoon ✋|bowl_with_spoon
Did you remember your water bottle?|Oh no, I left it at home.|❌ droplet house|
Could you open the window, please?|Sure, no problem.|⭕ window|window
Do you know how to make a kite?|No, but I want to learn.|❌ kite 📖|kite
Shall we go to the park today?|That sounds like a great idea!|⭕ national_park 👍|
Is a whale a kind of fish?|No, it is not a fish.|❌ whale fish|whale
Can you finish it by yourself?|Yes, I think I can do it.|⭕ flexed_biceps|
Are you still looking for your key?|No, I have already found it.|❌ old_key ✅|old_key
Have you washed your hands yet?|Yes, I have just washed them.|⭕ soap ✨|soap
May I borrow your eraser for a moment?|Of course, take your time.|⭕ 🧽 ⏳|
Does the sun rise in the west?|No, it rises in the east.|❌ sun ➡️|sun
#F
How did you feel when you won the prize?|I felt very proud of myself.|🥇 😊|trophy
How do you feel before a test?|I get a little nervous.|📝 😬|
How did the movie make you feel?|It made me laugh a lot.|🎬 😂|
How are you feeling after your nap?|I feel fresh and full of energy.|💤 ➡️ ⚡|
How did you feel when your friend moved away?|I missed my friend very much.|👋 😢|
You look worried. What happened?|I cannot find my puppy.|dog ❓ 😟|
#G
I am going to have a piano contest.|Good luck! You can do it.|musical_keyboard 🍀|musical_keyboard
Could I have a glass of water?|Here you go. Enjoy it.|droplet 🤲|
Thank you for helping me.|It was my pleasure.|🤗 ✨|
I am sorry I am late.|It is all right. Come on in.|🙆 door|
My hamster is sick today.|Oh, I am sorry to hear that.|hamster 😢|hamster
I got a perfect score!|Well done! I am proud of you.|💯 👏|
We are moving to a new house.|How exciting! Tell me more.|delivery_truck house 🤩|
Please say hello to your parents.|All right, I will tell them.|👋 👨‍👩‍👧|
Happy New Year!|Happy New Year to you, too!|🎉 🌅|party_popper
#L
Which do you like better, cats or dogs?|I like dogs better than cats.|dog 👍 cat|dog cat
What do you want to do this weekend?|I want to go camping.|tent 🔥|
What is your favorite story book?|I love stories about Greek gods.|books ⚡|
Where would you like to travel?|I would like to visit space.|rocket ringed_planet|
What kind of weather do you like?|I like cool and sunny days.|sun 🍃|
What instrument do you want to learn?|I want to learn the flute.|flute 🙏|
Why don't you tell me your hobby?|My hobby is collecting stones.|🪨 📦|
#D
What were you doing an hour ago?|I was doing my homework.|⏰ notebook pencil|
What is the spider doing over there?|It is spinning a web.|spider spider_web|spider
What are your parents doing now?|They are cleaning the house.|broom house|
What will you do tomorrow?|I will ride my bike in the park.|bicycle national_park|
What did you do yesterday?|I baked cookies with my mom.|cookie*3 woman|
What is the squirrel doing?|It is hiding acorns for winter.|chipmunk chestnut|chipmunk
What are you going to do after dinner?|I am going to read in bed.|books bed|
#M
Could you tell me about yourself?|I am a seven-year-old who loves animals.|girl 7 dog|
What is your home address?|I live on Maple Street.|house maple_leaf|
What are you good at?|I am good at drawing animals.|crayon rabbit 👍|
#K
What will the weather be tomorrow?|It will be warm and clear.|sun 📅 ➡️|
What was the weather like yesterday?|There was a big storm.|cloud_with_lightning_and_rain|
What happens to water when it is very cold?|It freezes and turns into ice.|droplet ❄️ ice|
#H
How did you get to your grandma's house?|We took the train there.|locomotive old_woman|
How do you make a snowman?|You roll two big snowballs.|⚪ ⚪ snowman|
How can we help the Earth?|We can recycle our trash.|♻️ globe_showing_asia_australia|
#R
Why do we wear sunglasses in summer?|Because the sun is very bright.|sun 😎|
Why did you go to bed early?|Because I have a trip tomorrow.|bed 🧳|
Why do plants need water?|Because it helps them grow.|potted_plant droplet ⬆️|
`];
