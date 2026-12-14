const startBtn = document.getElementById('start-btn');
const submitBtn = document.getElementById('submit-btn');
const revealBtn = document.getElementById('reveal-btn');
const restartBtn = document.getElementById('restart-btn');
const resultRestartBtn = document.getElementById('result-restart-btn');
const testQuestion = document.getElementById('question');
const answerA = document.getElementById('answerA');
const answerB = document.getElementById('answerB');
const answerC = document.getElementById('answerC');
const answerD = document.getElementById('answerD');
const answerE = document.getElementById('answerE');
const answerForm = document.getElementById('answers');
const submit = document.getElementsByClassName('submission');
const winningShip = document.getElementById('winning-ship');
const quiz = document.getElementById('quiz');
const quizContainer = document.getElementById('quiz-container');
const resultContainer = document.getElementById('result');
const resultImage = document.getElementById('result-image');
const resultName = document.getElementById('result-name');
const resultDescription = document.getElementById('result-description');
const header = document.getElementById('header');
let i = 0;
let choice = '';
const ships = { // stores all data for ships, including name, image, and description if it wins the quiz
    nimitz: {
        id: 'nimitz',
        image: './assets/images/Nimitz result.jpg',
        score: 0,
        name: 'USS Nimitz',
        description: 'Displacing over 100,000 tons and over 1,000 feet long, this Nimitz-class carrier is an ABSOLUTE UNIT! She might never walk down the catwalk at New York Fashion Week, but she has all the space you need to start your comically oversized family, with plenty of hangar space to spare. She is pretty shy, but her massive amount of "kids" makes her presence known to all around her, even your sworn enemies. Built in 1975, this American behemoth still going strong today, and her speed of 32 knots makes her fast for her impressive size.',
    },
    forrestal: {
        id: 'forrestal',
        image: './assets/images/Forrestal result.jpg',
        score: 0,
        name: "USS Forrestal",
        description: "A Forrestal-class aircraft carrier who, being built in 1955, has all the age and experience you could ever want in a partner. Weighing over 60,000 tons and over 1,000 feet long, there is plenty of this American beast to go around. At 33 knots, she's a speedy ship, and her huge 'hangars' are perfect for all your personal and familial needs. Her large aircraft complement means she will love to get a situation started, even if her outmoded weapons suite means she can't necessarily finish it. Just don't take too many pictures from the wrong angle, or she might get a little self-conscious."
    },
    kiev: {
        id: 'kiev',
        image: './assets/images/Kiev result.jpg',
        score: 0,
        name: 'VMF Kiev',
        description: "The first Kiev-class aircraft carrier, although she and her Russian friends will tell you she's a 'large aviation cruiser' (sure, whatever). Equipped with helicopters and light aircraft, she's great at digging up the tea on others, and she has plenty of ways to defend herself if that gets her into trouble. Built in 1975, she's a young and energetic ship, even if her modest aircraft means she won't easily engage in a fight. She can hold up to 30 aircraft, making her ideal to start your own little traditional Russian family. At 45,000 tons and 900 feet long, she's perfect for someone who wants a little more to hold onto, and her speed of 32 knots means she can both get shit done while also enjoying the little things in life."
    },
    moskva: {
        id: 'moskva',
        image: './assets/images/Moskva result.jpg',
        score: 0,
        name: 'VMF Moskva',
        description: "A Moskva-class helicopter carrier that might get overlooked among the 'big' and 'important' supercarriers, but she's got a lot of heart. At *only* 12,000 tons and about 600 feet long, there's not too much to her, but being built in 1967, she has plenty of life experience with which to guide your relationship. She might not look the part of a dashing Russian actress, but her hanger space would be great to start a small family. Not really built for fighting, either to start or end a conflict, and with a respectable if slower speed of 28 knots, she's perfect if you're looing for a quiet life with a partner who will always be there for you, even if she is never the life of the party. Be careful though, she's liable to fall over without warning, so always be on your guard!"
    },
    kirov: {
        id: 'kirov',
        image: './assets/images/Kirov result.jpg',
        score: 0,
        name: 'VMF Kirov',
        description: "The mighty Kirov! Lead ship of the Kirov-class large missile cruisers, she is the largest surface combatant built since WW2. Weighing in at a whopping 24,000 tons, and over 800 feet long, this Soviet monster is a big ship who knows how to get things going. With 20 long-range anti-ship missiles, and a range of self-defense weapons, she can start and end anything she wants, looking both dangerous and classy at the same time. First built in 1980, she's a newcomer to the dating scene, but her hull-mounter hanger can fit plenty of 'kids' and her speed of 32 knots means she can quickly duck and cover if things get a little too spicy. But it's Kirov. She loves it when it's spicy."
    },
    slava: {
        id: 'slava',
        image: './assets/images/Slava result.jpg',
        score: 0,
        name: 'VMF Slava',
        description: "The first Slava-class missile cruiser, and coming in at 9,300 tons, she's a little thicc compared to most of the other ships around, but is always in her big sibling Kirov's shadow. And no, she isn't self-conscious about it, thank you very much. Her 16 Sandbox anti-ship missile launchers really aren't easy on the eyes, but she's determined to prove that she can get a party started just as well as her big sibling. And with an array of defensive weapons and a 32 knot speed, this Soviet dark horse can also resolve sticky situations if the need arises. Built in 1982, it'd be hard to find someone younger than her, and her small hanger space means she'll have space for a small family, but don't get too ambitious!"
    },
    kara: {
        id: 'kara',
        image: './assets/images/Kara result.jpg',
        score: 0,
        name: 'VMF Nikolayev',
        description: "Graceful yet dangerous, this Kara-class cruiser is the jack of all trades in the warship dating scene. At 8,200 tons and 560 feet long, her size and length aren't particularly noteworthy, but her 34 knot top speed and single hanger means she can start a family and keep it going through all of life's twists and turns. Like the gorgeous cashier at your local supermarket, she might not look like she'll get into hot water, but her array of weapons, both offensive and defensive, might surprise you! First built in 1971 for the Soviet Navy, she's just the right age for anyone who doesn't want someone too inexperienced or too old to be fun."
    },
    kashin: {
        id: 'kashin',
        image: './assets/images/Kashin result.jpg',
        score: 0,
        name: 'VMF Otvazhny',
        description: "This Soviet Kashin-class destroyer is ready for an adventure! First built in 1962, she's been around the block a few times, and isn't here to play games. At 470 feet but only 3,400 tons, she's perfect if you're looking for someone tall and skinny! At 34 knots, she knows where she wants to go in life, and there's no room for kids in a relationship with her. Otherwise, she'll mostly keep to herself, but soon you'll notice how beautiful she is and just how dependable she can be, even if she's quietly supporting her friends and family in the background. A cute little ship that you can always count on, what's not to love?"
    },
    sovremenny: {
        id: 'sovremenny',
        image: './assets/images/Sovremenny result.jpg',
        score: 0,
        name: 'VMF Besstrashny',
        description: "Besstrashny means fearless, and let me tell you, this maverick has no fear! One of the Soviet Sovremenny-class destroyers, this young thing is coming out swinging, and good luck if you get in her way! At *only* 6,600 tons and just over 500 feet long, she might seem unremarkable, but her deadly Sunburn anti-ship missiles would make even a Kirov or Ticonderoga quake in their stern! Add onto that an instinctive ability to defend herself thanks to a top-of-the-line missile system and a top speed of 32 knots, and you've found a partner who can punch well above her weight. Combined with her flattering twin 5-inch gun turrets and a style like she models on the side, she will sweep you off your feet from the moment you are blessed enough to lay eyes on her. First built in 1980, she has plenty of fight still in her, too."
    },
    iowa: {
        id: 'iowa',
        image: './assets/images/Iowa result.jpg',
        score: 0,
        name: 'USS Iowa',
        description: "When you hear 'battleship', you think of Iowa! The first Iowa-class battleship, Iowa is as old-school as can be! First built in 1943, she was considered old when most Cold War warships hadn't even been designed. At 890 feet long and displacing 48,000 tons, calling her a big ship would be an understatement, and her 16-inch guns make a statement both on the streets and in the sheets. Like a true American, she lives a fast life, with no room for a big family, and her upgrades in the 1980s made her quite formidable and ready to get a party started, although she might need help defending herself. While a relic of an older time that has been lost to history, her age and power are still as reliable as when she first ripped apart Japanese ships in World War 2."
    },
    ticonderoga: {
        id: 'ticonderoga',
        image: './assets/images/Tico result.jpg',
        score: 0,
        name: 'USS Ticonderoga',
        description: "The lead ship of the Ticonderoga-class cruisers, and named after one of the first American Revolutionary War battles, this imposing ship marks the transition between the Cold War and modern era in naval combat. Her boxy superstructure might look like a modern art piece gone wrong, but her advanced combat systems means she can weather all of the storms life throws at you! She doesn't mind being in the spotlight, and her hangar is big enough to support a small family, too. At 9,800 tons and 570 feet long, she's perfectly normal physically, and her 32 knot top speed means she's happy finding a balance in life."
    },
    longbeach: {
        id: 'longbeach',
        image: './assets/images/Long Beach result.jpg',
        score: 0,
        name: 'USS Long Beach',
        description: "All Hail the Mighty S E A C U B E! USS Long Beach, the only ship of her class, is a ship that demands attention! Her distinctive bridge superstructure, meant to house experimental radars, is such an eyesore that it comes all the way around to being gorgeous, helped by her 720 feet long, cruiser-style hull. At 15,000 tons in displacement, she's a little on the bigger side, if you don't mind that. First built in 1961, she's on the older side, and like many spoiled Americans, has seen her fair share of the world. Heavily armed and updated throughout her service, she loves both having fun and getting in and out of trouble, and while not interested in having many kids or taking life too fast, she'd be perfect if traveling the world is your joy in life."
    },
    spruance: {
        id: 'spruance',
        image: './assets/images/Spruance result.jpg',
        score: 0,
        name: 'USS Spruance',
        description: "The first of the Spruance-class destroyers, USS Spruance might look like someone piled a bunch of UPS boxes on top of a ship's hull, but this modest ship has it where it counts. Lightly armed and not possessing many defensive systems, you won't see this American workhorse getting smashed in a bar or networking with 'important' people, but her strength is in doing the unglamorous and overlooked work that others might ignore. At about 8,000 tons and about 560 feet long, her physical characteristics are average, and at 32 knots, she finds a balance in living life. First built in 1975, she's relatively young, and her large hanger and quiet confidence means she's perfect for starting a family."
    },
    adams: {
        id: 'adams',
        image: './assets/images/Adams result.jpg',
        score: 0,
        name: 'USS Charles F. Adams',
        description: "This US Adams-class destroyer is not to be underestimated. While not as intimidating as some other warships, she knows how to defend herself, and it's a mistake to tangle with her unnecessarily. At only 3,200 tons and 430 feet long, she's on the smaller side, but her speed of 33 knots means she's ready to get shit done! She's a little on the shy side, but still ready to deal with any BS that comes her way. With a very balanced design, she's sure to catch your eye, and she's a bit of a lone ranger without any space for helicopters. First built in 1960, she's old enough to see through all the inauthenticity around her, and is the type to get something right the first time and continue on."
    },
    knox: {
        id: 'knox',
        image: './assets/images/Knox result.jpg',
        score: 0,
        name: 'USS Knox',
        description: "The first ship of the numerous American Knox-class frigates (there were 46 built), and a quiet individual. She wasn't really built for an exciting life, so don't expect to find her screaming in the club or cornering the stock market. Having only basic defenses, she was built to hunt submarines in the Atlantic, so she's more of a prowler than a brawler. At 4,000 tons and 400 feet long, she's understandably small, and not likely to wow you at first sight. That said, moving at a stately 27 knots and with a decently sized aircraft hangar, she's an ideal partner for anyone who cares more about enjoying the quiet life and building a small family than impressing others or making waves (no pun intended)."
    },
    haruna: {
        id: 'haruna',
        image: './assets/images/Haruna result.jpg',
        score: 0,
        name: 'JS Haruna',
        description: "One of the two Japanese Haruna-class, she'll tell you she's a 'helicopter destroyer', but she's probably just saying that to exploit some kind of legal loophole. Dedicated to carrying up to three helicopters, she's very much willing to start a big family if that's what you're looking for, although her imposing superstructure means she probably won't win many beauty contests. She's likely the kind of ship who's going to hide from the spotlight as much as possible, and she's more likely to de-escalate a situation rather than escalate it. At 5,000 tons and 500 feet long, she's perfectly normal, and clocking in at 31 knots, is ready to take life as it comes while still finding time to value friends and family. Be sure to find the best sushi spots around, though!"
    },
    tachikaze: {
        id: 'tachikaze',
        image: './assets/images/Tachikaze result.jpg',
        score: 0,
        name: 'JS Tachikaze',
        description: "First of the Tachikaze-class guided missile destroyers, the Tachikaze may not seem like much, but she's a force to be reckoned with in the right situations. Built in 1976, she's relatively new to the scene, and is full of energy! With advanced computers and sensor systems, it's easy for her to spot trouble, and she has a good chance of making it out unscathed. She generally prefers American styles, but might be ashamed to admit it out of fear of embarrassing her Japanese heritage. At 32 knots, she's ready to live life to the fullest, but has time for the quieter things, evidenced by her name, which translates to 'standing wind.' She's 3,800 tons and 470 feet long, which means she's tall and skinny, and she's intelligently laid out, giving a confident appearance. She knows what she's doing, and you won't forget that."
    },
    luda: {
        id: 'luda',
        image: './assets/images/Luda result.jpg',
        score: 0,
        name: 'PLAN Nanjing',
        description: "One of the many Luda-class destroyers of the People's Liberation Army Navy (And yes that is the name of the Chinese Navy), it might be easy to mix her up with one of her many siblings and half-siblings. Big mistake! She's well armed with the best of, well, 1950's missile technology, but that can still ruin your day if you're not careful! Her archaic air-defense artillery is barely better than thrown rocks and angry words, but with a speed of 38 knots, she can at least get out of trouble and move on to the next big thing quickly! She's not the type at all to stop and smell the roses, so you best be ready! She's only 430 feet long and displaces about 3,600 tons, so she's perfect to be the little spoon, if you can get her to relax for five minutes. Very unique, she has her charm once you get a good look at her. Don't expect a large family though, since her lack of a hanger and fast pace means she has much bigger goals to aim for."
    },
    la: {
        id: 'la',
        image: './assets/images/LA result.jpg',
        score: 0,
        name: 'USS Los Angeles',
        description: "The apex predator of the Cold War-era undersea environment, USS Los Angeles, first of her class of dozens (62 to be exact!) is not someone to be trifled with. Deadly quiet, and packing some of the most advanced submarine weapons in the world, she's perfect for making trouble. Prove you're adept at jump-scaring others in random circumstances, and you'll win a place in her heart. She might start out stealthy and unseen, but when she wants to, she can make quite the appearance. Displacing 6,000 tons and measuring 360 feet long, she might be a little big for her size, but her smooth, bullet-like hull makes you notice her, and her sail and dive planes make her look formidable. First built in 1976, and with a speed of over 33 knots, she's a young American monster, ready to make her mark on the strange world under the ocean's surface."
    },
    kilo: {
        id: 'kilo',
        image: './assets/images/Kilo result.jpg',
        score: 0,
        name: 'VMF B-401',
        description: "One of the many Kilo-class submarines, B-401 is a fine example of Soviet and Russian engineering. First built in 1980, she's just now entering the wider world, and is ready to draw your attention. In the right circumstances, she can be the life of the party, even if she might need help getting out of sticky situations. At 2,300 tons and 240 feet long, she'll be literally looking up to you at all times, and her unique teardrop hull might be more curious than flattering. With the older diesel-electric engines, she might be the sneakiest person around, although with a speed of only 20 knots, don't expect her to dream too big when it comes to setting life goals together. Being a submarine, there isn't much room at all, much less for a family, but when it comes to stealth, you have the right ship."
    },
    alfa: {
        id: 'alfa',
        image: './assets/images/Alfa result.jpg',
        score: 0,
        name: 'VMF K-64',
        description: "One of the seven Soviet Alfa-class submarines, this ship really is not like the other ships! Her experimental titanium hull, efficiently and aesthetically streamlined, gives her a top speed of around 42 knots, making her a thoroughbred of the sea, meaning you can get to everything you would want to do together. She has a powerful liquid-metal reactor that enables her to leave everyone else in the dust. At 2,300 tons and 260 feet long, she's a little on the smaller side, but that makes her even more determined to reach her goals. She definitely has the presence to get people's attention when she wants it, but is a little more sneaky when it comes to dealing with situations. Built in 1971, she has the perfect balance of experience and energy, too, so whatever you're doing, you'll quit before she does. She's has no time for BS and is out to make her mark on the world's oceans."
    },
    han: {
        id: 'han',
        image: './assets/images/Han result.jpg',
        score: 0,
        name: 'PLAN 404',
        description: "One of the Han-class submarines of the PLAN (People's Liberation Army Navy) aka Chinese Navy, PLAN 404 is modest, but is not to be underestimated! Plenty hefty at 5,600 tons, and small and sweet at only 350 feet long, these were the first nuclear-powered submarines produced in Asia. Given their first-generation status, they don't attract much attention to themselves, and prefer indirect solutions to problems rather than a direct confrontation. Despite being nuclear-powered, they only manage a speed of 25 knots, which means they prefer to stop and enjoy the little things in life compared to making waves (no pun intended) and being seen. I mean, of course they wouldn't want to be seen, since they're submarines. Built in 1974, they still have plenty of life in them, but don't expect a huge family or anything with them. And be careful, they have a strange tendency to follow strangers around, so keep an eye on her!"
    },
    yushio: {
        id: 'yushio',
        image: './assets/images/Yushio result.jpg',
        score: 0,
        name: 'JS Yushio',
        description: "JS Yushio, the first of the Yushio-class submarines of the Japanese Navy, is a fine blend of old and new! Built with the modern teardrop hull, but powered by the tried and true diesel-electric powerplant that powered the first submarines, she can reach a top speed of 20 knots. Yeah you'll need to be well prepared to get her to do anything substantial! Weighing in at 2,200 tons and with a length of 250 feet, you won't have a problem throwing her over your shoulder should she ever get out of line! Perfectly equipped to engage in social situations, she might be a bit avoidant to solving sticky situations. Built in 1980, this Asian beauty has a long road ahead of her and has a lot to learn!"
    },
    osa: {
        id: 'osa',
        image: './assets/images/Osa result.jpg',
        score: 0,
        name: 'VMF R-118',
        description: "One of the MANY Soviet Osa-class missile boats (and by many, I mean, like, over 400), R-118 isn't 'like the other ships'. The fact that she's slightly larger than your average football in length (130 feet long) and displacement (210 tons) means that she has a lot to prove! But trust me, don't try provoking her. She might be small, but at 38 knots, she's fast, and if you rub her the wrong way, she and dozens of her look-alike siblings will brew up a storm with their cloud of anti-ship missiles. She won't do much to defend herself though, probably just glare at you, menacingly. First built in 1960, she's probably old enough to learn that that's the best way to get her point across. This Soviet menace might look like a carbon copy of all the quirky ships around, but she still has some charm to her that you'll grow to love."
    },
    aliya: {
        id: 'aliya',
        image: './assets/images/Aliya result.jpg',
        score: 0,
        name: 'INS Aliya',
        description: "A bit of an odd duck, INS Aliya of the Israeli Navy is a resilient if underappreciated ship. With a conventional armament for a missile boat in front of a large helicopter hangar, she is business in the front with a party in the back! Her spacious hangar means she's happy to start a family, even if her small size of 500 tons and short length of about 200 feet means she could be easily mistaken for one of the kids once they're old enough. Her speed of 33 knots means she's ready to keep up with all the hassle of raising a family, and her youth, being built in 1980, means she has the energy to tackle the joys and frustrations of taking care of kids. She might not look like a supermodel, and she won't be the life of the party, but her dedication and inner strength shine brighter than surface-level 'beauty' could. And her Mediterranean heritage might throw a surprise or two your way if you're lucky enough to win her over."
    },
    alvand: {
        id: 'alvand',
        image: './assets/images/Alvand result.jpg',
        score: 0,
        name: 'IRIS Alvand',
        description: "One of the four Alvand-class frigates of the Iranian Navy, IRIS Alvand isn't one to be making a scene. At 1,100 tons and 310 feet long, she's itty bitty, and her personality also isn't one that will grab your attention at first sight. She'll happily talk for hours about her niche interests, although she'll deny it if you bring it up in a large group. With a speed of up to 39 knots, but more commonly cruising around at 17, she's also a bit of a contradiction, either wanting everything done now or happily spending hours at home, quietly watching the world move around her. Built in 1971, she's a perfect balance of experience and youth, and her home waters of the Persian Gulf has shown her plenty of excitement. Buckle up, though, since Fate might have more serious plans for her."
    },
    invincible: {
        id: 'invincible',
        image: './assets/images/Invincible results.jpg',
        score: 0,
        name: 'HMS Invincible',
        description: "The first of the Invincible-class carriers of the Royal Navy, this 22,000 ton behemoth is not to be messed with! Built in 1973, she has a lot of life experiences behind her, especially that pesky business in the South Atlantic, and at 690 feet, is perfect for someone looking for a taller partner. She may not look like much, and her relatively slow speed of 28 knots means that she'll want to take things slow, but her large hangar can fit 22 'kids', so you can have that nice family you've always wanted. She's not always going to be the center of attention, and won't do much if you do, but has an undeniable presence and the fortitude to get through tough situations."
    },
    sheffield: {
        id: 'sheffield',
        image: './assets/images/Type 42 result.jpg',
        score: 0,
        name: 'HMS Sheffield',
        description: "One of the many Type 42 (or Sheffield) class guided missile destroyers, HMS Sheffield is a small yet tough fighter. Displacing only 3,600 tons and only 110 feet long, no one would say she's imposing, but her Sea Dart missile system is the best the British could get in the Falklands War. She has a reserved personality, and while she could be overcome, be certain that she'll put up a fight. Built in 1975, she's a little on the young side, if that's not a problem for you, and possesses a simple yet striking beauty. At 30 knots, she's looking for balance in living life, chasing her goals yet stopping to appreciate the moment, and her helicopter hangar shows she's ready for at least a small family. Just don't get her near any fires, and beware that she's deathly afraid of flying fish (for some reason!?)"
    },
    churchill: {
        id: 'churchill',
        image: './assets/images/Churchill result.jpg',
        score: 0,
        name: 'HMS Conqueror',
        description: "HMS Conqueror is a British Churchill-class submarine which has made quite the name for herself. Built in 1970, she's neither too young nor too old, and at 4,900 tons, she's a little on the bigger side for a submarine, though a little short at only 280 feet. She has quite the fetching design, unique from almost all other submarines, although her speed of 28 knots is slow for a nuclear-powered sub, so she'll never be in a huge hurry. Her antiquated Mark VIII torpedoes of WW2 vintage are decent, and her more modern Tigerfish torpedoes might just fall out of their tubes, so don't expect her to be the most social person in the world! She is, however, the first nuclear-powered submarine to sink an enemy ship in combat, and will always mention that at parties. So don't think she's toothless, because she definitely isn't!"
    }
}

