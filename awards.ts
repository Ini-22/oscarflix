export type Nominee = { name: string; film: string; winner?: boolean };
export type AwardCategory = { id: string; name: string; nominees: Nominee[] };
export type AwardEdition = { year: number; categories: AwardCategory[] };

const category = (id: string, name: string, winner: string, entries: [string, string][]): AwardCategory => ({
  id, name, nominees: entries.map(([person, film]) => ({ name: person, film, winner: person === winner })),
});

export const awardEditions: AwardEdition[] = [
  { year: 2026, categories: [
    category('picture','Mejor película','One Battle after Another', [['One Battle after Another','One Battle after Another'],['Bugonia','Bugonia'],['F1','F1'],['Frankenstein','Frankenstein'],['Hamnet','Hamnet'],['Marty Supreme','Marty Supreme'],['The Secret Agent','The Secret Agent'],['Sentimental Value','Sentimental Value'],['Sinners','Sinners'],['Train Dreams','Train Dreams']]),
    category('international','Mejor película internacional','Sentimental Value', [['Sentimental Value (Noruega)','Sentimental Value'],['The Secret Agent (Brasil)','The Secret Agent'],['It Was Just an Accident (Francia)','It Was Just an Accident'],['Sirāt (España)','Sirāt'],['The Voice of Hind Rajab (Túnez)','The Voice of Hind Rajab']]),
    category('actor','Mejor actor','Michael B. Jordan', [['Michael B. Jordan','Sinners'],['Timothée Chalamet','Marty Supreme'],['Leonardo DiCaprio','One Battle after Another'],['Ethan Hawke','Blue Moon'],['Wagner Moura','The Secret Agent']]),
    category('actress','Mejor actriz','Jessie Buckley', [['Jessie Buckley','Hamnet'],['Rose Byrne',"If I Had Legs I'd Kick You"],['Kate Hudson','Song Sung Blue'],['Renate Reinsve','Sentimental Value'],['Emma Stone','Bugonia']]),
    category('supporting-actor','Mejor actor de reparto','Sean Penn', [['Sean Penn','One Battle after Another'],['Benicio Del Toro','One Battle after Another'],['Jacob Elordi','Frankenstein'],['Delroy Lindo','Sinners'],['Stellan Skarsgård','Sentimental Value']]),
    category('supporting-actress','Mejor actriz de reparto','Amy Madigan', [['Amy Madigan','Weapons'],['Elle Fanning','Sentimental Value'],['Inga Ibsdotter Lilleaas','Sentimental Value'],['Wunmi Mosaku','Sinners'],['Teyana Taylor','One Battle after Another']]),
    category('director','Mejor dirección','Paul Thomas Anderson', [['Paul Thomas Anderson','One Battle after Another'],['Chloé Zhao','Hamnet'],['Josh Safdie','Marty Supreme'],['Joachim Trier','Sentimental Value'],['Ryan Coogler','Sinners']]),
  ]},
  { year: 2025, categories: [
    category('picture','Mejor película','Anora', [['Anora','Anora'],['The Brutalist','The Brutalist'],['A Complete Unknown','A Complete Unknown'],['Conclave','Conclave'],['Dune: Part Two','Dune: Part Two'],['Emilia Pérez','Emilia Pérez'],["I'm Still Here","I'm Still Here"],['Nickel Boys','Nickel Boys'],['The Substance','The Substance'],['Wicked','Wicked']]),
    category('international','Mejor película internacional',"I'm Still Here", [["I'm Still Here (Brasil)","I'm Still Here"],['Emilia Pérez (Francia)','Emilia Pérez'],['The Girl with the Needle (Dinamarca)','The Girl with the Needle'],['The Seed of the Sacred Fig (Alemania)','The Seed of the Sacred Fig'],['Flow (Letonia)','Flow']]),
    category('actor','Mejor actor','Adrien Brody', [['Adrien Brody','The Brutalist'],['Timothée Chalamet','A Complete Unknown'],['Colman Domingo','Sing Sing'],['Ralph Fiennes','Conclave'],['Sebastian Stan','The Apprentice']]),
    category('actress','Mejor actriz','Mikey Madison', [['Mikey Madison','Anora'],['Cynthia Erivo','Wicked'],['Karla Sofía Gascón','Emilia Pérez'],['Demi Moore','The Substance'],['Fernanda Torres',"I'm Still Here"]]),
    category('supporting-actor','Mejor actor de reparto','Kieran Culkin', [['Kieran Culkin','A Real Pain'],['Yura Borisov','Anora'],['Edward Norton','A Complete Unknown'],['Guy Pearce','The Brutalist'],['Jeremy Strong','The Apprentice']]),
    category('supporting-actress','Mejor actriz de reparto','Zoe Saldaña', [['Zoe Saldaña','Emilia Pérez'],['Monica Barbaro','A Complete Unknown'],['Ariana Grande','Wicked'],['Felicity Jones','The Brutalist'],['Isabella Rossellini','Conclave']]),
    category('director','Mejor dirección','Sean Baker', [['Sean Baker','Anora'],['Brady Corbet','The Brutalist'],['James Mangold','A Complete Unknown'],['Jacques Audiard','Emilia Pérez'],['Coralie Fargeat','The Substance']]),
  ]},
  { year: 2024, categories: [
    category('picture','Mejor película','Oppenheimer', [['Oppenheimer','Oppenheimer'],['American Fiction','American Fiction'],['Anatomy of a Fall','Anatomy of a Fall'],['Barbie','Barbie'],['The Holdovers','The Holdovers'],['Killers of the Flower Moon','Killers of the Flower Moon'],['Maestro','Maestro'],['Past Lives','Past Lives'],['Poor Things','Poor Things'],['The Zone of Interest','The Zone of Interest']]),
    category('international','Mejor película internacional','The Zone of Interest', [['The Zone of Interest (Reino Unido)','The Zone of Interest'],['Io Capitano (Italia)','Io Capitano'],['Perfect Days (Japón)','Perfect Days'],['La sociedad de la nieve (España)','La sociedad de la nieve'],['The Teachers’ Lounge (Alemania)','The Teachers’ Lounge']]),
    category('actor','Mejor actor','Cillian Murphy', [['Cillian Murphy','Oppenheimer'],['Bradley Cooper','Maestro'],['Colman Domingo','Rustin'],['Paul Giamatti','The Holdovers'],['Jeffrey Wright','American Fiction']]),
    category('actress','Mejor actriz','Emma Stone', [['Emma Stone','Poor Things'],['Annette Bening','Nyad'],['Lily Gladstone','Killers of the Flower Moon'],['Sandra Hüller','Anatomy of a Fall'],['Carey Mulligan','Maestro']]),
    category('supporting-actor','Mejor actor de reparto','Robert Downey Jr.', [['Robert Downey Jr.','Oppenheimer'],['Sterling K. Brown','American Fiction'],['Robert De Niro','Killers of the Flower Moon'],['Ryan Gosling','Barbie'],['Mark Ruffalo','Poor Things']]),
    category('supporting-actress','Mejor actriz de reparto',"Da’Vine Joy Randolph", [["Da’Vine Joy Randolph",'The Holdovers'],['Emily Blunt','Oppenheimer'],['Danielle Brooks','The Color Purple'],['America Ferrera','Barbie'],['Jodie Foster','Nyad']]),
    category('director','Mejor dirección','Christopher Nolan', [['Christopher Nolan','Oppenheimer'],['Justine Triet','Anatomy of a Fall'],['Martin Scorsese','Killers of the Flower Moon'],['Yorgos Lanthimos','Poor Things'],['Jonathan Glazer','The Zone of Interest']]),
  ]},
  { year: 2023, categories: [
    category('picture','Mejor película','Everything Everywhere All at Once', [['Everything Everywhere All at Once','Everything Everywhere All at Once'],['All Quiet on the Western Front','All Quiet on the Western Front'],['Avatar: The Way of Water','Avatar: The Way of Water'],['The Banshees of Inisherin','The Banshees of Inisherin'],['Elvis','Elvis'],['The Fabelmans','The Fabelmans'],['Tár','Tár'],['Top Gun: Maverick','Top Gun: Maverick'],['Triangle of Sadness','Triangle of Sadness'],['Women Talking','Women Talking']]),
    category('international','Mejor película internacional','All Quiet on the Western Front', [['All Quiet on the Western Front (Alemania)','All Quiet on the Western Front'],['Argentina, 1985 (Argentina)','Argentina, 1985'],['Close (Bélgica)','Close'],['EO (Polonia)','EO'],['The Quiet Girl (Irlanda)','The Quiet Girl']]),
    category('actor','Mejor actor','Brendan Fraser', [['Brendan Fraser','The Whale'],['Austin Butler','Elvis'],['Colin Farrell','The Banshees of Inisherin'],['Paul Mescal','Aftersun'],['Bill Nighy','Living']]),
    category('actress','Mejor actriz','Michelle Yeoh', [['Michelle Yeoh','Everything Everywhere All at Once'],['Cate Blanchett','Tár'],['Ana de Armas','Blonde'],['Andrea Riseborough','To Leslie'],['Michelle Williams','The Fabelmans']]),
    category('supporting-actor','Mejor actor de reparto','Ke Huy Quan', [['Ke Huy Quan','Everything Everywhere All at Once'],['Brendan Gleeson','The Banshees of Inisherin'],['Brian Tyree Henry','Causeway'],['Judd Hirsch','The Fabelmans'],['Barry Keoghan','The Banshees of Inisherin']]),
    category('supporting-actress','Mejor actriz de reparto','Jamie Lee Curtis', [['Jamie Lee Curtis','Everything Everywhere All at Once'],['Angela Bassett','Black Panther: Wakanda Forever'],['Hong Chau','The Whale'],['Kerry Condon','The Banshees of Inisherin'],['Stephanie Hsu','Everything Everywhere All at Once']]),
    category('director','Mejor dirección','Daniel Kwan y Daniel Scheinert', [['Daniel Kwan y Daniel Scheinert','Everything Everywhere All at Once'],['Martin McDonagh','The Banshees of Inisherin'],['Steven Spielberg','The Fabelmans'],['Todd Field','Tár'],['Ruben Östlund','Triangle of Sadness']]),
  ]},
  { year: 2022, categories: [
    category('picture','Mejor película','CODA', [['CODA','CODA'],['Belfast','Belfast'],["Don't Look Up","Don't Look Up"],['Drive My Car','Drive My Car'],['Dune','Dune'],['King Richard','King Richard'],['Licorice Pizza','Licorice Pizza'],['Nightmare Alley','Nightmare Alley'],['The Power of the Dog','The Power of the Dog'],['West Side Story','West Side Story']]),
    category('international','Mejor película internacional','Drive My Car', [['Drive My Car (Japón)','Drive My Car'],['Flee (Dinamarca)','Flee'],['The Hand of God (Italia)','The Hand of God'],['Lunana: A Yak in the Classroom (Bután)','Lunana: A Yak in the Classroom'],['The Worst Person in the World (Noruega)','The Worst Person in the World']]),
    category('actor','Mejor actor','Will Smith', [['Will Smith','King Richard'],['Javier Bardem','Being the Ricardos'],['Benedict Cumberbatch','The Power of the Dog'],['Andrew Garfield','tick, tick...BOOM!'],['Denzel Washington','The Tragedy of Macbeth']]),
    category('actress','Mejor actriz','Jessica Chastain', [['Jessica Chastain','The Eyes of Tammy Faye'],['Olivia Colman','The Lost Daughter'],['Penélope Cruz','Parallel Mothers'],['Nicole Kidman','Being the Ricardos'],['Kristen Stewart','Spencer']]),
    category('supporting-actor','Mejor actor de reparto','Troy Kotsur', [['Troy Kotsur','CODA'],['Ciarán Hinds','Belfast'],['Jesse Plemons','The Power of the Dog'],['J.K. Simmons','Being the Ricardos'],['Kodi Smit-McPhee','The Power of the Dog']]),
    category('supporting-actress','Mejor actriz de reparto','Ariana DeBose', [['Ariana DeBose','West Side Story'],['Jessie Buckley','The Lost Daughter'],['Judi Dench','Belfast'],['Kirsten Dunst','The Power of the Dog'],['Aunjanue Ellis','King Richard']]),
    category('director','Mejor dirección','Jane Campion', [['Jane Campion','The Power of the Dog'],['Kenneth Branagh','Belfast'],['Ryusuke Hamaguchi','Drive My Car'],['Paul Thomas Anderson','Licorice Pizza'],['Steven Spielberg','West Side Story']]),
  ]},
];
