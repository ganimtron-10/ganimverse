// Every game on the page. To add one: an entry here, a folder games/ID/ with its pictures and trailer, and its id in a row below.
// README.md says how the pictures and the trailer are made.
//
//   id        the folder in games/, and the link that opens its details: #id
//   play      where it is played
//   title     its name in words, for screen readers and links
//   ratio     width of games/ID/title.svg divided by its height
//   tint      the colour of its buttons and of the light it throws on the page
//   at        where the picture is most interesting, in percent from the left and from the top. Closed doors show only that part
//   kind, players, on, controls      short facts
//   pitch     one line
//   about     what it is, in two or three sentences
//   things    three things you do in it
//   made      what it is built with
//   code      a link to the source, when it is public
//   film      seconds at which the shots of its trailer begin; games/ID/1.webp, 2.webp ... show them. Without it there is only the picture
//   with      who can play it, and how, in a few words. This is what puts it into the categories: alone, friends, group, bots
export const GAMES = [
  {
    id: 'stillwater', play: 'https://stillwater.ganimtron-10.workers.dev/', title: 'Stillwater', ratio: 3.32, tint: '#e2c17c', at: [29, 44],
    kind: 'First-person walk', players: '1 player', on: 'Laptop, phone', controls: 'Keyboard and mouse, or touch',
    pitch: 'A quiet walk through a drowned city. The dead are optional.',
    about: 'Twenty years ago the levee broke. Now reeds grow in the avenues and willows hang over the square. Walk it in low sun, in rain or by moonlight, and say in the menu whether the drowned come back: none, some or many.',
    things: ['Go anywhere on foot, or cross land and water on a hover skiff', 'Change the light: low sun, rain, moonlight', 'Wake the drowned, if you want company'],
    made: 'Three.js. The sounds are made by the code',
    with: { alone: 'No goal, no clock. Walk where you like' },
    film: [0, 3.08, 5.92, 8.75, 10.67, 12.67, 14.17],
  },
  {
    id: 'drowned-sun', play: 'https://drowned-sun.ganimtron-10.workers.dev/', title: 'The Drowned Sun', ratio: 2.29, tint: '#f6a63f', at: [46, 34],
    kind: 'Climbing adventure', players: '1 player', on: 'Laptop, phone', controls: 'Keyboard and mouse, gamepad, or touch',
    pitch: 'An island where every place has kept its own hour.',
    about: 'Arkadweep is on no map. Its own sun, a lamp as big as a house, was drowned eight hundred years ago. Since then it is always early morning on the reef, noon in the stepwell and dusk on the cliffs. Ira follows her grandmother’s notebook to bring the hours home.',
    things: ['Climb real ledges: hang, shuffle, leap, swing on ropes, dive', 'Solve about 20 puzzles with wheels, water and beams of light', 'Walk one whole island without a loading screen'],
    made: 'No engine and no libraries. The first visit loads less than 250 KB',
    with: { alone: 'One whole island and about 20 puzzles' },
    film: [0, 2.6, 4.2, 7.2, 8.1, 11.4, 13.1, 15.1, 17],
  },
  {
    id: 'attempt-313', play: 'https://attempt-313.ganimtron-10.workers.dev/', title: 'Attempt 313', ratio: 1.84, tint: '#5b8cff', at: [65, 55],
    kind: 'First-person puzzles', players: '1 player', on: 'Laptop, phone', controls: 'Keyboard and mouse, gamepad, or touch',
    pitch: 'Every portal needs two ends. He only built one.',
    about: 'When Kiran was eleven he played a game about doors you shoot into walls, and decided to build a real one. Attempt 313 works. It opens into his own old notebooks, and somebody in there has been building the other end.',
    things: ['Think through 30 levels of linked doors, falls, springs and light beams', 'Sit the exam he once failed, with stamps that reject whoever stands under them', 'Find out who draws in the margins'],
    made: 'Its own 3D renderer, no libraries, 1.8 MB in all',
    with: { alone: '30 levels and a story' },
    film: [0, 2.8, 5, 7, 8.8, 10.6, 13.4, 16.4],
  },
  {
    id: 'reprieve', play: 'https://reprieve.ganimtron-10.workers.dev/', title: 'Reprieve', ratio: 5.54, tint: '#ff7a4d', at: [38, 46],
    kind: 'Island shooter', players: '1 player', on: 'Laptop, phone', controls: 'Keyboard and mouse, gamepad, or touch',
    pitch: 'You shoot weddings. This week you learn to shoot.',
    about: 'Arjun photographs weddings. On a dive trip he takes one picture too many, and the men who run Reprieve Island stand him in front of the posts where the old colony shot people. He gets away. Then he climbs their ladder, one name at a time.',
    things: ['Cross an open island on foot, by jeep and by boat', 'Sneak past an outpost, or clear a house floor by floor', 'Play nine chapters with spoken scenes, four bosses and two endings'],
    made: 'Three.js',
    with: { alone: 'Nine chapters, four bosses, two endings' },
    film: [0, 3.4, 5.7, 7.9, 9.9, 12.2, 13.9],
  },
  {
    id: 'apex', play: 'https://apex-most-wanted.ganimtron-10.workers.dev/', title: 'Apex: Most Wanted', ratio: 1.81, tint: '#f5b301', at: [68, 90],
    kind: 'Street racing', players: '1 player', on: 'Laptop, phone', controls: 'Keyboard, gamepad, or touch',
    pitch: 'Take any car in the city, lose the police, race ten drivers for theirs.',
    about: 'Bay City is open from the first minute: a river, old lanes on a hill, a harbor, a canyon road and an expressway around it all. Ten drivers stand on the list. Each wants to see something from you first, and then races you for their car.',
    things: ['Win 18 events, from circuits and drift to a drag strip', 'Shake off road blocks, spike strips and a helicopter', 'Get out, walk around and take another car'],
    made: 'Three.js and the Rapier physics engine',
    with: { alone: 'A whole city, 18 events and the police', bots: 'Race ten drivers for their cars' },
    film: [0, 2.53, 4.23, 6.83, 9.43, 11.63],
  },
  {
    id: 'jetrun', play: 'https://jetrun.ganimtron-10.workers.dev/', title: 'Jetrun', ratio: 1.79, tint: '#ffd23f', at: [51, 66],
    kind: 'Kart racing', players: '1 to 12 players', on: 'Laptop, phone', controls: 'Keyboard, gamepad, or touch',
    pitch: 'Ten maps, and a drift that turns into a boost.',
    about: 'Race the computer on three levels, or send your friends a link. On the endless tour every finish line leads straight into the next map, until your three hearts are gone.',
    things: ['Hold the drift through a bend and let go for a boost', 'Ride in the slipstream, grab power-ups, find the other road', 'Open a room for up to 12 friends'],
    made: 'Three.js and the Rapier physics engine',
    with: { alone: 'Race seven others, or see how far the endless tour goes', friends: 'Rooms for up to 12. Send the link', bots: 'Seven opponents on three levels' },
    film: [0, 1.65, 3.85, 5.85, 7.65, 9.85, 11.75, 13.15],
  },
  {
    id: 'flatmates', play: 'https://flatmates.ganimtron-10.workers.dev/', title: 'Flatmates', ratio: 3.9, tint: '#ff86bd', at: [50, 72],
    kind: 'Puzzle platformer', players: '1 to 8 players', on: 'Laptop, phone', controls: 'Keyboard, gamepad, or touch',
    pitch: 'Nobody’s home until everybody’s home.',
    about: 'Eleven rectangles live in the same building. Each can do one thing the others cannot, none of them can do much alone, and a room is only done when everybody stands in their own outline.',
    things: ['Get everybody home in 79 rooms', 'Play alone, on one keyboard, or far apart with a link', 'Wind time back as far as you like'],
    made: 'Its own renderer, no libraries, no pictures: everything is worked out by the code',
    with: { alone: 'You swap from one flatmate to the next', friends: 'Up to 8, each at home. Send the link', group: 'Two or three on one keyboard, or a game pad each' },
    film: [0, 3.6, 6.3, 9.3, 12.3, 14.5],
  },
  {
    id: 'deadland', play: 'https://deadland.ganimtron-10.workers.dev/', title: 'Deadland Chronicles', ratio: 2.32, tint: '#f6c21c', at: [59, 45],
    kind: 'Zombie shooter', players: '1 to 10 players', on: 'Laptop', controls: 'Keyboard and mouse',
    pitch: 'Hold out against the dead with your friends. Or be the dead.',
    about: 'Low-poly towns, waves of zombies, and a shop between the waves. Your friends can also play the zombies. The computer takes every empty place, so it works alone too.',
    things: ['Pick one of five modes, from endless waves to humans against zombies', 'Fight in five maps, with houses to hide in and windows to climb through', 'Buy guns, traps and help for the team before the next wave'],
    made: 'Three.js, with its own game server',
    with: { alone: 'The computer takes every empty place', friends: 'Up to 10, by link or a code of four letters', bots: 'They fight beside you, or come for you' },
    film: [0, 2.5, 5.4, 7.7, 10.2, 13.1],
  },
  {
    id: 'timepass', play: 'https://timepass.ganimtron-10.workers.dev/', title: 'Timepass', ratio: 4.07, tint: '#ffc526', at: [20, 42],
    kind: 'Party games', players: '1 to 100 players', on: 'Phone, laptop, TV', controls: 'Tap, or type',
    pitch: 'Films, memes, cricket, old ads, and one very tense buzzer.',
    about: 'Party games made for India. Open a room, send the code, and everybody plays on their own phone. No app, no login. There is a quiz of ten questions every day, the same for everybody.',
    things: ['Name the film from emojis, or from a title translated word for word', 'Find the one person who has a different secret word', 'Put the scores on the TV'],
    made: 'Plain JavaScript, with its own game server',
    with: { alone: 'Ten questions every day, the same for everybody', friends: 'Up to 100, each on their own phone', group: 'Phones in hand, the scores on the TV', bots: 'Fill a room with up to six of them' },
    film: [0, 2.8, 5.9, 8.5, 10.7, 12.9, 15.1],
  },
  {
    id: 'godfather', play: 'https://godfather-mafia.vercel.app/', title: 'Godfather', ratio: 7.42, tint: '#e5484d', at: [50, 62],
    kind: 'Secret roles', players: '3 players or more', on: 'Phone, laptop', controls: 'Tap',
    pitch: 'Every alibi has a crack.',
    about: 'Mafia for people who sit in one room, without a narrator. Everybody gets a secret role on their phone. At night the mafia picks somebody, and by day the town argues and votes.',
    things: ['Lie to your friends’ faces', 'Protect somebody as the doctor, or ask questions as the detective', 'Vote, and live with it'],
    made: 'React and Supabase',
    with: { group: 'Three or more, a phone each' },
    film: [0, 3, 5.3, 7, 8.8, 10.8, 12.9],
  },
  {
    id: 'whospy', play: 'https://whospy.vercel.app/', title: 'WhoSpy', ratio: 4.64, tint: '#ffd23c', at: [50, 35],
    kind: 'Secret roles', players: '3 players or more', on: 'Phone, laptop', controls: 'Tap',
    pitch: 'Everybody knows the secret. One of you is bluffing.',
    about: 'Everybody gets the same secret thing on their phone, a lighthouse perhaps, except the spy. Go round the table and describe it without saying its name. The spy listens, nods and makes something up.',
    things: ['Say just enough to show that you know', 'Stay calm when you are the spy', 'Point at whoever sounds unsure'],
    made: 'React and Firebase',
    with: { group: 'Three or more, a phone each' },
    film: [0, 3, 6, 8.2, 10.2],
  },
  {
    id: 'cragward', play: 'https://cragward.ganimtron-10.workers.dev/', title: 'Cragward', ratio: 4.83, tint: '#ff9d2e', at: [86, 45],
    kind: 'Strategy puzzle', players: '1 player', on: 'Laptop, phone', controls: 'Mouse, or touch',
    pitch: 'A fort too strong to rush, a handful of soldiers, one night.',
    about: 'Study a hill fort from above, send your hawk into the mist, find the weak side and slip in after dark. Your squads climb, open gates and cut the bell rope by themselves. You decide when.',
    things: ['Take, hold or ambush six forts', 'Climb a cliff, walk in with wedding guests, or blow open a bricked-up gate', 'Build a fort of your own and see how many waves it stands'],
    made: 'Three.js',
    with: { alone: 'Six forts, and one of your own' },
    film: [0, 3.6, 6.2, 9.4, 12.4, 14.9],
  },
  {
    id: 'strafi', play: 'https://strafi.ganimtron-10.workers.dev/', title: 'StraFi', ratio: 4.81, tint: '#19d3ab', at: [47, 45],
    kind: 'Money board game', players: '1 player or more, on one screen', on: 'Laptop, phone', controls: 'Mouse, or touch',
    pitch: 'You are 22, with a job. Win when your money pays for your life.',
    about: 'A board game that runs on real Indian money rules: salary, deposits, shares, gold, home loans, tax and rent. Every corner of the board is a payday, and one lap is a year.',
    things: ['Buy a flat in one of ten cities, or never buy one', 'Read your rivals’ money habits from their moves', 'Learn each rule after you have lived through it'],
    made: 'React',
    with: { alone: 'You, a job and a salary', group: 'Up to four people, passing one screen round', bots: 'Up to four rivals, each with a money habit' },
    film: [0, 3, 5.4, 7.8, 10.6],
  },
  {
    id: 'zor', play: 'https://zor.ganimtron-10.workers.dev/', title: 'Zor', ratio: 3.31, tint: '#ff5a5f', at: [50, 80],
    kind: 'Brain gym', players: '1 or 2 players', on: 'Phone, laptop', controls: 'Tap, or keyboard',
    pitch: 'How much can your brain lift?',
    about: '43 short games built on tasks from published studies. They get heavier as you get better, and each one plays itself first, so there is nothing to read.',
    things: ['Do today’s five in about eight minutes', 'Race somebody face to face on one phone', 'Try ten known studies on yourself'],
    made: 'Plain JavaScript, no libraries',
    with: { alone: 'Five games a day, about eight minutes', group: 'Two people, face to face on one phone' },
    film: [0, 3, 5, 7.2, 9.2, 11.6, 14.2, 16.2],
  },
  {
    id: 'soft-spots', play: 'https://soft-spots.ganimtron-10.workers.dev/', title: 'Soft Spots', ratio: 1.83, tint: '#ff6a4d', at: [14, 50],
    kind: 'Psychology experiments', players: '1 player', on: 'Phone, laptop', controls: 'Tap, or keyboard',
    pitch: 'Every head has a few.',
    about: 'Short experiments you do on yourself. You see your own result first, and then the effect behind it, the study, and how well it has held up since.',
    things: ['Fall for 77 games, conversations and puzzles', 'Look up 209 effects, and how to use them fairly', 'Spot them in 103 scenes from shops, work and love'],
    made: 'Plain JavaScript, no libraries',
    with: { alone: 'Short ones, most of them under five minutes' },
    film: [0, 3, 4.4, 7.2, 9.8, 12.7, 14, 16.4, 19.3],
  },
  {
    id: 'tdle', play: 'https://tvia.vercel.app/', title: 'TDLE', ratio: 4.12, tint: '#5cba69', at: [29, 50],
    kind: 'Word game', players: '1 player', on: 'Phone, laptop', controls: 'Tap, or keyboard',
    pitch: 'Five letters, six tries.',
    about: 'Guess the word. Green letters are right, yellow ones are in the wrong place. It is my take on Wordle, made to learn new words.',
    things: ['Type a word of five letters', 'Read the colours', 'Get it before the sixth try'],
    made: 'Next.js and TypeScript', code: 'https://github.com/ganimtron-10/tvia',
    film: [0, 3.4, 5.8],
  },
  {
    id: 'space-explorer', play: 'space-explorer/', title: 'Space Explorer', ratio: 2.88, tint: '#23ffc9', at: [84, 45],
    kind: 'Space shooter', players: '1 player', on: 'Laptop, phone', controls: 'Keyboard, or an on-screen stick',
    pitch: 'My old projects are planets. They need repairs.',
    about: 'Fly a small ship through the dark, collect what the build needs, and bring each planet back to life. Every one of them is something I made. Distractions try to steal your focus on the way.',
    things: ['Collect logic, syntax and architecture', 'Keep the distractions away', 'Bring back a planet and read what it was'],
    made: 'p5.js', code: 'https://github.com/ganimtron-10/ganimverse',
    with: { alone: 'One ship and a few broken planets' },
    film: [0, 1.1, 3.9, 7.1],
  },
  {
    id: 'wumpus-world', play: 'https://ganimtron10.itch.io/wumpusworld', title: 'Wumpus World', ratio: 3.28, tint: '#fac17f', at: [96, 85],
    kind: 'Dungeon puzzle', players: '1 player', on: 'Laptop', controls: 'Keyboard',
    pitch: 'You cannot see the Wumpus. You can smell it.',
    about: 'A dark dungeon of 16 rooms. A breeze means a pit next door, a stench means the Wumpus. Work out which rooms are safe, find the potion, and use your knife only when you are sure.',
    things: ['Look around before you step', 'Work out where the pits are', 'Find the potion'],
    made: 'Godot', code: 'https://github.com/ganimtron-10/WumpusWorld',
    with: { alone: '16 dark rooms, two ways to die' },
    film: [0, 3.4, 6.4, 9.2],
  },
  {
    id: 'survive-this', play: 'https://ganimtron10.itch.io/survivethis', title: 'Survive This', ratio: 1.94, tint: '#a6ff3d', at: [88, 78],
    kind: 'Survival platformer', players: '1 player', on: 'Laptop', controls: 'Keyboard',
    pitch: 'A swamp, a sword, and skeletons that keep coming.',
    about: 'A small prototype. Skeletons and goblins come from both sides, and you see how long you last. It has bugs, and some of them are there on purpose.',
    things: ['Swing the sword', 'Jump over what you cannot fight', 'Last longer than last time'],
    made: 'Godot',
    film: [0, 2.8, 5.2, 7.4, 9],
  },
  {
    id: 'panchatatva', play: 'https://ganimtron10.itch.io/panchatatva', title: 'Panchatatva', ratio: 6.34, tint: '#ffb35c', at: [35, 75],
    kind: 'Action adventure', players: '1 player', on: 'Laptop, phone', controls: 'Keyboard, or touch',
    pitch: 'One small hero against a golem and a wizard of fire.',
    about: 'A small pixel adventure from 2021, made as a project. Panchatatva means the five elements. You run through a swamp with a sword, and two of the elements are waiting for you: earth and fire.',
    things: ['Run, jump and fight', 'Beat the golem of earth', 'Beat the wizard of fire'],
    made: 'Godot', code: 'https://github.com/ganimtron-10/panchatatva',
    film: [0, 2.8, 5.83, 7.53, 9.33, 11.93],
  },
];

