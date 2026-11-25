import { SKATER_IMAGE_OVERRIDES } from './skater-image-overrides';

export interface Skater {
  id: string;
  name: string;
  era: string;
  style: string;
  notableVideos: string[];
  description: string;
  image?: string;
}

export interface Brand {
  id: string;
  name: string;
  founded: string;
  founder: string;
  category: 'Decks' | 'Hardware' | 'Media' | 'Footwear';
  description: string;
}

export interface Video {
  id: string;
  title: string;
  year: string;
  brand: string;
  director: string;
  description: string;
  skaters: string[];
  link: string;
}

export interface Game {
  id: string;
  title: string;
  year: string;
  platform: string;
  description: string;
  logo?: string;
}

export const SKATERS: Skater[] = [
  {
    id: "1",
    name: "Tony Hawk",
    era: "80s-Present",
    style: "Vert",
    notableVideos: ["The End", "Search for Animal Chin"],
    description: "The most famous skateboarder of all time, pioneer of modern vert skating and the first to land a 900."
  },
  {
    id: "2",
    name: "Rodney Mullen",
    era: "80s-Present",
    style: "Freestyle/Street",
    notableVideos: ["Questionable", "Virtual Reality"],
    description: "The godfather of modern street skating, inventor of the flatground ollie, kickflip, heelflip, and countless other tricks."
  },
  {
    id: "3",
    name: "Mark Gonzales",
    era: "80s-Present",
    style: "Street",
    notableVideos: ["Video Days"],
    description: "Known as 'The Gonz', he is widely considered the most influential street skater in history."
  },
  {
    id: "4",
    name: "Eric Koston",
    era: "90s-Present",
    style: "Street",
    notableVideos: ["Mouse", "Yeah Right!"],
    description: "A technical master who dominated the 90s and 2000s street scene with effortless style."
  },
  {
    id: "5",
    name: "Andrew Reynolds",
    era: "90s-Present",
    style: "Street",
    notableVideos: ["The End", "Stay Gold"],
    description: "The 'Boss', known for his massive frontside flips and leading Baker Skateboards."
  },
  {
    id: "6",
    name: "Elissa Steamer",
    era: "90s-Present",
    style: "Street",
    notableVideos: ["Welcome to Hell"],
    description: "A pioneer for women in professional skateboarding, known for her raw street style."
  },
  {
    id: "7",
    name: "Danny Way",
    era: "80s-Present",
    style: "Vert/Mega Ramp",
    notableVideos: ["The DC Video"],
    description: "Known for extreme stunts, including jumping the Great Wall of China and pioneering the Mega Ramp."
  },
  {
    id: "8",
    name: "Nyjah Huston",
    era: "2000s-Present",
    style: "Street/Contest",
    notableVideos: ["Rise & Shine", "Til Death"],
    description: "The most successful contest skater in history, known for technical rail tricks and consistency."
  },
  {
    id: "9",
    name: "Jamie Thomas",
    era: "90s-Present",
    style: "Street",
    notableVideos: ["Welcome to Hell", "Misled Youth"],
    description: "Known as 'The Chief', he pioneered massive gaps and rails, founding Zero Skateboards."
  },
  {
    id: "10",
    name: "Guy Mariano",
    era: "90s-Present",
    style: "Street",
    notableVideos: ["Video Days", "Mouse", "Fully Flared"],
    description: "A technical prodigy who has had multiple 'comebacks' and remains one of the most respected skaters in history."
  },
  {
    id: "11",
    name: "Steve Caballero",
    era: "80s-Present",
    style: "Vert",
    notableVideos: ["Search for Animal Chin"],
    description: "Inventor of the Caballerial (fakie 360 ollie) and a key member of the original Bones Brigade."
  },
  {
    id: "12",
    name: "Bob Burnquist",
    era: "90s-Present",
    style: "Vert/Mega Ramp",
    notableVideos: ["The End"],
    description: "A pioneer of switch vert skating and the Mega Ramp, known for his creativity and longevity."
  },
  {
    id: "13",
    name: "Chad Muska",
    era: "90s-2000s",
    style: "Street",
    notableVideos: ["Fulfill the Dream", "Welcome to Hell"],
    description: "The ultimate showman of the 90s, known for his boombox, massive rails, and Ghetto Child style."
  },
  {
    id: "14",
    name: "Kareem Campbell",
    era: "90s-2000s",
    style: "Street",
    notableVideos: ["Trilogy", "World Industries videos"],
    description: "The king of the Ghetto Bird, he brought a unique flair and hip-hop influence to street skating."
  },
  {
    id: "15",
    name: "Geoff Rowley",
    era: "90s-Present",
    style: "Street",
    notableVideos: ["Sorry", "Really Sorry"],
    description: "Known for his raw, high-speed approach to massive gaps and rails, and for bringing the 'Rowley XL2' to the world."
  },
  {
    id: "16",
    name: "Tom Penny",
    era: "90s-Present",
    style: "Street",
    notableVideos: ["The Storm", "Sorry"],
    description: "Widely considered one of the most naturally gifted skaters ever, known for his effortless and relaxed style."
  },
  {
    id: "17",
    name: "Bucky Lasek",
    era: "80s-Present",
    style: "Vert",
    notableVideos: ["The End"],
    description: "A technical vert master and X-Games legend, known for his consistency and complex flip-to-grab tricks."
  },
  { id: "18", name: "Daewon Song", era: "90s-Present", style: "Technical Street", notableVideos: ["Cheese and Crackers", "Almost: Round Three"], description: "The master of technical manual and transition combinations, known for his incredible board control." },
  { id: "19", name: "Chris Joslin", era: "2010s-Present", style: "Street", notableVideos: ["No Hope", "Ode to Victor"], description: "Known for his massive pop and ability to skate the biggest gaps in the world with ease." },
  { id: "20", name: "Luan Oliveira", era: "2010s-Present", style: "Street", notableVideos: ["Strike and Destroy", "One Part"], description: "Brazilian powerhouse known for his incredible speed, massive pop, and technical precision." },
  { id: "21", name: "Shane O'Neill", era: "2010s-Present", style: "Technical Street", notableVideos: ["Shane Goes", "The Berrics"], description: "Often called 'The Robot' for his flawless technical execution and switch mastery." },
  { id: "22", name: "Ishod Wair", era: "2010s-Present", style: "All-Terrain", notableVideos: ["Wair Everywhere", "Be Free"], description: "SOTY 2013, known for his natural ability to skate anything from bowls to big rails with effortless style." },
  { id: "23", name: "Tyshawn Jones", era: "2010s-Present", style: "Street", notableVideos: ["Blessed", "Play"], description: "Two-time SOTY, known for his massive pop, New York street style, and jumping over cars." },
  { id: "24", name: "Mark Suciu", era: "2010s-Present", style: "Technical Street", notableVideos: ["Verso", "Blue Dog"], description: "SOTY 2021, known for his academic and highly technical approach to street skating, often linking complex lines." },
  { id: "25", name: "Leo Romero", era: "2000s-Present", style: "Street", notableVideos: ["Stay Gold", "That's Life"], description: "SOTY 2010, known for his raw speed, massive rails, and high-impact street skating." },
  { id: "26", name: "Grant Taylor", era: "2010s-Present", style: "Transition/Street", notableVideos: ["Debacle", "The SB Chronicles"], description: "SOTY 2011, known for his incredible speed, transition skills, and raw power." },
  { id: "27", name: "David Gonzalez", era: "2010s-Present", style: "Street", notableVideos: ["Possessed to Skate", "Life & Times"], description: "SOTY 2012, known for his high-impact, heavy metal street style and massive handrails." },
  { id: "28", name: "Wes Kremer", era: "2010s-Present", style: "Street", notableVideos: ["Skateboarding Is Good", "Crusty By Nature"], description: "SOTY 2014, known for his relaxed style, technical ledge tricks, and humble attitude." },
  { id: "29", name: "Anthony Van Engelen", era: "90s-Present", style: "Street", notableVideos: ["Propeller", "Mind Field"], description: "SOTY 2015, known for his powerful, aggressive, and high-speed street skating." },
  { id: "30", name: "Kyle Walker", era: "2010s-Present", style: "Street", notableVideos: ["No Other Way", "Be Free"], description: "SOTY 2016, known for his massive rails and technical skill on high-impact spots." },
  { id: "31", name: "Jamie Foy", era: "2010s-Present", style: "Street", notableVideos: ["The Deathwish Video", "Flat Earth"], description: "SOTY 2017, known for his incredible rail skating, 'Big Boy' power, and technical precision." },
  { id: "32", name: "Milton Martinez", era: "2010s-Present", style: "Street", notableVideos: ["Demolicion", "¡Hola!"], description: "SOTY 2019, known for his high-speed, death-defying street skating and massive gaps." },
  { id: "33", name: "Mason Silva", era: "2010s-Present", style: "Street", notableVideos: ["Mason", "HUF 001"], description: "SOTY 2020, known for his powerful, versatile, and high-speed street skating." },
  { id: "34", name: "Ray Barbee", era: "80s-Present", style: "Street", notableVideos: ["Public Domain", "Ban This"], description: "A pioneer of no-comply tricks and smooth, creative street style." },
  { id: "35", name: "Natas Kaupas", era: "80s-Present", style: "Street", notableVideos: ["Streets on Fire", "Wheels of Fire"], description: "One of the first true street skaters, inventor of the Natas Spin and pioneer of wallrides." },
  { id: "36", name: "Jason Lee", era: "90s", style: "Street", notableVideos: ["Video Days", "A Soldier's Story"], description: "Known for his technical street skating and 360 flips before becoming a famous actor." },
  { id: "37", name: "Heath Kirchart", era: "90s-2000s", style: "Street", notableVideos: ["Sight Unseen", "Mind Field"], description: "Known for his mysterious persona and massive, technical street tricks on the biggest spots." },
  { id: "38", name: "Arto Saari", era: "2000s-Present", style: "Street", notableVideos: ["Sorry", "Really Sorry"], description: "SOTY 2001, known for his high-impact street skating, massive rails, and later his photography." },
  { id: "39", name: "Mike Vallely", era: "80s-Present", style: "Street/Vert", notableVideos: ["Public Domain", "Speed Freaks"], description: "Known for his raw power, hand-plants, and unique street style that blended punk rock energy with technical skill." },
  { id: "40", name: "Silas Baxter-Neal", era: "2000s-Present", style: "Street", notableVideos: ["Mind Field", "The Adidas Video"], description: "SOTY 2008, known for his versatile, powerful, and creative street skating." },
  { id: "41", name: "Chris Cole", era: "2000s-Present", style: "Street", notableVideos: ["Ride the Sky", "In Bloom"], description: "Two-time SOTY, known for his technical consistency, massive tricks, and dominance in contests." },
  { id: "42", name: "Paul Rodriguez", era: "2000s-Present", style: "Technical Street", notableVideos: ["Forecast", "Yeah Right!"], description: "Known as 'P-Rod', a technical street legend, multi-time X-Games gold medalist, and founder of Primitive." },
  { id: "43", name: "Ryan Sheckler", era: "2000s-Present", style: "Street", notableVideos: ["Almost: Round Three", "Lifer"], description: "A child prodigy who became a global icon, known for his technical skill and massive gaps." },
  { id: "44", name: "Lizzie Armanto", era: "2010s-Present", style: "Transition", notableVideos: ["Lizzie", "Birdhouse videos"], description: "A pioneer for women in transition skating, known for her style and being the first woman to complete the loop." },
  { id: "45", name: "Sky Brown", era: "2020s-Present", style: "Park", notableVideos: ["Sky's the Limit"], description: "Olympic medalist and young phenomenon in park skating, inspiring a new generation." },
  { id: "46", name: "Yuto Horigome", era: "2010s-Present", style: "Street", notableVideos: ["The 4th Quarter", "April Skateboards"], description: "First-ever Olympic gold medalist in street skateboarding, known for his technical ledge mastery." },
  { id: "47", name: "Rayssa Leal", era: "2020s-Present", style: "Street", notableVideos: ["Rayssa", "Nike SB"], description: "Brazilian 'Fadinha' who became an Olympic medalist and street icon at a young age with incredible technical skill." },
  { id: "48", name: "Leticia Bufoni", era: "2010s-Present", style: "Street", notableVideos: ["Leticia", "Plan B videos"], description: "A dominant force in women's street skating, multi-time X-Games gold medalist, and global ambassador." },
  { id: "49", name: "Bam Margera", era: "90s-2000s", style: "Street", notableVideos: ["Jump Off a Building", "CKY videos"], description: "Known for his technical street skating and massive media presence through Jackass and Viva La Bam." },
  { id: "50", name: "Rune Glifberg", era: "90s-Present", style: "Vert", notableVideos: ["The End", "Flip Sorry"], description: "Danish vert legend known for his smooth style, massive air, and longevity in the game." },
  { id: "51", name: "Felipe Gustavo", era: "2010s-Present", style: "Technical Street", notableVideos: ["Felipe", "Plan B videos"], description: "Brazilian technical master known for his incredible ledge tricks and effortless style." },
  { id: "52", name: "Tiago Lemos", era: "2010s-Present", style: "Street", notableVideos: ["Tiago", "Primitive videos"], description: "Known for his massive pop, powerful street skating, and technical switch mastery." },
  { id: "53", name: "Carlos Ribeiro", era: "2010s-Present", style: "Technical Street", notableVideos: ["Carlos", "Primitive videos"], description: "Technical street skater with a smooth and effortless style, known for his ledge combinations." },
  { id: "54", name: "Miles Silvas", era: "2010s-Present", style: "Street", notableVideos: ["One-Stop", "Primitive videos"], description: "Known for his incredible style, technical consistency, and powerful street skating." },
  { id: "55", name: "Rodrigo TX", era: "90s-Present", style: "Street", notableVideos: ["Menikmati", "Fully Flared"], description: "Brazilian legend known for his technical skill, style, and influence on the global scene." },
  { id: "56", name: "Lucas Puig", era: "2000s-Present", style: "Street", notableVideos: ["Fully Flared", "Lakai videos"], description: "French technical master known for his unique style, ledge tricks, and founding Hélas." },
  { id: "57", name: "JB Gillet", era: "90s-Present", style: "Street", notableVideos: ["First Broadcast", "Lakai videos"], description: "French legend known for his technical street skating and influence on the European scene." },
  { id: "58", name: "Bastien Salabanzi", era: "2000s-Present", style: "Street", notableVideos: ["Sorry", "Really Sorry"], description: "French powerhouse known for his massive pop, technical skill, and high-energy style." },
  { id: "59", name: "Ali Boulala", era: "90s-2000s", style: "Street", notableVideos: ["Sorry", "Really Sorry"], description: "Known for his eccentric style, creative approach, and legendary attempt at the Lyon 25." },
  { id: "60", name: "Dustin Dollin", era: "90s-Present", style: "Street", notableVideos: ["Baker 2G", "Baker 3"], description: "Known for his raw, aggressive street skating, massive rails, and 'Piss Drunx' attitude." },
  { id: "61", name: "Bryan Herman", era: "2000s-Present", style: "Street", notableVideos: ["Baker 3", "Baker Has a Deathwish"], description: "Known for his incredible flick, technical street tricks, and effortless style." },
  { id: "62", name: "Terry Kennedy", era: "2000s-Present", style: "Street", notableVideos: ["Baker 3", "Baker Has a Deathwish"], description: "Known for his personality, technical street skating, and influence on the Baker team." },
  { id: "63", name: "Theotis Beasley", era: "2010s-Present", style: "Street", notableVideos: ["Not Another Transworld Video", "Stay Gold"], description: "Known for his positive attitude, technical street skill, and smooth style." },
  { id: "64", name: "Justin Figueroa", era: "2010s-Present", style: "Street", notableVideos: ["Stay Gold", "The Deathwish Video"], description: "Known as 'Figgy', a SOTY winner known for his raw street style and massive handrails." },
  { id: "65", name: "Collin Provost", era: "2010s-Present", style: "All-Terrain", notableVideos: ["Stay Gold", "Made: Chapter One"], description: "Known for his high-speed, versatile skating and ability to skate anything." },
  { id: "66", name: "Brandon Westgate", era: "2000s-Present", style: "Street", notableVideos: ["Stay Gold", "Made: Chapter One"], description: "Known for his incredible speed, massive pop, and powerful street skating." },
  { id: "67", name: "Jerry Hsu", era: "90s-Present", style: "Street", notableVideos: ["Bag of Suck", "Stay Gold"], description: "Known for his technical skill, creative approach, and influential video parts." },
  { id: "68", name: "Caswell Berry", era: "2000s-Present", style: "Street", notableVideos: ["Bag of Suck", "Tilt Mode videos"], description: "Known for his technical and creative street skating with a unique flair." },
  { id: "69", name: "Louie Barletta", era: "90s-Present", style: "Street", notableVideos: ["Bag of Suck", "Tilt Mode videos"], description: "Known for his fun, creative, and often eccentric approach to skateboarding." },
  { id: "70", name: "Dylan Rieder", era: "2000s-2010s", style: "Street", notableVideos: ["Mind Field", "Dylan."], description: "Known for his incredible style, technical skill, and high-fashion influence on skating." },
  { id: "71", name: "Austyn Gillette", era: "2010s-Present", style: "Street", notableVideos: ["Austyn Unlimited", "Radiant Child"], description: "Known for his high-speed, powerful street skating and effortless style." },
  { id: "72", name: "Jake Johnson", era: "2000s-Present", style: "Street", notableVideos: ["Mind Field", "The Static Video"], description: "Known for his creative and powerful street skating, often using unique spots." },
  { id: "73", name: "Mike Carroll", era: "90s-Present", style: "Street", notableVideos: ["Questionable", "Mouse"], description: "A technical street legend, co-founder of Girl Skateboards, and SOTY 1994." },
  { id: "74", name: "Rick Howard", era: "90s-Present", style: "Street", notableVideos: ["Virtual Reality", "Mouse"], description: "Co-founder of Girl Skateboards, technical street pioneer, and inventor of the Rick Flip." },
  { id: "75", name: "Sean Sheffey", era: "90s-Present", style: "Street", notableVideos: ["A Soldier's Story", "Questionable"], description: "Known for his massive pop, powerful street style, and high-impact tricks." },
  { id: "76", name: "Rick McCrank", era: "90s-Present", style: "Street", notableVideos: ["Menikmati", "Yeah Right!"], description: "Known for his technical skill, creative approach, and smooth style." },
  { id: "77", name: "Mark Appleyard", era: "2000s-Present", style: "Street", notableVideos: ["Sorry", "Really Sorry"], description: "SOTY 2003, known for his effortless style and technical street mastery." },
  { id: "78", name: "Ronnie Creager", era: "90s-Present", style: "Technical Street", notableVideos: ["Trilogy", "Blind What If?"], description: "Known for his incredible technical skill, manual mastery, and smooth style." },
  { id: "79", name: "Shiloh Greathouse", era: "90s-Present", style: "Street", notableVideos: ["Trilogy", "First Broadcast"], description: "Known for his raw and technical street style, particularly in the 90s." },
  { id: "80", name: "Gino Iannucci", era: "90s-Present", style: "Street", notableVideos: ["Trilogy", "Yeah Right!"], description: "Known for his incredible style, technical skill, and influential approach to street skating." },
  { id: "81", name: "Jason Dill", era: "90s-Present", style: "Street", notableVideos: ["Photosynthesis", "Mind Field"], description: "Known for his unique style, creative approach, and founding Fucking Awesome." },
  { id: "82", name: "Anthony Pappalardo", era: "2000s-Present", style: "Street", notableVideos: ["Photosynthesis", "Fully Flared"], description: "Known for his technical and creative street skating, particularly his ledge mastery." },
  { id: "83", name: "Rob Dyrdek", era: "90s-2000s", style: "Street", notableVideos: ["The DC Video", "Memory Screen"], description: "Known for his technical skating, Love Park history, and later his media empire." },
  { id: "84", name: "Josh Kalis", era: "90s-Present", style: "Street", notableVideos: ["The DC Video", "Photosynthesis"], description: "The king of Love Park, known for his technical street mastery and iconic 360 flips." },
  { id: "85", name: "Stevie Williams", era: "90s-Present", style: "Street", notableVideos: ["The DC Video", "Trilogy"], description: "Founder of DGK, known for his technical street pioneering and Ghetto Bird mastery." },
  { id: "86", name: "Gilbert Crockett", era: "2010s-Present", style: "Street", notableVideos: ["Propeller", "Gospel"], description: "Known for his powerful and technical street skating with a unique, classic style." },
  { id: "87", name: "Colin McKay", era: "80s-Present", style: "Vert/Street", notableVideos: ["The DC Video", "Questionable"], description: "A versatile skater known for his technical vert skill and street technicality." },
  { id: "88", name: "P.J. Ladd", era: "2000s-Present", style: "Technical Street", notableVideos: ["Wonderful Horrible Life", "Fully Flared"], description: "Known for his incredible technical consistency, ledge mastery, and effortless skill." },
  { id: "89", name: "Ryan Gallant", era: "2000s-Present", style: "Street", notableVideos: ["First Love", "Plan B videos"], description: "Known for his technical street skating, smooth style, and ledge precision." },
  { id: "90", name: "Pat Duffy", era: "90s-Present", style: "Street", notableVideos: ["Questionable", "Virtual Reality"], description: "A pioneer of technical rail skating, known for his high-impact street tricks." },
  { id: "91", name: "Kris Markovich", era: "90s-Present", style: "Street", notableVideos: ["The Color of Blind", "Sight Unseen"], description: "Known for his high-speed, aggressive street skating and massive gaps." },
  { id: "92", name: "Salman Agah", era: "90s-Present", style: "Street", notableVideos: ["The Real Video", "Non Fiction"], description: "SOTY 1993, known for his powerful switch street skating and big pop." },
  { id: "93", name: "John Cardiel", era: "90s-Present", style: "All-Terrain", notableVideos: ["Sight Unseen", "Cash Money Vagrant"], description: "SOTY 1992, known for his incredible speed, energy, and ability to skate anything." },
  { id: "94", name: "Tony Trujillo", era: "2000s-Present", style: "All-Terrain", notableVideos: ["In Bloom", "Propeller"], description: "SOTY 2002, known for his raw, aggressive skating and punk rock energy." },
  { id: "95", name: "Leo Baker", era: "2010s-Present", style: "Street", notableVideos: ["Leo Baker", "Nike SB videos"], description: "A prominent figure in street skating known for their technical skill and advocacy." },
  { id: "96", name: "Alexis Sablone", era: "2000s-Present", style: "Street", notableVideos: ["PJ Ladd's Wonderful Horrible Life", "Nike SB videos"], description: "Olympic skater, architect, and technical street legend with incredible ledge skill." },
  { id: "97", name: "Lacey Baker", era: "2010s-Present", style: "Street", notableVideos: ["Lacey", "Nike SB videos"], description: "Known for their incredible technical street skill and smooth style." },
  { id: "98", name: "Vanessa Torres", era: "2000s-Present", style: "Street", notableVideos: ["Getting Nowhere Faster", "Meow Skateboards"], description: "A pioneer for women in professional street skating with a raw and technical style." },
  { id: "99", name: "Samarria Brevard", era: "2010s-Present", style: "Street", notableVideos: ["Samarria", "Enjoi videos"], description: "Known for her powerful street skating, technical skill, and massive pop." },
  { id: "100", name: "Jenn Soto", era: "2010s-Present", style: "Street", notableVideos: ["Jenn", "Primitive videos"], description: "Technical street skater known for her consistency, style, and ledge mastery." },
  { id: "101", name: "Corey Duffel", era: "2000s-Present", style: "Street", notableVideos: ["That's Life", "Cat's Paw"], description: "Known for his high-speed, punk rock approach to massive gaps and rails." },
  { id: "102", name: "Marc Johnson", era: "90s-Present", style: "Street", notableVideos: ["Fully Flared", "Yeah Right!"], description: "SOTY 2007, a technical genius known for his deep bag of tricks and influential video parts." },
  { id: "103", name: "Chris Haslam", era: "2000s-Present", style: "Technical Street", notableVideos: ["Cheese and Crackers", "Almost: Round Three"], description: "Known for his incredibly creative and technical approach to transition and street skating." },
  { id: "104", name: "Greg Lutzka", era: "2000s-Present", style: "Street/Contest", notableVideos: ["Almost: Round Three", "United by Fate"], description: "Known for his technical consistency and dominance in major contests like the Dew Tour." },
  { id: "105", name: "Ryan Decenzo", era: "2010s-Present", style: "Street", notableVideos: ["Darkstar videos", "True Blue"], description: "Known for his massive pop and ability to skate the biggest stairs and rails in the world." },
  { id: "106", name: "Torey Pudwill", era: "2010s-Present", style: "Technical Street", notableVideos: ["Hallelujah", "Big Bang"], description: "Known for his incredible ledge tricks, massive pop, and founding Thank You Skateboards." },
  { id: "107", name: "Chaz Ortiz", era: "2010s-Present", style: "Street", notableVideos: ["Zoo York videos", "The Chaz Ortiz Video"], description: "Known for his technical consistency and smooth style on all types of street terrain." },
  { id: "108", name: "Sean Malto", era: "2010s-Present", style: "Street", notableVideos: ["Pretty Sweet", "And Now"], description: "Known for his incredible style, technical precision, and winning the first Street League Championship." },
  { id: "109", name: "Curren Caples", era: "2010s-Present", style: "All-Terrain", notableVideos: ["Propeller", "Flip videos"], description: "Known for his smooth style and ability to skate both transition and street with equal skill." },
  { id: "110", name: "Louie Lopez", era: "2010s-Present", style: "Street", notableVideos: ["Lazer", "Honor Roll"], description: "Known for his effortless style, technical precision, and being one of the most consistent skaters today." },
  { id: "111", name: "Elijah Berle", era: "2010s-Present", style: "Street", notableVideos: ["Propeller", "Alright, OK"], description: "Known for his raw, high-speed street skating and powerful approach to all spots." },
  { id: "112", name: "Raven Tershy", era: "2010s-Present", style: "Transition", notableVideos: ["Pretty Sweet", "Chocolate videos"], description: "Known for his incredible speed and power in bowls and on transition." },
  { id: "113", name: "Cory Kennedy", era: "2010s-Present", style: "Street", notableVideos: ["Pretty Sweet", "Beware of Sasquatch"], description: "Known for his incredibly creative and technical approach to street skating, often with a fun twist." },
  { id: "114", name: "Franky Villani", era: "2010s-Present", style: "Street", notableVideos: ["One Part", "Dickies videos"], description: "Known for his unique, creative, and often eccentric approach to street skating." },
  { id: "115", name: "Sora Shirai", era: "2020s-Present", style: "Street", notableVideos: ["Sora", "Blind videos"], description: "Japanese technical master known for his incredible ledge tricks and switch mastery." },
  { id: "116", name: "Kelvin Hoefler", era: "2010s-Present", style: "Street/Contest", notableVideos: ["Kelvin", "Powell Peralta videos"], description: "Olympic medalist known for his technical consistency and dominance in major contests." },
  { id: "117", name: "Jagger Eaton", era: "2010s-Present", style: "All-Terrain", notableVideos: ["Jagger", "Plan B videos"], description: "Olympic medalist known for his versatility, skating both street and park at the highest level." },
  { id: "118", name: "Zion Wright", era: "2010s-Present", style: "All-Terrain", notableVideos: ["Zion", "Real videos"], description: "Known for his incredible power, versatility, and ability to skate anything from big rails to bowls." },
  { id: "119", name: "Kader Sylla", era: "2020s-Present", style: "Street", notableVideos: ["Blessed", "Baker 4"], description: "Known for his raw talent, incredible style, and rapid rise to the top of the street scene." },
  { id: "120", name: "Na-kel Smith", era: "2010s-Present", style: "Street", notableVideos: ["Away Days", "Blessed"], description: "Known for his massive pop, unique style, and influence on both skating and fashion." }
];

