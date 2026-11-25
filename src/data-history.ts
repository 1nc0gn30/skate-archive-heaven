export type Decade = '1960s' | '1970s' | '1980s' | '1990s' | '2000s' | '2010s' | '2020s';

export const DECADES: Decade[] = ['1960s', '1970s', '1980s', '1990s', '2000s', '2010s', '2020s'];

export type TimelineCategory = 'Innovation' | 'Culture' | 'Video' | 'Competition' | 'Games';

export interface TimelineEvent {
  id: string;
  year: number;
  decade: Decade;
  title: string;
  category: TimelineCategory;
  summary: string;
  impact: string;
  relatedNames: string[];
}

export interface TriviaQuestion {
  id: string;
  decade: Decade;
  difficulty: 'Rookie' | 'Pro' | 'Legend';
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    id: 'tl-1963',
    year: 1963,
    decade: '1960s',
    title: 'Sidewalk Surfing & First Skate Contests',
    category: 'Culture',
    summary: 'California surfers bolt roller-skate trucks to wooden planks on flat-wave days, culminating in the first organized skateboarding contest in Hermosa Beach.',
    impact: 'Established skateboarding as an independent youth sport alongside surf culture, even while steel and clay wheels severely limited grip.',
    relatedNames: ['Santa Cruz']
  },
  {
    id: 'tl-1965',
    year: 1965,
    decade: '1960s',
    title: 'The First National Championships & Skate Boom',
    category: 'Competition',
    summary: 'Televised national championships in Anaheim drew huge crowds and saw millions of early clay-wheel boards sold before safety concerns caused the first crash.',
    impact: 'Proved skateboarding had mass spectator appeal and set the stage for a hardware-driven revival in the 1970s.',
    relatedNames: []
  },
  {
    id: 'tl-1972',
    year: 1972,
    decade: '1970s',
    title: 'Frank Nasworthy Introduces Urethane Wheels',
    category: 'Innovation',
    summary: 'Cadillac Wheels replaced slippery clay and metal wheels with cast polyurethane, delivering dramatic grip, speed, and shock absorption.',
    impact: 'Single-handedly revived skateboarding and made carving concrete banks, pools, and high-speed slalom courses possible.',
    relatedNames: ['Santa Cruz', 'Spitfire Wheels']
  },
  {
    id: 'tl-1975',
    year: 1975,
    decade: '1970s',
    title: 'Dogtown & The Z-Boys at Del Mar Nationals',
    category: 'Culture',
    summary: 'The Zephyr team from Santa Monica/Venice stunned judges at the Del Mar Nationals with low-slung, aggressive surf-inspired carving and pool-skating lines.',
    impact: 'Replaced rigid handstand freestyle routines with fluid, rebellious vertical style and inspired empty swimming pool sessions during California droughts.',
    relatedNames: ['Powell Peralta']
  },
  {
    id: 'tl-1978',
    year: 1978,
    decade: '1970s',
    title: 'Alan Gelfand Invents the Ollie & Modern Hardware Arrives',
    category: 'Innovation',
    summary: 'Florida skater Alan "Ollie" Gelfand mastered the no-hands aerial on concrete transitions in the same year Powell Peralta and Independent Truck Company were founded.',
    impact: 'The ollie became the foundational physics engine of modern skateboarding, while Independent trucks set the enduring standard for grind geometry.',
    relatedNames: ['Powell Peralta', 'Independent Truck Company']
  },
  {
    id: 'tl-1981',
    year: 1981,
    decade: '1980s',
    title: 'Thrasher Magazine Launches in San Francisco',
    category: 'Culture',
    summary: 'Fausto Vitello and Eric Swenson launched Thrasher Magazine to document raw skate culture, punk music, and DIY backyard ramps during a market slump.',
    impact: 'Became skateboarding’s longest-running cultural voice and later established the Skater of the Year (SOTY) honor.',
    relatedNames: ['Thrasher Magazine', 'Independent Truck Company']
  },
  {
    id: 'tl-1982',
    year: 1982,
    decade: '1980s',
    title: 'Rodney Mullen Adapts the Flatground Ollie & Kickflip',
    category: 'Innovation',
    summary: 'Freestyle champion Rodney Mullen brought the ollie to flat ground in 1982 and followed with the magic flip (kickflip) in 1983, heelflip, and 360 flip.',
    impact: 'Unlocked modern street skateboarding by allowing riders to pop over curbs, gaps, ledges, and handrails anywhere in the urban landscape.',
    relatedNames: ['Rodney Mullen', 'World Industries']
  },
  {
    id: 'tl-1987',
    year: 1987,
    decade: '1980s',
    title: 'The Search for Animal Chin & Street Pioneers Rise',
    category: 'Video',
    summary: 'Stacy Peralta’s Powell Peralta epic turned the Bones Brigade into global VHS icons while Mark Gonzales and Natas Kaupas pushed wallrides, gaps, and handrails.',
    impact: 'Solidified the full-length skate video as the primary medium of skate progression just as street skating began overtaking vert ramps.',
    relatedNames: ['The Search for Animal Chin', 'Tony Hawk', 'Steve Caballero', 'Mark Gonzales', 'Natas Kaupas']
  },
  {
    id: 'tl-1991',
    year: 1991,
    decade: '1990s',
    title: 'Blind Releases Video Days',
    category: 'Video',
    summary: 'Directed by Spike Jonze, Video Days showcased Mark Gonzales, Jason Lee, and 14-year-old Guy Mariano on symmetrical popsicle-era street boards.',
    impact: 'Created the template for modern street video pacing, soundtrack curation, and creative city-spot exploration.',
    relatedNames: ['Video Days', 'Mark Gonzales', 'Guy Mariano', 'Jason Lee']
  },
  {
    id: 'tl-1992',
    year: 1992,
    decade: '1990s',
    title: 'Plan B Questionable & Technical Street Evolution',
    category: 'Video',
    summary: 'Mike Ternasky’s super-team raised technical standards across switch skating, pressure flips, and huge handrails with Pat Duffy, Mike Carroll, and Rodney Mullen.',
    impact: 'Accelerated the transition to smaller wheels, double-kick symmetrical decks, and technical switch-stance mastery.',
    relatedNames: ['Questionable', 'Plan B Skateboards', 'Mike Carroll', 'Pat Duffy', 'Rodney Mullen']
  },
  {
    id: 'tl-1996',
    year: 1996,
    decade: '1990s',
    title: 'Welcome to Hell & Mouse Define Dual 90s Pillars',
    category: 'Video',
    summary: 'Toy Machine’s Welcome to Hell pushed raw handrail danger and Elissa Steamer’s landmark women’s part, while Girl’s Mouse elevated technical finesse.',
    impact: 'Established the twin creative poles of late-90s street skating: high-impact hammer rails and silky technical ledge choreography.',
    relatedNames: ['Welcome to Hell', 'Mouse', 'Jamie Thomas', 'Elissa Steamer', 'Eric Koston', 'Girl Skateboards']
  },
  {
    id: 'tl-1999',
    year: 1999,
    decade: '1990s',
    title: 'Tony Hawk Lands the 900 & THPS Launches',
    category: 'Games',
    summary: 'Tony Hawk landed the first documented 900 at X Games V in June 1999; three months later Neversoft released Tony Hawk’s Pro Skater on PlayStation.',
    impact: 'Sparked the largest global boom in skateboarding participation, introducing millions of newcomers to real skaters, tricks, and punk/hip-hop soundtracks.',
    relatedNames: ['Tony Hawk', "Tony Hawk's Pro Skater"]
  },
  {
    id: 'tl-2002',
    year: 2002,
    decade: '2000s',
    title: 'Flip Sorry & Girl Yeah Right! Elevate Skate Cinema',
    category: 'Video',
    summary: 'Flip’s Sorry (2002) and Girl’s Yeah Right! (2003) pushed international rosters, high-speed cameras, and studio-grade direction to new heights.',
    impact: 'Turned skate premieres into global theatrical events and showcased European and Brazilian talent alongside California pros.',
    relatedNames: ['Sorry', 'Yeah Right!', 'Geoff Rowley', 'Arto Saari', 'Tom Penny', 'Paul Rodriguez']
  },
  {
    id: 'tl-2005',
    year: 2005,
    decade: '2000s',
    title: 'Danny Way Clears the Great Wall of China on Mega Ramp',
    category: 'Innovation',
    summary: 'Using his custom-engineered Mega Ramp roll-in and quarterpipe, Danny Way leaped a 61-foot gap over the Great Wall of China.',
    impact: 'Created Big Air as an official discipline and redefined the upper physical limits of speed, amplitude, and ramp engineering.',
    relatedNames: ['Danny Way', 'DC Shoes', 'Bob Burnquist']
  },
  {
    id: 'tl-2007',
    year: 2007,
    decade: '2000s',
    title: 'Lakai Fully Flared & EA Skate Flickit Realism',
    category: 'Games',
    summary: 'Lakai’s Fully Flared set a high-water mark for skate cinema in the same year EA Black Box debuted Skate with twin-stick Flickit board physics.',
    impact: 'Proved skate audiences craved both epic five-year video projects and grounded, analog-stick simulation controls in games.',
    relatedNames: ['Fully Flared', 'Skate', 'Guy Mariano', 'Marc Johnson', 'Lucas Puig']
  },
  {
    id: 'tl-2010',
    year: 2010,
    decade: '2010s',
    title: 'Emerica Stay Gold & Street League Skateboarding Debut',
    category: 'Competition',
    summary: 'Emerica’s Stay Gold delivered raw street perfection while Rob Dyrdek launched Street League Skateboarding (SLS) with live instant scoring.',
    impact: 'Balanced core street video artistry against structured arena competition, launching Nyjah Huston and Shane O’Neill into mainstream prominence.',
    relatedNames: ['Stay Gold', 'Andrew Reynolds', 'Leo Romero', 'Nyjah Huston', 'Rob Dyrdek']
  },
  {
    id: 'tl-2015',
    year: 2015,
    decade: '2010s',
    title: 'Vans Propeller & Global Independent Video Era',
    category: 'Video',
    summary: 'Vans released its first full-length skate film Propeller as digital uploads and independent VX/HD crews democratized global skate media.',
    impact: 'Bridged multi-generational legends with younger pros while shifting full-length distribution from DVD shelves to worldwide digital premieres.',
    relatedNames: ['Propeller', 'Anthony Van Engelen', 'Gilbert Crockett', 'Elijah Berle']
  },
  {
    id: 'tl-2018',
    year: 2018,
    decade: '2010s',
    title: 'Supreme Blessed & East Coast Renaissance',
    category: 'Culture',
    summary: 'William Strobeck’s Blessed captured New York’s thriving street scene led by Tyshawn Jones, Na-kel Smith, and Kader Sylla.',
    impact: 'Re-centered New York City plazas and cellar doors in global skate aesthetics and cemented high-fashion crossover influence.',
    relatedNames: ['Blessed', 'Tyshawn Jones', 'Na-kel Smith', 'Kader Sylla']
  },
  {
    id: 'tl-2021',
    year: 2021,
    decade: '2020s',
    title: 'Skateboarding Debuts at the Tokyo Olympic Games',
    category: 'Competition',
    summary: 'Street and Park skateboarding made their Olympic debut in Tokyo with Yuto Horigome winning men’s street gold and teenagers Rayssa Leal and Sky Brown medaling.',
    impact: 'Accelerated worldwide skatepark construction, youth coaching, and unprecedented visibility for women’s and Japanese/Brazilian skateboarding.',
    relatedNames: ['Yuto Horigome', 'Rayssa Leal', 'Sky Brown', 'Alexis Sablone', 'Jagger Eaton']
  },
  {
    id: 'tl-2022',
    year: 2022,
    decade: '2020s',
    title: 'Hardcore Skate Sims & Modern Archive Preservation',
    category: 'Games',
    summary: 'Following the critically acclaimed THPS 1 + 2 remake (2020), independent sims Session: Skate Sim (2022) and Skater XL brought dual-foot physics to realistic digital spots.',
    impact: 'Preserved historic plazas like Love Park and Brooklyn Banks digitally while inspiring a new generation to study classic skate history.',
    relatedNames: ["Tony Hawk's Pro Skater 1 + 2", 'Session: Skate Sim', 'Skater XL']
  }
];