const questions = [
    {
        id: 'height',
        text: 'What height preference do you have for your partner?',
        answers: [
            {text: 'Reach for the sky!', scores: [{shipId: ships.nimitz.id, amount: 1}, {shipId: ships.forrestal.id, amount: 1}]},
            {text: "They're on top shelf duty", scores: [{shipId: ships.kiev.id, amount: 1}, {shipId: ships.kirov.id, amount: 1}, {shipId: ships.longbeach.id, amount: 1}, {shipId: ships.iowa.id, amount: 1}, {shipId: ships.invincible.id, amount: 1}]},
            {text: 'About the same height', scores: [{shipId: ships.moskva.id, amount: 1}, {shipId: ships.kara.id, amount: 1}, {shipId: ships.kashin.id, amount: 1}, {shipId: ships.slava.id, amount: 1}, {shipId: ships.sovremenny.id, amount: 1}, {shipId: ships.ticonderoga.id, amount: 1}, {shipId: ships.haruna.id, amount: 1}, {shipId: ships.tachikaze.id, amount: 1}, {shipId: ships.spruance.id, amount: 1}]},
            {text: 'Short king/ queen/ non-binary royalty FTW!', scores: [{shipId: ships.la.id, amount: 1}, {shipId: ships.alfa.id, amount: 1}, {shipId: ships.alvand.id, amount: 1}, {shipId: ships.han.id, amount: 1}, {shipId: ships.yushio.id, amount: 1}, {shipId: ships.adams.id, amount: 1}, {shipId: ships.knox.id, amount: 1}, {shipId: ships.luda.id, amount: 1}, {shipId: ships.sheffield.id, amount: 1}, {shipId: ships.churchill.id, amount: 1}]},
            {text: "I'm Snow White and they're the (one?) dwarf", scores: [{shipId: ships.osa.id, amount: 1}, {shipId: ships.aliya.id, amount: 1}, {shipId: ships.kilo.id, amount: 1}]}
        ]
    },
    {
        id: 'size',
        text: 'What size preference do you have for your partner?',
        answers: [
            {text: 'A twig', scores: [{shipId: ships.osa.id, amount: 1}, {shipId: ships.aliya.id, amount: 1}, {shipId: ships.alvand.id, amount: 1}]},
            {text: 'A large branch?', scores: [{shipId: ships.kilo.id, amount: 1}, {shipId: ships.kashin.id, amount: 1}, {shipId: ships.alfa.id, amount: 1}, {shipId: ships.tachikaze.id, amount: 1}, {shipId: ships.adams.id, amount: 1}, {shipId: ships.knox.id, amount: 1}, {shipId: ships.luda.id, amount: 1}, {shipId: ships.yushio.id, amount: 1}, {shipId: ships.sheffield.id, amount: 1}]},
            {text: 'What about average?', scores: [{shipId: ships.la.id, amount: 1}, {shipId: ships.kara.id, amount: 1}, {shipId: ships.sovremenny.id, amount: 1}, {shipId: ships.ticonderoga.id, amount: 1}, {shipId: ships.haruna.id, amount: 1}, {shipId: ships.spruance.id, amount: 1}, {shipId: ships.han.id, amount: 1}, {shipId: ships.churchill.id, amount: 1}]},
            {text: 'THICK THIGHS (OR CHESTS) SAVE LIVES!', scores: [{shipId: ships.kiev.id, amount: 1}, {shipId: ships.kirov.id, amount: 1}, {shipId: ships.longbeach.id, amount: 1}, {shipId: ships.iowa.id, amount: 1}, {shipId: ships.moskva.id, amount: 1}, {shipId: ships.slava.id, amount: 1}, {shipId: ships.invincible.id, amount: 1}]},
            {text: 'Please... I want you to crush me', scores: [{shipId: ships.nimitz.id, amount: 1}, {shipId: ships.forrestal.id, amount: 1}]}
        ]
    },
    {
        id: 'age',
        text: 'How old would you want your partner to be, relative to yourself?',
        answers: [
            {text: '#GraveRobber', scores: [{shipId: ships.iowa.id, amount: 1}, {shipId: ships.forrestal.id, amount: 1}]},
            {text: '*ack* Um, Mommy? Sorry, Mommy?', scores: [{shipId: ships.kashin.id, amount: 1}, {shipId: ships.longbeach.id, amount: 1}, {shipId: ships.osa.id, amount: 1}, {shipId: ships.adams.id, amount: 1}, {shipId: ships.knox.id, amount: 1}, {shipId: ships.moskva.id, amount: 1}]},
            {text: 'Literally born on the same day as me', scores: [{shipId: ships.alfa.id, amount: 1}, {shipId: ships.kara.id, amount: 1}, {shipId: ships.haruna.id, amount: 1}, {shipId: ships.luda.id, amount: 1}, {shipId: ships.han.id, amount: 1}, {shipId: ships.alvand.id, amount: 1}, {shipId: ships.invincible.id, amount: 1}, {shipId: ships.churchill.id, amount: 1}]},
            {text: '"Find me in the mountains, cause Im a cougar"', scores: [{shipId: ships.nimitz.id, amount: 1}, {shipId: ships.kiev.id, amount: 1}, {shipId: ships.la.id, amount: 1}, {shipId: ships.tachikaze.id, amount: 1}, {shipId: ships.spruance.id, amount: 1}, {shipId: ships.sheffield.id, amount: 1}]},
            {text: "Why shouldn't I rob the cradle?", scores: [{shipId: ships.kilo.id, amount: 1}, {shipId: ships.kirov.id, amount: 1}, {shipId: ships.slava.id, amount: 1}, {shipId: ships.sovremenny.id, amount: 1}, {shipId: ships.ticonderoga.id, amount: 1}, {shipId: ships.yushio.id, amount: 1}, {shipId: ships.aliya.id, amount: 1}]}
        ]
    },
    {
        id: 'outgoing',
        text: 'How outgoing would you like your partner to be?',
        answers: [
            {text: "The party don't start 'till they walk in", scores: [{shipId: ships.nimitz.id, amount: 1}, {shipId: ships.kirov.id, amount: 1}]},
            {text: 'Designated Hype Man', scores: [{shipId: ships.forrestal.id, amount: 1}, {shipId: ships.kiev.id, amount: 1}, {shipId: ships.la.id, amount: 1}, {shipId: ships.slava.id, amount: 1}, {shipId: ships.sovremenny.id, amount: 1}, {shipId: ships.iowa.id, amount: 1}]},
            {text: 'Being the center of attention... every now and again', scores: [{shipId: ships.kilo.id, amount: 1}, {shipId: ships.alfa.id, amount: 1}, {shipId: ships.longbeach.id, amount: 1}, {shipId: ships.ticonderoga.id, amount: 1}, {shipId: ships.osa.id, amount: 1}, {shipId: ships.yushio.id, amount: 1}, {shipId: ships.invincible.id, amount: 1}, {shipId: ships.churchill.id, amount: 1}]},
            {text: "Good at conversations and friendly, but doesn't draw a scene", scores: [{shipId: ships.kara.id, amount: 1}, {shipId: ships.kashin.id, amount: 1}, {shipId: ships.tachikaze.id, amount: 1}, {shipId: ships.spruance.id, amount: 1}, {shipId: ships.adams.id, amount: 1}, {shipId: ships.luda.id, amount: 1}, {shipId: ships.han.id, amount: 1}, {shipId: ships.aliya.id, amount: 1}, {shipId: ships.alvand.id, amount: 1}, {shipId: ships.sheffield.id, amount: 1},]},
            {text: 'The quiet one in the corner, plotting their escape', scores: [{shipId: ships.haruna.id, amount: 1}, {shipId: ships.moskva.id, amount: 1}, {shipId: ships.knox.id, amount: 1}]}
        ]
    },
    {
        id: 'reaction',
        text: 'A stranger slaps your ass in public. How would you want your partner to react?',
        answers: [
            {text: 'Fisticuffs, pepper spray, hand grenade, the works', scores: [{shipId: ships.kirov.id, amount: 1}, {shipId: ships.ticonderoga.id, amount: 1}]},
            {text: 'Slaps their ass back, then squares up', scores: [{shipId: ships.slava.id, amount: 1}, {shipId: ships.sovremenny.id, amount: 1}, {shipId: ships.longbeach.id, amount: 1}]},
            {text: 'Throws them a stern look; "What the hell, dude?"', scores: [{shipId: ships.nimitz.id, amount: 1}, {shipId: ships.kiev.id, amount: 1}, {shipId: ships.kara.id, amount: 1}, {shipId: ships.kashin.id, amount: 1}, {shipId: ships.tachikaze.id, amount: 1}, {shipId: ships.adams.id, amount: 1}, {shipId: ships.sheffield.id, amount: 1}]},
            {text: '"Are you ok? Lets get out of here."', scores: [{shipId: ships.forrestal.id, amount: 1}, {shipId: ships.moskva.id, amount: 1}, {shipId: ships.haruna.id, amount: 1}, {shipId: ships.spruance.id, amount: 1}, {shipId: ships.knox.id, amount: 1}, {shipId: ships.iowa.id, amount: 1}, {shipId: ships.aliya.id, amount: 1}, {shipId: ships.alvand.id, amount: 1}, {shipId: ships.osa.id, amount: 1}, {shipId: ships.luda.id, amount: 1}, {shipId: ships.invincible.id, amount: 1}]},
            {text: 'Follows them, finds their car, slashes their tires', scores: [{shipId: ships.la.id, amount: 1}, {shipId: ships.kilo.id, amount: 1}, {shipId: ships.alfa.id, amount: 1}, {shipId: ships.yushio.id, amount: 1}, {shipId: ships.han.id, amount: 1}, {shipId: ships.churchill.id, amount: 1}]}
        ]
    },
    {
        id: 'appearance',
        text: "How important is your partner's appearance for you?",
        answers: [
            {text: "If they're not a supermodel, I'm not interested", scores: [{shipId: ships.kara.id, amount: 1}, {shipId: ships.alfa.id, amount: 1}, {shipId: ships.longbeach.id, amount: 1}, {shipId: ships.la.id, amount: 1}]},
            {text: 'I want my friends to be a *little* jealous', scores: [{shipId: ships.kirov.id, amount: 1}, {shipId: ships.iowa.id, amount: 1}, {shipId: ships.sovremenny.id, amount: 1}, {shipId: ships.tachikaze.id, amount: 1}, {shipId: ships.adams.id, amount: 1}, {shipId: ships.churchill.id, amount: 1}]},
            {text: "It's what's on the inside that matters", scores: [{shipId: ships.nimitz.id, amount: 1}, {shipId: ships.kiev.id, amount: 1}, {shipId: ships.kilo.id, amount: 1}, {shipId: ships.slava.id, amount: 1}, {shipId: ships.kashin.id, amount: 1}, {shipId: ships.ticonderoga.id, amount: 1}, {shipId: ships.luda.id, amount: 1}, {shipId: ships.han.id, amount: 1}, {shipId: ships.yushio.id, amount: 1}, {shipId: ships.sheffield.id, amount: 1}]},
            {text: "One man's trash is another man's treasure", scores: [{shipId: ships.forrestal.id, amount: 1}, {shipId: ships.moskva.id, amount: 1}, {shipId: ships.haruna.id, amount: 1}, {shipId: ships.osa.id, amount: 1}, {shipId: ships.knox.id, amount: 1}, {shipId: ships.alvand.id, amount: 1}]},
            {text: ';)', scores: [{shipId: ships.spruance.id, amount: 1}, {shipId: ships.aliya.id, amount: 1}, {shipId: ships.invincible.id, amount: 1}]}
        ]
    },
    {
        id: 'kids',
        text: 'How many kids would you want with your partner?',
        answers: [
            {text: 'Zero, thank you very much', scores: [{shipId: ships.la.id, amount: 1}, {shipId: ships.kilo.id, amount: 1}, {shipId: ships.alfa.id, amount: 1}, {shipId: ships.kashin.id, amount: 1}, {shipId: ships.longbeach.id, amount: 1}, {shipId: ships.tachikaze.id, amount: 1}, {shipId: ships.osa.id, amount: 1}, {shipId: ships.adams.id, amount: 1}, {shipId: ships.iowa.id, amount: 1}, {shipId: ships.han.id, amount: 1}, {shipId: ships.yushio.id, amount: 1}, {shipId: ships.luda.id, amount: 1}, {shipId: ships.alvand.id, amount: 1}, {shipId: ships.churchill.id, amount: 1}]},
            {text: 'Just one', scores: [{shipId: ships.kara.id, amount: 1}, {shipId: ships.slava.id, amount: 1}, {shipId: ships.sovremenny.id, amount: 1}, {shipId: ships.knox.id, amount: 1}, {shipId: ships.sheffield.id, amount: 1},]},
            {text: "2-4 isn't too many", scores: [{shipId: ships.kirov.id, amount: 1}, {shipId: ships.ticonderoga.id, amount: 1}, {shipId: ships.haruna.id, amount: 1}, {shipId: ships.spruance.id, amount: 1}, {shipId: ships.aliya.id, amount: 1}]},
            {text: "I'd like my own family football team, if you don't mind", scores: [{shipId: ships.moskva.id, amount: 1}, {shipId: ships.invincible.id, amount: 1}]},
            {text: '"God wants us to repopulate the Earth" number of kids', scores: [{shipId: ships.nimitz.id, amount: 1}, {shipId: ships.forrestal.id, amount: 1}, {shipId: ships.kiev.id, amount: 1}]}
        ]
    },
    {
        id: 'travel',
        text: "If you could go on a romantic getaway with your partner, to which of these locations would you want to go?",
        answers: [
            {text: 'New York City', scores: [{shipId: ships.nimitz.id, amount: 1}, {shipId: ships.forrestal.id, amount: 1}, {shipId: ships.ticonderoga.id, amount: 1}, {shipId: ships.longbeach.id, amount: 1}, {shipId: ships.spruance.id, amount: 1}, {shipId: ships.adams.id, amount: 1}, {shipId: ships.la.id, amount: 1}, {shipId: ships.iowa.id, amount: 1}, {shipId: ships.knox.id, amount: 1}]},
            {text: 'Tokyo', scores: [{shipId: ships.haruna.id, amount: 1}, {shipId: ships.tachikaze.id, amount: 1}, {shipId: ships.luda.id, amount: 1}, {shipId: ships.han.id, amount: 1}, {shipId: ships.yushio.id, amount: 1}]},
            {text: 'Kyiv', scores: [{shipId: ships.kiev.id, amount: 1}, {shipId: ships.moskva.id, amount: 1}, {shipId: ships.kirov.id, amount: 1}, {shipId: ships.slava.id, amount: 1}, {shipId: ships.kilo.id, amount: 1}, {shipId: ships.alfa.id, amount: 1}, {shipId: ships.kara.id, amount: 1}, {shipId: ships.kashin.id, amount: 1}, {shipId: ships.sovremenny.id, amount: 1}, {shipId: ships.osa.id, amount: 1}]},
            {text: 'Athens', scores: [{shipId: ships.alvand.id, amount: 1}, {shipId: ships.aliya.id, amount: 1}]},
            {text: 'London', scores: [{shipId: ships.invincible.id, amount: 1}, {shipId: ships.sheffield.id, amount: 1}, {shipId: ships.churchill.id, amount: 1}]}
        ]
    },
    {
        id: 'pace',
        text: 'Would you want your partner to be a more fast-paced or slow-paced person?',
        answers: [
            {text: '#RiseAndGrind', scores: [{shipId: ships.alfa.id, amount: 1}, {shipId: ships.luda.id, amount: 1}, {shipId: ships.osa.id, amount: 1}, {shipId: ships.alvand.id, amount: 1}]},
            {text: 'A real go-getter', scores: [{shipId: ships.forrestal.id, amount: 1}, {shipId: ships.la.id, amount: 1}, {shipId: ships.kara.id, amount: 1}, {shipId: ships.kashin.id, amount: 1}, {shipId: ships.adams.id, amount: 1}, {shipId: ships.iowa.id, amount: 1}, {shipId: ships.aliya.id, amount: 1}]},
            {text: 'Life is all about balance', scores: [{shipId: ships.nimitz.id, amount: 1}, {shipId: ships.kiev.id, amount: 1}, {shipId: ships.kirov.id, amount: 1}, {shipId: ships.slava.id, amount: 1}, {shipId: ships.sovremenny.id, amount: 1}, {shipId: ships.ticonderoga.id, amount: 1}, {shipId: ships.haruna.id, amount: 1}, {shipId: ships.tachikaze.id, amount: 1}, {shipId: ships.spruance.id, amount: 1}]},
            {text: 'Takes a scenic detour more often than not', scores: [{shipId: ships.moskva.id, amount: 1}, {shipId: ships.knox.id, amount: 1}, {shipId: ships.han.id, amount: 1}, {shipId: ships.invincible.id, amount: 1}, {shipId: ships.churchill.id, amount: 1}, {shipId: ships.longbeach.id, amount: 1}, {shipId: ships.sheffield.id, amount: 1}]},
            {text: '"Goals? What are those?"', scores: [{shipId: ships.yushio.id, amount: 1}, {shipId: ships.kilo.id, amount: 1}]}
        ]
    }
]