// Who is playing? Each game says under `with` how it goes, and that puts it into the list. `first` is the door that stands open.
export const WHO = [
  { id: 'single-player', key: 'alone', title: 'Single player', line: 'Just you, right now', first: 'stillwater' },
  { id: 'with-friends', key: 'friends', title: 'With friends', line: 'Everybody at home, by link', first: 'jetrun' },
  { id: 'in-a-group', key: 'group', title: 'In a group', line: 'One room, one sofa', first: 'timepass' },
  { id: 'with-bots', key: 'bots', title: 'With bots', line: 'The computer plays along', first: 'deadland' },
];
// The list that stands open when somebody arrives.
export const OPEN = 'with-friends';

// The rows below it, in the order of the page. The first game of a row is the door that stands open.
export const ROWS = [
  { title: 'Get lost somewhere', games: ['drowned-sun', 'stillwater', 'attempt-313', 'reprieve', 'apex'] },
  { title: 'Around one table', games: ['strafi', 'godfather', 'whospy'] },
  // The small games of these two stand in brain.js, which a tool writes (see README.md).
  { id: 'brain-games', title: 'Brain games', line: 'Two places full of short ones. Pick what you are after, and every game starts right away.', games: ['zor', 'soft-spots'], brain: true },
  { title: 'One more try', games: ['cragward', 'space-explorer', 'wumpus-world'], next: 'The next door is being built' },
  { id: 'old-archives', title: 'Old archives', line: 'Small things from when I was learning. They still open.', games: ['tdle', 'survive-this', 'panchatatva'], archive: true },
];

// The trailers at the top, one after the other. The picture of the first one also stands in index.html.
export const FEATURED = ['stillwater', 'attempt-313', 'apex', 'deadland', 'drowned-sun', 'jetrun', 'reprieve', 'flatmates'];