export const SKATER_IMAGES: Record<string, string> = Object.fromEntries(
  SKATERS.map((skater) => [skater.id, SKATER_IMAGE_OVERRIDES[skater.id] || `/images/skaters/${skater.id}.svg`])
);

const SIGNATURE_TRICKS_BY_NAME: Record<string, string> = {
  "Tony Hawk": "900",
  "Rodney Mullen": "Impossible",
  "Mark Gonzales": "Wallride Line",
  "Eric Koston": "Backside Tailslide",
  "Andrew Reynolds": "Frontside Flip",
  "Elissa Steamer": "Frontside Boardslide",
  "Danny Way": "Mega Ramp Air",
  "Nyjah Huston": "Nollie Heel Noseblunt",
  "Jamie Thomas": "Leap of Faith",
  "Guy Mariano": "Switch Flip",
  "Steve Caballero": "Caballerial",
  "Bob Burnquist": "Switch McTwist",
  "Chad Muska": "Muska Flip",
  "Kareem Campbell": "Ghetto Bird",
  "Geoff Rowley": "High-Speed Front Crook",
  "Tom Penny": "Switch Frontside Flip",
  "Bucky Lasek": "Invert Variation",
  "Daewon Song": "Manual Combo",
  "Chris Joslin": "Big Rail Flip In",
  "Luan Oliveira": "Pop-High Tre Flip",
  "Shane O'Neill": "Switch Laser",
  "Ishod Wair": "Power Alley-Oop",
  "Tyshawn Jones": "Huge Ollie Transfer",
  "Mark Suciu": "Long Technical Line",
  "Leo Romero": "Fast Front Board",
  "Grant Taylor": "Speed Bowl Blast",
  "David Gonzalez": "Hammer Rail Stomp",
  "Anthony Van Engelen": "Gap to Frontside Grind",
  "Kyle Walker": "Heavy Front Crook",
  "Jamie Foy": "Kingpin Grind",
  "Mason Silva": "High-Speed Gap",
  "Natas Kaupas": "Natas Spin",
  "Mike Vallely": "Boneless Drop In",
  "Chris Cole": "Switch Tre Down Set",
  "Paul Rodriguez": "Nollie Heel",
  "Ryan Sheckler": "Bigspin Flip",
  "Lizzie Armanto": "Vert Air",
  "Yuto Horigome": "Nosegrind Nollie Flip Out",
  "Rayssa Leal": "Technical Flip Combo",
  "Rune Glifberg": "Vert Indy Blast",
  "Tiago Lemos": "Powerful Switch Heelflip",
  "JB Gillet": "Euro Ledge Combo",
  "Arto Saari": "Frontside 50-50 Charge",
  "Dylan Rieder": "Style Frontside Flip",
  "Mike Carroll": "Clean Tre Flip",
  "Rick Howard": "Rick Flip",
  "Jason Dill": "Creative Street Line",
  "Rob Dyrdek": "Technical Flatground Combo",
  "Josh Kalis": "Love Park Tre Flip",
  "Stevie Williams": "Ghetto Bird Variation",
  "P.J. Ladd": "Flawless Switch Line",
  "Pat Duffy": "Rail Combo",
  "John Cardiel": "Full-Speed Charge",
  "Tony Trujillo": "All-Terrain Bash",
  "Alexis Sablone": "Architectural Ledge Line",
  "Corey Duffel": "Punk Gap Assault"
};