export const TRIVIA_QUESTIONS: TriviaQuestion[] = [
  {
    id: 'tq-1',
    decade: '1970s',
    difficulty: 'Rookie',
    question: 'Which 1972 hardware breakthrough replaced clay and metal wheels and revived skateboarding?',
    options: [
      'Cast polyurethane (urethane) wheels',
      'Hollow titanium kingpins',
      'Carbon-fiber concave decks',
      'Ceramic ABEC-9 bearings'
    ],
    correctIndex: 0,
    explanation: 'Frank Nasworthy’s cast polyurethane Cadillac Wheels (1972) delivered vastly superior grip and speed compared to brittle clay wheels.'
  },
  {
    id: 'tq-2',
    decade: '1970s',
    difficulty: 'Pro',
    question: 'Which skateboard company, founded in 1973, is the oldest continuous skateboard brand in the world?',
    options: ['Powell Peralta', 'Santa Cruz', 'World Industries', 'Independent Truck Company'],
    correctIndex: 1,
    explanation: 'Santa Cruz Skateboards was founded in 1973 by Richard Novak, Doug Haut, and Jay Shuirman, and later popularized Jim Phillips’ Screaming Hand.'
  },
  {
    id: 'tq-3',
    decade: '1980s',
    difficulty: 'Rookie',
    question: 'Who adapted the transition ollie to flat ground and invented the kickflip, heelflip, and 360 flip?',
    options: ['Mark Gonzales', 'Steve Caballero', 'Rodney Mullen', 'Natas Kaupas'],
    correctIndex: 2,
    explanation: 'Rodney Mullen adapted the ollie to flat ground in 1982 and invented the kickflip, heelflip, impossible, and 360 flip, laying the foundation for modern street skating.'
  },
  {
    id: 'tq-4',
    decade: '1980s',
    difficulty: 'Pro',
    question: 'What signature trick did Bones Brigade legend Steve Caballero invent?',
    options: ['The McTwist', 'The Caballerial (fakie 360 ollie)', 'The Natas Spin', 'The Ghetto Bird'],
    correctIndex: 1,
    explanation: 'Steve Caballero invented the Caballerial—a fakie 360 ollie—in 1981, alongside the frontside boardslide.'
  },
  {
    id: 'tq-5',
    decade: '1980s',
    difficulty: 'Rookie',
    question: 'Which San Francisco magazine launched in 1981 and awards the annual Skater of the Year (SOTY) trophy?',
    options: ['TransWorld Skateboarding', 'Slap Magazine', 'Thrasher Magazine', 'Big Brother'],
    correctIndex: 2,
    explanation: 'Thrasher Magazine was founded in 1981 by Fausto Vitello and Eric Swenson and began awarding Skater of the Year in 1990.'
  },
  {
    id: 'tq-6',
    decade: '1990s',
    difficulty: 'Pro',
    question: 'Who directed Blind Skateboards’ landmark 1991 street video "Video Days"?',
    options: ['Stacy Peralta', 'Spike Jonze', 'Greg Hunt', 'Ty Evans'],
    correctIndex: 1,
    explanation: 'Before directing Being John Malkovich and Her, Spike Jonze directed Blind’s Video Days (1991) and later co-founded Girl Skateboards.'
  },
  {
    id: 'tq-7',
    decade: '1990s',
    difficulty: 'Pro',
    question: 'Which trailblazing street skater had a standout part in Toy Machine’s "Welcome to Hell" (1996) and appeared in the original THPS?',
    options: ['Elissa Steamer', 'Lizzie Armanto', 'Vanessa Torres', 'Alexis Sablone'],
    correctIndex: 0,
    explanation: 'Elissa Steamer broke barriers with her raw part in Welcome to Hell (1996) and became the first female playable pro in Tony Hawk’s Pro Skater.'
  },
  {
    id: 'tq-8',
    decade: '1990s',
    difficulty: 'Rookie',
    question: 'In what year did Tony Hawk land the first documented 900 at the X Games and debut Tony Hawk’s Pro Skater?',
    options: ['1996', '1998', '1999', '2001'],
    correctIndex: 2,
    explanation: '1999 was a landmark year: Tony Hawk landed the 900 at X Games V in June, and Neversoft released Tony Hawk’s Pro Skater that autumn.'
  },
  {
    id: 'tq-9',
    decade: '1990s',
    difficulty: 'Legend',
    question: 'Which skater is famously linked to Philadelphia’s Love Park and starred in Alien Workshop’s "Photosynthesis" (2000)?',
    options: ['Josh Kalis', 'Geoff Rowley', 'Daewon Song', 'Grant Taylor'],
    correctIndex: 0,
    explanation: 'Josh Kalis became synonymous with Philadelphia’s Love Park through his unmistakable 360 flips and standout part in Photosynthesis.'
  },
  {
    id: 'tq-10',
    decade: '2000s',
    difficulty: 'Rookie',
    question: 'Which Tony Hawk’s Pro Skater installment introduced the "revert", enabling vert-to-manual infinite combos?',
    options: ['THPS 1 (1999)', 'THPS 2 (2000)', 'THPS 3 (2001)', 'THUG (2003)'],
    correctIndex: 2,
    explanation: 'THPS 2 introduced the manual, while THPS 3 (2001) introduced the revert, allowing players to connect vert ramps directly into flatground lines.'
  },
  {
    id: 'tq-11',
    decade: '2000s',
    difficulty: 'Pro',
    question: 'Which two technical street legends co-founded Almost Skateboards in 2003?',
    options: [
      'Eric Koston & Guy Mariano',
      'Rodney Mullen & Daewon Song',
      'Andrew Reynolds & Jamie Thomas',
      'Mike Carroll & Rick Howard'
    ],
    correctIndex: 1,
    explanation: 'Rodney Mullen and Daewon Song teamed up in 2003 to launch Almost Skateboards, later releasing Almost: Round Three and Cheese and Crackers.'
  },
  {
    id: 'tq-12',
    decade: '2000s',
    difficulty: 'Rookie',
    question: 'Which skater pioneered the Mega Ramp and jumped over the Great Wall of China in 2005?',
    options: ['Bob Burnquist', 'Bucky Lasek', 'Danny Way', 'Rune Glifberg'],
    correctIndex: 2,
    explanation: 'Danny Way conceived and engineered the Mega Ramp, launching over a 61-foot gap across the Great Wall of China in July 2005.'
  },
  {
    id: 'tq-13',
    decade: '2000s',
    difficulty: 'Pro',
    question: 'Which 2007 footwear brand film opened with an explosive pyrotechnic slow-motion intro directed by Spike Jonze and Ty Evans?',
    options: ['Flip Sorry', 'Lakai Fully Flared', 'Emerica Stay Gold', 'Girl Yeah Right!'],
    correctIndex: 1,
    explanation: 'Lakai’s Fully Flared (2007) opened with skaters riding past timed slow-motion explosions and featured unforgettable parts from Guy Mariano and Marc Johnson.'
  },
  {
    id: 'tq-14',
    decade: '2010s',
    difficulty: 'Legend',
    question: 'Which skater won Thrasher Skater of the Year in 2015 after closing out Vans’ first full-length video "Propeller"?',
    options: ['Ishod Wair', 'Anthony Van Engelen', 'Kyle Walker', 'Jamie Foy'],
    correctIndex: 1,
    explanation: 'Anthony Van Engelen (AVE) earned 2015 Skater of the Year with a relentless, high-speed closing part in Greg Hunt’s Vans Propeller.'
  },
  {
    id: 'tq-15',
    decade: '2020s',
    difficulty: 'Rookie',
    question: 'Who won the first-ever Olympic gold medal in men’s street skateboarding at Tokyo 2020 (held in 2021)?',
    options: ['Nyjah Huston', 'Jagger Eaton', 'Yuto Horigome', 'Kelvin Hoefler'],
    correctIndex: 2,
    explanation: 'Japanese street technician Yuto Horigome won the inaugural men’s street Olympic gold medal in his home city of Tokyo (and defended it in Paris 2024).'
  },
  {
    id: 'tq-16',
    decade: '2020s',
    difficulty: 'Pro',
    question: 'Which Brazilian street prodigy, nicknamed "Fadinha", became a teenage Olympic medalist at Tokyo 2020?',
    options: ['Leticia Bufoni', 'Rayssa Leal', 'Sky Brown', 'Lizzie Armanto'],
    correctIndex: 1,
    explanation: 'Rayssa Leal earned silver at age 13 in Tokyo’s inaugural Olympic women’s street final, building on viral fame from her childhood fairy-costume heelflip clip.'
  }
];