const startQuiz = () => {
    quizContainer.classList.add('hidden');
    quiz.classList.remove('hidden');
    header.classList.add('hidden');
}

const getQuestion = () => { // grabs the question and responses and ends quiz if submitAnswer has looped through all questions
    if (i >= questions.length) {
        endQuiz();
        return;
    }
    console.log(answeredQuestions);
    testQuestion.textContent = questions[i].text;
    answerA.textContent = questions[i].answers[0].text;
    answerB.textContent = questions[i].answers[1].text;
    answerC.textContent = questions[i].answers[2].text;
    answerD.textContent = questions[i].answers[3].text;
    answerE.textContent = questions[i].answers[4].text;
}

let answeredQuestions = [];
const submitAnswer = () => { // loops through the questions and pushes the question and answer to answeredQuestions array, then continues loop
    let choice = document.querySelector('input[name="answer"]:checked');
    if (choice) {
        const answerIndex = choice.value.charCodeAt(0) - 'A'.charCodeAt(0);
        console.log(choice);
        answeredQuestions.push({
            questionId: questions[i].id,
            answers: questions[i].answers[answerIndex]
        });
        answerForm.reset();
        i++;
        getQuestion();
    } else {
        alert('Please select an answer before submitting.');
    }
}
let resultsArray = []; 
const result = () => answeredQuestions.reduce((scores, answer) => { // accumulator that hold the scores for the ships, and then totals them to determine the scores
    answer.answers.scores.forEach(score => {
        scores[score.shipId] = (scores[score.shipId] || 0) + score.amount;
    });
    resultsArray = Object.values(ships).map(ship => ({
        shipId: ship.id,
        score: scores[ship.id] || 0
    }));    
    resultsArray.forEach(result => {
        ships[result.shipId].score = result.score;
    });
    return scores;
}, {});