type TrickProfile = {
  stances: string[];
  primaries: string[];
  bridges: string[];
  finishes: string[];
};

const TRICK_PROFILES: Record<string, TrickProfile> = {
  vert: {
    stances: ["Fakie", "Switch", "Cab", "Alley-Oop", ""],
    primaries: ["Indy Air", "Method Air", "McTwist", "Lien Air", "Mute Air"],
    bridges: ["to", "into", "over", "with"],
    finishes: ["Transfer", "Extension", "Hip Line", "Channel Gap", "Landing"]
  },
  transition: {
    stances: ["Frontside", "Backside", "Switch", ""],
    primaries: ["Slash Grind", "Rock to Fakie", "Smith Grind", "5-0 Grind", "Boneless"],
    bridges: ["through", "into", "over", "to"],
    finishes: ["Deep End Line", "Pocket Hit", "Wall Section", "Extension", "Bowl Exit"]
  },
  freestyle: {
    stances: ["Nollie", "Fakie", "Switch", ""],
    primaries: ["Impossible", "Casper Flip", "Primo Spin", "Hospital Flip", "Underflip"],
    bridges: ["to", "into", "with", "plus"],
    finishes: ["Manual Combo", "Flatground Chain", "Pivot Finish", "Body Varial", "Revert Out"]
  },
  technical: {
    stances: ["Switch", "Nollie", "Fakie", ""],
    primaries: ["Laser Flip", "Hardflip", "Inward Heel", "Bigspin Flip", "Tre Flip"],
    bridges: ["to", "into", "over", "across"],
    finishes: ["Nose Manual", "Back Tail", "Nosegrind", "Crook Grind", "Manual Pad"]
  },
  "all-terrain": {
    stances: ["Fast", "Full-Speed", "Raw", ""],
    primaries: ["Gap Ollie", "Wallride", "Boneless", "Frontside Grind", "Pole Jam"],
    bridges: ["into", "through", "over", "to"],
    finishes: ["Rough Spot Line", "Ditch Transfer", "Bank Exit", "Rail Finish", "Stair Set"]
  },
  contest: {
    stances: ["Switch", "Nollie", "Competition", ""],
    primaries: ["Kickflip", "Heelflip", "Tre Flip", "Bigspin", "Noseblunt"],
    bridges: ["to", "into", "plus", "with"],
    finishes: ["Final Trick", "Run Ender", "Rail Section", "Hubba Finish", "Plaza Line"]
  },
  street: {
    stances: ["Switch", "Nollie", "Fakie", ""],
    primaries: ["Kickflip", "Heelflip", "Hardflip", "Tre Flip", "Frontside Flip"],
    bridges: ["to", "into", "over", "across"],
    finishes: ["Back Tail", "Front Board", "Nosegrind", "Crook Grind", "Big Rail"]
  }
};

