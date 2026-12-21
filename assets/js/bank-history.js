/* Revora History question bank: Years 7–11 (England-style KS3 and GCSE). */
(function () {
  "use strict";
  const RB = window.RevoraBank;

  /* Builds chronology questions ("before", "after", year gap) from verified, distinct-year events. */
  function chronGen(events) {
    return function (rng, H) {
      const ev = events.slice().sort(function (a, b) { return a.y - b.y; });
      const out = [];
      for (let i = 1; i <= ev.length - 4; i++) {
        const anchor = ev[i];
        const earlier = ev.slice(0, i);
        const later = ev.slice(i + 1);
        const correct = rng.pick(earlier);
        const wrongs = rng.sample(later, 3);
        out.push(H.mcq(
          "Which of these events happened before " + anchor.e + "?",
          correct.e,
          wrongs.map(function (x) { return x.e; }),
          correct.e + " took place in " + correct.y + ", before " + anchor.e + " in " + anchor.y + ".",
          { diff: "core" }
        ));
      }
      for (let i = 3; i <= ev.length - 2; i++) {
        const anchor = ev[i];
        const earlier = ev.slice(0, i);
        const later = ev.slice(i + 1);
        const correct = rng.pick(later);
        const wrongs = rng.sample(earlier, 3);
        out.push(H.mcq(
          "Which of these events happened after " + anchor.e + "?",
          correct.e,
          wrongs.map(function (x) { return x.e; }),
          correct.e + " took place in " + correct.y + ", after " + anchor.e + " in " + anchor.y + ".",
          { diff: "stretch" }
        ));
      }
      const n = ev.length;
      const idxs = [];
      [0, Math.floor((n - 2) / 3), Math.floor((2 * (n - 2)) / 3), n - 2].forEach(function (i) {
        if (!idxs.includes(i)) idxs.push(i);
      });
      idxs.forEach(function (i) {
        const a = ev[i], b = ev[i + 1];
        const gap = b.y - a.y;
        out.push(H.input(
          "How many years passed between " + a.e + " and " + b.e + "?",
          gap,
          a.e + " happened in " + a.y + " and " + b.e + " in " + b.y + ", a gap of " + gap + (gap === 1 ? " year." : " years."),
          { diff: "foundation" }
        ));
      });
      return out;
    };
  }

  RB.registerGenerator("chron-norman", chronGen([
    { y: 1066, e: "the Battle of Hastings" },
    { y: 1068, e: "the first rebellion of the Earls" },
    { y: 1069, e: "the start of the Harrying of the North" },
    { y: 1070, e: "Lanfranc became Archbishop of Canterbury" },
    { y: 1071, e: "resistance at Ely ended" },
    { y: 1072, e: "William invaded Scotland" },
    { y: 1075, e: "the Revolt of the Earls" },
    { y: 1086, e: "the Domesday Book was completed" }
  ]));
  RB.registerGenerator("chron-tudors", chronGen([
    { y: 1485, e: "Henry Tudor won the Battle of Bosworth" },
    { y: 1509, e: "Henry VIII became king" },
    { y: 1534, e: "the Act of Supremacy was passed" },
    { y: 1536, e: "Anne Boleyn was executed" },
    { y: 1547, e: "Henry VIII died" },
    { y: 1553, e: "Mary I became queen" },
    { y: 1558, e: "Elizabeth I became queen" },
    { y: 1587, e: "Mary, Queen of Scots was executed" },
    { y: 1588, e: "the Spanish Armada was defeated" }
  ]));
  RB.registerGenerator("chron-industrial", chronGen([
    { y: 1701, e: "Jethro Tull invented his seed drill" },
    { y: 1764, e: "James Hargreaves invented the spinning jenny" },
    { y: 1769, e: "Richard Arkwright patented the water frame" },
    { y: 1776, e: "James Watt installed his first commercial steam engines" },
    { y: 1825, e: "the Stockton and Darlington Railway opened" },
    { y: 1833, e: "the Factory Act limited child labour in textile mills" },
    { y: 1842, e: "the Mines Act banned women and young boys from underground work" },
    { y: 1848, e: "the first Public Health Act was passed" }
  ]));
  RB.registerGenerator("chron-french", chronGen([
    { y: 1789, e: "the Bastille was stormed" },
    { y: 1791, e: "Louis XVI tried to flee France" },
    { y: 1792, e: "the French monarchy was abolished" },
    { y: 1793, e: "Louis XVI was executed" },
    { y: 1794, e: "Robespierre was overthrown and executed" },
    { y: 1795, e: "the Directory was established" },
    { y: 1799, e: "Napoleon seized power in the Brumaire coup" },
    { y: 1804, e: "Napoleon was crowned Emperor of the French" }
  ]));
  RB.registerGenerator("chron-empire-india", chronGen([
    { y: 1757, e: "the East India Company won the Battle of Plassey" },
    { y: 1857, e: "the Sepoy Rebellion began" },
    { y: 1858, e: "the Government of India Act transferred power to the Crown" },
    { y: 1885, e: "the Indian National Congress was founded" },
    { y: 1906, e: "the Muslim League was founded" },
    { y: 1919, e: "the Jallianwala Bagh massacre took place" },
    { y: 1930, e: "Gandhi led the Salt March" },
    { y: 1942, e: "the Quit India Movement was launched" },
    { y: 1947, e: "India and Pakistan became independent" }
  ]));
  RB.registerGenerator("chron-weimar", chronGen([
    { y: 1919, e: "the Treaty of Versailles was signed" },
    { y: 1920, e: "the Kapp Putsch took place" },
    { y: 1923, e: "the Munich Putsch took place" },
    { y: 1924, e: "the Dawes Plan was agreed" },
    { y: 1929, e: "the Wall Street Crash happened" },
    { y: 1933, e: "Hitler became Chancellor" },
    { y: 1934, e: "the Night of the Long Knives took place" },
    { y: 1935, e: "the Nuremberg Laws were passed" },
    { y: 1938, e: "Kristallnacht took place" }
  ]));
  RB.registerGenerator("chron-ww2", chronGen([
    { y: 1938, e: "the Munich Agreement was signed" },
    { y: 1939, e: "Germany invaded Poland" },
    { y: 1940, e: "the Dunkirk evacuation took place" },
    { y: 1941, e: "Operation Barbarossa began" },
    { y: 1942, e: "the Wannsee Conference was held" },
    { y: 1943, e: "the Warsaw Ghetto Uprising took place" },
    { y: 1944, e: "the D-Day landings took place" },
    { y: 1945, e: "Auschwitz-Birkenau was liberated" }
  ]));
  RB.registerGenerator("chron-cold-war", chronGen([
    { y: 1945, e: "the Second World War ended in Europe" },
    { y: 1947, e: "the Truman Doctrine was announced" },
    { y: 1948, e: "the Berlin Blockade began" },
    { y: 1949, e: "NATO was founded" },
    { y: 1950, e: "the Korean War began" },
    { y: 1955, e: "the Warsaw Pact was formed" },
    { y: 1961, e: "the Berlin Wall was built" },
    { y: 1962, e: "the Cuban Missile Crisis took place" },
    { y: 1975, e: "the Vietnam War ended" },
    { y: 1989, e: "the Berlin Wall was opened" },
    { y: 1991, e: "the Soviet Union was dissolved" }
  ]));
  RB.registerGenerator("chron-medicine", chronGen([
    { y: 1543, e: "Vesalius published his book on human anatomy" },
    { y: 1628, e: "William Harvey published his work on blood circulation" },
    { y: 1665, e: "the Great Plague struck London" },
    { y: 1796, e: "Edward Jenner tested his smallpox vaccine" },
    { y: 1847, e: "James Simpson used chloroform as an anaesthetic" },
    { y: 1854, e: "John Snow investigated the Broad Street cholera outbreak" },
    { y: 1865, e: "Joseph Lister began using carbolic acid" },
    { y: 1875, e: "the Public Health Act was passed" },
    { y: 1928, e: "Alexander Fleming discovered penicillin" },
    { y: 1948, e: "the NHS was founded" },
    { y: 1953, e: "Watson and Crick described the double-helix structure of DNA" }
  ]));
  RB.registerGenerator("chron-elizabeth", chronGen([
    { y: 1558, e: "Elizabeth I became queen" },
    { y: 1559, e: "the Acts of Supremacy and Uniformity were passed" },
    { y: 1568, e: "Mary, Queen of Scots fled to England" },
    { y: 1569, e: "the Northern Rebellion took place" },
    { y: 1570, e: "the papal bull Regnans in Excelsis was issued" },
    { y: 1571, e: "the Ridolfi Plot took place" },
    { y: 1583, e: "the Throckmorton Plot took place" },
    { y: 1585, e: "the Treaty of Nonsuch was signed" },
    { y: 1586, e: "the Babington Plot took place" },
    { y: 1587, e: "Mary, Queen of Scots was executed" },
    { y: 1588, e: "the Spanish Armada was defeated" }
  ]));
  RB.registerGenerator("chron-american-west", chronGen([
    { y: 1848, e: "gold was discovered in California" },
    { y: 1851, e: "the Treaty of Fort Laramie was signed" },
    { y: 1862, e: "the Homestead Act was passed" },
    { y: 1864, e: "the Sand Creek Massacre took place" },
    { y: 1869, e: "the transcontinental railroad was completed" },
    { y: 1876, e: "the Battle of the Little Bighorn took place" },
    { y: 1887, e: "the Dawes Act was passed" },
    { y: 1890, e: "the Wounded Knee Massacre took place" }
  ]));
  RB.registerGenerator("chron-superpower", chronGen([
    { y: 1945, e: "the Potsdam Conference was held" },
    { y: 1947, e: "the Truman Doctrine was announced" },
    { y: 1948, e: "the Berlin Blockade began" },
    { y: 1949, e: "NATO was founded" },
    { y: 1955, e: "the Warsaw Pact was formed" },
    { y: 1956, e: "the Hungarian Uprising took place" },
    { y: 1961, e: "the Berlin Wall was built" },
    { y: 1962, e: "the Cuban Missile Crisis took place" },
    { y: 1968, e: "the Prague Spring took place" },
    { y: 1979, e: "the Soviet Union invaded Afghanistan" },
    { y: 1989, e: "the Berlin Wall was opened" },
    { y: 1991, e: "the Soviet Union was dissolved" }
  ]));
  RB.registerGenerator("chron-russia", chronGen([
    { y: 1917, e: "the Bolsheviks seized power in the October Revolution" },
    { y: 1918, e: "the Treaty of Brest-Litovsk was signed" },
    { y: 1921, e: "the Kronstadt Rebellion took place" },
    { y: 1924, e: "Lenin died" },
    { y: 1928, e: "the First Five-Year Plan began" },
    { y: 1936, e: "the first great Moscow show trial was held" },
    { y: 1939, e: "the Nazi-Soviet Pact was signed" },
    { y: 1941, e: "Germany invaded the Soviet Union" }
  ]));
  RB.registerGenerator("chron-civil-rights-usa", chronGen([
    { y: 1954, e: "the Supreme Court ruled in Brown v Board of Education" },
    { y: 1955, e: "the Montgomery Bus Boycott began" },
    { y: 1957, e: "the Little Rock Nine attended Central High School" },
    { y: 1960, e: "the Greensboro sit-ins began" },
    { y: 1961, e: "the Freedom Rides began" },
    { y: 1963, e: "the March on Washington took place" },
    { y: 1964, e: "the Civil Rights Act was signed" },
    { y: 1965, e: "the Voting Rights Act was signed" },
    { y: 1968, e: "Martin Luther King Jr. was assassinated" }
  ]));
  RB.registerGenerator("chron-mao", chronGen([
    { y: 1949, e: "the People's Republic of China was proclaimed" },
    { y: 1950, e: "the Land Reform Law was passed" },
    { y: 1953, e: "the First Five-Year Plan began" },
    { y: 1956, e: "the Hundred Flowers Campaign began" },
    { y: 1958, e: "the Great Leap Forward began" },
    { y: 1959, e: "the Great Chinese Famine began" },
    { y: 1966, e: "the Cultural Revolution began" },
    { y: 1968, e: "the Down to the Countryside Movement began" },
    { y: 1976, e: "Mao Zedong died" }
  ]));

  RB.registerSubject({
    id: "history",
    name: "History",
    tagline: "People, power and turning points.",
    icon: "history",
    theme: "amber",
    blurb: "Explore the stories, causes and consequences that shaped today.",
    topics: [
      /* ───────────────────────── YEAR 7 ───────────────────────── */
      {
        id: "roman-britain",
        year: 7,
        name: "Roman Britain",
        unit: "British history",
        blurb: "From Claudius's invasion to everyday life, resistance and the Roman withdrawal.",
        facts: [
          ["AD 43", "Emperor Claudius launches the Roman invasion of Britain"],
          ["Boudicca", "Queen of the Iceni who led a major revolt against Roman rule in AD 60–61"],
          ["Londinium", "Roman name for London, founded as a trading settlement after the invasion"],
          ["Hadrian's Wall", "Fortification begun in AD 122 marking the northern frontier of Roman Britain"],
          ["Aquae Sulis", "Roman name for Bath, built around a sacred hot spring"],
          ["Caledonia", "Roman name for the region of modern Scotland, which was never permanently conquered"],
          ["Mosaic", "Picture made from small coloured tiles, often decorating Roman villas"],
          ["Villa", "Country house at the centre of a wealthy Roman farming estate"],
          ["Roman roads", "Engineered routes built for troops and trade, many still followed by modern roads"],
          ["Camulodunum", "Roman name for Colchester, the first capital of the new province"],
          ["AD 410", "Roman legions are withdrawn from Britain as the Western Empire weakens"],
          ["Vindolanda tablets", "Wooden writing tablets with letters and lists from a fort near Hadrian's Wall"],
          ["Romanisation", "Adoption of Latin, Roman law, towns and customs in conquered provinces"],
          ["Iceni", "Celtic tribe of East Anglia whose lands were seized after Boudicca's husband died"]
        ],
        extras: [
          ["Why did Emperor Claudius invade Britain in AD 43?", "To gain military prestige and strengthen his hold on power", ["To spread Christianity across Europe", "To stop Viking raids on the British coast", "To build an alliance with Boudicca"], "Claudius was a new emperor who needed a military victory to secure his authority in Rome.", "core"],
          ["Which best explains why Boudicca rebelled in AD 60?", "Roman officials flogged her, abused her daughters and seized Iceni land", ["The Romans banned all trade with Gaul", "The Iceni wanted to make Londinium their capital", "Hadrian's Wall blocked Iceni farmland"], "The immediate trigger was the brutal treatment of Boudicca and her family, along with heavy taxation and land confiscation.", "core"],
          ["What was the main purpose of Hadrian's Wall?", "To mark and control the northern frontier of the province", ["To keep every Scot out of England permanently", "To protect farmers from volcanic eruptions", "To serve as a road for transporting coal"], "The wall controlled movement, supported patrols and showed Roman power, but it did not seal the frontier completely.", "core"],
          ["Which statement best describes change in Britain after AD 410?", "Roman towns and villas declined as central Roman administration ended", ["Every British person immediately stopped speaking Celtic languages", "Roman roads and baths vanished overnight", "Britain became part of the Frankish Empire"], "Without Roman taxes, trade and troops, many towns and villas were abandoned, though parts of Roman culture survived.", "stretch"],
          ["A Roman writer calls the Britons 'barbarians'. Why should historians treat this with caution?", "The writer wanted to justify Roman conquest and exaggerate Roman civilisation", ["Roman writers never described Britain at all", "The writer was writing hundreds of years before the invasion", "The writer was a British rebel"], "Roman authors often wrote from a position of superiority and aimed to praise Rome, so their descriptions are biased.", "stretch"],
          ["What is the correct chronological order?", "Invasion of Claudius → Boudicca's revolt → Hadrian's Wall begun → Roman withdrawal", ["Boudicca's revolt → Invasion of Claudius → Roman withdrawal → Hadrian's Wall begun", "Hadrian's Wall begun → Invasion of Claudius → Boudicca's revolt → Roman withdrawal", "Invasion of Claudius → Hadrian's Wall begun → Boudicca's revolt → Roman withdrawal"], "Claudius invaded in AD 43, Boudicca rebelled in AD 60–61, Hadrian's Wall was begun in AD 122 and the legions left around AD 410.", "foundation"],
          ["Why are the Vindolanda tablets especially valuable to historians?", "They give direct everyday evidence about soldiers' lives, supplies and letters", ["They are the only surviving Roman building in Britain", "They were written by Emperor Claudius himself", "They describe the Norman Conquest"], "The tablets preserve ordinary handwritten notes, shopping lists and correspondence, giving rare insight into daily life on the frontier.", "stretch"]
        ]
      },
      {
        id: "norman-conquest",
        year: 7,
        name: "The Norman Conquest",
        unit: "British history",
        blurb: "Three rival claims, two invasions and the Norman remaking of England.",
        gen: "chron-norman",
        facts: [
          ["1066", "Year of the Norman Conquest of England"],
          ["Edward the Confessor", "English king who died childless in January 1066"],
          ["Harold Godwinson", "Earl of Wessex crowned king in January 1066 and killed at Hastings"],
          ["Harald Hardrada", "King of Norway who invaded northern England and was killed at Stamford Bridge"],
          ["William of Normandy", "Norman duke who claimed the English throne and won at Hastings"],
          ["Stamford Bridge", "Battle on 25 September 1066 where Harold defeated the Norwegian invaders"],
          ["Battle of Hastings", "Fought on 14 October 1066; Harold was killed and William's forces won"],
          ["Bayeux Tapestry", "Embroidered narrative of the Conquest, probably made in England in the 1070s"],
          ["Feudal system", "System of landholding in which lords granted land in return for service and loyalty"],
          ["Domesday Book", "Survey of land and wealth ordered by William I in 1086"],
          ["Harrying of the North", "Brutal campaign in 1069–70 that crushed resistance in northern England"],
          ["Motte-and-bailey castle", "Early Norman castle with a wooden tower on a mound and an enclosed courtyard"],
          ["Rebellion of the Earls", "1068–69 uprisings against William, including those led by Edwin and Morcar"],
          ["Marcher earldoms", "Powerful border lordships at Chester, Shrewsbury and Hereford, set up to control Wales"]
        ],
        extras: [
          ["Why did Harold Godwinson become king in January 1066?", "The Witan chose him and he was the most powerful English earl", ["The Pope appointed him king of England", "William of Normandy formally withdrew his claim", "He defeated Harald Hardrada before Edward died"], "Edward left no clear adult heir. The Witan selected Harold, who had military power and the support of leading nobles.", "core"],
          ["Which factor best explains Harold's defeat at Hastings?", "His exhausted army faced a fresh Norman force with cavalry and archers", ["Harold had far more soldiers than William", "The Witan refused to let Harold fight", "Hardrada's Norwegians fought beside William"], "Harold marched south immediately after Stamford Bridge, while William's army was fresh and combined infantry, cavalry and archers.", "stretch"],
          ["Why did William build castles across England?", "To control towns, protect his followers and overawe the local population", ["To provide free housing for English peasants", "To replace all churches in England", "To encourage Viking settlement"], "Castles were bases for Norman garrisons and visible symbols of conquest; hundreds were built in the years after 1066.", "core"],
          ["What was the main purpose of the Domesday Book?", "To record land, people and wealth for taxation and control", ["To tell the story of the Battle of Hastings", "To list every English soldier who died in 1066", "To explain the rules of the feudal system to peasants"], "William's commissioners gathered detailed information about who held what land and what it was worth, strengthening royal power and taxation.", "core"],
          ["Under the feudal system, what did tenants-in-chief owe William in return for land?", "Military service and loyalty, including supplying knights", ["A vote in Parliament every year", "Free passage to Jerusalem for every peasant", "Nothing at all"], "Tenants-in-chief held land directly from the king and owed knight service and other duties; they in turn granted land to lesser lords.", "core"],
          ["Why is the Bayeux Tapestry useful but limited as evidence?", "It shows Norman views of events and was probably commissioned by Bishop Odo", ["It was written by an English peasant who fought at Hastings", "It contains no pictures or text", "It was made in Norway in the 1200s"], "The tapestry is a vivid near-contemporary source, but its patron was a Norman bishop, so it justifies William's claim and presents Harold as an oath-breaker.", "stretch"],
          ["Which change affected English landowners most after 1066?", "Most land passed into the hands of Norman lords", ["English lords gained the right to elect the king", "All peasants became owners of large estates", "Land was divided equally between Normans and English"], "By 1086 only a small fraction of land remained in English hands; Norman followers became the new ruling class.", "core"]
        ]
      },
      {
        id: "medieval-life",
        year: 7,
        name: "Medieval society & the Black Death",
        unit: "Medieval world",
        blurb: "Village life, beliefs about disease and how the plague shook feudal society.",
        facts: [
          ["Manor", "Lord's estate, including the village, farmland and peasants who worked it"],
          ["Serf", "Unfree peasant tied to the lord's land who owed labour and needed permission to leave"],
          ["Freeman", "Peasant who paid rent and had more freedom to move and marry than a serf"],
          ["Three-field system", "Farming method rotating crops across three open fields to keep the soil fertile"],
          ["Black Death", "Plague pandemic that reached England in 1348 and killed roughly one-third to one-half of the population"],
          ["1348", "Year the Black Death reached England"],
          ["Bubonic plague", "Form of plague spread by fleas on rats, causing swollen lymph nodes called buboes"],
          ["Flagellants", "Groups who whipped themselves in public processions to seek God's forgiveness during the plague"],
          ["Poll tax", "Tax charged on every adult, a major cause of the 1381 Peasants' Revolt"],
          ["1381", "Year of the Peasants' Revolt, when rebels marched on London"],
          ["Wat Tyler", "Leader of the 1381 revolt who was killed after meeting the young king"],
          ["Miasma", "Belief that disease spread through foul air or bad smells"],
          ["Four humours", "Theory that health depended on a balance of blood, phlegm, yellow bile and black bile"],
          ["Guild", "Association of craftsmen or merchants that controlled quality, training and trade in a town"],
          ["Magna Carta", "Charter agreed in 1215 that limited the king's power and protected certain rights"]
        ],
        extras: [
          ["Why did the Black Death spread so quickly in medieval England?", "People lived close together with poor hygiene and did not know germs caused disease", ["Doctors had already proved that bacteria spread plague", "Every town had clean running water and sewers", "The plague only affected wealthy nobles"], "No one understood germ theory. Overcrowded towns, dirty streets and fleas on rats helped the disease spread rapidly.", "core"],
          ["What did most medieval people believe caused the Black Death?", "A punishment from God, bad air and an imbalance of the humours", ["A virus carried by mosquitoes", "Poisoned water pipes built by the Romans", "A shortage of fresh fruit"], "Religious beliefs and ancient medical ideas shaped explanations; many also blamed minority groups, leading to terrible persecutions.", "core"],
          ["Which was a major consequence of the Black Death for peasants?", "Labour shortages gave surviving workers more bargaining power and higher wages", ["Serfdom became stricter and all wages fell immediately", "Every peasant was given a castle", "The population of England doubled within ten years"], "With so many workers dead, lords competed for labour. The government tried to hold wages down through the Statute of Labourers in 1351.", "stretch"],
          ["Why did the Peasants' Revolt break out in 1381?", "The poll tax, resentment of serfdom and anger at royal officials", ["England had lost the Hundred Years' War that year", "The Black Death had not yet reached England", "Parliament had abolished all taxes"], "The third poll tax was deeply unpopular. Rebels also wanted an end to serfdom and the removal of corrupt advisers.", "core"],
          ["Why did the 1381 revolt fail?", "Wat Tyler was killed and the rebels dispersed after trusting the king's promises", ["The rebels never reached London", "The king agreed to abolish the monarchy", "The army of France invaded England"], "Richard II promised reform to calm the crowd, then raised an army after the rebels left. Tyler was killed at Smithfield and the promises were withdrawn.", "core"],
          ["Which statement best shows continuity in medieval society after the Black Death?", "Most people still farmed the land and accepted the Church's teachings", ["Serfdom disappeared completely across England", "The Catholic Church lost all influence", "Lords stopped owning land"], "Despite labour shortages and unrest, the basic farming economy, social hierarchy and religious culture remained in place.", "stretch"],
          ["A chronicler describes the rebels of 1381 as 'wicked men'. Why might this account be biased?", "The chronicler was an educated churchman hostile to the rebels", ["The chronicler was an illiterate peasant who joined the revolt", "The chronicler wrote before the revolt happened", "The chronicler was a foreign merchant with no opinion"], "Most medieval chronicles were written by clergy and officials who feared disorder, so they often condemned rebellion and exaggerated rebel violence.", "stretch"]
        ]
      },
      {
        id: "islamic-golden-age",
        year: 7,
        name: "The Islamic Golden Age",
        unit: "World history",
        blurb: "Baghdad, the House of Wisdom and breakthroughs in maths, medicine and science.",
        facts: [
          ["Baghdad", "Capital of the Abbasid Caliphate founded in 762 CE and a centre of learning and trade"],
          ["House of Wisdom", "Major library and research centre in Baghdad where scholars translated and advanced knowledge"],
          ["Abbasid Caliphate", "Islamic dynasty that ruled much of the Middle East from 750 to 1258 CE"],
          ["Al-Khwarizmi", "Mathematician whose name gave us the word algorithm and whose work founded algebra"],
          ["Arabic numerals", "Number system using digits 0–9 that spread to Europe through Islamic scholars"],
          ["Astrolabe", "Instrument used to measure the positions of stars and help with navigation and prayer times"],
          ["Ibn Sina (Avicenna)", "Physician and philosopher whose Canon of Medicine was used in European universities for centuries"],
          ["Al-Razi (Rhazes)", "Physician who distinguished smallpox from measles and promoted careful observation"],
          ["Ibn al-Haytham (Alhazen)", "Scholar who showed that light enters the eye and wrote the Book of Optics"],
          ["Papermaking", "Technique from China that spread through the Islamic world, making books cheaper than parchment"],
          ["Caliph", "Political and religious leader of the Muslim community, such as Harun al-Rashid"],
          ["Harun al-Rashid", "Abbasid caliph under whom Baghdad became a famous centre of trade and scholarship"],
          ["Bimaristan", "Early hospital where patients received treatment and medical students trained"],
          ["1258", "Year Mongol forces captured Baghdad and ended Abbasid rule"]
        ],
        extras: [
          ["Why did Baghdad become a great centre of learning?", "Wealth from trade and caliphs who funded translation and scholarship", ["It was isolated from all trade routes", "Its rulers banned books from abroad", "It had no contact with Greek or Indian ideas"], "Baghdad's position on trade routes brought wealth, while Abbasid caliphs sponsored the House of Wisdom and attracted scholars from many lands.", "core"],
          ["How did Islamic scholars treat ancient Greek knowledge?", "They translated it into Arabic, then questioned, corrected and expanded it", ["They destroyed every Greek book they found", "They copied it without ever changing anything", "They refused to study non-Muslim ideas"], "The translation movement preserved Greek works, and scholars such as Ibn Sina and Ibn al-Haytham added new observations and theories.", "stretch"],
          ["Why is 'the Dark Ages' a misleading label for this period?", "Scholarship and science flourished in the Islamic world while Europe also had cultural activity", ["Nothing was written down anywhere between 500 and 1000 CE", "The Islamic world rejected all mathematics", "Baghdad was a small farming village"], "The label focuses only on Western Europe and ignores major advances in the Islamic world, Byzantium and elsewhere.", "stretch"],
          ["What was the main achievement of Ibn al-Haytham?", "He showed that light travels from objects into the eye and studied how vision works", ["He invented the printing press", "He discovered the circulation of the blood", "He wrote the first English encyclopedia"], "His Book of Optics used experiments and mathematics to challenge the idea that the eyes send out rays to see.", "stretch"],
          ["Why were bimaristans important?", "They treated patients and trained new doctors, sometimes with separate wards for different illnesses", ["They were royal palaces for caliphs only", "They were schools that taught only religious law", "They were markets that sold paper"], "These hospitals combined care, teaching and record-keeping, and some offered mental health care and free treatment.", "core"],
          ["How did papermaking change learning in the Islamic world?", "Books became cheaper and easier to produce, so knowledge spread more widely", ["It made writing impossible on most materials", "It was banned by the Abbasid caliphs", "It replaced all spoken languages"], "Paper was far cheaper than parchment, so libraries, schools and bookshops grew in cities such as Baghdad and Córdoba.", "foundation"],
          ["Which conclusion about Islamic scholarship is best supported by the evidence?", "It preserved and advanced knowledge across several fields", ["It only studied religious texts", "It copied Greek ideas without making any changes", "It had no effect on later European learning"], "Algebra, optics, medicine and hospitals all show original work that later influenced European universities and science.", "core"]
        ]
      },
      {
        id: "tudors",
        year: 7,
        name: "The Tudors",
        unit: "British history",
        blurb: "Kings, queens, the Reformation and Elizabeth's long struggle for security.",
        gen: "chron-tudors",
        facts: [
          ["1485", "Year Henry Tudor won the Battle of Bosworth and became Henry VII"],
          ["Henry VII", "First Tudor king, who strengthened royal finances and secured the throne"],
          ["Henry VIII", "Tudor king who broke with Rome and made himself head of the Church of England"],
          ["Catherine of Aragon", "Henry VIII's first wife; their marriage was annulled in 1533"],
          ["Anne Boleyn", "Henry VIII's second wife and mother of Elizabeth I, executed in 1536"],
          ["Reformation", "Movement challenging the authority and practices of the Roman Catholic Church"],
          ["Act of Supremacy", "1534 law declaring the king the supreme head of the Church of England"],
          ["Dissolution of the Monasteries", "Closure of religious houses in 1536–40, transferring their land and wealth to the Crown"],
          ["Pilgrimage of Grace", "1536 rebellion in the north against the dissolution of the monasteries and religious change"],
          ["Edward VI", "Protestant boy king whose short reign saw further Church reform"],
          ["Mary I", "Catholic queen who restored papal authority and burned Protestant opponents"],
          ["Elizabeth I", "Protestant queen who ruled from 1558 to 1603 and sought a religious settlement"],
          ["Mary, Queen of Scots", "Catholic claimant to the English throne, executed in 1587 after plotting against Elizabeth"],
          ["Spanish Armada", "Fleet sent by Philip II in 1588 to invade England, defeated by weather and English attacks"],
          ["Elizabethan Golden Age", "Idea that Elizabeth's reign was a time of achievement in drama, exploration and culture"]
        ],
        extras: [
          ["Why did Henry VIII break with Rome in the 1530s?", "The Pope refused to annul his marriage to Catherine of Aragon, and Henry wanted control of the Church", ["He wanted to make England a republic", "The Pope ordered him to close all monasteries", "He wished to make Catherine of Aragon queen regnant"], "Henry needed a male heir and resented papal authority. Parliament passed the Act of Supremacy in 1534, making him head of the Church.", "core"],
          ["Who often suffered most from the Dissolution of the Monasteries?", "Monks, nuns and poor people who relied on monastery charity", ["Rich nobles who bought abbey land", "The king's chief minister Thomas Cromwell", "Merchants who gained new markets"], "Monasteries provided charity, hospitals and work. Many monks and nuns lost their vocation and pensions were uncertain, while the Crown and gentry gained land.", "stretch"],
          ["How did the religion of England change between 1547 and 1559?", "It moved from Protestant under Edward VI to Catholic under Mary I, then back to a Protestant settlement under Elizabeth I", ["It stayed Catholic throughout the period", "It became Muslim under Edward VI", "It stayed Lutheran throughout the period"], "Edward pushed Protestant reform, Mary restored Catholicism, and Elizabeth created a moderate Protestant Church of England.", "core"],
          ["Why was Mary, Queen of Scots a threat to Elizabeth I?", "She was a Catholic with a strong claim to the English throne and could become a focus for rebellion", ["She commanded the Spanish navy", "She was Elizabeth's Protestant heir", "She had been crowned Queen of England in 1559"], "English Catholics and foreign powers could rally around Mary. Her involvement in plots eventually led to her execution in 1587.", "core"],
          ["Which factor contributed most to the defeat of the Spanish Armada in 1588?", "A combination of English tactics, poor Spanish planning and severe storms", ["Spain sent only ten small ships", "The English fleet was much larger than the Spanish fleet", "France fought on England's side"], "English ships were faster and more manoeuvrable, fireships broke the Spanish formation, and storms wrecked many ships on the voyage home.", "stretch"],
          ["Which evidence challenges the idea that Elizabeth's reign was a 'Golden Age' for everyone?", "High prices, poor harvests and harsh poor laws made life hard for many labourers", ["The Globe theatre was built in London", "Explorers such as Drake gained fame", "Portraits presented Elizabeth as powerful"], "Court culture and exploration flourished, but most people faced inflation, poor relief worries and, from 1587, growing war costs.", "stretch"],
          ["Why did the Pilgrimage of Grace happen in 1536?", "Northern rebels opposed the closure of monasteries and the religious changes", ["They wanted to make England Catholic again under Edward VI", "They demanded that Elizabeth become queen", "They protested against the Spanish Armada"], "The rising began in Lincolnshire and spread to Yorkshire under Robert Aske. Rebels wanted the monasteries restored and Cromwell removed.", "core"]
        ]
      },
      /* ───────────────────────── YEAR 8 ───────────────────────── */
      {
        id: "stuarts-civil-war",
        year: 8,
        name: "The Stuarts & the English Civil War",
        unit: "British history",
        blurb: "Money, religion and power: how clashes between king and Parliament led to war.",
        facts: [
          ["James I", "First Stuart king of England, who also ruled Scotland as James VI"],
          ["Divine right of kings", "Belief that a monarch's authority came directly from God and could not be challenged"],
          ["Charles I", "Stuart king whose clashes with Parliament over money and religion led to civil war"],
          ["Ship money", "Tax extended to inland counties in the 1630s without Parliament's consent"],
          ["Laudian reforms", "Religious changes under Archbishop Laud that angered Puritans by seeming too Catholic"],
          ["Scottish Covenanters", "Scottish Presbyterians who opposed Charles's prayer book and raised an army in 1639"],
          ["Long Parliament", "Parliament summoned in November 1640 that sat until 1660, with interruptions"],
          ["Grand Remonstrance", "1641 list of grievances against Charles's rule, passed narrowly by the Commons"],
          ["1642", "Year Charles I raised his standard at Nottingham and the First English Civil War began"],
          ["Cavaliers", "Supporters of Charles I, often gentry, nobles and Anglicans"],
          ["Roundheads", "Supporters of Parliament, often Puritans, townsmen and small landowners"],
          ["New Model Army", "Professional parliamentary army formed in 1645, led by Sir Thomas Fairfax with Oliver Cromwell as a key officer"],
          ["Battle of Naseby", "Decisive parliamentary victory in June 1645 that weakened Royalist hopes"],
          ["Regicide", "Execution of a monarch; Charles I was beheaded in January 1649"],
          ["Oliver Cromwell", "Parliamentary general who became Lord Protector of the Commonwealth in 1653"],
          ["Restoration", "Return of the monarchy under Charles II in 1660"]
        ],
        extras: [
          ["Why did Charles I rule without Parliament between 1629 and 1640?", "He wanted to raise money and make religious changes without MPs challenging him", ["Parliament had voted to abolish itself", "He was a Puritan who opposed all taxes", "Scotland had conquered London"], "Charles believed in divine right and resented MPs who criticised his taxes and religious policies. He funded government through ship money and other levies.", "core"],
          ["Why did Charles I call the Long Parliament in 1640?", "He needed money to defeat the Scottish Covenanters who had occupied northern England", ["He wanted to crown his son king of Scotland", "He hoped Parliament would declare war on France", "He had run out of Protestant bishops"], "The Bishops' Wars went badly and Charles was forced to summon Parliament, which then attacked his advisers and policies.", "core"],
          ["Why did the New Model Army help Parliament win the Civil War?", "It was professionally trained, regularly paid and disciplined, with strong cavalry and competent generals", ["It was twice the size of every Royalist army", "It relied on foreign mercenaries from Spain", "Its soldiers were all members of the House of Lords"], "The New Model combined infantry, cavalry and artillery, paid its soldiers so they stayed disciplined, and was led by able commanders such as Fairfax and Cromwell.", "core"],
          ["What happened to Charles I after the Civil War?", "He was put on trial, found guilty of treason and executed in January 1649", ["He agreed to become a constitutional monarch and ruled until 1658", "He escaped to France and returned in 1660", "He was exiled to Scotland by the New Model Army"], "After Pride's Purge removed moderate MPs, the Rump Parliament put the king on trial. He was executed outside the Banqueting House in Whitehall.", "core"],
          ["Why did the monarchy return in 1660?", "After Cromwell's death, the army and political leaders wanted stability and invited Charles II back", ["The New Model Army won a great victory at Naseby", "Scotland invaded England and restored Charles I", "The Rump Parliament voted to make Cromwell king"], "Cromwell's son Richard could not control the army and Parliament. General Monck marched south and helped negotiate the Restoration of Charles II.", "stretch"],
          ["Which statement best explains why the Civil War was not simply a war of rich against poor?", "Support came from across social classes and split families and regions over religion, loyalty and power", ["Only nobles fought for the king and only labourers fought for Parliament", "No wealthy people supported Parliament", "The war was fought only in Scotland and Ireland"], "Gentry, townsmen and yeomen fought on both sides. Religion, local loyalties and views of Parliament's authority mattered more than class alone.", "stretch"],
          ["Why did ship money cause such anger?", "Charles extended a wartime coastal tax to the whole country without Parliament's agreement", ["It doubled the wages of sailors", "It was a tax paid only by Catholic priests", "It gave every town the right to elect an MP"], "Ship money was traditionally raised in coastal areas during war. Extending it inland in peacetime without consent seemed to many like taxation without Parliament.", "core"]
        ]
      },
      {
        id: "industrial-revolution",
        year: 8,
        name: "The Industrial Revolution",
        unit: "British history",
        blurb: "Machines, factories and railways transform Britain's economy and everyday life.",
        gen: "chron-industrial",
        facts: [
          ["Industrial Revolution", "Period from the mid-1700s when machine production and factories transformed Britain's economy"],
          ["Enclosure", "Fencing and dividing open fields and common land, often forcing small farmers off the land"],
          ["Crop rotation", "Growing different crops in turn to keep the soil fertile and improve harvests"],
          ["Seed drill", "Jethro Tull's 1701 invention that planted seeds in neat rows instead of scattering them"],
          ["Steam engine", "Machine improved by James Watt in the 1760s–70s that powered factories, mines and transport"],
          ["Spinning jenny", "Machine invented by James Hargreaves around 1764 that allowed one worker to spin several threads at once"],
          ["Water frame", "Water-powered spinning machine invented by Richard Arkwright, which produced strong thread in factories"],
          ["Factory system", "Large-scale production in one building under strict hours and supervision, using powered machinery"],
          ["Child labour", "Employment of children in factories and mines, common before laws limited it in the 1800s"],
          ["Luddites", "Skilled textile workers who destroyed machines in 1811–16, fearing their jobs and wages would be lost"],
          ["Urbanisation", "Rapid growth of towns and cities as people moved from the countryside for work"],
          ["Stockton and Darlington Railway", "Opened in 1825 as the first public steam railway to carry passengers and freight"],
          ["Trade union", "Organisation of workers formed to protect wages and working conditions"],
          ["Factory Act 1833", "Law limiting child labour in textile mills and creating paid factory inspectors"]
        ],
        extras: [
          ["Why did the Industrial Revolution begin in Britain?", "Britain had coal, iron, capital, overseas trade and a stable government that protected business", ["Britain had no overseas empire or merchant fleet", "The government banned all new machines until 1850", "Most British workers were already employed in huge steel mills in 1750"], "Coal and iron powered machines, banks and trade supplied capital, and agricultural improvements freed workers for factories and towns.", "core"],
          ["Why did factory owners often prefer to employ children?", "Children were cheap, small enough to reach into machines and easy to control", ["Children were paid higher wages than adults", "Laws required every factory to employ only children", "Adults refused to work in factories"], "Children as young as five or six worked long hours for low pay. Their small size was useful around spinning machines and in coal mines.", "core"],
          ["Why did towns like Manchester grow so quickly?", "Factory jobs attracted migrants from the countryside and from Ireland", ["The government forced everyone to move to towns", "Farming stopped completely in Britain", "Towns offered free houses to all workers"], "Urbanisation followed industrial growth. Workers came for jobs, but housing, sanitation and water supplies struggled to keep up.", "core"],
          ["Why did the Luddites attack machines?", "They believed new machines threatened their skilled jobs, wages and way of life", ["They wanted factories to use more steam power", "They were factory owners protesting against taxes", "They wanted to replace skilled workers with unskilled children"], "Luddites were mainly skilled croppers and weavers. They saw machinery as a threat to their bargaining power and livelihoods, not as a hatred of all technology.", "stretch"],
          ["Why was the Factory Act 1833 important?", "It limited hours for children in textile mills and created inspectors to enforce the law", ["It gave all workers the vote", "It banned all factories in Britain", "It made education free for every child"], "The Act banned children under nine from textile mills, limited hours for older children and created paid inspectors, a key step towards regulation.", "core"],
          ["Which statement best describes living conditions for many factory workers?", "Overcrowded housing, polluted air and poor sanitation spread disease", ["Most workers lived in spacious new houses with clean water", "Towns had sewers and clean water before factories arrived", "Disease disappeared as towns grew larger"], "Rapid growth produced back-to-back housing and dirty water. Cholera outbreaks in the 1830s and 1840s forced the government to improve public health.", "core"],
          ["Why did some people oppose the 1833 Factory Act and later safety laws?", "Owners argued that regulation raised costs and interfered with their businesses", ["They believed children should work even longer hours", "They wanted the government to nationalise all factories", "They thought machines were too expensive to use"], "Many manufacturers resisted limits on hours and inspections on the grounds of cost and freedom of contract. Campaigners kept pressing for stronger laws.", "stretch"]
        ]
      },
      {
        id: "slave-trade-abolition",
        year: 8,
        name: "The transatlantic slave trade & abolition",
        unit: "World history",
        blurb: "The trade in enslaved African people, its victims, profits and long campaign for abolition.",
        facts: [
          ["Transatlantic slave trade", "Forced transportation of about 12.5 million enslaved Africans to the Americas between the 1500s and 1800s"],
          ["Middle Passage", "The brutal sea journey across the Atlantic endured by enslaved Africans"],
          ["Triangular trade", "Network linking European goods, enslaved African people and colonial raw materials across the Atlantic"],
          ["Sugar", "Main cash crop of Caribbean plantations, produced by enslaved labour for huge profits"],
          ["Plantation", "Large agricultural estate worked by enslaved labourers to produce crops for export"],
          ["Olaudah Equiano", "Formerly enslaved writer whose 1789 autobiography became a powerful abolitionist text"],
          ["Quakers", "Religious group among the earliest organised campaigners against the slave trade"],
          ["William Wilberforce", "MP who led the parliamentary campaign against the slave trade for over twenty years"],
          ["Thomas Clarkson", "Abolitionist who gathered evidence about the trade, including the diagram of the Brookes"],
          ["1807", "Year Britain outlawed its involvement in the transatlantic slave trade"],
          ["Abolition of the Slave Trade Act", "1807 law that ended British participation in the trade, but not slavery itself"],
          ["Slavery Abolition Act", "1833 law that abolished slavery in most British colonies from 1834, with compensation paid to slave owners"],
          ["Somerset ruling", "1772 legal decision that enslaved people could not be forcibly returned from England, though it did not end slavery"],
          ["Haitian Revolution", "Successful revolt by enslaved people in Saint-Domingue that created Haiti in 1804"],
          ["Toussaint Louverture", "Leader of the Haitian Revolution who helped end slavery in Saint-Domingue"]
        ],
        extras: [
          ["Which groups in Britain profited directly from the slave trade?", "Merchants, shipowners, bankers, plantation owners and ports such as Liverpool and Bristol", ["Only small farmers in Wales", "Only Catholic priests", "Only factory workers in Manchester"], "The trade was tied to shipping, insurance, banking and sugar refining. Ports and many wealthy families grew rich from it.", "core"],
          ["Why did the trade expand so rapidly in the 1700s?", "Growing demand for sugar, coffee and cotton required huge amounts of coerced labour", ["European workers refused to work in Caribbean heat", "African rulers asked Britain to transport prisoners to Europe", "Sugar could be grown easily in Britain's cold climate"], "Plantations in the Caribbean and Americas needed labour. European demand for sugar and other goods made the trade extremely profitable.", "core"],
          ["Why was the 1807 Act not the end of slavery?", "It banned British trading in enslaved people but left slavery in British colonies legal", ["It freed every enslaved person in the British Empire immediately", "It applied only to France and Spain", "It nationalised all plantations"], "Enslaved people remained in bondage in British colonies until the Slavery Abolition Act took effect in 1834, with full emancipation in 1838.", "core"],
          ["Who received the £20 million compensation under the 1833 Act?", "Slave owners, not the enslaved people they had held", ["Every enslaved person in the British Empire", "Formerly enslaved people in Haiti", "Abolitionist societies in Britain"], "The British government borrowed £20 million to compensate owners for the loss of their 'property'. Enslaved people received no money and were forced into apprenticeship until 1838.", "stretch"],
          ["Which example shows enslaved Africans resisting their enslavement?", "The Haitian Revolution, which ended slavery in Saint-Domingue and created Haiti in 1804", ["The signing of the Treaty of Versailles", "The passing of the 1807 Act by Parliament", "The building of the Brookes ship"], "Enslaved people resisted in many ways, from slowing work and escaping to rebellion. Haiti was the only successful large-scale revolt that created an independent state.", "core"],
          ["Why was the Brookes ship diagram powerful for abolitionists?", "It showed the cramped, cruel conditions on slave ships in a simple visual way", ["It proved that the Middle Passage was comfortable", "It was drawn by a slave ship captain to defend the trade", "It showed a British factory in Manchester"], "Thomas Clarkson and others used the plan of the Brookes to show how hundreds of enslaved Africans were packed below deck, shocking the public.", "stretch"],
          ["Why did formerly enslaved writers such as Olaudah Equiano matter to the abolition campaign?", "They gave firsthand testimony of the trade's cruelty and countered claims that it was humane", ["They were MPs who voted for the 1807 Act", "They owned most of the sugar plantations", "They argued that slavery should be expanded"], "Equiano's autobiography sold widely and gave readers an African voice describing capture, the Middle Passage and life in slavery, making the abolition case personal.", "core"]
        ]
      },
      {
        id: "french-revolution",
        year: 8,
        name: "The French Revolution",
        unit: "World history",
        blurb: "Why France's old order collapsed and how revolution turned into terror and war.",
        gen: "chron-french",
        facts: [
          ["1789", "Year the French Revolution began with the storming of the Bastille in July"],
          ["Ancien Régime", "Old order in France based on absolute monarchy and privileged estates before 1789"],
          ["Three Estates", "Social divisions of pre-revolutionary France: clergy, nobility and the rest of the population"],
          ["Bastille", "Paris fortress and prison stormed on 14 July 1789 as a symbol of royal tyranny"],
          ["Estates-General", "Assembly of representatives from the three estates called by Louis XVI in May 1789"],
          ["Tennis Court Oath", "June 1789 pledge by Third Estate deputies not to disband until France had a constitution"],
          ["National Assembly", "Revolutionary body formed by Third Estate deputies in June 1789 to make laws for the nation"],
          ["Declaration of the Rights of Man and of the Citizen", "August 1789 charter declaring liberty, equality before the law and popular sovereignty"],
          ["Louis XVI", "French king executed by guillotine in January 1793"],
          ["Marie Antoinette", "Queen of France executed in October 1793 and unpopular for her supposed extravagance"],
          ["Reign of Terror", "Period 1793–94 when the Committee of Public Safety used mass arrests and executions against supposed enemies"],
          ["Robespierre", "Leading Jacobin and member of the Committee of Public Safety, overthrown and executed in 1794"],
          ["Guillotine", "Device used for execution by beheading, associated with revolutionary France"],
          ["Jacobins", "Radical revolutionary political club led by figures such as Robespierre"],
          ["Flight to Varennes", "June 1791 attempt by Louis XVI and his family to escape Paris, which damaged trust in the monarchy"]
        ],
        extras: [
          ["Which was a long-term cause of the French Revolution?", "The Third Estate paid most taxes while nobles and clergy enjoyed privileges", ["Napoleon invaded Russia in 1812", "The Black Death reached France", "The storming of the Bastille happened in 1799"], "The unfair tax system, Enlightenment criticism of absolute rule and France's enormous war debts created deep resentment before 1789.", "core"],
          ["Why did the Third Estate declare itself the National Assembly?", "Its deputies demanded voting by head and feared the privileged estates would block reform", ["Louis XVI ordered them to abolish the monarchy", "The clergy asked them to seize the Bastille", "They wanted to restore the feudal system"], "When the Estates-General deadlocked over voting, the Third Estate invited sympathetic clergy and nobles to join it and claimed to speak for the nation.", "core"],
          ["Why was the storming of the Bastille significant?", "It showed the king could not control Paris and became a symbol of resistance to tyranny", ["It freed hundreds of political prisoners who led the revolution", "It marked the execution of Louis XVI", "It was a French victory over Austria"], "The Bastille held few prisoners in 1789, but its fall showed that royal troops could not suppress Parisian crowds and gave the revolution military momentum.", "stretch"],
          ["Why was Louis XVI executed in January 1793?", "The new republic put him on trial for treason and feared he would aid foreign enemies", ["He had ordered the storming of the Bastille", "He refused to sign the Declaration of Rights in 1789", "He tried to flee to Britain in 1792"], "After the monarchy was abolished in September 1792, the National Convention tried Louis for treason. A narrow majority voted for death, deepening divisions at home and abroad.", "core"],
          ["What was the main aim of the Reign of Terror?", "To crush counter-revolution and foreign threats through fear and emergency powers", ["To give all citizens complete freedom of speech", "To restore Louis XVI to the throne", "To end the war with Austria immediately"], "The Committee of Public Safety used emergency powers, revolutionary tribunals and mass executions to suppress internal enemies while France faced invasion and revolt.", "core"],
          ["Why did Robespierre lose power in 1794?", "His fellow revolutionaries feared for their own lives and turned against him", ["He was defeated by the Prussian army at Waterloo", "He declared himself king of France", "He tried to restore the Ancien Régime"], "After overseeing the Terror, Robespierre was arrested in July 1794 with his allies and executed. The Terror ended soon afterwards.", "stretch"],
          ["Which statement best assesses the revolution by 1794?", "It ended feudal privilege and declared equal rights, but produced war, terror and dictatorship", ["It peacefully created a stable constitutional monarchy", "It changed nothing about French law or society", "It immediately gave women the vote and ended poverty"], "The revolution transformed law, citizenship and government, but political divisions, war and the Terror showed how unstable the new order remained.", "stretch"]
        ]
      },
      {
        id: "empire-india",
        year: 8,
        name: "The British Empire & India",
        unit: "World history",
        blurb: "How the East India Company, the Raj and Indian resistance shaped modern South Asia.",
        gen: "chron-empire-india",
        facts: [
          ["British Empire", "Global network of colonies, protectorates and dominions ruled or influenced by Britain, largest in the 1920s"],
          ["East India Company", "Joint-stock company that gained trading rights in India and took political control after 1757"],
          ["Battle of Plassey", "1757 victory of the East India Company over the Nawab of Bengal, a key step to British control"],
          ["Mughal Empire", "Muslim dynasty that ruled much of India until its power declined in the 1700s and 1800s"],
          ["Sepoy Rebellion", "1857–58 uprising against East India Company rule, sparked by sepoys and joined by many civilians"],
          ["Greased cartridges", "Rumoured animal fat on rifle cartridges that offended Hindu and Muslim sepoys and helped spark the 1857 rebellion"],
          ["Government of India Act 1858", "Law transferring India from East India Company rule to direct British Crown control"],
          ["British Raj", "Direct Crown rule over India from 1858 to 1947"],
          ["Viceroy", "Crown's senior representative in India after 1858, such as Lord Curzon"],
          ["Indian National Congress", "Political party founded in 1885 that campaigned for greater Indian representation and later independence"],
          ["Muslim League", "Political organisation founded in 1906 to represent Muslim interests in British India"],
          ["Jallianwala Bagh massacre", "1919 killing of hundreds of unarmed Indians by British troops under General Dyer at Amritsar"],
          ["Mahatma Gandhi", "Leader of the Indian independence movement who used non-violent civil disobedience"],
          ["Salt March", "1930 protest led by Gandhi against the British salt tax, marching about 240 miles to Dandi"],
          ["Quit India Movement", "1942 mass campaign demanding an immediate end to British rule"],
          ["Indian Independence Act 1947", "Law that divided British India into India and Pakistan and ended British rule"]
        ],
        extras: [
          ["How did the East India Company gain control of Bengal?", "It used military victories such as Plassey, local alliances and the decline of Mughal power", ["The Mughal emperor gave Bengal to Britain in 1600", "A peaceful vote by Bengali peasants invited the Company to rule", "The French army conquered Bengal for Britain"], "After Plassey in 1757, the Company gained the right to collect revenue in Bengal. It expanded its armies and territory while nominally owing loyalty to the Mughal emperor.", "core"],
          ["Which grievance helped spark the Sepoy Rebellion of 1857?", "Rumours about greased cartridges, annexations of Indian states and fear of forced conversion", ["The British had abolished the Mughal Empire in 1757", "The Salt March had just taken place", "Gandhi had called for immediate independence"], "The cartridges were one trigger. Wider anger came from the Doctrine of Lapse, the annexation of Awadh, low pay and fears that British reforms threatened religion and status.", "core"],
          ["What changed after the 1857 rebellion?", "The East India Company was abolished and India came under direct Crown rule", ["British officials left India completely", "The Mughal Empire was restored with full power", "India became an independent democracy"], "The Government of India Act 1858 transferred power to the Crown. The army was reorganised and princes were courted as allies under a policy of divide and rule.", "core"],
          ["Why did some Indians welcome British-built railways and telegraphs?", "They improved transport, trade and communication, though they mainly served British interests", ["They gave every Indian the right to vote", "They ended all famines in India", "They were built without any Indian labour or money"], "Railways, telegraphs and schools created new opportunities, but Indians paid taxes for them and had little political power over how they were used.", "stretch"],
          ["Why did the Jallianwala Bagh massacre damage British rule in India?", "It exposed the brutality of colonial rule and turned many moderates towards nationalism", ["It led to immediate Indian independence in 1919", "It was carried out by Indian nationalists against British troops", "It happened in London and was ignored in India"], "Brigadier-General Dyer ordered troops to fire on a crowded peaceful gathering at Amritsar in April 1919. The killings caused outrage and strengthened demands for self-rule.", "core"],
          ["Why was the Salt March effective as a protest?", "It broke an unjust tax law publicly and non-violently, attracting worldwide attention", ["It seized the British Parliament in London", "It used violence to drive out British troops", "It convinced the British to leave India immediately in 1930"], "Gandhi marched to Dandi and made salt from seawater, defying the British monopoly. Thousands joined him and the world saw the moral force of non-violent civil disobedience.", "stretch"],
          ["Why did Britain leave India in 1947?", "Wartime pressure, mass nationalism, economic strain and the demand for Pakistan made continued rule impossible", ["The British economy was stronger than ever after 1945", "The Indian National Congress and Muslim League opposed independence", "The United Nations ordered Britain to leave in 1945"], "World War II weakened Britain, the Quit India Movement and mutinies showed resistance, and both Congress and the Muslim League demanded self-rule. Partition followed amid terrible violence.", "stretch"]
        ]
      },
      /* ───────────────────────── YEAR 9 ───────────────────────── */
      {
        id: "world-war-one",
        year: 9,
        name: "World War I",
        unit: "World history",
        blurb: "Causes, trench warfare, the home front and the peace settlement of 1919.",
        facts: [
          ["28 June 1914", "Assassination of Archduke Franz Ferdinand in Sarajevo"],
          ["Triple Entente", "Partnership linking France, Russia and Britain before 1914"],
          ["Schlieffen Plan", "German strategy to defeat France quickly through Belgium before turning east to fight Russia"],
          ["Militarism", "Race by European powers to build large armies and navies, especially battleships"],
          ["Trench warfare", "Fighting from long dug-out defences stretching from the Swiss border to the sea"],
          ["No man's land", "Dangerous strip of open ground between opposing front-line trenches"],
          ["Battle of the Somme", "1916 British-led offensive; on its first day the British Army suffered about 57,000 casualties"],
          ["Battle of Verdun", "1916 German offensive against France designed to bleed the French army white"],
          ["Gallipoli", "1915 Allied campaign to capture the Dardanelles and knock the Ottoman Empire out of the war; it failed"],
          ["Lusitania", "British passenger liner sunk by a German U-boat in May 1915, killing 1,198 people"],
          ["Zimmermann Telegram", "1917 German proposal for an alliance with Mexico, intercepted by Britain and published"],
          ["Treaty of Versailles", "1919 peace settlement with Germany, including reparations, territorial losses and war guilt"],
          ["Armistice", "Agreement to stop fighting on 11 November 1918 that ended the fighting on the Western Front"],
          ["Conscription", "Compulsory military service introduced in Britain in 1916"],
          ["Propaganda", "Information designed to influence public opinion, used to encourage recruitment and patriotic support"]
        ],
        extras: [
          ["Which event was the immediate trigger for World War I?", "The assassination of Archduke Franz Ferdinand in Sarajevo", ["The German invasion of Poland", "The sinking of the Lusitania", "The signing of the Treaty of Versailles"], "The assassination on 28 June 1914 set off the July Crisis. Alliances, militarism and mobilisation plans turned a local dispute into a European war.", "foundation"],
          ["Why did the Schlieffen Plan fail?", "Belgium resisted, Britain declared war and France stopped the German advance at the Marne", ["Russia refused to mobilise its army", "Germany sent no troops through Belgium", "Britain fought on Germany's side"], "German troops were delayed in Belgium and weakened as they advanced. Russia mobilised faster than expected and the French counter-attacked at the Marne in September 1914.", "core"],
          ["Why did the USA enter World War I in April 1917?", "Germany resumed unrestricted submarine warfare and the Zimmermann Telegram was published", ["Germany invaded the USA through Canada", "The USA had signed the Triple Entente in 1904", "The Ottoman Empire attacked New York"], "The Lusitania sinking in 1915 angered Americans, but unrestricted U-boat attacks on US shipping and the Zimmermann plot pushed President Wilson to ask Congress for war.", "core"],
          ["Why was the first day of the Somme so costly for Britain?", "Soldiers attacked well-defended German positions after a week of bombardment that failed to destroy the wire and bunkers", ["Britain had no artillery at all", "The German army had already surrendered", "British troops attacked without any plan"], "The preliminary bombardment did not cut the barbed wire or destroy deep dugouts. Advancing in waves across open ground, British troops suffered about 57,000 casualties on 1 July 1916.", "stretch"],
          ["Why was the Treaty of Versailles deeply unpopular in Germany?", "It forced Germany to accept war guilt, pay reparations, disarm and give up territory", ["It gave Germany control of France", "It allowed Germany to keep a huge navy and air force", "It made Germany part of the League of Nations immediately"], "Germans called the treaty a 'Diktat'. Article 231, the war guilt clause, and the £6.6 billion reparations bill caused lasting resentment and helped undermine the Weimar Republic.", "core"],
          ["Which best describes the role of women on the British home front?", "Many took paid jobs in factories, transport and farms while also running households", ["No women worked outside the home during the war", "Women were allowed to fight in front-line trenches", "Women were banned from munitions factories"], "With millions of men in the forces, women worked as bus conductors, munitions workers, farm labourers and nurses, helping change attitudes towards women's work.", "core"],
          ["A 1915 recruitment poster shows a father being asked by his daughter, 'Daddy, what did YOU do in the Great War?' What is the poster's purpose?", "To shame men into enlisting by suggesting they would regret not serving", ["To give accurate information about army pay", "To persuade women to join the army", "To celebrate conscientious objectors"], "The poster uses emotional pressure and the idea of duty and shame. It is propaganda, so it tells us about government aims rather than the full reality of war.", "stretch"]
        ]
      },
      {
        id: "weimar-nazi-germany",
        year: 9,
        name: "Weimar & Nazi Germany",
        unit: "World history",
        blurb: "Democracy under strain, the Depression and how Hitler turned crisis into dictatorship.",
        gen: "chron-weimar",
        facts: [
          ["Weimar Republic", "German democracy established in 1919 after the Kaiser abdicated at the end of World War I"],
          ["Treaty of Versailles", "1919 peace treaty that imposed reparations, army limits and territorial losses on Germany"],
          ["Hyperinflation", "Period in 1923 when German money lost value so fast that prices rose daily"],
          ["Article 48", "Weimar constitution rule allowing the president to rule by emergency decree in a crisis"],
          ["Proportional representation", "Voting system that allocated seats by share of votes, making coalitions and unstable governments common"],
          ["Wall Street Crash", "October 1929 stock market collapse that triggered a global depression and mass unemployment in Germany"],
          ["Adolf Hitler", "Leader of the Nazi Party who became Chancellor in January 1933"],
          ["Nazi Party", "Far-right party led by Hitler that gained support during the Depression with promises of jobs and strong leadership"],
          ["SA (Stormtroopers)", "Nazi paramilitary group that intimidated opponents and disrupted meetings"],
          ["Reichstag Fire", "February 1933 fire used by the Nazis to blame communists and justify emergency powers"],
          ["Enabling Act", "March 1933 law allowing Hitler's government to make laws without the Reichstag for four years"],
          ["Joseph Goebbels", "Nazi Minister of Propaganda who controlled newspapers, radio, films and rallies"],
          ["Hitler Youth", "Nazi organisation that trained boys and girls in Nazi ideas through activities, camps and uniforms"],
          ["Nuremberg Laws", "1935 laws that removed Jewish citizenship rights and banned marriages between Jewish and non-Jewish Germans"],
          ["Kristallnacht", "November 1938 state-backed attacks on Jewish homes, businesses and synagogues across Germany and Austria"]
        ],
        extras: [
          ["Why was the Weimar Republic unpopular with many Germans from the start?", "It was linked to defeat in World War I and the hated Treaty of Versailles", ["It immediately banned all political parties", "It was created by the Nazi Party", "It won a war against France in 1919"], "Right-wing nationalists spread the 'stab in the back' myth and called politicians who signed the armistice 'November Criminals'. The Treaty was seen as a national humiliation.", "core"],
          ["Why did France and Belgium occupy the Ruhr in January 1923?", "Germany failed to pay reparations, so they seized its industrial heartland", ["Germany invaded Belgium again in 1923", "The League of Nations ordered them to take German factories", "German workers asked them to run the factories"], "When Germany defaulted, France and Belgium occupied the Ruhr. The government encouraged passive resistance, printed more money and hyperinflation spiralled out of control.", "core"],
          ["Which best describes the 'Golden Years' of 1924–29?", "Economic and cultural recovery that depended heavily on US loans", ["A period when the Nazi Party won a majority in the Reichstag", "A time when hyperinflation grew worse every year", "A period when Germany abolished the Weimar constitution"], "Stresemann's policies brought a new currency, the Dawes Plan and cultural innovation. But recovery was fragile, and the Wall Street Crash exposed that dependence in 1929.", "stretch"],
          ["Why did Nazi support grow after the Wall Street Crash?", "Unemployment and poverty made desperate voters turn to a party promising jobs and strong leadership", ["Germany's economy grew rapidly after 1929", "The Nazi Party promised to restore the Kaiser immediately", "The Weimar government banned all other parties in 1930"], "By early 1933 around six million Germans were unemployed. Nazi propaganda offered scapegoats and simple solutions, while SA violence and fear of communism pushed some voters to the right.", "core"],
          ["How did the Reichstag Fire help Hitler in February 1933?", "It was used to suspend civil liberties and arrest communists before the March election", ["It destroyed Hitler's chancellery and killed him", "It led to a communist takeover of Germany", "It forced President Hindenburg to resign"], "The Nazis blamed the communists. The emergency decree suspended freedom of speech and assembly, allowing mass arrests of KPD members and intimidation of opponents.", "stretch"],
          ["What was the main purpose of the Enabling Act in March 1933?", "To let Hitler make laws without the Reichstag, giving him legal cover for dictatorship", ["To make Germany a communist state", "To restore the powers of the Kaiser", "To ban the Nazi Party"], "Passed after the Reichstag Fire and the arrest of communist deputies, the Act allowed Hitler's government to legislate without parliamentary approval for four years.", "core"],
          ["What methods did the Nazis use to control young people?", "The Hitler Youth and school lessons taught Nazi racial ideas and loyalty to Hitler", ["They banned all youth groups and closed every school", "They encouraged children to criticise Hitler openly", "They gave all young people the vote at age 14"], "The Hitler Youth offered camps, sport and uniforms. For boys it prepared them for war; for girls it emphasised motherhood and domestic roles. Membership became compulsory in 1936.", "core"],
          ["Why did the Nuremberg Laws matter?", "They turned antisemitism into official law by removing Jewish citizenship rights and banning mixed marriages", ["They gave Jewish Germans extra voting rights", "They ended all antisemitism in Germany", "They applied only to foreign tourists"], "The 1935 laws defined who counted as Jewish and stripped Jewish people of basic rights. They were a major step towards the genocide of the Holocaust.", "stretch"]
        ]
      },
      {
        id: "world-war-two-holocaust",
        year: 9,
        name: "World War II & the Holocaust",
        unit: "World history",
        blurb: "The global conflict and the Nazi genocide of six million European Jews.",
        gen: "chron-ww2",
        facts: [
          ["Appeasement", "British and French policy of giving in to Hitler's demands before 1939 to avoid war"],
          ["Blitzkrieg", "German 'lightning war' using tanks, aircraft and infantry together for rapid attacks"],
          ["Dunkirk", "May–June 1940 evacuation of over 338,000 Allied soldiers from beaches in northern France"],
          ["Battle of Britain", "1940 air campaign in which the RAF defended Britain against the German Luftwaffe"],
          ["Operation Barbarossa", "June 1941 German invasion of the Soviet Union, opening the Eastern Front"],
          ["Pearl Harbor", "7 December 1941 Japanese attack on the US naval base in Hawaii that brought the USA into the war"],
          ["Blitz", "German bombing campaign against British cities from September 1940 to May 1941"],
          ["D-Day", "6 June 1944 Allied landings in Normandy that opened a major Western Front"],
          ["Holocaust", "Nazi genocide of six million European Jews during World War II, alongside the persecution of other groups"],
          ["Antisemitism", "Hostility, prejudice or discrimination against Jewish people"],
          ["Ghetto", "Enclosed area such as the Warsaw Ghetto where Jews were forced to live under terrible conditions before deportations"],
          ["Wannsee Conference", "January 1942 meeting where Nazi leaders coordinated plans for the deportation and murder of Europe's Jews"],
          ["Auschwitz-Birkenau", "Largest Nazi concentration and extermination camp, where over one million people were murdered"],
          ["Kindertransport", "Rescue effort that brought about 10,000 mostly Jewish children from Nazi-occupied Europe to Britain before and at the start of the war"],
          ["Winston Churchill", "British Prime Minister from May 1940 who led Britain through the war and refused to negotiate with Hitler"]
        ],
        extras: [
          ["Why did Britain and France declare war on Germany in September 1939?", "Germany invaded Poland despite their warnings to withdraw", ["Germany invaded the Soviet Union", "Japan attacked Pearl Harbor", "Germany signed a treaty with the USSR"], "Britain and France had promised to defend Poland. When Hitler invaded on 1 September 1939, they declared war two days later.", "foundation"],
          ["Why did appeasement fail?", "Hitler repeatedly broke promises and kept expanding, while Britain and France avoided confronting him until 1939", ["Hitler kept every promise made at Munich", "The League of Nations successfully stopped German expansion", "Britain and France refused to negotiate with Hitler at all"], "The Munich Agreement in 1938 handed over the Sudetenland for a promise of peace. Hitler took the rest of Czechoslovakia in March 1939, proving appeasement had not secured peace.", "core"],
          ["Why was Dunkirk described as a 'miracle of deliverance'?", "Hundreds of thousands of trapped soldiers were rescued by naval and civilian boats, though much equipment was lost", ["The British army defeated the German army in France", "No British soldiers were evacuated from France", "The USA entered the war that week"], "Operation Dynamo rescued over 338,000 Allied troops. It was a military retreat, but it saved the army and gave Britain a morale boost.", "stretch"],
          ["Why was the Battle of Britain important?", "It stopped Germany from winning air superiority, so Hitler postponed his invasion plan", ["It marked the end of World War II", "It brought the USA into the war against Japan", "It was fought entirely at sea"], "RAF fighters, radar and the Dowding system helped defeat the Luftwaffe's attempt to gain air superiority. Hitler postponed Operation Sea Lion in September 1940.", "core"],
          ["What was the purpose of the Wannsee Conference in January 1942?", "To coordinate the Nazi state's plans for the deportation and mass murder of European Jews", ["To plan the invasion of Britain", "To discuss peace terms with Britain and the USA", "To organise the rescue of Jewish children"], "Senior Nazi officials and civil servants met near Berlin to organise the 'Final Solution'. The genocide was already underway in some areas; Wannsee coordinated it across Europe.", "stretch"],
          ["Which statement about the Holocaust is accurate?", "Six million Jewish people were murdered in a state-organised genocide, alongside Roma, disabled people and other victims", ["It was a single battle between Germany and the USSR", "Only foreign Jews were targeted, not German Jews", "It ended before World War II began"], "The Nazis and their collaborators systematically murdered six million Jews. Roma, disabled people, LGBTQ+ people, Polish people, Soviet prisoners of war and political opponents were also persecuted and killed.", "core"],
          ["Why was the Kindertransport both a rescue and a tragedy?", "It saved around 10,000 children, but most never saw their parents again", ["It rescued entire families together", "It was organised by the Nazi government as a propaganda campaign", "It brought children to Britain after the war ended"], "After Kristallnacht, Britain relaxed immigration rules for unaccompanied children. Most parents were later murdered in the Holocaust, and many children lost their families.", "stretch"],
          ["A Nazi report describes deporting Jews as 'resettlement in the east'. Why is this wording significant?", "It was a euphemism used to disguise mass murder and deceive victims", ["It proves the Nazis were honest about their actions", "It was written by Jewish survivors", "It shows that no deportations took place"], "Nazi officials used coded language such as 'Final Solution' and 'resettlement' to hide the genocide. Historians read such sources critically because they were designed to conceal crimes.", "stretch"]
        ]
      },
      {
        id: "cold-war",
        year: 9,
        name: "The Cold War",
        unit: "World history",
        blurb: "Superpower rivalry, nuclear fear and the long division of Europe and the world.",
        gen: "chron-cold-war",
        facts: [
          ["Cold War", "Rivalry between the capitalist USA and communist USSR from 1945 to 1991 that stopped short of direct fighting between them"],
          ["Capitalism", "Economic system based on private ownership, trade and profit, championed by the USA"],
          ["Communism", "Single-party system with state-owned industry aiming for equality, championed by the USSR"],
          ["Containment", "US policy of stopping the spread of communism around the world"],
          ["Truman Doctrine", "1947 US pledge to support countries resisting communism, first applied to Greece and Turkey"],
          ["Marshall Plan", "US programme from 1948 giving billions of dollars to rebuild Western Europe and weaken communist appeal"],
          ["Berlin Blockade", "1948–49 Soviet attempt to cut off West Berlin; answered by the Western airlift"],
          ["NATO", "Military alliance formed in 1949 by the USA, Canada and Western European countries"],
          ["Warsaw Pact", "Soviet-led military alliance formed in 1955 in response to NATO"],
          ["Iron Curtain", "Term popularised by Churchill for the dividing line between communist Eastern Europe and the capitalist West"],
          ["Cuban Missile Crisis", "October 1962 confrontation over Soviet nuclear missiles in Cuba, the closest the world came to nuclear war"],
          ["Vietnam War", "Long conflict in which the USA failed to prevent communist North Vietnam from uniting the country in 1975"],
          ["Berlin Wall", "Barrier built in 1961 to stop East Germans escaping to the West; it fell in 1989"],
          ["Glasnost", "Policy of openness introduced by Mikhail Gorbachev in the late 1980s"],
          ["Perestroika", "Gorbachev's reforms to restructure the Soviet economy and political system in the late 1980s"],
          ["Mikhail Gorbachev", "Soviet leader from 1985 whose reforms and refusal to use force helped end the Cold War"]
        ],
        extras: [
          ["Why did the USA and USSR become rivals after World War II?", "Their opposing ideologies, wartime suspicions and competing claims over post-war Europe created deep mistrust", ["They had fought on opposite sides during World War II", "The USA wanted to spread communism across Europe", "The USSR joined NATO in 1945"], "The USA championed capitalism and democracy; the USSR championed communism and one-party rule. Disputes over Germany and Eastern Europe turned difference into rivalry.", "core"],
          ["Why did the USSR blockade West Berlin in 1948?", "Stalin wanted to push Western influence out of Berlin and weaken its status as a showcase for capitalism", ["West Berlin had invaded East Germany", "The USA had built the Berlin Wall first", "NATO forces had attacked Soviet bases"], "West Berlin lay deep inside the Soviet zone. When Britain, France and the USA introduced a new currency and moved towards a West German state, Stalin cut off land access.", "core"],
          ["Why was the Berlin Airlift a success for the West?", "Western planes supplied the city for nearly a year, showing commitment without starting a war", ["It ended communism in Eastern Europe", "It destroyed the Soviet air force", "It forced Stalin to hand over East Germany to NATO"], "The airlift kept West Berlin supplied with food and coal. Stalin lifted the blockade in May 1949, and the crisis speeded up the creation of NATO and two German states.", "stretch"],
          ["Why was the Cuban Missile Crisis so dangerous?", "The USA and USSR came close to nuclear war over Soviet missiles stationed in Cuba", ["Soviet troops invaded Florida", "Cuba attacked the Soviet Union", "The USA and USSR signed a formal military alliance"], "After U-2 spy planes found missile sites, Kennedy imposed a naval quarantine. Secret negotiations ended the crisis: the USSR removed missiles from Cuba and the USA secretly agreed to remove missiles from Turkey.", "core"],
          ["What was the result of the Cuban Missile Crisis?", "A hotline and test-ban treaty followed, as both sides sought to reduce the risk of nuclear war", ["The USA immediately invaded Cuba", "Cuba joined NATO", "The Soviet Union won control of Berlin"], "Both leaders gained reasons to ease tension. A direct telephone hotline was set up in 1963 and the Limited Test Ban Treaty was signed, though the arms race soon continued.", "stretch"],
          ["Why did the Berlin Wall fall in November 1989?", "Mass protests and Gorbachev's refusal to use Soviet troops allowed East Germany to open its borders", ["NATO troops invaded East Berlin", "The USSR officially joined the European Union", "East Germany won a war against West Germany"], "Growing protests and the reform movement across Eastern Europe forced the East German government to relax travel restrictions. Crowds crossed the Wall on 9 November 1989.", "core"],
          ["Why did the Warsaw Pact countries build the Berlin Wall in 1961?", "East Germany was losing skilled workers and young people to the prosperous West", ["To stop NATO tanks entering East Berlin", "To keep West Germans out of East Germany", "To help tourists visit both sides of the city"], "By 1961 around 2.7 million East Germans had fled west, many through Berlin. The Wall stopped the exodus and became the symbol of a divided Europe.", "core"],
          ["Why did the Cold War end around 1991?", "Gorbachev's reforms, economic weakness and nationalism weakened the USSR and its control over Eastern Europe", ["NATO conquered the Soviet Union in a land war", "The USA and USSR merged into one country", "China invaded the Soviet Union"], "Stagnation, the costly arms race and the Afghan war strained the USSR. Gorbachev's reforms and refusal to intervene let Eastern European states break free, and the USSR dissolved in December 1991.", "stretch"]
        ]
      },
      {
        id: "civil-rights-decolonisation",
        year: 9,
        name: "Civil rights & decolonisation",
        unit: "World history",
        blurb: "Independence across empires and the struggle for racial equality in the USA and Britain.",
        facts: [
          ["Decolonisation", "Process by which colonies became independent from European empires, especially after 1945"],
          ["Indian independence", "1947 end of British rule in India, accompanied by partition into India and Pakistan"],
          ["Ghana", "First British African colony to gain independence, in 1957; led by Kwame Nkrumah"],
          ["Kwame Nkrumah", "First Prime Minister and President of independent Ghana, who promoted Pan-Africanism"],
          ["Apartheid", "System of racial segregation and white minority rule in South Africa from 1948 to the early 1990s"],
          ["Nelson Mandela", "Anti-apartheid leader imprisoned for 27 years who became South Africa's first Black president in 1994"],
          ["Suez Crisis", "1956 confrontation after Egypt nationalised the Suez Canal; Britain and France backed down under international pressure"],
          ["Windrush generation", "Caribbean migrants who came to Britain from 1948, many invited to help rebuild the post-war economy"],
          ["Brown v Board of Education", "1954 Supreme Court ruling that segregated schools were unconstitutional"],
          ["Rosa Parks", "Civil rights activist whose refusal to give up her bus seat in Montgomery in 1955 sparked a year-long boycott"],
          ["Montgomery Bus Boycott", "1955–56 mass protest that led the Supreme Court to ban segregation on city buses"],
          ["Martin Luther King Jr.", "Baptist minister who led non-violent protests for civil rights and won the Nobel Peace Prize in 1964"],
          ["Civil Rights Act 1964", "US law that banned segregation in public places and discrimination in employment"],
          ["Voting Rights Act 1965", "US law that secured federal protection for Black Americans' right to vote"],
          ["Black Power", "Movement emphasising Black pride, self-reliance and political power, associated with figures like Malcolm X and Stokely Carmichael"],
          ["Malcolm X", "Black nationalist leader who advocated self-defence and Black empowerment before his assassination in 1965"]
        ],
        extras: [
          ["Why did decolonisation speed up after 1945?", "World War II weakened European economies and strengthened anti-colonial nationalism", ["European empires became richer and stronger after 1945", "Colonies had no educated leaders or organisations", "The USA and USSR both wanted to restore European empires"], "Britain and France were exhausted and indebted. Nationalist movements, the Atlantic Charter and pressure from the USA and USSR made empire harder to justify.", "core"],
          ["Why was India partitioned in 1947?", "The Muslim League demanded a separate state, while Congress wanted a united India, and Britain rushed withdrawal", ["Britain wanted to keep India as one colony", "India had never had Muslim or Hindu communities", "The United Nations divided India by force"], "Jinnah's Muslim League demanded Pakistan; Nehru's Congress opposed partition. Communal violence and the end of British will to stay led to the Radcliffe Line and mass migration.", "stretch"],
          ["Why was the Suez Crisis a turning point for Britain?", "Britain failed to regain control of the canal and was forced to withdraw under US and international pressure", ["Britain gained a permanent military base in Egypt", "Egypt joined the British Commonwealth", "The crisis led to the collapse of the Soviet Union"], "Britain, France and Israel invaded Egypt after Nasser nationalised the canal in 1956. US opposition and UN pressure forced withdrawal, exposing Britain's reduced global power.", "stretch"],
          ["Why did Caribbean migrants come to Britain on the Windrush and later ships?", "Britain needed workers after the war, and the 1948 British Nationality Act gave Commonwealth citizens the right to settle", ["They were forced to leave their homes by the British army", "They came only for short holidays", "The British government paid them to leave the Caribbean"], "Post-war labour shortages in transport, hospitals and factories drew migrants. Many faced racism and poor housing despite official citizenship.", "core"],
          ["Why was Brown v Board of Education important?", "It ruled that segregated schools were unconstitutional and overturned 'separate but equal' in education", ["It ended all racism in the USA immediately", "It legalised segregation in schools", "It gave Black Americans the right to vote"], "The 1954 unanimous ruling rejected racial segregation in public schools. Implementation was slow and resisted, but it gave the civil rights movement a powerful legal foundation.", "core"],
          ["Why was the Montgomery Bus Boycott successful?", "Sustained community organisation, carpooling and economic pressure forced the bus company to change after a court ruling", ["Rosa Parks was the first person ever to refuse to give up a seat", "The boycott lasted only one day", "The Supreme Court ordered all buses to stop running"], "The Black community walked, shared cars and organised for 381 days. The Supreme Court ruled bus segregation unconstitutional in Browder v Gayle, and the boycott made Martin Luther King Jr. a national figure.", "core"],
          ["What did the Civil Rights Act 1964 achieve?", "It banned segregation in public places and racial discrimination in employment", ["It gave every Black American the vote immediately", "It ended poverty in the USA", "It made Martin Luther King Jr. president"], "Signed by President Johnson, the Act outlawed segregation in public accommodation and discrimination in employment and federally funded programmes. The Voting Rights Act followed in 1965.", "core"],
          ["Why did many young activists turn to Black Power after 1965?", "They were frustrated that legal reforms had not ended poverty, police violence and discrimination in the North", ["Martin Luther King Jr. had called for armed revolution", "The Civil Rights Act had restored slavery", "The Supreme Court had banned all protests"], "Watts and other uprisings exposed northern inequality. Black Power emphasised racial pride, self-defence and community control; critics feared it would divide the movement, but it shaped Black studies and organising.", "stretch"]
        ]
      },
      /* ───────────────────────── YEAR 10 ───────────────────────── */
      {
        id: "medicine-through-time",
        year: 10,
        name: "Medicine in Britain, c1250–present",
        unit: "Thematic study",
        blurb: "Continuity and breakthrough in ideas, treatments, surgery and public health.",
        gen: "chron-medicine",
        facts: [
          ["Four humours", "Theory that health depended on balancing blood, phlegm, yellow bile and black bile"],
          ["Miasma", "Belief that disease was spread by bad air or unpleasant smells"],
          ["Galen", "Roman physician whose writings were accepted as truth by the Church and taught for centuries"],
          ["Catholic Church", "Institution that preserved ancient medical texts and taught that prayer and pilgrimage could cure illness"],
          ["Vesalius", "Anatomical scientist whose 1543 book On the Fabric of the Human Body corrected many of Galen's errors"],
          ["William Harvey", "Physician who proved in 1628 that blood circulates around the body and is pumped by the heart"],
          ["Great Plague of 1665", "Last major outbreak of bubonic plague in London, which killed about 100,000 people"],
          ["Edward Jenner", "Physician who developed the smallpox vaccine in 1796 using cowpox"],
          ["Germ theory", "Theory that microscopic germs cause many diseases, supported by Pasteur and Koch in the 1860s–80s"],
          ["Louis Pasteur", "French scientist whose experiments on fermentation and microbes supported germ theory"],
          ["Robert Koch", "German scientist who identified specific bacteria causing anthrax, tuberculosis and cholera"],
          ["Joseph Lister", "Surgeon who used carbolic acid from 1865 to reduce infection in wounds and operating theatres"],
          ["James Simpson", "Scottish doctor who discovered chloroform could be used as an anaesthetic in 1847"],
          ["John Snow", "Physician who traced the 1854 Broad Street cholera outbreak to a contaminated water pump"],
          ["NHS", "National Health Service founded in 1948, providing free healthcare at the point of use"],
          ["Penicillin", "Antibiotic discovered by Alexander Fleming in 1928 from mould, later mass-produced to treat infections"],
          ["DNA", "Molecule carrying genetic information; its double-helix structure was described by Watson and Crick in 1953"]
        ],
        extras: [
          ["Why did medieval physicians rely on the four humours and miasma?", "These ideas came from Galen and Hippocrates and were accepted by the Church and universities", ["They had been proven by laboratory experiments", "They were invented by Edward Jenner in 1796", "They were based on the invention of the microscope"], "Ancient texts were treated as authorities, and the Church controlled medical teaching. No one understood germs, so imbalance and bad air seemed convincing explanations.", "core"],
          ["Which is the best example of continuity in medicine between 1250 and 1700?", "Most treatments still relied on bleeding, purging, herbs and prayer", ["Dissection became a normal part of medical training", "The printing press spread new medical ideas", "The Great Plague led to quarantine and official public health measures"], "Although Vesalius and Harvey challenged old anatomy and ideas spread through print, everyday treatment and beliefs about disease changed slowly.", "stretch"],
          ["Why was Jenner's smallpox vaccination opposed by some people?", "Doctors feared losing income, many did not understand how it worked and some had religious objections", ["Cowpox had already been proved to cause smallpox", "Jenner was a French spy", "Parliament had made vaccination illegal in 1796"], "Inoculation was profitable for doctors, and using cowpox seemed strange and risky. Jenner's evidence was strong but it took time for vaccination to become widely accepted.", "stretch"],
          ["Why was germ theory a turning point in medicine?", "It identified microbes as causes of disease, leading to vaccines, antiseptics and public health reform", ["It proved that miasma caused all illness", "It convinced doctors to stop washing their hands", "It ended all surgery until 1948"], "Pasteur and Koch showed that specific germs caused specific diseases. This gave doctors a scientific basis for prevention and treatment.", "core"],
          ["How did Joseph Lister reduce deaths after surgery?", "He used carbolic acid to kill germs on wounds, instruments and dressings", ["He gave patients chloroform to stop infection", "He moved operations into dirty theatres", "He banned all surgery on the poor"], "Lister applied germ theory to surgery. Antiseptics dramatically reduced infection, though some surgeons resisted because carbolic acid irritated skin and lungs.", "core"],
          ["Why was the NHS founded in 1948?", "The Beveridge Report, wartime evidence of ill health and Labour's election victory created support for free healthcare", ["Britain had no doctors before 1948", "The USA paid for the NHS under the Marshall Plan", "The Conservative Party promised free care in 1945"], "The Beveridge Report of 1942 identified 'want, disease, ignorance, squalor and idleness'. Aneurin Bevan overcame doctors' opposition to launch the NHS on 5 July 1948.", "core"],
          ["Why was penicillin mass-produced during World War II?", "US and British governments funded production because wounded soldiers needed effective infection treatment", ["Fleming produced tonnes of it in his small London lab in 1928", "It was a chemical dye used to treat cancer", "The Nazis gave the formula to Britain"], "Fleming discovered penicillin in 1928 but could not mass-produce it. Florey and Chain purified it, and US funding and deep-tank fermentation made large supplies available by D-Day.", "stretch"],
          ["Which factor best explains the 1875 Public Health Act?", "Pressure from repeated cholera outbreaks and evidence that dirty water and poor sewers spread disease", ["A discovery that miasma was caused by cold air", "The invention of the guillotine", "The ending of all local councils"], "After the 1848–49 and 1853–54 cholera outbreaks and Snow's work, the 1875 Act forced local authorities to provide clean water, sewers and rubbish collection.", "core"]
        ]
      },
      {
        id: "weimar-nazi-germany-gcse",
        year: 10,
        name: "Weimar & Nazi Germany, 1918–39",
        unit: "Modern depth study",
        blurb: "Fragile democracy, Nazi consolidation of power and life in the Third Reich.",
        gen: "chron-weimar",
        facts: [
          ["November Criminals", "Right-wing insult for politicians who signed the 1918 armistice and later the Treaty of Versailles"],
          ["Stab in the back myth", "False claim that Germany lost World War I because socialist politicians betrayed the army at home"],
          ["Spartacist Uprising", "January 1919 communist revolt in Berlin led by Rosa Luxemburg and Karl Liebknecht, crushed by the Freikorps"],
          ["Kapp Putsch", "March 1920 right-wing attempt to overthrow the Weimar Republic, defeated by a general strike"],
          ["Ruhr occupation", "1923 French and Belgian occupation of Germany's industrial heartland after reparations defaults"],
          ["Rentenmark", "New currency introduced in November 1923 to stabilise the German economy after hyperinflation"],
          ["Dawes Plan", "1924 agreement rescheduling German reparations and providing US loans"],
          ["Gustav Stresemann", "Chancellor and Foreign Minister who guided Weimar's economic recovery and diplomatic rehabilitation"],
          ["Munich Putsch", "November 1923 failed Nazi attempt to seize power in Munich, after which Hitler was imprisoned"],
          ["Mein Kampf", "Hitler's autobiographical manifesto, written in prison after the Munich Putsch, setting out Nazi ideology"],
          ["Wall Street Crash", "October 1929 collapse of the US stock market that ended US loans and deepened Germany's economic crisis"],
          ["Heinrich Brüning", "Chancellor from 1930 to 1932 whose deflationary policies worsened unemployment and relied on Article 48"],
          ["Reichstag Fire", "February 1933 fire used by Hitler to suspend civil liberties and arrest communists"],
          ["Enabling Act", "March 1933 law allowing Hitler to make laws for four years without Reichstag approval"],
          ["Night of the Long Knives", "June–July 1934 purge in which Hitler had SA leaders such as Ernst Röhm murdered to win army support"],
          ["Strength Through Joy", "Nazi leisure organisation offering cheap holidays, theatre trips and a car savings scheme to win workers' support"],
          ["Hermann Göring", "Leading Nazi who ran the Four Year Plan and built up the Luftwaffe"],
          ["Joseph Goebbels", "Nazi Minister of Propaganda from 1933 who controlled media, film and rallies"],
          ["Nuremberg Laws", "1935 laws that stripped Jewish people of citizenship and banned marriages between Jews and non-Jewish Germans"],
          ["Kristallnacht", "November 1938 coordinated attacks on Jewish synagogues, homes and businesses"],
          ["White Rose", "Student resistance group in Munich led by Hans and Sophie Scholl, who distributed anti-Nazi leaflets and were executed in 1943"]
        ],
        extras: [
          ["Why did the Weimar Republic face serious threats from both left and right in 1919–23?", "Communists wanted revolution while nationalists blamed democracy for defeat and Versailles", ["All Germans agreed on the Treaty of Versailles", "The army refused to fight anyone after 1919", "The Nazi Party won a majority in the Reichstag in 1920"], "The Spartacists rose on the left, while the Kapp Putsch and political murders came from the right. Hyperinflation in 1923 deepened the sense of crisis.", "core"],
          ["Why did the Munich Putsch fail in November 1923?", "The Bavarian authorities withdrew support, the army and police resisted and the Nazis were disorganised", ["Hitler was already Chancellor of Germany", "The Nazi Party had no leader at the time", "The SA refused to take part in any putsch"], "The Nazis hoped to march on Berlin after seizing Munich. Police fired on the march, killing 16 Nazis. Hitler was jailed, used his trial for publicity and wrote Mein Kampf.", "core"],
          ["Why did the Nazi Party still have relatively little support in 1928?", "Weimar Germany was enjoying economic recovery and political stability", ["The Nazis had been banned since 1923", "Germany was in the middle of hyperinflation", "Hitler had left politics for the USA"], "The Nazis won only 2.6% of the vote in May 1928. Stresemann's recovery and the lack of a deep crisis kept most voters with mainstream parties.", "stretch"],
          ["Why did Chancellor Brüning's policies deepen the Depression in Germany?", "He cut spending, wages and benefits to reduce the deficit, shrinking demand further", ["He spent huge sums on public works in 1930", "He cancelled all reparations in 1929", "He nationalised every bank and factory"], "Brüning's deflationary approach made unemployment worse. By 1932 around six million were out of work, and the Reichstag became deadlocked, so government relied on Article 48 decrees.", "stretch"],
          ["Why was the Night of the Long Knives significant?", "It removed the SA leadership as a rival power and reassured the army that Hitler would rely on it", ["It ended all resistance to the Nazis inside Germany", "It was a communist attempt to seize power", "It marked the founding of the Weimar Republic"], "Hitler feared Ernst Röhm's SA wanted to replace the army. In June–July 1934 the SS murdered Röhm, other SA leaders and critics. The army then accepted Hitler's authority.", "stretch"],
          ["What was the main aim of the Strength Through Joy programme?", "To win workers' loyalty by offering leisure benefits and encouraging support for the regime", ["To organise strikes for higher wages", "To provide weapons for the army", "To train workers to run trade unions"], "The Nazis replaced independent unions with the German Labour Front. Strength Through Joy offered cheap holidays and leisure activities, while workers lost the right to bargain collectively.", "core"],
          ["Why did the Nazis hide unemployment from official figures after 1933?", "They counted women, Jews and opponents differently, used public works and conscription, and counted part-time work as employment", ["Every unemployed person was given a well-paid factory job by 1934", "The Nazis refused to create any public works schemes", "Unemployment rose continuously until 1939"], "Public works such as autobahns, rearmament and the Reich Labour Service reduced joblessness, but propaganda also manipulated statistics, for example excluding Jewish people from the workforce.", "stretch"],
          ["How did the White Rose resist the Nazi regime?", "They wrote and distributed anti-Nazi leaflets urging Germans to oppose Hitler", ["They led a mass armed uprising in Berlin in 1943", "They organised the Munich Putsch in 1923", "They ran the official Nazi youth movement"], "Hans and Sophie Scholl and friends printed leaflets in Munich in 1942–43. They were arrested in February 1943 and executed, becoming symbols of courage and moral resistance.", "core"],
          ["Why did many Germans not openly resist the Nazi regime?", "Terror, propaganda, fear of informers and the desire for stability kept most people cautious", ["No one disagreed with any Nazi policy", "The Gestapo was too small to arrest anyone at all", "Germany had no secret police before 1933"], "The SS, Gestapo and people's courts created fear. Propaganda, employment and social pressure also encouraged conformity, though resistance existed in many forms.", "stretch"]
        ]
      },
      {
        id: "elizabethan-england",
        year: 10,
        name: "Elizabethan England, 1558–88",
        unit: "British depth study",
        blurb: "The religious settlement, Catholic plots, the Spanish threat and the Armada.",
        gen: "chron-elizabeth",
        facts: [
          ["Elizabeth I", "Protestant queen who became monarch in 1558 after the death of her Catholic half-sister Mary I"],
          ["Act of Supremacy 1559", "Law that made Elizabeth the Supreme Governor of the Church of England"],
          ["Act of Uniformity 1559", "Law requiring church services to use the Book of Common Prayer and attendance on Sundays"],
          ["Religious Settlement", "Elizabeth's 1559 compromise aiming to create a Protestant church that Catholics could tolerate"],
          ["Puritans", "Radical Protestants who wanted to remove remaining Catholic practices from the Church of England"],
          ["Recusants", "Catholics who refused to attend Church of England services and paid fines"],
          ["Mary, Queen of Scots", "Catholic claimant to the English throne, imprisoned in England in 1568 and executed in 1587"],
          ["Northern Rebellion", "1569 uprising by Catholic northern earls against Elizabeth, crushed by royal forces"],
          ["Regnans in Excelsis", "1570 papal bull that declared Elizabeth a heretic and absolved Catholics from obeying her"],
          ["Ridolfi Plot", "1571 plot to assassinate Elizabeth, free Mary Queen of Scots and put her on the throne with Spanish help"],
          ["Throckmorton Plot", "1583 plot linked to Mary and funded by Spain and the Pope to replace Elizabeth with Mary"],
          ["Babington Plot", "1586 plot that provided evidence used to put Mary, Queen of Scots on trial"],
          ["Francis Walsingham", "Elizabeth's Principal Secretary and spymaster who uncovered Catholic plots"],
          ["John Hawkins", "English sailor and slave trader who raided Spanish Caribbean shipping"],
          ["Francis Drake", "English privateer who circumnavigated the globe in 1577–80 and raided Spanish treasure ships"],
          ["Treaty of Nonsuch", "1585 agreement in which Elizabeth sent troops and money to support Dutch rebels against Spain"],
          ["Spanish Armada", "1588 fleet of about 130 ships sent by Philip II to invade England, defeated by English tactics and storms"],
          ["Philip II", "Catholic King of Spain who backed plots against Elizabeth and launched the Armada"]
        ],
        extras: [
          ["Why was the Religious Settlement of 1559 a compromise?", "It restored Protestant worship but kept some Catholic features to avoid angering moderates", ["It made England fully Catholic again", "It banned all religion in England", "It gave Puritans everything they wanted"], "Elizabeth kept bishops and some vestments, used ambiguous wording about communion and fined recusants rather than executing them at first. Both Catholics and Puritans were dissatisfied.", "core"],
          ["Why did Puritans dislike the Religious Settlement?", "They wanted to remove bishops, vestments and other practices they saw as Catholic", ["They wanted England to return to Rome", "They supported Mary Queen of Scots", "They believed Elizabeth was too Protestant"], "Puritans wanted a 'godly' church with simpler worship and less hierarchy. Many conformed outwardly but pressed for further reform in Parliament and the Church.", "core"],
          ["Why was Mary, Queen of Scots such a serious threat to Elizabeth?", "She was a Catholic with a strong claim to the throne and became the focus of plots and foreign support", ["She commanded the Spanish army in Flanders", "She was Elizabeth's chosen successor", "She was a Puritan preacher"], "Mary fled to England in 1568 after losing power in Scotland. The Northern Rebellion, Ridolfi, Throckmorton and Babington plots all linked her to Catholic challenges.", "core"],
          ["Why did the Northern Rebellion of 1569 fail?", "The rebels lacked widespread support, failed to free Mary and were crushed by royal forces", ["The Pope sent a large army to help Elizabeth", "Mary Queen of Scots led the rebels to victory", "The Spanish Armada landed in Yorkshire"], "The Earls of Westmorland and Northumberland captured Durham and marched south, but most Catholics did not join. Elizabeth's forces dispersed them and hundreds were executed.", "stretch"],
          ["How did Walsingham's spy network help Elizabeth?", "It intercepted letters, used informers and uncovered plots, providing evidence against Mary", ["It negotiated peace with Spain in 1588", "It commanded the English fleet at Gravelines", "It collected the taxes that paid for the Armada"], "Walsingham placed agents in Catholic exile communities and broke coded letters. The Babington Plot letters gave the evidence that led to Mary's trial and execution in 1587.", "core"],
          ["Why did relations between England and Spain worsen by 1585?", "Elizabeth's support for Dutch rebels, English privateering and religion angered Philip II", ["Elizabeth had married Philip II in 1559", "Spain had become Protestant", "England had joined the Ottoman Empire"], "Philip saw Protestant England as a threat, especially after it helped the Dutch Revolt and allowed Drake and Hawkins to raid Spanish shipping. The Treaty of Nonsuch openly committed English troops to the Netherlands.", "stretch"],
          ["Why did the Spanish Armada fail in 1588?", "English ships and fireships broke its formation, and storms wrecked it on the voyage home", ["The Spanish fleet never left port", "England had ten times as many ships as Spain", "France sank the Armada in Calais harbour"], "The Armada planned to meet the Duke of Parma's army in Flanders. English raids, fireships at Gravelines, supply shortages and severe storms scattered and destroyed many ships.", "core"],
          ["Which statement best explains why the Armada's defeat was important?", "It boosted English Protestant confidence and became a powerful piece of anti-Spanish propaganda", ["It ended Spain's empire immediately", "It brought England and Spain into alliance", "It caused Elizabeth to lose her throne"], "England celebrated deliverance as a sign of God's favour. The war with Spain continued until 1604, but the Armada's failure strengthened Elizabeth's reputation at home and abroad.", "stretch"]
        ]
      },
      {
        id: "american-west",
        year: 10,
        name: "The American West, c1835–95",
        unit: "Period study",
        blurb: "Migration, railroads, cattle and the dispossession of Plains Indian nations.",
        gen: "chron-american-west",
        facts: [
          ["Manifest Destiny", "Belief that the USA was destined by God to expand across the North American continent"],
          ["Plains Indians", "Numerous Native American nations such as the Lakota, Comanche and Cheyenne who lived on the Great Plains"],
          ["Buffalo", "Animal central to Plains Indian life for food, clothing, shelter and tools, nearly wiped out by white hunters"],
          ["Horses", "Animal reintroduced by the Spanish that transformed Plains Indian hunting, travel and warfare"],
          ["Treaty of Fort Laramie 1851", "Agreement in which Plains nations allowed white migrants to cross their land in exchange for promises of money and protection"],
          ["Homestead Act 1862", "Law offering 160 acres of western land to settlers who farmed it for five years"],
          ["Pacific Railroad Act 1862", "Law authorising the transcontinental railroad, built mainly by Chinese and Irish labourers"],
          ["Transcontinental Railroad", "Rail line completed at Promontory Summit in 1869 that linked the eastern USA with the Pacific coast"],
          ["Gold Rush", "Mass migration to California after gold was discovered in 1848"],
          ["Cattle drives", "Moving huge herds of longhorn cattle north from Texas to rail towns such as Abilene"],
          ["Exodusters", "African American migrants who left the South for Kansas after 1879"],
          ["Sand Creek Massacre", "1864 attack by Colorado militia on a peaceful Cheyenne and Arapaho camp, killing around 150–200 people"],
          ["Little Bighorn", "June 1876 battle in which Lakota and Cheyenne warriors defeated Custer's US cavalry force"],
          ["Ghost Dance", "Spiritual movement among Plains peoples in 1889–90 promising renewal of Native life and the return of the buffalo"],
          ["Sitting Bull", "Lakota leader who resisted US expansion and was killed in 1890"],
          ["Chief Joseph", "Nez Perce leader who led his people on a long retreat toward Canada in 1877 before surrendering"],
          ["Dawes Act 1887", "Law that divided tribal land into individual farms to encourage Native Americans to adopt white ways"],
          ["Wounded Knee", "1890 massacre of Lakota men, women and children by US troops, often seen as the end of armed Plains resistance"]
        ],
        extras: [
          ["Why did white settlers move west in growing numbers after the Civil War?", "The Homestead Act offered cheap land, railroads improved access and gold and cattle promised wealth", ["The US government banned all farming in the East", "Native Americans invited settlers to share their land", "Slavery expanded into California after 1865"], "Manifest Destiny, free or cheap land, railroad advertising and economic opportunity pulled migrants west. Exodusters also fled racism and violence in the South.", "core"],
          ["Why did the railroad transform the West?", "It carried settlers, cattle, goods and troops quickly, opening markets and hastening Native dispossession", ["It made buffalo herds grow larger", "It replaced all wagon trails before 1850", "It was built without government support or land grants"], "Railroads linked eastern markets to western resources. They brought Homesteaders and hunters, transported cattle and troops, and divided the Plains with tracks and stations.", "core"],
          ["Why did the cattle boom end in the late 1880s?", "Overgrazing, barbed wire, homesteaders and severe winters destroyed the open-range system", ["Americans stopped eating beef", "The railroad refused to carry cattle", "The US government banned all cattle drives in 1865"], "Ranchers crowded the range, sheep and farmers fenced land, and the terrible winter of 1886–87 killed huge numbers of cattle. The open range was finished.", "stretch"],
          ["What was the main aim of the Dawes Act 1887?", "To break up tribal land and assimilate Native Americans as individual farmers", ["To restore all land taken from Plains nations", "To create a large Native American state", "To protect buffalo herds from hunters"], "The Act divided reservations into individual allotments. Land left over was sold to settlers, and the policy undermined tribal authority and collective ownership.", "core"],
          ["Why was the Battle of the Little Bighorn significant?", "It was the greatest Plains Indian victory of the wars, but it provoked a harsher US military response", ["It ended all US expansion into the West", "It was fought between Britain and the USA", "It resulted in the immediate creation of the Dawes Act"], "Lakota, Cheyenne and Arapaho warriors defeated Custer's force in June 1876. The shock led to more troops and pressure on Native nations, and armed resistance was largely crushed by 1881.", "stretch"],
          ["Why did the US government attack the Ghost Dance movement?", "Officials feared it would inspire resistance and unite Native peoples against US rule", ["The dancers attacked US forts across the Plains", "The movement was led by the US army", "It called for Native peoples to leave the reservations and move to Canada"], "Wovoka's teachings spread hope of renewal and the return of the buffalo. Indian agents panicked, Sitting Bull was killed and troops were sent to disarm Big Foot's band at Wounded Knee.", "stretch"],
          ["A railroad poster promises 'Free fertile land in the West'. Why is it a limited source?", "It was advertising designed to attract settlers and left out the hardships of Plains farming", ["It was written by Native American leaders", "It contained no words or pictures", "It was produced by the US government to discourage migration"], "Promotional posters exaggerated opportunities to sell land and rail tickets. Homesteaders actually faced drought, blizzards, grasshoppers, sod houses and debt.", "stretch"],
          ["Why did Plains Indian nations increasingly lose their way of life after 1860?", "Mass buffalo hunting, railroads, settlers and US military campaigns destroyed their land and food supply", ["They chose to abandon hunting and move to cities", "The US government gave them millions of acres of new land", "The buffalo population increased rapidly after 1865"], "The buffalo were slaughtered for hides, sport and to weaken Native nations. Railroads split the Plains, settlers took land and the army forced nations onto reservations.", "core"]
        ]
      },
      {
        id: "anglo-saxon-norman",
        year: 10,
        name: "Anglo-Saxon & Norman England, 1060–88",
        unit: "British depth study",
        blurb: "The succession crisis, the battles of 1066 and William's methods of control.",
        facts: [
          ["Edward the Confessor", "Pious Anglo-Saxon king who died childless in January 1066 and was later made a saint"],
          ["Witan", "Council of leading nobles and bishops who advised the king and chose his successor"],
          ["Housecarls", "Elite professional soldiers who guarded the Anglo-Saxon king and fought at Hastings"],
          ["Fyrd", "Part-time local militia of free men called up to defend their region"],
          ["Harold Godwinson", "Earl of Wessex who became king in January 1066 and died at Hastings"],
          ["Harald Hardrada", "Norwegian king who invaded the north of England in 1066 and was killed at Stamford Bridge"],
          ["Tostig Godwinson", "Exiled brother of Harold who allied with Hardrada against him"],
          ["William, Duke of Normandy", "Norman ruler who claimed Edward had promised him the throne and invaded in September 1066"],
          ["Stamford Bridge", "Battle on 25 September 1066 where Harold defeated Hardrada's invading Norwegian army"],
          ["Battle of Hastings", "Battle on 14 October 1066 where William defeated and killed Harold, ending Anglo-Saxon rule"],
          ["Bayeux Tapestry", "Over 70-metre embroidered cloth telling the story of the Conquest, probably commissioned by Bishop Odo"],
          ["Feigned retreat", "Norman tactic at Hastings where soldiers pretended to flee to draw Anglo-Saxons from their shield wall"],
          ["Marcher earldoms", "Powerful border lordships at Chester, Shrewsbury and Hereford, set up to control Wales"],
          ["Knight service", "Military service owed by tenants-in-chief to the king in return for land"],
          ["Domesday Book", "Detailed survey of England's land, people and wealth ordered in 1086 for taxation and control"],
          ["Rebellion of the Earls", "1068–69 revolts against William by English and Norman magnates, including Edwin and Morcar"],
          ["Harrying of the North", "Winter 1069–70 campaign devastating Yorkshire and surrounding areas to stop northern rebellions"],
          ["Lanfranc", "Italian monk appointed Archbishop of Canterbury in 1070 who reorganised the English Church"],
          ["Murdrum fine", "Heavy fine imposed on a whole area if a Norman was found murdered and the killer was not caught"],
          ["Trial by combat", "Norman method of settling disputes through a fight, used alongside the older trial by ordeal"]
        ],
        extras: [
          ["Why did Harold Godwinson face three rival claims to the throne in 1066?", "Edward died without a clear heir, and Harold, William and Hardrada all built claims on promises, kinship or conquest", ["The Witan refused to choose any king in 1066", "Edward left a written will naming four heirs", "The Pope claimed the English throne for himself"], "Harold was chosen by the Witan and had political power. William claimed Edward had promised him the throne, while Hardrada based his claim on an earlier agreement and Viking tradition.", "core"],
          ["Why was Harold able to win at Stamford Bridge?", "He marched north quickly and surprised Hardrada's army before it expected him", ["Hardrada had no soldiers with him", "William's Norman army fought alongside Harold", "The Witan led the charge against Hardrada"], "Harold covered about 190 miles in under a week, took Hardrada by surprise and killed him and Tostig on 25 September 1066. Three days later William landed in Sussex.", "core"],
          ["Why did William win the Battle of Hastings?", "Harold's exhausted troops faced a combined Norman attack of cavalry, archers and infantry, and Harold was killed", ["William had far fewer soldiers but better luck", "Harold's army was fighting in Norway at the time", "The Pope commanded Harold's troops to surrender"], "Harold's shield wall held for hours, but William's feigned retreats and arrow and cavalry attacks wore it down. Harold's death broke English resistance.", "stretch"],
          ["How did William use castles to control England?", "They housed Norman garrisons and intimidated local populations, especially in rebellious areas", ["They were built as homes for English peasants", "They were designed to replace all markets and churches", "They were only built along the Scottish border after 1086"], "Motte-and-bailey castles went up quickly in towns and border regions. The White Tower at the Tower of London and castles at Durham, Warwick and Chester projected Norman power.", "core"],
          ["Why did William carry out the Harrying of the North in 1069–70?", "To punish northern rebels and their Danish and Scottish allies and deter further resistance", ["To reward northern earls with new land", "To introduce trial by combat across England", "To help the Danes settle peacefully in Yorkshire"], "After rebellions and a Danish invasion, William's troops burned crops, villages and livestock across Yorkshire. The devastation left lasting bitterness and made northern resistance much harder.", "stretch"],
          ["Why was Lanfranc important to William's control?", "He reorganised the Church, replaced Anglo-Saxon bishops and strengthened royal authority", ["He led the Norman cavalry at Hastings", "He wrote the Domesday Book without any helpers", "He negotiated the release of Harold from captivity"], "Lanfranc became Archbishop of Canterbury in 1070. He held reforming councils, built cathedrals, introduced church courts and made the English Church more closely tied to Rome and the king.", "stretch"],
          ["What was the purpose of the murdrum fine?", "To punish entire communities for murders of Normans and deter attacks on the ruling elite", ["To compensate English peasants for lost crops", "To raise money for the Crusades", "To replace trial by combat with juries"], "If a Norman was killed and the murderer was not caught, the local hundred faced a heavy fine. It showed how law was used to protect the new Norman ruling class.", "stretch"],
          ["Which change best shows Norman control of land by 1086?", "About 200 Norman tenants-in-chief held most of England's land", ["English earls kept all their former estates", "Every peasant became a free landowner", "The Church lost all its land to the king"], "William replaced English landholders with loyal Normans and kept large royal forests and estates. Domesday Book recorded these holdings and their value.", "core"]
        ]
      },
      /* ───────────────────────── YEAR 11 ───────────────────────── */
      {
        id: "superpower-relations",
        year: 11,
        name: "Superpower relations & the Cold War, 1941–91",
        unit: "Period study",
        blurb: "From wartime alliance to confrontation, détente and the Soviet collapse.",
        gen: "chron-superpower",
        facts: [
          ["Grand Alliance", "Wartime partnership of Britain, the USA and the USSR against Nazi Germany"],
          ["Tehran Conference", "1943 meeting where the Big Three agreed to open a second front in Western Europe and for the USSR to enter the war against Japan"],
          ["Yalta Conference", "February 1945 meeting where the Big Three agreed on occupation zones in Germany and Soviet entry into the war against Japan"],
          ["Potsdam Conference", "July–August 1945 meeting where Truman, Attlee and Stalin clashed over Germany and Eastern Europe"],
          ["Truman Doctrine", "March 1947 US policy promising support for peoples resisting communism, first applied to Greece and Turkey"],
          ["Marshall Plan", "US economic aid programme from 1948 designed to rebuild Western Europe and contain communism"],
          ["Cominform", "Soviet organisation founded in 1947 to coordinate communist parties across Eastern Europe under Moscow's direction"],
          ["Comecon", "Soviet-led economic organisation founded in 1949 to coordinate trade and industry in the Eastern Bloc"],
          ["Berlin Blockade", "June 1948–May 1949 Soviet attempt to cut all land routes into West Berlin"],
          ["NATO", "Western military alliance formed in April 1949 to defend members against Soviet aggression"],
          ["Warsaw Pact", "Soviet-dominated military alliance formed in 1955 after West Germany joined NATO"],
          ["Hungarian Uprising", "1956 revolt against Soviet control led by Imre Nagy, crushed by Soviet tanks"],
          ["Berlin Wall", "Barrier built in August 1961 to stop East Germans fleeing to West Berlin; it fell in November 1989"],
          ["Cuban Missile Crisis", "October 1962 standoff after the USA discovered Soviet nuclear missiles in Cuba; resolved by a naval blockade and secret deal"],
          ["Prague Spring", "1968 reforms in Czechoslovakia under Alexander Dubček, ended by a Soviet-led invasion"],
          ["Brezhnev Doctrine", "Soviet policy from 1968 that the USSR would intervene to protect communist rule in Eastern Europe"],
          ["Détente", "Period of reduced tension between the superpowers in the late 1960s and 1970s, marked by arms talks and summits"],
          ["Helsinki Accords", "1975 agreement recognising post-war borders in Europe and promising cooperation on human rights"],
          ["Soviet-Afghan War", "1979–89 conflict after the USSR invaded Afghanistan to support its communist government, worsening East–West tensions"],
          ["Solidarity", "Polish trade union led by Lech Wałęsa that challenged communist rule in the 1980s"],
          ["Sinatra Doctrine", "Gorbachev's 1980s policy allowing Eastern European states to choose their own path without Soviet intervention"],
          ["INF Treaty", "1987 agreement eliminating intermediate-range nuclear missiles from Europe"],
          ["Dissolution of the USSR", "December 1991 break-up of the Soviet Union into independent states, ending the Cold War"]
        ],
        extras: [
          ["Why did the Grand Alliance break down after 1945?", "Ideological differences, disputes over Germany and Eastern Europe, and mutual suspicion about atomic weapons divided the former allies", ["Britain and the USA joined the Warsaw Pact", "Stalin supported the Marshall Plan", "The USSR had been a capitalist democracy before the war"], "The USA and USSR had only been temporary allies against Hitler. Yalta and Potsdam exposed disagreements over Poland, Germany and Soviet influence, which grew into the Cold War.", "core"],
          ["Why did the USSR reject the Marshall Plan?", "Stalin saw it as US economic influence and a threat to Soviet control of Eastern Europe", ["The USA refused to offer aid to any European state", "The USSR was not invited to any discussions", "Marshall Plan aid was only for colonies in Africa"], "Stalin called the Plan 'dollar imperialism' and forced Eastern European states to reject it. Cominform and Comecon tightened Soviet control in response.", "stretch"],
          ["Why did Stalin order the Berlin Blockade in 1948?", "He wanted to force Western powers out of West Berlin and halt the creation of a separate West German state", ["West Berlin had banned all trade with East Germany", "NATO had invaded East Germany", "The USA had built the Berlin Wall"], "Britain, France and the USA merged their zones and introduced a new currency. Stalin cut land access to West Berlin, hoping to starve the city into submission.", "core"],
          ["Why was the Hungarian Uprising of 1956 crushed so easily?", "The USSR sent tanks and troops while the West would not risk war to help Hungary", ["Nagy asked Soviet troops to restore order", "Hungary was a member of NATO", "The United Nations sent an army to support the USSR"], "Imre Nagy announced reforms and withdrawal from the Warsaw Pact. Khrushchev sent Soviet forces in November 1956; around 2,500 Hungarians died and Nagy was executed. The West protested but did not intervene.", "stretch"],
          ["Why was the Berlin Wall built in 1961?", "East Germany was losing skilled workers and young people through West Berlin", ["To stop NATO tanks entering East Berlin", "To keep West Germans out of the East", "To help East Germans travel to the West"], "Around 2.7 million East Germans had fled west by 1961. The Wall sealed the border, stopped the exodus and became a symbol of the Cold War division.", "core"],
          ["Why did the Prague Spring end in August 1968?", "Dubček's reforms threatened communist party control, so the USSR led a Warsaw Pact invasion", ["The Czech people voted to join NATO", "Dubček declared war on the Soviet Union", "The USA sent troops to support Dubček"], "Dubček introduced 'socialism with a human face', relaxing censorship and allowing criticism. Brezhnev feared reform would spread, invaded on 20 August 1968 and set out the Brezhnev Doctrine.", "stretch"],
          ["Which event marked the end of détente in the late 1970s?", "The Soviet invasion of Afghanistan in December 1979", ["The signing of the Helsinki Accords", "The Cuban Missile Crisis", "The building of the Berlin Wall"], "The invasion led Carter to withdraw SALT II from the Senate, impose sanctions and boycott the 1980 Moscow Olympics. NATO responded with its dual-track nuclear decision.", "stretch"],
          ["Why did the Soviet Union collapse in 1991?", "Economic weakness, nationalism in the republics, Gorbachev's reforms and the end of Soviet control in Eastern Europe undermined it", ["NATO invaded and occupied Moscow", "Gorbachev restored the Tsar to the throne", "China annexed the Soviet Union"], "Stagnation, the arms race and the Afghan war strained the USSR. Gorbachev's reforms unleashed demands for independence, and after the failed August 1991 coup the republics broke away. He resigned on 25 December 1991.", "core"]
        ]
      },
      {
        id: "russia-soviet-union",
        year: 11,
        name: "Russia & the Soviet Union, 1917–41",
        unit: "Modern depth study",
        blurb: "Revolution, civil war, Stalin's rise, industrialisation and the Great Purges.",
        gen: "chron-russia",
        facts: [
          ["Tsar Nicholas II", "Last Romanov emperor, who abdicated in March 1917 after protests and loss of army support"],
          ["February Revolution", "Spontaneous protests in Petrograd over food and war that overthrew the Tsar in March 1917"],
          ["Provisional Government", "Temporary government set up after the Tsar's abdication, led first by Prince Lvov and later Alexander Kerensky"],
          ["April Theses", "Lenin's 1917 programme calling for peace, land to peasants and all power to the Soviets"],
          ["October Revolution", "Bolshevik seizure of power in Petrograd on 24–25 October 1917, organised by Trotsky"],
          ["Treaty of Brest-Litovsk", "March 1918 peace treaty in which Russia gave up huge territory to Germany to leave World War I"],
          ["Russian Civil War", "Conflict from 1918 to 1921 in which the Bolshevik Reds defeated the anti-Bolshevik Whites and foreign interveners"],
          ["Red Army", "Bolshevik army built up by Trotsky with conscription and former Tsarist officers"],
          ["War Communism", "Bolshevik economic policy during the Civil War, including nationalisation, grain requisitioning and rationing"],
          ["Kronstadt Rebellion", "March 1921 mutiny by sailors demanding Soviet democracy and better conditions, crushed by the Reds and prompting the NEP"],
          ["New Economic Policy (NEP)", "Lenin's 1921 policy allowing some private trade and small business while the state kept control of heavy industry and banking"],
          ["Cheka", "Early Soviet secret police set up in December 1917 to crush counter-revolution, later renamed GPU and NKVD"],
          ["Lenin", "Bolshevik leader who led the October Revolution and founded the Soviet state; died in January 1924"],
          ["Stalin", "Bolshevik leader who outmanoeuvred rivals to become Soviet leader after Lenin's death"],
          ["Trotsky", "Bolshevik organiser of the October takeover and Red Army founder, exiled by Stalin in 1929 and murdered in 1940"],
          ["Socialism in One Country", "Stalin's policy of building socialism in the USSR alone, used against Trotsky's idea of permanent worldwide revolution"],
          ["Five-Year Plans", "State programmes from 1928 setting production targets for heavy industry under Stalin"],
          ["Collectivisation", "Stalin's policy of merging peasant farms into collective farms from 1929"],
          ["Stakhanovite", "Movement named after miner Alexei Stakhanov that celebrated workers who exceeded production targets"],
          ["Great Purges", "Campaign of mass arrests and executions from 1936 to 1938 that removed Stalin's real and imagined opponents"]
        ],
        extras: [
          ["Why did the February Revolution break out in Petrograd in 1917?", "Food shortages, war weariness and strikes on International Women's Day sparked protests that soldiers refused to crush", ["Lenin's Bolsheviks had already seized power", "The Tsar had voluntarily given land to peasants", "Germany had invaded Russia in 1917"], "Petrograd faced bread queues and fuel shortages in early 1917. Troops fired on protesters and then mutinied. Nicholas II abdicated in March, ending Romanov rule.", "core"],
          ["Why did the Provisional Government lose support in 1917?", "It continued World War I, delayed land reform and shared power uneasily with the Petrograd Soviet", ["It immediately ended the war and gave land to peasants", "It was led by Lenin and the Bolsheviks", "It won a landslide victory in the Constituent Assembly elections"], "Kerensky's government pressed on with the war, launched a failed offensive and postponed decisions on land. The Bolsheviks promised 'Peace, Land, Bread' and gained support.", "core"],
          ["Why did the Bolsheviks win the Civil War?", "They controlled central Russia's railways and industry, had a unified leadership under Lenin and Trotsky, and used terror and mobilisation", ["The Whites were united under one commander", "Foreign powers sent large armies to fight for the Reds", "The Bolsheviks had no control over Petrograd or Moscow"], "Trotsky built a disciplined Red Army and the Reds held the industrial heartland. The Whites were divided, depended on foreign aid and lost peasant support through violence and requisitioning.", "stretch"],
          ["Why did Lenin introduce the New Economic Policy in 1921?", "War Communism had brought economic collapse, famine, strikes and the Kronstadt Rebellion", ["He wanted to restore capitalism completely", "The Civil War had ended in a White victory", "Stalin forced him to adopt it from 1924"], "Kronstadt and peasant revolts showed the regime was facing crisis. The NEP replaced grain requisitioning with a tax in kind, allowed private trade and small business, and revived production.", "stretch"],
          ["Why was Stalin able to defeat Trotsky in the leadership struggle?", "Stalin controlled party appointments as General Secretary and appealed to members with 'Socialism in One Country'", ["Trotsky had majority support in the Politburo throughout the 1920s", "Lenin's testament praised Stalin and condemned Trotsky", "Stalin had led the October Revolution single-handed"], "Stalin built a network of loyal officials, presented himself as Lenin's heir and outmanoeuvred opponents one by one. Trotsky was expelled, exiled in 1929 and murdered in 1940.", "stretch"],
          ["Why did collectivisation contribute to the 1932–33 famine?", "Grain was requisitioned for the state, peasants slaughtered livestock and better-off farmers were deported, disrupting production", ["The USSR imported too much grain from the USA", "Peasants were given too much private land", "Stalin cancelled all production targets"], "Collectivisation destroyed incentives and farming knowledge. Requisition quotas were enforced harshly, leaving little food in the countryside; millions died, especially in Ukraine.", "stretch"],
          ["What was the main purpose of Stalin's show trials?", "To publicly condemn old rivals as traitors and frighten others into obedience", ["To give defendants a fair chance to defend themselves", "To investigate factory accidents and improve safety", "To elect a new General Secretary"], "Old Bolsheviks such as Zinoviev, Kamenev and Bukharin confessed to absurd plots after pressure. The trials legitimised purges and convinced some people that a vast conspiracy existed.", "core"],
          ["Which statement best describes the results of the Five-Year Plans?", "Heavy industry grew rapidly, but consumer goods were scarce and quality was often poor", ["Living standards rose equally in every industry", "The USSR stopped producing coal and steel", "All targets were met without coercion or propaganda"], "Steel, coal, electricity and armaments output rose sharply by 1941. However, unrealistic targets, labour shortages and focus on heavy industry meant few consumer goods and poor quality.", "core"]
        ]
      },
      {
        id: "civil-rights-usa",
        year: 11,
        name: "Civil rights in the USA, 1954–75",
        unit: "Modern depth study",
        blurb: "Mass protest, legal victories and the unfinished struggle for racial equality.",
        gen: "chron-civil-rights-usa",
        facts: [
          ["Jim Crow laws", "State and local laws in the American South that enforced racial segregation from the late 1800s to the 1960s"],
          ["Plessy v Ferguson (1896)", "Supreme Court ruling that established 'separate but equal' facilities for different races as constitutional"],
          ["NAACP", "Civil rights organisation founded in 1909 that used legal cases and lobbying to challenge segregation"],
          ["Thurgood Marshall", "NAACP lawyer who argued Brown v Board of Education and later became the first Black Supreme Court justice"],
          ["Brown v Board of Education", "1954 Supreme Court ruling that segregated public schools were unconstitutional"],
          ["Little Rock Nine", "Nine Black students who tried to attend Central High School in Arkansas in 1957 and were escorted by federal troops"],
          ["Montgomery Bus Boycott", "1955–56 protest sparked by Rosa Parks's arrest that ended segregation on Montgomery buses"],
          ["Martin Luther King Jr.", "Baptist minister who led the SCLC and championed non-violent direct action and civil disobedience"],
          ["SCLC", "Civil rights organisation founded by Martin Luther King Jr. in 1957, training protesters in non-violent direct action"],
          ["SNCC", "Student civil rights organisation founded in 1960 that organised sit-ins and voter registration drives"],
          ["Sit-in", "Non-violent protest in which activists occupied segregated lunch counters and refused to leave"],
          ["Freedom Rides", "1961 protests by interracial bus passengers testing whether interstate buses were desegregated, met with violence"],
          ["Birmingham campaign", "1963 SCLC protests in Birmingham, Alabama, where police use of dogs and fire hoses shocked the nation"],
          ["March on Washington", "August 1963 rally of about 250,000 people where King delivered his 'I Have a Dream' speech"],
          ["Civil Rights Act 1964", "Law banning segregation in public places and racial discrimination in employment and federally funded programmes"],
          ["Freedom Summer", "1964 campaign to register Black voters in Mississippi, met with violence including the murders of three activists"],
          ["Selma to Montgomery marches", "1965 voting rights marches in Alabama, where 'Bloody Sunday' on 7 March was televised nationally"],
          ["Voting Rights Act 1965", "Law that banned racial discrimination in voting and placed some Southern states under federal oversight"],
          ["Black Power", "Movement calling for Black pride, economic and political self-determination and self-defence, prominent after 1966"],
          ["Black Panthers", "Revolutionary organisation founded in Oakland in 1966 that ran community programmes and monitored police"]
        ],
        extras: [
          ["How were Black Americans usually prevented from voting in the South before 1965?", "Literacy tests, poll taxes, intimidation and violence", ["A federal law banned Black voters until 1965", "They were automatically registered but chose not to vote", "They were only allowed to vote in presidential elections"], "State laws and local officials used literacy tests, poll taxes and threats to stop Black voters. The Voting Rights Act gave federal officials power to oversee registration and suspend discriminatory tests.", "core"],
          ["Why was Brown v Board of Education significant despite slow change?", "It declared school segregation unconstitutional and gave legal challenges to Jim Crow a powerful precedent", ["It immediately ended segregated schools across the South", "It gave Black Americans the vote in national elections", "It was the first case ever heard by the Supreme Court"], "The unanimous 1954 ruling overturned Plessy in education. Southern states resisted with 'massive resistance', and in Little Rock federal troops were needed in 1957 to enforce desegregation.", "core"],
          ["Why did the Birmingham campaign in 1963 help the national civil rights movement?", "Televised images of police dogs and fire hoses attacking peaceful protesters, including children, caused public outrage", ["It ended segregation in every American city at once", "It was a violent uprising that seized the city government", "It forced President Kennedy to resign"], "King's SCLC used sit-ins and marches to provoke a crisis in Birmingham. The violent response of Eugene 'Bull' Connor's police shocked viewers and pushed the Kennedy administration towards a civil rights bill.", "stretch"],
          ["Why were the Freedom Rides dangerous?", "Interracial volunteers rode through the Deep South to test bus desegregation and were attacked by mobs", ["They took place in Canada, outside US law", "They were organised by the Ku Klux Klan", "They involved armed attacks on police stations"], "In 1961 CORE and SNCC volunteers tested a Supreme Court ruling against segregation in interstate travel. Mobs firebombed and beat riders, forcing federal intervention and an ICC order ending bus segregation.", "stretch"],
          ["Why did the Voting Rights Act 1965 follow the Selma marches?", "The violence of 'Bloody Sunday' built national pressure for federal protection of Black voting rights", ["The marches had failed to attract any media attention", "Congress wanted to weaken the 1964 Civil Rights Act", "President Johnson opposed voting rights until 1968"], "Alabama state troopers beat marchers at the Edmund Pettus Bridge on 7 March 1965. The televised attack led Johnson to introduce the Voting Rights Act, signed on 6 August 1965.", "core"],
          ["Why did the Black Power movement grow after 1966?", "Many activists were frustrated that legal reforms had not ended poverty, police violence and discrimination in northern cities", ["Martin Luther King Jr. had called for the abolition of the SCLC", "The Civil Rights Act had reinstated slavery", "Black Americans had already achieved full economic equality"], "Uprisings in Watts (1965) and other cities exposed entrenched inequality. Stokely Carmichael and the Black Panthers emphasised racial pride, self-defence and community control, while critics warned of division.", "stretch"],
          ["What did the Black Panthers do beyond armed patrols?", "They ran free breakfast programmes, health clinics and community political education", ["They campaigned to restore segregation", "They supported the Ku Klux Klan", "They refused to work in Black neighbourhoods"], "Founded by Huey Newton and Bobby Seale in Oakland in 1966, the Panthers combined armed self-defence with practical community survival programmes. Their Ten-Point Program demanded jobs, housing, education and an end to police brutality.", "core"],
          ["Why did Martin Luther King Jr. face greater opposition in northern cities such as Chicago?", "Segregated housing and poverty were deeply entrenched, and white residents violently opposed open-housing marches", ["Chicago had no Black residents", "King supported the Black Panthers' armed patrols", "The city had already achieved complete racial equality"], "King's 1966 Chicago campaign confronted housing discrimination and poverty. Hostile crowds attacked marchers, and limited reforms did not change the underlying structures of segregation.", "stretch"]
        ]
      },
      {
        id: "maos-china",
        year: 11,
        name: "Mao's China, 1945–76",
        unit: "Modern depth study",
        blurb: "Revolution, land reform, the Great Leap famine and the Cultural Revolution.",
        gen: "chron-mao",
        facts: [
          ["Chinese Communist Party (CCP)", "Political party led by Mao Zedong that won the Chinese Civil War in 1949 and ruled mainland China"],
          ["Kuomintang (KMT)", "Nationalist party led by Chiang Kai-shek that fought the Communists for control of China"],
          ["Long March", "1934–35 retreat by Communist forces from Nationalist encirclement, during which Mao emerged as party leader"],
          ["Yan'an", "Base area in northern China where the CCP rebuilt its strength after the Long March"],
          ["Chinese Civil War", "Conflict between Nationalists and Communists, resumed after World War II and won by the CCP in 1949"],
          ["People's Republic of China", "State proclaimed by Mao on 1 October 1949 after the Communist victory in the Civil War"],
          ["Land Reform Law 1950", "Law that confiscated landlord land and redistributed it to peasants during the early PRC"],
          ["Korean War (China)", "1950–53 conflict in which Chinese troops intervened on North Korea's side against US-led UN forces"],
          ["First Five-Year Plan", "Soviet-style programme from 1953 focusing on heavy industry with Soviet loans, experts and targets"],
          ["Hundred Flowers Campaign", "1956–57 invitation for intellectuals to criticise the Party, followed by a purge of those who spoke out"],
          ["Great Leap Forward", "1958–62 campaign to rapidly industrialise and collectivise farming, which caused a catastrophic famine"],
          ["People's communes", "Large collective farming communities created during the Great Leap Forward, where private plots and property were abolished"],
          ["Backyard steelmaking", "Small-scale rural furnaces used during the Great Leap Forward; much output was unusable"],
          ["Great Chinese Famine", "Severe food crisis from 1959 to 1961 caused by poor harvests, exaggerated reporting, grain requisitioning and commune mismanagement"],
          ["Liu Shaoqi", "PRC President who moderated policy after the Great Leap Forward and was purged during the Cultural Revolution"],
          ["Deng Xiaoping", "Pragmatic CCP leader who restored order after the famine, was purged twice during the Cultural Revolution and later led China from 1978"],
          ["Cultural Revolution", "Campaign launched by Mao in 1966 to remove rivals and revive revolutionary values, causing mass persecution and violence"],
          ["Red Guards", "Student groups encouraged by Mao in 1966 to attack teachers, officials and cultural targets"],
          ["Little Red Book", "Collection of Mao's quotations carried by followers during the Cultural Revolution as a symbol of loyalty"],
          ["Four Olds", "Ideas, culture, customs and habits from China's past attacked by Red Guards during the Cultural Revolution"],
          ["Gang of Four", "Radical political faction including Jiang Qing, blamed for the excesses of the Cultural Revolution and arrested in 1976"],
          ["Down to the Countryside Movement", "Policy from 1968 sending millions of urban educated youth to live and work in rural areas"]
        ],
        extras: [
          ["Why did the CCP win the Chinese Civil War in 1949?", "Communist land reform won peasant support, while the KMT was weakened by corruption, inflation and military defeat", ["The KMT had no army after 1945", "The USA sent troops to fight for the CCP", "The CCP won every city through peaceful elections"], "Peasants rallied to the CCP's promises of land and fair treatment. Nationalist forces suffered from corruption, inflation and low morale, and withdrew to Taiwan in 1949.", "core"],
          ["Who gained and who lost from the 1950 Land Reform Law?", "Poor peasants gained land, while landlords lost land and often faced violence and humiliation", ["Landlords gained more land and peasants paid higher rents", "Foreign companies gained ownership of all Chinese farms", "Nothing changed in rural China after 1950"], "The CCP mobilised peasants to denounce landlords in struggle meetings. Land was redistributed to millions of poor peasants, but an estimated million or more landlords died in the campaign.", "stretch"],
          ["What was the main outcome of the Hundred Flowers Campaign?", "Criticism of the Party was followed by the Anti-Rightist Campaign, which silenced many intellectuals", ["The CCP allowed a permanent multi-party democracy", "Mao resigned and moved to the Soviet Union", "Intellectuals were given control of the army"], "Mao invited criticism in 1956–57. When thousands of intellectuals and students spoke out, the Party launched the Anti-Rightist Campaign in 1957, labelling hundreds of thousands as enemies and sending many to labour camps.", "stretch"],
          ["Which is a key reason for the Great Chinese Famine?", "Exaggerated harvest reports, grain requisitioning and the disruption of peasant farming by communes", ["China imported too much food from the USA", "Peasants were allowed to keep all their grain privately", "Mao cancelled all farming targets in 1958"], "Local officials competed to report impossible harvests, so the state took grain the villages did not have. Communes and backyard steelmaking wasted labour, and millions starved between 1959 and 1961.", "stretch"],
          ["Why did Mao launch the Cultural Revolution in 1966?", "He wanted to remove Party rivals such as Liu Shaoqi, reverse the moderation after the famine and reassert ideological control", ["He wanted to restore the Qing emperor", "He supported Deng Xiaoping's market reforms", "He was responding to a foreign invasion of China"], "Mao feared the CCP was becoming bureaucratic and 'revisionist'. The campaign attacked officials, intellectuals and old culture, and it also served to reassert his authority.", "core"],
          ["Why were Red Guards sent to the countryside after 1968?", "Their violence and factional fighting disrupted order, so the army and Party disbanded them and sent millions to rural areas", ["Mao wanted them to set up a new government in Beijing", "They were rewarded with jobs in the cities", "The Cultural Revolution had ended in total victory"], "Red Guard violence (the 'red terror') and armed faction fighting had spiralled out of control. The Down to the Countryside Movement sent millions of educated youth to learn from peasants, easing urban unrest.", "stretch"],
          ["What was the purpose of the Four Olds campaign?", "To destroy old ideas, culture, customs and habits seen as obstacles to Maoist revolution", ["To preserve ancient temples and family traditions", "To promote foreign literature and art", "To restore Confucian education"], "Red Guards attacked temples, libraries, antiques, graves and traditional practices. The campaign caused enormous cultural destruction and persecution.", "core"],
          ["How did the Cultural Revolution end?", "Mao died in September 1976 and the Gang of Four was arrested the following month", ["The Red Guards elected a new government", "The USA invaded China", "The Nationalists returned from Taiwan"], "After Mao's death, Hua Guofeng and military leaders arrested Jiang Qing and the other members of the Gang of Four in October 1976. Deng Xiaoping returned to power and the CCP condemned the Cultural Revolution's excesses.", "core"]
        ]
      },
      {
        id: "history-skills",
        year: 11,
        name: "History sources, interpretations & exam skills",
        unit: "Historical skills",
        blurb: "Judge evidence, analyse interpretations and build strong historical arguments.",
        facts: [
          ["Primary source", "Evidence from the time of the event, such as a diary, letter, photograph or official record"],
          ["Secondary source", "Later account created after the event by someone not directly involved, such as a textbook or documentary"],
          ["Provenance", "Information about who made a source, when, where and why, used to judge its reliability"],
          ["Reliability", "How trustworthy a source is for a particular question, judged from its origin, purpose and context"],
          ["Utility", "How useful a source is for answering a specific historical question, considering both content and provenance"],
          ["Bias", "A one-sided slant or unfair emphasis in a source, shaped by the creator's purpose, beliefs or position"],
          ["Interpretation", "A historian's explanation or judgement about the past, based on selected evidence"],
          ["Inference", "A conclusion you draw from evidence rather than something stated directly"],
          ["Corroboration", "Using a second source to check and support a claim made by another source"],
          ["Anachronism", "Something placed in the wrong historical period, such as a modern idea or object in a medieval source"],
          ["Chronology", "The order in which events happened in time"],
          ["Causation", "Explaining why an event happened by linking long-term, short-term and trigger factors"],
          ["Consequence", "An outcome or result that follows from an event or decision"],
          ["Significance", "Importance of an event or person, judged by criteria such as scale, duration and impact on later events"],
          ["Change and continuity", "Study of what altered over time and what stayed the same"],
          ["Similarity and difference", "Comparing two periods, places or groups by identifying what they share and how they differ"],
          ["Historiography", "Study of how historians have interpreted the past and how those interpretations have changed"],
          ["Archive", "Place or collection where historical documents and records are stored and made available"],
          ["Oral history", "Spoken memories collected in interviews and used as historical evidence"],
          ["Peer review", "Process in which other experts check a historian's work before publication"]
        ],
        extras: [
          ["A historian publishes a 2024 book about the Norman Conquest using charters and chronicles. What kind of source is this?", "A secondary source that offers an interpretation of primary evidence", ["A primary source because it uses medieval charters", "An eyewitness account from 1066", "An archaeology report with no interpretation"], "The book was written long after 1066, so it is secondary. Its argument is an interpretation shaped by the evidence the historian selected.", "core"],
          ["A Nazi propaganda poster from 1932 shows Hitler as Germany's saviour. What is it most useful for?", "Studying Nazi propaganda and the image the party wanted to project", ["Finding exact unemployment statistics for 1932", "Proving that every German supported Hitler", "Learning about Allied bombing in World War II"], "The poster is strong evidence of Nazi messages and techniques. It cannot by itself prove how many people believed them, because a poster is designed to persuade rather than report facts.", "stretch"],
          ["Why might two eyewitnesses give different accounts of the same event?", "They saw it from different positions, held different beliefs and remembered it in different ways", ["One of them must always be lying", "Eyewitnesses are never useful to historians", "They were both written by the same historian"], "Eyewitnesses are valuable but limited. Position, fear, loyalty, memory and purpose all shape what people notice and how they describe it, so historians corroborate their accounts.", "core"],
          ["Which is the strongest reason to trust a claim in a source?", "It is supported by other independent sources and its author had good access to the facts", ["It was printed on old-looking paper", "It was written by someone who was not there", "It uses strong, emotional language"], "Reliability depends on provenance and corroboration. Age or confident tone alone does not make a claim trustworthy; independent evidence and a well-placed author matter much more.", "stretch"],
          ["Historian A says the Cold War was caused mainly by Soviet expansion. Historian B says it was caused mainly by US economic and military power. Why do they disagree?", "They emphasise different evidence and interpret the same events from different perspectives", ["One historian must have invented all the evidence", "The Cold War never actually happened", "Historians are not allowed to use archives"], "A interprets Soviet actions in Eastern Europe as the driving force; B highlights US policies such as the Truman Doctrine, Marshall Plan and NATO. Later access to archives can also change interpretations.", "stretch"],
          ["A medieval chronicle by a monk says the rebels were wicked and deserved punishment. What is the source most useful for?", "Understanding the attitudes of educated churchmen towards rebellion", ["Counting the exact number of rebels", "Proving that the rebels committed every crime they were accused of", "Learning what peasants ate for breakfast"], "Chronicles reveal how their authors viewed events. Because the monk was hostile to rebels, his account is evidence of elite attitudes rather than a neutral record of rebel motives.", "stretch"],
          ["In a 'How far do you agree?' essay, which approach is best?", "Give a clear judgement, support it with evidence, examine the other side and weigh both in a conclusion", ["List every fact you know without making a judgement", "Only give arguments for one side and ignore the question", "Write a story about your own opinion with no evidence"], "Examiners reward a sustained line of argument. A strong answer explains both sides with precise evidence, then reaches a justified overall judgement based on criteria such as scale and impact.", "core"],
          ["Which statement is an inference rather than a fact directly stated in a source?", "The writer feared a rebellion was likely because they hid weapons", ["The source was written in 1381", "The writer mentions a crowd in London", "The document has a wax seal"], "An inference is a conclusion drawn from clues. Noting the date or seal is direct observation; concluding that the writer felt afraid requires interpreting why the weapons were hidden.", "core"]
        ]
      }
    ]
  });
})();