const endQuiz = () => {
    quiz.classList.add('hidden');
    winningShip.classList.remove('hidden');
    console.log(result());
    determineWinner();
}
let runnerUps = [];
let winner = [];
const determineWinner = () => { // creates new array with top 3 ships, then chooses one as the winner based on the scores of the 3 ships.
    const sortedShips = resultsArray.sort((a, b) => b.score - a.score); // sorts resultsArray by descending score value, then separates top 3
    console.log(sortedShips);
    runnerUps = sortedShips.slice(0, 3);
    if (runnerUps[0].score > runnerUps[1].score && runnerUps[0].score > runnerUps[2].score) { // first ship wins if higher than the other two
        winner = runnerUps[0];
    } else if (runnerUps[0].score === runnerUps[1].score) { // randomly chooses between top two ships if they're tied
        const tiedShips = runnerUps.filter(ship => ship.score === runnerUps[0].score);
        console.log(tiedShips);
        winner = tiedShips[Math.floor(Math.random() * tiedShips.length)];
    } else { // randomly chooses between all three if all three are tied
        winner = runnerUps[Math.floor(Math.random() * runnerUps.length)];
    };
    console.log(winner);
}
const showResult = () => {
    const ship = ships[winner.shipId];
    resultImage.src = ship.image;
    resultName.textContent = ship.name + '!';
    resultDescription.textContent = ship.description;
}
startBtn.addEventListener('click', () => { // starts the loop
    i = 0;
    answeredQuestions = [];
    startQuiz();
    getQuestion();
});
answerForm.addEventListener('submit', event => {
    event.preventDefault();
    submitAnswer();
});
revealBtn.addEventListener('click', () => {
    showResult();
    winningShip.classList.add('hidden');
    resultContainer.classList.remove('hidden');
})
const resetQuiz = () => {
    winningShip.classList.add('hidden');
    resultContainer.classList.add('hidden');
    quizContainer.classList.remove('hidden');
    header.classList.remove('hidden');
    revealBtn.classList.remove('hidden');
    answeredQuestions = [];
};
restartBtn.addEventListener('click', resetQuiz);
resultRestartBtn.addEventListener('click', resetQuiz);