const DEFAULT_TRICK_PROFILE: TrickProfile = {
  stances: ["Switch", "Fakie", "Nollie", ""],
  primaries: ["Kickflip", "Heelflip", "Tre Flip", "Hardflip", "Bigspin"],
  bridges: ["to", "into", "with", "over"],
  finishes: ["Combo", "Line", "Transfer", "Rail Finish", "Manual Ender"]
};

function hashString(value: string): number {
  return Array.from(value).reduce((acc, ch) => ((acc * 33) + ch.charCodeAt(0)) >>> 0, 5381);
}

function profileForStyle(style: string): TrickProfile {
  const normalized = style.toLowerCase();
  if (normalized.includes("mega ramp") || normalized.includes("vert")) {
    return TRICK_PROFILES.vert;
  }
  if (normalized.includes("transition") || normalized.includes("park")) {
    return TRICK_PROFILES.transition;
  }
  if (normalized.includes("freestyle")) {
    return TRICK_PROFILES.freestyle;
  }
  if (normalized.includes("technical")) {
    return TRICK_PROFILES.technical;
  }
  if (normalized.includes("all-terrain")) {
    return TRICK_PROFILES["all-terrain"];
  }
  if (normalized.includes("contest")) {
    return TRICK_PROFILES.contest;
  }
  if (normalized.includes("street")) {
    return TRICK_PROFILES.street;
  }
  return DEFAULT_TRICK_PROFILE;
}

function generatedTrickForSkater(skater: Skater, salt: number): string {
  const profile = profileForStyle(skater.style);
  const seed = hashString(`${skater.name}|${skater.style}|${skater.era}|${salt}`);

  const stance = profile.stances[seed % profile.stances.length];
  const primary = profile.primaries[(seed >> 3) % profile.primaries.length];
  const bridge = profile.bridges[(seed >> 6) % profile.bridges.length];
  const finish = profile.finishes[(seed >> 9) % profile.finishes.length];

  const lead = stance ? `${stance} ` : "";
  return `${lead}${primary} ${bridge} ${finish}`;
}

const GENERATED_TRICKS_BY_NAME: Record<string, string> = (() => {
  const result: Record<string, string> = {};
  const used = new Set<string>();

  for (const skater of SKATERS) {
    const explicit = SIGNATURE_TRICKS_BY_NAME[skater.name];
    if (explicit) {
      result[skater.name] = explicit;
      used.add(explicit);
      continue;
    }

    let picked = "";
    for (let salt = 0; salt < 12; salt += 1) {
      const candidate = generatedTrickForSkater(skater, salt);
      if (!used.has(candidate)) {
        picked = candidate;
        break;
      }
    }

    if (!picked) {
      picked = `${generatedTrickForSkater(skater, 99)} #${skater.id}`;
    }

    result[skater.name] = picked;
    used.add(picked);
  }

  return result;
})();

export function getSkaterTrick(skater: Skater): string {
  return GENERATED_TRICKS_BY_NAME[skater.name] || "Signature Line";
}

export const GAMES: Game[] = [
  { id: "g1", title: "Tony Hawk's Pro Skater", year: "1999", platform: "PS1, N64, DC", description: "The game that started it all, introducing the world to the arcade-style skate genre.", logo: "/images/games/tony-hawk-pro-skater-1999.jpg" },
  { id: "g2", title: "Tony Hawk's Pro Skater 2", year: "2000", platform: "PS1, N64, DC, PC", description: "Widely considered one of the greatest games of all time, introducing manuals and a legendary soundtrack.", logo: "/images/games/tony-hawk-pro-skater-2-2000.png" },
  { id: "g3", title: "Tony Hawk's Pro Skater 3", year: "2001", platform: "PS2, PS1, GC, Xbox", description: "Introduced the revert, allowing for infinite combos and changing the game forever.", logo: "/images/games/tony-hawk-pro-skater-3-2001.jpg" },
  { id: "g4", title: "Tony Hawk's Pro Skater 4", year: "2002", platform: "PS2, GC, Xbox", description: "Removed the timer and introduced a free-roaming career mode.", logo: "/images/games/tony-hawk-pro-skater-4-2002.jpg" },
  { id: "g5", title: "Tony Hawk's Underground", year: "2003", platform: "PS2, GC, Xbox", description: "Introduced a story mode and the ability to get off your board.", logo: "/images/games/tony-hawk-underground-2003.jpg" },
  { id: "g6", title: "Tony Hawk's Underground 2", year: "2004", platform: "PS2, GC, Xbox", description: "A world-tour style story mode with a heavy focus on chaos and destruction.", logo: "/images/games/tony-hawk-underground-2-2004.jpg" },
  { id: "g7", title: "Tony Hawk's American Wasteland", year: "2005", platform: "PS2, Xbox 360, GC", description: "Featured a seamless open-world Los Angeles and introduced BMX.", logo: "/images/games/tony-hawk-american-wasteland-2005.jpg" },
  { id: "g8", title: "Tony Hawk's Project 8", year: "2006", platform: "PS3, Xbox 360", description: "Focused on high-fidelity graphics and the 'Nail the Trick' system.", logo: "/images/games/tony-hawk-project-8-2006.jpg" },
  { id: "g9", title: "Tony Hawk's Pro Skater 1 + 2", year: "2020", platform: "PS4, Xbox One, PC, PS5", description: "A ground-up remake of the first two games, bringing the classic feel to the modern era.", logo: "/images/games/tony-hawk-pro-skater-1-plus-2-2020.png" },
  { id: "g10", title: "Skate", year: "2007", platform: "PS3, Xbox 360", description: "Revolutionized the genre with the 'Flickit' control system, offering a more realistic feel.", logo: "/images/games/skate-2007.png" },
  { id: "g11", title: "Skate 2", year: "2009", platform: "PS3, Xbox 360", description: "Expanded on the original with the ability to get off the board and move objects.", logo: "/images/games/skate-2-2009.jpg" },
  { id: "g12", title: "Skate 3", year: "2010", platform: "PS3, Xbox 360", description: "The definitive Skate experience, focusing on team play and community-created content.", logo: "/images/games/skate-3-2010.jpg" },
  { id: "g13", title: "Session: Skate Sim", year: "2022", platform: "PC, PS4, PS5, Xbox", description: "A hardcore simulation focusing on the true difficulty and technicality of skating.", logo: "/images/games/session-skate-sim-2022.jpg" },
  { id: "g14", title: "Skater XL", year: "2020", platform: "PC, PS4, Xbox, Switch", description: "Focused on physics-based board control and expressive style.", logo: "/images/games/skater-xl-2020.jpg" },
  { id: "g15", title: "Thrasher: Skate and Destroy", year: "1999", platform: "PS1", description: "A more realistic alternative to THPS, focused on technical street skating.", logo: "/images/games/thrasher-skate-and-destroy-1999.jpg" },
  { id: "g16", title: "Tony Hawk's Proving Ground", year: "2007", platform: "PS3, Xbox 360, Wii", description: "The last Neversoft-developed Tony Hawk game, featuring deep customization.", logo: "/images/games/tony-hawk-proving-ground-2007.jpg" }
];

export const BRANDS: Brand[] = [
  {
    id: "b1",
    name: "Powell Peralta",
    founded: "1978",
    founder: "George Powell & Stacy Peralta",
    category: "Decks",
    description: "Home of the Bones Brigade, pioneering composite deck construction, iconic Vernon Courtlandt Johnson artwork, and full-length VHS skate videos."
  },
  {
    id: "b2",
    name: "Santa Cruz",
    founded: "1973",
    founder: "Richard Novak, Doug Haut, Jay Shuirman",
    category: "Decks",
    description: "The oldest continuous skateboard company in the world, famous for Jim Phillips' Screaming Hand graphic and precision pressed maple decks."
  },
  {
    id: "b3",
    name: "Girl Skateboards",
    founded: "1993",
    founder: "Rick Howard, Mike Carroll, Megan Baltimore, Spike Jonze",
    category: "Decks",
    description: "Skater-owned powerhouse that defined 1990s and 2000s street aesthetics through technical skating and Spike Jonze's inventive cinema."
  },
  {
    id: "b4",
    name: "Baker Skateboards",
    founded: "2000",
    founder: "Andrew Reynolds",
    category: "Decks",
    description: "Known for its unfiltered, raw street ethos, the Baker 2G / Baker 3 video lineage, and one of the most recognizable stencil logos in skateboarding."
  },
  {
    id: "b5",
    name: "Zero Skateboards",
    founded: "1996",
    founder: "Jamie Thomas",
    category: "Decks",
    description: "Defined the late-90s and 2000s era of heavy gaps, big handrails, and stark black-and-white skull iconography."
  },
  {
    id: "b6",
    name: "Antihero Skateboards",
    founded: "1995",
    founder: "Julien Stranger",
    category: "Decks",
    description: "The quintessential skater's brand out of Deluxe Distribution in San Francisco, known for raw all-terrain speed and DIY punk ethos."
  },
  {
    id: "b7",
    name: "Thrasher Magazine",
    founded: "1981",
    founder: "Eric Swenson, Fausto Vitello",
    category: "Media",
    description: "San Francisco's 'Skateboarder's Bible', home of the annual Skater of the Year (SOTY) award and decades of street and transition documentation."
  },
  {
    id: "b8",
    name: "Shorty's",
    founded: "1992",
    founder: "Tony Buyalos",
    category: "Hardware",
    description: "Started with Doh-Doh bushings and Black Panthers bearings before exploding in the late 1990s with Chad Muska, Peter Smolik, and Fulfill the Dream."
  },
  {
    id: "b9",
    name: "Flip Skateboards",
    founded: "1991",
    founder: "Jeremy Fox, Ian Deacon",
    category: "Decks",
    description: "Relocated from the UK to California and reshaped early-2000s street progression with Geoff Rowley, Arto Saari, Tom Penny, and the Sorry series."
  },
  {
    id: "b10",
    name: "World Industries",
    founded: "1987",
    founder: "Steve Rocco, Rodney Mullen",
    category: "Decks",
    description: "Disrupted the 1980s industry with rider-driven marketing, modern symmetrical popsicle deck shapes, and irreverent cartoon graphics."
  },
  {
    id: "b11",
    name: "Element Skateboards",
    founded: "1992",
    founder: "Johnny Schillereff",
    category: "Decks",
    description: "Built around the Wind, Water, Fire, and Earth motif, pairing environmental imagery with a globally influential team and skate camp network."
  },
  {
    id: "b12",
    name: "Plan B Skateboards",
    founded: "1991",
    founder: "Mike Ternasky",
    category: "Decks",
    description: "The original skateboarding super-team that elevated technical street and vert filming to feature standards with Questionable and Virtual Reality."
  },
  {
    id: "b13",
    name: "Toy Machine",
    founded: "1993",
    founder: "Ed Templeton",
    category: "Decks",
    description: "Artist-led deck company driven by Ed Templeton's hand-drawn characters and a lineage of raw, high-energy teams from Welcome to Hell onward."
  },
  {
    id: "b14",
    name: "Almost Skateboards",
    founded: "2003",
    founder: "Rodney Mullen & Daewon Song",
    category: "Decks",
    description: "Co-founded by two of skateboarding's most technical innovators, experimenting with carbon-fiber Impact deck construction and playful creativity."
  },
  {
    id: "b15",
    name: "Enjoi",
    founded: "2000",
    founder: "Marc Johnson",
    category: "Decks",
    description: "Celebrated for self-aware humor, the iconic panda logo, and Bag of Suck's mix of technical precision and joyful improvisation."
  },
  {
    id: "b16",
    name: "DGK",
    founded: "2002",
    founder: "Stevie Williams",
    category: "Decks",
    description: "Dirty Ghetto Kids brought East Coast Love Park grit, hip-hop culture, and technical street heritage into an enduring rider-owned brand."
  },
  {
    id: "b17",
    name: "Primitive Skateboarding",
    founded: "2014",
    founder: "Paul Rodriguez",
    category: "Decks",
    description: "Modern technical powerhouse built around Paul Rodriguez, Tiago Lemos, Carlos Ribeiro, and Miles Silvas with crisp HD video production."
  },
  {
    id: "b18",
    name: "Independent Truck Company",
    founded: "1978",
    founder: "Richard Novak, Jay Shuirman, Fausto Vitello, Eric Swenson",
    category: "Hardware",
    description: "The industry benchmark for skateboard trucks since Stage 1, engineered for turn geometry, grind durability, and the 'Built to Grind' standard."
  },
  {
    id: "b19",
    name: "Spitfire Wheels",
    founded: "1987",
    founder: "Fausto Vitello",
    category: "Hardware",
    description: "San Francisco urethane leader behind the Bighead graphic and Formula Four compound prized for flatspot resistance and predictable slide."
  },
  {
    id: "b20",
    name: "DC Shoes",
    founded: "1994",
    founder: "Ken Block & Damon Way",
    category: "Footwear",
    description: "Pioneered technical skate footwear engineering in the 1990s and backed landmark moments from The DC Video to Danny Way's Mega Ramp."
  }
];

function youtubeArchiveSearch(query: string): string {
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
}

export const VIDEOS: Video[] = [
  {
    id: "v6",
    title: "The Search for Animal Chin",
    year: "1987",
    brand: "Powell Peralta",
    director: "Stacy Peralta",
    description: "The Bones Brigade's narrative road-trip classic culminating on the legendary double-spine Chin Ramp in the desert.",
    skaters: ["Tony Hawk", "Steve Caballero", "Lance Mountain", "Mike McGill", "Tommy Guerrero"],
    link: youtubeArchiveSearch("Powell Peralta The Search for Animal Chin 1987 skate video")
  },
  {
    id: "v1",
    title: "Video Days",
    year: "1991",
    brand: "Blind",
    director: "Spike Jonze",
    description: "Widely cited as the blueprint for modern street skate videos, pairing raw 16mm/VHS charm with Mark Gonzales, Jason Lee, and a young Guy Mariano.",
    skaters: ["Mark Gonzales", "Guy Mariano", "Jason Lee", "Rudy Johnson", "Jordan Richter"],
    link: youtubeArchiveSearch("Blind Video Days 1991 full skate video")
  },
  {
    id: "v13",
    title: "Questionable",
    year: "1992",
    brand: "Plan B",
    director: "Mike Ternasky",
    description: "Plan B's debut reset technical street expectations overnight with Pat Duffy's rail breakthroughs, Mike Carroll's switch skills, and Rodney Mullen's street pivot.",
    skaters: ["Rodney Mullen", "Mike Carroll", "Pat Duffy", "Colin McKay", "Sean Sheffey"],
    link: youtubeArchiveSearch("Plan B Questionable 1992 full skate video")
  },
  {
    id: "v14",
    title: "Virtual Reality",
    year: "1993",
    brand: "Plan B",
    director: "Mike Ternasky",
    description: "Refined Plan B's progression-first vision with Rodney Mullen's darkslide debut, Rick Howard's smooth ledge lines, and high-impact vert skating.",
    skaters: ["Rodney Mullen", "Rick Howard", "Mike Carroll", "Pat Duffy", "Colin McKay"],
    link: youtubeArchiveSearch("Plan B Virtual Reality 1993 skate video")
  },
  {
    id: "v2",
    title: "Welcome to Hell",
    year: "1996",
    brand: "Toy Machine",
    director: "Jamie Thomas",
    description: "A fierce, high-impact watershed tape that pushed big handrails forward and introduced Elissa Steamer's trailblazing street part.",
    skaters: ["Jamie Thomas", "Ed Templeton", "Elissa Steamer", "Donny Barley", "Brian Anderson"],
    link: youtubeArchiveSearch("Toy Machine Welcome to Hell 1996 full skate video")
  },
  {
    id: "v3",
    title: "Mouse",
    year: "1996",
    brand: "Girl",
    director: "Spike Jonze",
    description: "Blended surreal visual comedy with silky technical street mastery from Eric Koston, Guy Mariano, Mike Carroll, and Keenan Milton.",
    skaters: ["Eric Koston", "Guy Mariano", "Mike Carroll", "Rick Howard", "Keenan Milton"],
    link: youtubeArchiveSearch("Girl Skateboards Mouse 1996 full skate video")
  },
  {
    id: "v4",
    title: "The End",
    year: "1998",
    brand: "Birdhouse",
    director: "Jamie Mosberg",
    description: "Cinema-budget storytelling featuring Andrew Reynolds' iconic frontside flips, Tony Hawk's vert aerials, and Heath Kirchart's raw street assault.",
    skaters: ["Tony Hawk", "Andrew Reynolds", "Heath Kirchart", "Bucky Lasek", "Steve Berra"],
    link: youtubeArchiveSearch("Birdhouse The End 1998 skate video")
  },
  {
    id: "v9",
    title: "Fulfill the Dream",
    year: "1998",
    brand: "Shorty's",
    director: "Aaron Meza",
    description: "Captured late-90s hip-hop street energy at its peak with Chad Muska's iconic boombox lines and Peter Smolik's technical ledges.",
    skaters: ["Chad Muska", "Peter Smolik", "Steve Olson", "Toan Nguyen", "Sammy Baptista"],
    link: youtubeArchiveSearch("Shortys Fulfill the Dream 1998 skate video")
  },
  {
    id: "v11",
    title: "The Storm",
    year: "1999",
    brand: "Osiris",
    director: "Greg Hunt",
    description: "Turn-of-the-millennium footwear team classic featuring Jerry Hsu's breakout technical creativity and monumental West Coast spots.",
    skaters: ["Jerry Hsu", "Dave Mayhew", "Peter Smolik", "Tyrone Olson", "Tom Penny"],
    link: youtubeArchiveSearch("Osiris The Storm 1999 skate video")
  },
  {
    id: "v12",
    title: "Misled Youth",
    year: "1999",
    brand: "Zero",
    director: "Jamie Thomas",
    description: "Cemented Zero's heavy-rail reputation with Jamie Thomas's legendary Leap of Faith attempt and relentless stair-and-rail assaults.",
    skaters: ["Jamie Thomas", "Adrian Lopez", "Matt Mumford", "Chris Cole"],
    link: youtubeArchiveSearch("Zero Misled Youth 1999 full skate video")
  },
  {
    id: "v15",
    title: "Photosynthesis",
    year: "2000",
    brand: "Alien Workshop",
    director: "Joe Castrucci",
    description: "A moody East Coast visual landmark showcasing Josh Kalis at Love Park, Jason Dill's artistry, and Anthony Pappalardo's effortless lines.",
    skaters: ["Josh Kalis", "Jason Dill", "Anthony Pappalardo", "Rob Dyrdek", "Fred Gall"],
    link: youtubeArchiveSearch("Alien Workshop Photosynthesis 2000 skate video")
  },
  {
    id: "v10",
    title: "Sorry",
    year: "2002",
    brand: "Flip",
    director: "Fred Mortagne",
    description: "Narrated by Johnny Rotten, Sorry combined European precision with raw California street danger via Geoff Rowley, Arto Saari, Tom Penny, and Ali Boulala.",
    skaters: ["Geoff Rowley", "Arto Saari", "Mark Appleyard", "Tom Penny", "Ali Boulala"],
    link: youtubeArchiveSearch("Flip Sorry 2002 full skate video")
  },
  {
    id: "v8",
    title: "Yeah Right!",
    year: "2003",
    brand: "Girl",
    director: "Spike Jonze & Ty Evans",
    description: "Pioneered green-screen 'invisible board' sequences and high-speed phantom camera cinematography alongside timeless parts from Eric Koston and Paul Rodriguez.",
    skaters: ["Eric Koston", "Mike Carroll", "Rick McCrank", "Paul Rodriguez", "Marc Johnson"],
    link: youtubeArchiveSearch("Girl Skateboards Yeah Right 2003 full skate video")
  },
  {
    id: "v16",
    title: "Baker 3",
    year: "2005",
    brand: "Baker",
    director: "Beagle (Justin Eldridge)",
    description: "The pinnacle of chaotic, raw VX1000 street skating led by Andrew Reynolds' legendary closer, Dustin Dollin, Bryan Herman, and Terry Kennedy.",
    skaters: ["Andrew Reynolds", "Dustin Dollin", "Bryan Herman", "Terry Kennedy", "Jim Greco"],
    link: youtubeArchiveSearch("Baker 3 2005 full skate video")
  },
  {
    id: "v5",
    title: "Fully Flared",
    year: "2007",
    brand: "Lakai",
    director: "Ty Evans, Spike Jonze & Cory Weincheque",
    description: "Opened with an unforgettable pyrotechnic slow-motion sequence and delivered career-defining parts from Guy Mariano, Marc Johnson, and Lucas Puig.",
    skaters: ["Guy Mariano", "Marc Johnson", "Lucas Puig", "Rodrigo TX", "Eric Koston"],
    link: youtubeArchiveSearch("Lakai Fully Flared 2007 full skate video")
  },
  {
    id: "v17",
    title: "Mind Field",
    year: "2009",
    brand: "Alien Workshop",
    director: "Greg Hunt",
    description: "Super 8 film grain meets crisp HD in an atmospheric masterpiece starring Dylan Rieder, Heath Kirchart, Anthony Van Engelen, and Jake Johnson.",
    skaters: ["Dylan Rieder", "Heath Kirchart", "Anthony Van Engelen", "Jake Johnson", "Silas Baxter-Neal"],
    link: youtubeArchiveSearch("Alien Workshop Mind Field 2009 skate video")
  },
  {
    id: "v7",
    title: "Stay Gold",
    year: "2010",
    brand: "Emerica",
    director: "Jon Miner",
    description: "Pure, unadorned street skating at its zenith—Andrew Reynolds' relentless perfectionism alongside Leo Romero, Jerry Hsu, and Brandon Westgate.",
    skaters: ["Andrew Reynolds", "Leo Romero", "Jerry Hsu", "Brandon Westgate", "Collin Provost"],
    link: youtubeArchiveSearch("Emerica Stay Gold 2010 full skate video")
  },
  {
    id: "v18",
    title: "Pretty Sweet",
    year: "2012",
    brand: "Girl & Chocolate",
    director: "Ty Evans, Spike Jonze & Cory Weincheque",
    description: "High-definition multi-camera spectacle uniting Girl and Chocolate's rosters—Sean Malto, Guy Mariano, Raven Tershy, and Cory Kennedy.",
    skaters: ["Sean Malto", "Guy Mariano", "Raven Tershy", "Cory Kennedy", "Eric Koston"],
    link: youtubeArchiveSearch("Girl Chocolate Pretty Sweet 2012 skate video")
  },
  {
    id: "v19",
    title: "Propeller",
    year: "2015",
    brand: "Vans",
    director: "Greg Hunt",
    description: "Vans' first full-length skate film bridging five decades of heritage—Anthony Van Engelen's SOTY closer, Gilbert Crockett, Elijah Berle, and Tony Trujillo.",
    skaters: ["Anthony Van Engelen", "Gilbert Crockett", "Elijah Berle", "Tony Trujillo", "Curren Caples"],
    link: youtubeArchiveSearch("Vans Propeller 2015 full skate video")
  },
  {
    id: "v20",
    title: "Blessed",
    year: "2018",
    brand: "Supreme",
    director: "William Strobeck",
    description: "Kinetic New York street document propelled by Tyshawn Jones' SOTY-clinching pop, Na-kel Smith, and breakout teenager Kader Sylla.",
    skaters: ["Tyshawn Jones", "Na-kel Smith", "Kader Sylla", "Sean Pablo", "Mark Gonzales"],
    link: youtubeArchiveSearch("Supreme Blessed 2018 skate video")
  }
];

export const SOUNDTRACK = [
  { title: "Guerrilla Radio", artist: "Rage Against the Machine", url: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/a6/80/2b/a6802bb9-67a3-5390-6be0-35608dcd7716/mzaf_5804705854128662523.plus.aac.p.m4a" },
  { title: "Superman", artist: "Goldfinger", url: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview126/v4/b4/46/c9/b446c9ca-1799-ada2-c561-0e519e0aec2b/mzaf_10510572953275633962.plus.aac.p.m4a" },
  { title: "Police Truck", artist: "Dead Kennedys", url: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/6c/d5/d7/6cd5d7b6-13e2-101d-6871-df057831b93d/mzaf_16829996079246106722.plus.aac.p.m4a" },
  { title: "Here and Now", artist: "The Ernies", url: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/b1/81/5f/b1815fab-1dd1-3652-2921-53c55098afb5/mzaf_257696595648369189.plus.aac.p.m4a" },
  { title: "When Worlds Collide", artist: "Powerman 5000", url: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/e0/37/99/e03799a9-ae2e-d40f-669d-0e29f5c914fb/mzaf_15987245006032268628.plus.aac.p.m4a" },
  { title: "No Cigar", artist: "Millencolin", url: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/7f/db/aa/7fdbaa07-a18f-5ab8-ba35-06ded0d76365/mzaf_1483564857033374614.plus.aac.p.m4a" },
  { title: "May 16", artist: "Lagwagon", url: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/05/c5/3a/05c53a5d-e88e-12d5-6589-aa2520b9f0ee/mzaf_11246736407830600673.plus.aac.p.m4a" },
  { title: "96 Quite Bitter Beings", artist: "CKY", url: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/97/d6/ac/97d6ac18-3a2b-5463-8c2d-f20ea6866fda/mzaf_7688008314209681020.plus.aac.p.m4a" },
  { title: "Ace of Spades", artist: "Motörhead", url: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/c9/92/05/c992051c-dc1e-eed5-b153-3bd6d9c5d581/mzaf_12000067792525113010.plus.aac.p.m4a" },
  { title: "Not the Same", artist: "Bodyjar", url: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/63/a3/b6/63a3b6b0-dac6-7dc2-ab2f-bf3f87347819/mzaf_7148047781747572040.plus.aac.p.m4a" },
  { title: "Cyco Vision", artist: "Suicidal Tendencies", url: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/03/28/09/032809ae-2f18-edc4-e2a2-8d4d31ec969b/mzaf_3495402736403241147.plus.aac.p.m4a" },
  { title: "Jerry Was a Race Car Driver", artist: "Primus", url: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/0c/c7/df/0cc7dfce-d69a-6858-b2bf-f066a1b57043/mzaf_13759437608406492210.plus.aac.p.m4a" }
];
