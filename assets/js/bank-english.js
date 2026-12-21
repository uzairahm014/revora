/* Revora English question bank: Years 7–11 (England-style KS3 and GCSE). */
(function () {
  "use strict";
  const RB = window.RevoraBank;

  /* ------------------------------------------------------------------ */
  /* Generators                                                          */
  /* ------------------------------------------------------------------ */

  RB.registerGenerator("en-sentence-types", function (rng, H) {
    const items = [
      ["The bell rang.", "Simple", "It has one main clause with a subject and a verb."],
      ["The bell rang, and the pupils lined up.", "Compound", "Two main clauses are joined by the coordinating conjunction “and”."],
      ["Although it was raining, the match went ahead.", "Complex", "The subordinate clause “Although it was raining” is attached to a main clause."],
      ["Maya finished her homework.", "Simple", "It contains a single main clause."],
      ["The dog barked loudly, but nobody woke up.", "Compound", "Two main clauses are joined by the coordinating conjunction “but”."],
      ["We missed the bus because we left late.", "Complex", "The subordinate clause “because we left late” depends on the main clause."],
      ["I wanted to help, so I stayed behind.", "Compound", "Two main clauses are joined by the coordinating conjunction “so”."],
      ["When the lights went out, everyone gasped.", "Complex", "The subordinate clause “When the lights went out” is attached to a main clause."],
      ["The old library stands beside the river.", "Simple", "It has one main clause."],
      ["Sam opened the window; the room felt cooler.", "Compound", "Two main clauses are joined by a semicolon."],
      ["The book that I borrowed was due today.", "Complex", "The relative clause “that I borrowed” is subordinate."],
      ["The rain stopped, and the sun came out.", "Compound", "Two main clauses are joined by the coordinating conjunction “and”."],
      ["After the film ended, we walked home.", "Complex", "The subordinate clause “After the film ended” is attached to a main clause."],
      ["Leo trained every morning.", "Simple", "It contains one main clause."],
      ["The teacher smiled because the whole class had improved.", "Complex", "The subordinate clause “because the whole class had improved” depends on the main clause."],
      ["The café was busy; every table was full.", "Compound", "Two main clauses are joined by a semicolon."]
    ];
    const labels = ["Simple", "Compound", "Complex", "Minor"];
    return rng.sample(items, 10).map(function (item) {
      return H.mcq(
        "What type of sentence is this? “" + item[0] + "”",
        item[1],
        labels.filter(function (l) { return l !== item[1]; }),
        item[0] + " — " + item[2],
        "core"
      );
    });
  });

  RB.registerGenerator("en-word-classes", function (rng, H) {
    const items = [
      ["The quick fox jumped over the fence.", "quick", "Adjective", "“Quick” describes the noun “fox”."],
      ["Sofia quietly closed the door.", "quietly", "Adverb", "“Quietly” describes how Sofia closed the door."],
      ["The train arrived yesterday.", "yesterday", "Adverb", "“Yesterday” tells us when the train arrived."],
      ["Beneath the bridge, the river flowed.", "Beneath", "Preposition", "“Beneath” shows the position of the river in relation to the bridge."],
      ["We ate pasta and salad.", "and", "Conjunction", "“And” joins the two nouns “pasta” and “salad”."],
      ["She forgot the umbrella.", "She", "Pronoun", "“She” is a personal pronoun used in place of a noun."],
      ["The children laughed loudly.", "children", "Noun", "“Children” names the people who laughed."],
      ["They will visit the museum tomorrow.", "visit", "Verb", "“Visit” is the main verb showing the action."],
      ["The old bridge looked unsafe.", "unsafe", "Adjective", "“Unsafe” describes the noun “bridge”."],
      ["Although it was cold, we played outside.", "Although", "Conjunction", "“Although” is a subordinating conjunction that introduces a subordinate clause."],
      ["That book is mine.", "mine", "Pronoun", "“Mine” stands in place of a noun phrase and shows possession."],
      ["The cat slept under the warm blanket.", "under", "Preposition", "“Under” shows where the cat slept."],
      ["He ran quickly to catch the bus.", "quickly", "Adverb", "“Quickly” describes how he ran."],
      ["The bright moon lit the road.", "bright", "Adjective", "“Bright” describes the noun “moon”."],
      ["The audience clapped enthusiastically.", "enthusiastically", "Adverb", "“Enthusiastically” describes how the audience clapped."],
      ["My brother cooked dinner for us.", "for", "Preposition", "“For” shows who the dinner was intended for."]
    ];
    const classes = ["Noun", "Verb", "Adjective", "Adverb", "Pronoun", "Preposition", "Conjunction"];
    return rng.sample(items, 10).map(function (item) {
      const wrongs = rng.sample(classes.filter(function (c) { return c !== item[2]; }), 3);
      return H.mcq(
        "In the sentence “" + item[0] + "”, what is the word class of “" + item[1] + "”?",
        item[2],
        wrongs,
        "“" + item[1] + "” is " + (/^[AEIOU]/.test(item[2]) ? "an " : "a ") + item[2].toLowerCase() + ". " + item[3],
        "core"
      );
    });
  });

  RB.registerGenerator("en-spelling-sets", function (rng, H) {
    const sets = [
      ["necessary", ["neccessary", "necesary", "necessery"], "needed because it is essential", "Necessary has one c and two s's: one collar, two sleeves."],
      ["accommodation", ["accomodation", "acommodation", "accomadation"], "a place to stay or live", "Accommodation has double c and double m."],
      ["definitely", ["definately", "definatly", "definitly"], "without any doubt", "Definitely comes from definite plus -ly and has no a in the middle."],
      ["separate", ["seperate", "separete", "seperete"], "apart or divided", "Separate has “par” in the middle, like a separate pair."],
      ["because", ["becuase", "becouse", "becase"], "for the reason that", "Because is spelled be + cause."],
      ["running", ["runing", "runnin", "runningg"], "moving quickly on foot, as the present participle of run", "The final n is doubled before -ing: run → running."],
      ["stories", ["storys", "storyes", "storrys"], "more than one tale", "For consonant + y, change y to i and add -es: story → stories."],
      ["beautiful", ["beatiful", "beautifull", "beutiful"], "very pleasing to look at", "Beautiful is beauty without the y, plus -ful with one l."],
      ["received", ["recieved", "receved", "receeved"], "got or was given something, in the past tense", "After c, e comes before i in received: i before e except after c."],
      ["believes", ["beleives", "belives", "believees"], "accepts something as true, for he, she or it", "In believes the i comes before the e: believe + s."],
      ["actually", ["actualy", "actully", "actuallly"], "in fact or really", "Actually is formed from actual + -ly."],
      ["separately", ["seperately", "separatly", "seperatly"], "apart from each other", "Start with separate (with “par”) and add -ly."],
      ["happily", ["happyly", "happilly", "hapily"], "in a cheerful way", "Change the y of happy to i before adding -ly."],
      ["boxes", ["boxs", "boxies", "boxses"], "more than one container", "Words ending in x add -es to make the plural: box → boxes."],
      ["cities", ["citys", "cityes", "citteys"], "more than one large town", "For consonant + y, change y to i and add -es: city → cities."],
      ["disappear", ["dissapear", "disapear", "disappeer"], "go out of sight", "Disappear is dis- + appear, keeping the double p."]
    ];
    return rng.sample(sets, 10).map(function (s) {
      return H.mcq("Which spelling is correct for the word meaning “" + s[2] + "”?", s[0], s[1], s[3], "foundation");
    });
  });

  RB.registerGenerator("en-poetic-devices", function (rng, H) {
    const items = [
      ["The tired runner moved like a slow shadow.", "Simile", "“Like” introduces a comparison between the runner and a slow shadow."],
      ["The classroom was a zoo.", "Metaphor", "The classroom is described directly as a zoo, without “like” or “as”."],
      ["The trees danced in the autumn wind.", "Personification", "Trees are given the human action of dancing."],
      ["Crash! The plates hit the tiled floor.", "Onomatopoeia", "“Crash” imitates the sound of the plates hitting the floor."],
      ["I have waited a million years for this bus.", "Hyperbole", "“A million years” is a deliberate exaggeration for effect."],
      ["The room fell into a deafening silence.", "Oxymoron", "“Deafening” and “silence” are contradictory ideas placed together."],
      ["The lake was as smooth as glass at dawn.", "Simile", "“As ... as” compares the lake's surface to smooth glass."],
      ["Her words were a warm blanket on a cold night.", "Metaphor", "Her words are described directly as a warm blanket."],
      ["The old stairs complained with every step.", "Personification", "The stairs are given the human ability to complain."],
      ["The bees buzzed lazily around the flowers.", "Onomatopoeia", "“Buzzed” imitates the sound the bees make."],
      ["This bag weighs a million kilograms!", "Hyperbole", "The weight is wildly exaggerated for emphasis."],
      ["The clouds drifted like lost ships across the sky.", "Simile", "“Like” compares the drifting clouds to lost ships."],
      ["Time is a thief that steals our summers.", "Metaphor", "Time is described directly as a thief."],
      ["The moon peeked over the rooftops.", "Personification", "The moon is given the human action of peeking."],
      ["Splash! The stone landed in the pond.", "Onomatopoeia", "“Splash” imitates the sound of the stone hitting the water."]
    ];
    const devices = ["Simile", "Metaphor", "Personification", "Onomatopoeia", "Hyperbole", "Oxymoron", "Alliteration"];
    return rng.sample(items, 10).map(function (item) {
      const wrongs = rng.sample(devices.filter(function (d) { return d !== item[1]; }), 3);
      return H.mcq(
        "Which technique is used in “" + item[0] + "”?",
        item[1],
        wrongs,
        item[1] + ": " + item[2],
        "core"
      );
    });
  });

  RB.registerGenerator("en-confusable-sentences", function (rng, H) {
    const items = [
      ["The library will ___ donations of new books.", "accept", ["except", "aspect", "excerpt"], "Accept means to agree to receive something; except means not including."],
      ["___ are three books on the table.", "There", ["Their", "They're", "Theirs"], "There points to a place or says that something exists."],
      ["Have you finished ___ homework?", "your", ["you're", "yours", "you"], "Your shows possession; you're means “you are”."],
      ["The recipe needs ___ eggs.", "two", ["to", "too", "tow"], "Two is the number 2; too means “also” or “excessively”."],
      ["We walked ___ the library after school.", "to", ["too", "two", "tow"], "To is a preposition showing direction here."],
      ["The medicine had an immediate ___ on her headache.", "effect", ["affect", "affecting", "effective"], "Effect is a noun meaning a result; affect is usually a verb."],
      ["The rain did not ___ our plans for the picnic.", "affect", ["effect", "effecting", "effective"], "Affect is the verb meaning to influence; effect is usually a noun."],
      ["My teacher will ___ me on which subjects to revise.", "advise", ["advice", "advices", "advises"], "Advise is the verb meaning to give advice; advice is the noun."],
      ["The doctor's ___ is on the high street.", "practice", ["practise", "practis", "practisee"], "In British English, practice is the noun (including a doctor's workplace) and practise is the verb."],
      ["The gate was ___ and banged in the wind.", "loose", ["lose", "loss", "loos"], "Loose is an adjective meaning not firmly fixed; lose is a verb."],
      ["She was ___ late for the bus.", "too", ["to", "two", "tow"], "Too means “excessively” here; to is a preposition or part of an infinitive."],
      ["The dog chased ___ tail.", "its", ["it", "itself", "it is"], "Its is the possessive form meaning “belonging to it” and takes no apostrophe. “It's” would mean “it is” or “it has”."],
      ["___ planning a trip to the museum.", "They're", ["Their", "There", "Theirs"], "They're is the contraction of “they are”: They are planning a trip."],
      ["___ coats were left in the hall.", "Their", ["There", "They're", "Theirs"], "Their shows possession: the coats belong to them."]
    ];
    return rng.sample(items, 10).map(function (item) {
      return H.mcq(
        "Choose the word that correctly completes the sentence: “" + item[0] + "”",
        item[1],
        item[2],
        item[3],
        "core"
      );
    });
  });

  RB.registerGenerator("en-punctuation-marks", function (rng, H) {
    const items = [
      ["Which punctuation mark is used to join two closely related main clauses without a conjunction?", "Semicolon", ["Comma", "Colon", "Apostrophe"], "A semicolon can join two related main clauses, as in “The rain stopped; the match began.”"],
      ["Which punctuation mark introduces a list, an explanation or a quotation?", "Colon", ["Semicolon", "Hyphen", "Ellipsis"], "A colon introduces a list, an explanation or a quotation."],
      ["Which punctuation marks are used as a pair to enclose extra information?", "Brackets", ["A single comma", "A semicolon", "A question mark"], "A pair of brackets encloses extra information, as in “The museum (opened in 1998) is free.”"],
      ["Which punctuation mark shows that a letter or letters have been left out of a word?", "Apostrophe", ["Hyphen", "Comma", "Colon"], "An apostrophe marks the missing letters in a contraction such as “don't”."],
      ["Which punctuation mark is normally used after a fronted adverbial at the start of a sentence?", "Comma", ["Full stop", "Colon", "Apostrophe"], "A comma separates the fronted adverbial from the main clause, as in “After the bell, we left.”"],
      ["Which punctuation mark can show a pause or a trailing thought in narrative writing?", "Ellipsis", ["Hyphen", "Semicolon", "Brackets"], "An ellipsis (three dots) can show a pause, suspense or a trailing thought."],
      ["Which punctuation mark links two words into a compound adjective before a noun, as in “a well-known author”?", "Hyphen", ["Dash", "Apostrophe", "Ellipsis"], "A hyphen links the words of the compound adjective “well-known”."],
      ["Which punctuation mark ends a direct question?", "Question mark", ["Full stop", "Exclamation mark", "Comma"], "A direct question ends with a question mark."],
      ["Which punctuation mark can separate items in a complex list when the items already contain commas?", "Semicolon", ["Apostrophe", "Hyphen", "Question mark"], "Semicolons keep complex list items separate when commas already appear inside them."],
      ["Which punctuation mark is used to show possession in “the girl's coat”?", "Apostrophe", ["Hyphen", "Colon", "Ellipsis"], "The apostrophe plus s shows that the coat belongs to the girl."]
    ];
    return rng.shuffle(items).map(function (item) {
      return H.mcq(item[0], item[1], item[2], item[3], "core");
    });
  });

  /* ------------------------------------------------------------------ */
  /* Subject                                                             */
  /* ------------------------------------------------------------------ */

  RB.registerSubject({
    id: "english",
    name: "English",
    tagline: "Reading, writing and finding your voice.",
    icon: "english",
    theme: "coral",
    blurb: "Sharpen analysis, grammar and writing craft.",
    topics: [
      /* ============================ YEAR 7 ============================ */
      {
        id: "grammar-punctuation",
        year: 7,
        name: "Grammar & punctuation",
        unit: "Grammar",
        blurb: "Name word classes and punctuate sentences with confidence.",
        facts: [
          ["Noun", "a naming word for a person, place, thing or idea"],
          ["Verb", "a word that shows an action or a state of being"],
          ["Adjective", "a word that describes or gives more information about a noun"],
          ["Adverb", "a word that describes how, when, where or how often an action happens"],
          ["Pronoun", "a word used in place of a noun, such as he, she, it or they"],
          ["Preposition", "a word that shows the relationship of a noun to another word, such as in, on or under"],
          ["Conjunction", "a word that joins words, phrases or clauses, such as and, but or because"],
          ["Determiner", "a word that introduces a noun and shows which one or how many, such as the, a or this"],
          ["Full stop", "a punctuation mark that ends a statement or a command"],
          ["Question mark", "a punctuation mark that ends a direct question"],
          ["Exclamation mark", "a punctuation mark that shows strong feeling or ends an exclamation"],
          ["Comma", "a punctuation mark used to separate items in a list or mark a pause between parts of a sentence"],
          ["Apostrophe", "a punctuation mark used to show letters have been left out or that something belongs to someone"],
          ["Inverted commas", "punctuation marks used to enclose the exact words someone says"]
        ],
        extras: [
          ["Which sentence correctly shows that several dogs share some bowls?", "The dogs' bowls were empty.", ["The dogs's bowls were empty.", "The dog's bowls are empty.", "The dogs bowls is empty."], "The plural dogs ends in s, so the apostrophe goes after the s: dogs'. The other options use the wrong apostrophe, refer to one dog, or use the wrong verb “is”.", "core"],
          ["Which sentence should end with a question mark?", "Where did you put the keys", ["I asked where the keys were", "What a wonderful surprise", "Please close the door"], "“Where did you put the keys” is a direct question, so it needs a question mark.", "foundation"],
          ["Which sentence uses commas correctly in a list?", "We bought apples, bananas, milk and bread.", ["We bought apples bananas, milk and bread.", "We bought, apples, bananas, milk and bread.", "We bought apples, bananas milk, and bread."], "Commas separate the items in the list, with no comma before “and” in a simple British list.", "core"],
          ["In the sentence “The cat slept quietly under the warm blanket”, which word is a preposition?", "under", ["slept", "quietly", "warm"], "“Under” is a preposition because it shows the cat's position in relation to the blanket.", "core"],
          ["Which punctuation mark completes the sentence? “What a fantastic goal___”", "!", [".", "?", ","], "The sentence is an exclamation showing strong feeling, so it ends with an exclamation mark.", "foundation"],
          ["Which revision best corrects the comma splice in “It was raining, we stayed inside.”?", "It was raining, so we stayed inside.", ["It was raining, and stayed inside.", "It was raining, but we stayed, inside.", "It was raining we stayed inside."], "Adding the coordinating conjunction “so” after the comma correctly joins the two main clauses.", "stretch"],
          ["In the sentence “We quickly packed our bags and left”, which word is an adverb?", "quickly", ["packed", "bags", "left"], "“Quickly” is an adverb because it tells us how the packing was done.", "core"],
          ["In the sentence “This book is mine”, which word is a determiner?", "This", ["book", "is", "mine"], "“This” is a determiner: it introduces the noun “book” and shows which one.", "stretch"]
        ],
        gen: "en-word-classes"
      },
      {
        id: "vocabulary-word-choice",
        year: 7,
        name: "Vocabulary & word choice",
        unit: "Vocabulary",
        blurb: "Choose exact words and explore meaning, tone and word parts.",
        facts: [
          ["Synonym", "a word with the same or nearly the same meaning as another word"],
          ["Antonym", "a word with the opposite meaning to another word"],
          ["Homophone", "words that sound the same but have different spellings and meanings"],
          ["Homonym", "a word that has the same spelling or sound as another word but a different meaning"],
          ["Prefix", "a group of letters added to the beginning of a word to change its meaning"],
          ["Suffix", "a group of letters added to the end of a word to change its meaning or word class"],
          ["Root word", "the base part of a word that carries its core meaning"],
          ["Connotation", "the feelings or ideas a word suggests beyond its literal meaning"],
          ["Denotation", "the literal, dictionary meaning of a word"],
          ["Formal language", "standard, polite language suited to serious or official situations"],
          ["Informal language", "relaxed, everyday language suited to familiar situations"],
          ["Cliché", "an overused expression that has lost its original impact"],
          ["Precise vocabulary", "exact, carefully chosen words that make meaning clear and vivid"],
          ["Jargon", "special words used by a particular profession or interest group"]
        ],
        extras: [
          ["Which word is the best synonym for “reluctant”?", "unwilling", ["eager", "cheerful", "careless"], "Reluctant means hesitant or unwilling to do something.", "foundation"],
          ["Which word has the most negative connotation?", "sneaky", ["cautious", "private", "quiet"], "“Sneaky” suggests deceit and secrecy, which gives it a negative connotation.", "core"],
          ["“The athlete ___ across the finish line.” Which verb is most precise?", "sprinted", ["went", "moved", "did"], "“Sprinted” gives the exact manner and speed of the movement, unlike the vague verbs.", "core"],
          ["In “The teacher praised the conscientious student”, what does “conscientious” mean?", "careful to do work thoroughly and well", ["quick to finish before everyone else", "eager to win a prize", "relaxed about deadlines"], "A conscientious person is careful, diligent and thorough.", "stretch"],
          ["Which sentence uses formal language suitable for a letter to the local council?", "I am writing to express my concern about the proposed road closure.", ["Hey, your road plan is dead bad, sort it out.", "I'm proper annoyed about the road thing, mate.", "Loads of us reckon the road closure is a rubbish idea."], "Formal writing uses standard English, polite wording and complete sentences.", "core"],
          ["Which pair are antonyms?", "ancient and modern", ["huge and enormous", "calm and peaceful", "begin and start"], "Antonyms are words with opposite meanings: ancient means very old, while modern means present-day.", "foundation"],
          ["What does the prefix “anti-” mean in “antibacterial”?", "against", ["before", "again", "too much"], "The prefix anti- means against, so antibacterial means working against bacteria.", "core"],
          ["Which phrase is a cliché?", "as light as a feather", ["like a stone dropped in water", "quiet as an empty library", "as heavy as a wet coat"], "“As light as a feather” is an overused expression that has lost its original impact.", "stretch"]
        ]
      },
      {
        id: "reading-inference",
        year: 7,
        name: "Reading: inference & evidence",
        unit: "Reading",
        blurb: "Read between the lines and back up your ideas with evidence.",
        facts: [
          ["Inference", "a conclusion you reach using clues in the text and your own knowledge"],
          ["Evidence", "a quotation or detail from the text that supports a point"],
          ["Retrieval", "finding a fact or detail that is stated directly in the text"],
          ["Summarising", "giving a brief account of the main points of a text in your own words"],
          ["Prediction", "a sensible guess about what will happen next, based on clues in the text"],
          ["Skimming", "reading quickly to get the general idea or gist of a text"],
          ["Scanning", "moving your eyes quickly over a text to find a specific word or detail"],
          ["Quotation", "a word, phrase or sentence copied exactly from a text, shown in quotation marks"],
          ["Point", "the claim or idea you want to prove about a text"],
          ["Explanation", "the part of an answer that says how your evidence supports your point"],
          ["Explicit information", "information that is stated clearly and directly in the text"],
          ["Implicit information", "information that is suggested rather than stated directly"],
          ["Context clues", "details around an unfamiliar word that help you work out its meaning"],
          ["Gist", "the overall main idea or general meaning of a text"]
        ],
        extras: [
          ["Read: “Maya pulled her coat tighter and checked her watch for the third time. The bus was already twenty minutes late.” What can you infer about Maya?", "She is cold and becoming impatient.", ["She has missed the bus.", "She has decided to walk home.", "The bus has broken down."], "Pulling her coat tighter suggests she is cold, and checking her watch repeatedly suggests impatience.", "core"],
          ["Read: “Maya pulled her coat tighter and checked her watch for the third time. The bus was already twenty minutes late.” Which quotation best supports the idea that Maya is cold?", "pulled her coat tighter", ["checked her watch", "for the third time", "The bus was already twenty minutes late"], "Pulling a coat tighter is the clue that directly shows Maya is trying to keep warm.", "foundation"],
          ["Read: “Theo read the instructions twice, then laid the pieces out in neat rows before starting.” What does this suggest about Theo?", "He is careful and methodical.", ["He is impatient and rushed.", "He has lost the instructions.", "He dislikes building things."], "Reading twice and arranging pieces neatly are clues that Theo works carefully and in order.", "core"],
          ["Read: “The candles on the cake were still unlit, and everyone kept glancing at the door.” What can you infer?", "They are waiting for someone to arrive before celebrating.", ["The party has already finished.", "Nobody remembered to bring a cake.", "They have forgotten where the candles are."], "Unlit candles and glances at the door suggest the celebration has not started because someone is still expected.", "core"],
          ["Which answer uses the point–evidence–explanation structure correctly?", "Maya is impatient because she “checked her watch for the third time”, which shows she is frustrated by the delay.", ["Maya is impatient. She checked her watch. That is a quotation.", "Maya pulled her coat tighter. This shows she is cold. She checked her watch for the third time.", "I think Maya is impatient because the bus is late and that is annoying."], "It makes a clear point, quotes precise evidence and explains how that evidence proves the point.", "stretch"],
          ["In “Reluctantly, Sam handed over the last biscuit”, which word is closest in meaning to “reluctantly”?", "unwillingly", ["eagerly", "secretly", "quickly"], "Reluctantly means doing something without wanting to, so “unwillingly” is the closest synonym.", "core"],
          ["Read: “The library closes at 4 p.m. on Fridays.” Which option is explicit information?", "The library closes at 4 p.m. on Fridays.", ["The library is popular with students.", "The library is quieter than the café.", "The librarian prefers Fridays."], "Explicit information is stated directly in the text; the other options are guesses or opinions.", "foundation"],
          ["Which reading skill would you use first to find a single date in a long article?", "Scanning", ["Skimming", "Predicting", "Summarising"], "Scanning means moving your eyes quickly over a text to find a specific detail such as a date.", "foundation"]
        ]
      },
      {
        id: "creative-writing",
        year: 7,
        name: "Creative writing",
        unit: "Writing",
        blurb: "Hook readers and bring scenes to life with vivid description.",
        facts: [
          ["Opening hook", "the first line or paragraph that grabs the reader's attention"],
          ["Sensory description", "writing that uses the five senses to help the reader imagine a scene"],
          ["Show, don't tell", "revealing feelings through actions, dialogue and details instead of naming them directly"],
          ["Simile", "a comparison using “like” or “as”"],
          ["Metaphor", "a comparison that says one thing is another, without using “like” or “as”"],
          ["Personification", "giving human qualities to an object, idea or animal"],
          ["Onomatopoeia", "a word that imitates the sound it describes"],
          ["Alliteration", "the repetition of the same initial sound in nearby words"],
          ["Short sentence", "a brief sentence often used to build tension or make a moment feel sudden"],
          ["Paragraph", "a group of sentences about one idea or stage of a story"],
          ["First-person narrator", "a character telling the story using “I” or “we”"],
          ["Third-person narrator", "a narrator outside the story using “he”, “she” or “they”"],
          ["Dialogue", "the exact words spoken by characters, written in speech marks"],
          ["Atmosphere", "the mood or feeling created by a piece of writing"],
          ["Cliffhanger", "an ending that leaves an important question unanswered"]
        ],
        extras: [
          ["Which sentence best shows nervousness using “show, don't tell”?", "Kai's hands trembled as he reread the same line three times.", ["Kai was very nervous.", "Kai felt nervous and worried.", "Nervousness filled Kai completely."], "Trembling hands and rereading the same line show nervousness through actions instead of naming the feeling.", "core"],
          ["Which technique is used in “The fog wrapped its cold fingers around the street”?", "Personification", ["Simile", "Onomatopoeia", "Hyperbole"], "The fog is given human fingers and the human action of wrapping, which is personification.", "foundation"],
          ["Which opening is most likely to hook a reader's attention?", "The letter arrived on the day of the funeral.", ["I woke up and got dressed.", "It was a normal Tuesday morning.", "This story is about my summer holiday."], "The first option raises immediate questions about the letter and the funeral, making the reader want to continue.", "core"],
          ["Which sentence uses a simile correctly?", "Her voice was as soft as velvet.", ["Her voice was velvet.", "Her voice was like she was soft velvet.", "Her voice soft as velvet walked in."], "A simile uses “like” or “as” to compare two things; “as soft as velvet” does this correctly.", "foundation"],
          ["Which line of dialogue is punctuated correctly?", "“Where are you going?” asked Priya.", ["“Where are you going”? Priya asked.", "Priya asked, “where are you going?”", "“Where you are going?” asked Priya."], "The question mark stays inside the speech marks, and the reporting clause “asked Priya” begins with a lowercase letter.", "stretch"],
          ["Why might a writer use a one-word sentence at a tense moment?", "To create a sudden impact and build tension.", ["To add extra description to the setting.", "To introduce a new character politely.", "To make the paragraph look longer."], "A one-word sentence stands out on the page and can make a moment feel abrupt or dramatic.", "core"],
          ["When a new speaker begins talking, what should a writer usually do?", "Start a new paragraph.", ["Start a new sentence on the same line without punctuation.", "Put the dialogue in brackets.", "Write the speaker's name in capital letters."], "Starting a new paragraph for each new speaker makes dialogue clear and easy to follow.", "foundation"]
        ]
      },
      {
        id: "spelling-rules",
        year: 7,
        name: "Spelling rules",
        unit: "Spelling",
        blurb: "Master plurals, suffixes, possessives and tricky spellings.",
        facts: [
          ["“i before e except after c”", "a spelling rhyme that works for many words such as believe and receive, though there are exceptions"],
          ["Plural of consonant + y", "change the y to i and add -es, as in city → cities"],
          ["Plural after s, x, z, ch or sh", "add -es, as in box → boxes"],
          ["Doubling rule", "double the final consonant before a suffix beginning with a vowel when the stress stays on the last syllable, as in run → running"],
          ["Dropping the final e", "usually drop a silent e before a suffix beginning with a vowel, as in hope → hoping"],
          ["Changing y to i before a suffix", "for consonant + y, change y to i before most suffixes, as in happy → happiness"],
          ["Adverbs from adjectives ending in -y", "change y to i and add -ly, as in happy → happily"],
          ["Words ending in -ful", "spelled with one l, as in beautiful and careful"],
          ["Contraction", "an apostrophe replaces the missing letters, as in do not → don't"],
          ["Singular possessive", "add 's to show one person or thing owns something, as in Sam's coat"],
          ["Plural possessive", "add an apostrophe after the s of a regular plural, as in the girls' team"],
          ["Homophone", "a word that sounds the same as another but has a different spelling and meaning, such as knight and night"],
          ["Prefix dis-", "a prefix meaning “not” or “opposite of”, as in disappear"],
          ["Suffix -tion", "a suffix that often turns a verb into a noun, as in educate → education"],
          ["Silent letter", "a letter written in a word but not pronounced, as the k in knife"]
        ],
        extras: [
          ["What is the correct plural of “story”?", "stories", ["storys", "storyes", "storrys"], "Story ends in a consonant plus y, so change y to i and add -es: stories.", "foundation"],
          ["Which spelling is correct?", "necessary", ["neccessary", "necesary", "necessery"], "Necessary has one c and two s's: remember “one collar, two sleeves”.", "core"],
          ["Which sentence uses the homophone correctly?", "The children packed their bags.", ["The children packed there bags.", "The children packed they're bags.", "The children packed theirs bags."], "“Their” shows possession: the bags belong to the children. “There” refers to place, and “they're” means “they are”.", "foundation"],
          ["Which word is spelled correctly?", "running", ["runing", "runnin", "runningg"], "Running doubles the final n before adding -ing because the stress is on the final syllable.", "foundation"],
          ["Which spelling is correct for a place to stay?", "accommodation", ["accomodation", "acommodation", "accomadation"], "Accommodation has double c and double m.", "core"],
          ["Which sentence correctly shows that several boys own muddy football boots?", "The boys' football boots were muddy.", ["The boy's football boots was muddy.", "The boys's football boots was muddy.", "The boys football boots are muddy."], "The plural “boys” ends in s, so the possessive apostrophe goes after the s: boys'. The other options use the wrong apostrophe, refer to one boy, or mismatch tense with “are”.", "core"],
          ["Which word correctly completes: “She smiled ___ at the good news.”?", "happily", ["happyly", "happilly", "hapily"], "For an adjective ending in consonant + y, change y to i and add -ly: happy → happily.", "core"]
        ],
        gen: "en-spelling-sets"
      },

      /* ============================ YEAR 8 ============================ */
      {
        id: "clauses-sentences",
        year: 8,
        name: "Clauses & sentence variety",
        unit: "Grammar",
        blurb: "Build simple, compound and complex sentences with control.",
        facts: [
          ["Simple sentence", "a sentence made of one main clause, with no extra clauses"],
          ["Compound sentence", "two or more main clauses joined by a coordinating conjunction or a semicolon"],
          ["Complex sentence", "a sentence with a main clause and at least one subordinate clause"],
          ["Main clause", "a group of words with a subject and verb that can stand alone as a sentence"],
          ["Subordinate clause", "a clause that adds information to a main clause but cannot stand alone"],
          ["Coordinating conjunction", "a word such as and, but, or, so or yet that joins equal words, phrases or clauses"],
          ["Subordinating conjunction", "a word such as because, although, when or if that introduces a subordinate clause"],
          ["Relative clause", "a clause that gives more information about a noun, often beginning with who, which or that"],
          ["Relative pronoun", "a word such as who, whom, whose, which or that that introduces a relative clause"],
          ["Fronted adverbial", "a word or phrase at the start of a sentence that tells when, where or how, followed by a comma"],
          ["Semicolon", "a punctuation mark used to join two closely related main clauses or separate complex list items"],
          ["Colon", "a punctuation mark used to introduce a list, an explanation or a quotation"],
          ["Parenthesis", "extra information added to a sentence, often marked by commas, brackets or dashes"],
          ["Active voice", "when the subject of the sentence carries out the action"],
          ["Passive voice", "when the subject of the sentence receives the action"]
        ],
        extras: [
          ["Which sentence is complex?", "Although the queue was long, we waited patiently.", ["The queue was long.", "The queue was long, and we waited patiently.", "We waited patiently in the long queue."], "A complex sentence has a main clause plus at least one subordinate clause: “Although the queue was long” depends on “we waited patiently”.", "core"],
          ["Which sentence is compound?", "I wanted to go out, but it was raining.", ["I wanted to go out in the rain.", "Because it was raining, I stayed in.", "I wanted to go out."], "A compound sentence joins two main clauses with a coordinating conjunction: “I wanted to go out” + “but” + “it was raining”.", "core"],
          ["What is the effect of the fronted adverbial in “Without a sound, the fox slipped into the garden”?", "It emphasises the fox's quietness and creates a sense of stealth.", ["It shows that the fox is making a lot of noise.", "It turns the sentence into a question.", "It tells the reader that the garden belongs to the fox."], "“Without a sound” is placed first so the reader notices the silence before the fox's movement, building a stealthy mood.", "stretch"],
          ["Which sentence uses a relative clause correctly?", "The book, which had a torn cover, was still my favourite.", ["The book, it had a torn cover, was still my favourite.", "The book which had a torn cover it was still my favourite.", "The book was still my favourite which had a torn cover it."], "The relative clause “which had a torn cover” is set between commas and adds extra information about the book.", "core"],
          ["Which revision best combines “The train was delayed. We missed the film.” using a subordinating conjunction?", "Because the train was delayed, we missed the film.", ["The train was delayed, so because we missed the film.", "The train was delayed and we missed the film because.", "The train was delayed, because we missed the film."], "“Because” introduces the subordinate clause giving the reason, and the main clause states the result. The third option changes the meaning.", "stretch"],
          ["Which sentence uses a semicolon correctly?", "The rain stopped; the match began.", ["The rain stopped; and the match began.", "The rain stopped, the match began.", "The rain stopped; because the match began."], "A semicolon joins two closely related main clauses without a conjunction. The other options add an unnecessary conjunction or create a fragment.", "core"],
          ["Which sentence is written in the passive voice?", "The winning goal was scored by Amara.", ["Amara scored the winning goal.", "Amara kicked the ball into the net.", "The crowd cheered Amara's goal."], "In the passive voice, the subject (the goal) receives the action instead of performing it.", "core"],
          ["Which group of words is a fragment, not a complete sentence?", "Running down the hill as fast as she could.", ["She ran down the hill.", "The hill was steep.", "They raced to the bottom."], "A fragment lacks a main clause. “Running down the hill...” has no finite verb with a subject, so it cannot stand alone.", "foundation"]
        ],
        gen: "en-sentence-types"
      },
      {
        id: "figurative-language",
        year: 8,
        name: "Figurative language",
        unit: "Literary analysis",
        blurb: "Spot figurative devices and explain the effects they create.",
        facts: [
          ["Simile", "a comparison using “like” or “as” that shows how two things are similar"],
          ["Metaphor", "a figure of speech that describes one thing as if it were another"],
          ["Extended metaphor", "a metaphor that is developed across several lines or throughout a whole text"],
          ["Personification", "giving human characteristics to non-human things"],
          ["Pathetic fallacy", "using weather or nature to reflect a mood or feeling in a text"],
          ["Onomatopoeia", "a word that sounds like the thing it describes"],
          ["Alliteration", "repetition of the same consonant sound at the start of nearby words"],
          ["Sibilance", "repetition of the “s” or “sh” sound in nearby words"],
          ["Assonance", "repetition of vowel sounds in nearby words"],
          ["Hyperbole", "deliberate exaggeration used for effect, not meant to be taken literally"],
          ["Oxymoron", "two contradictory words placed together for effect, such as “bittersweet”"],
          ["Symbolism", "using an object, colour or action to represent a deeper idea"],
          ["Semantic field", "a group of words that are linked by a shared theme or meaning"],
          ["Imagery", "descriptive language that creates a picture or sensory experience in the reader's mind"],
          ["Juxtaposition", "placing two contrasting ideas, images or characters close together for effect"]
        ],
        extras: [
          ["“The classroom was a zoo.” Which technique is used?", "Metaphor", ["Simile", "Personification", "Onomatopoeia"], "The classroom is described directly as a zoo, without using “like” or “as”, so it is a metaphor.", "foundation"],
          ["“The sun smiled down on the beach.” Which technique is used?", "Personification", ["Simile", "Hyperbole", "Oxymoron"], "The sun is given the human action of smiling, which is personification.", "foundation"],
          ["“The angry clouds gathered overhead as the funeral began.” Which technique is the main way the weather reflects the funeral's mood?", "Pathetic fallacy", ["Simile", "Onomatopoeia", "Assonance"], "The weather seems angry and gloomy, mirroring the sorrow of the funeral. Using weather to reflect mood is pathetic fallacy.", "core"],
          ["What effect does hyperbole create in “I've told you a million times”?", "It exaggerates the speaker's frustration to emphasise how often they have spoken.", ["It makes the statement literally true.", "It compares the speaker to a million people.", "It suggests the speaker is whispering."], "Hyperbole is deliberate exaggeration. “A million times” stresses the speaker's frustration; it is not meant literally.", "foundation"],
          ["“Her voice was as soft as velvet.” Which quality of velvet is being emphasised?", "Its smooth, gentle softness", ["Its bright colour", "Its heavy weight", "Its loud sound"], "The simile compares her voice to velvet to emphasise a smooth, gentle and soothing sound.", "core"],
          ["Which quotation uses sibilance through repeated 's' sounds?", "The snake slid silently through the grass.", ["The big dog barked loudly at the postman.", "The bright sun burned above the hill.", "The old clock ticked on the wall."], "“Snake”, “slid” and “silently” repeat the soft 's' sound, which is sibilance.", "core"],
          ["Which phrase is an oxymoron?", "deafening silence", ["freezing cold", "bright sunshine", "quiet whisper"], "An oxymoron joins contradictory words: “deafening” means extremely loud, while “silence” means absence of sound.", "core"],
          ["Which analysis best explains “the chains of fear”?", "The metaphor suggests fear restricts and traps the person like chains.", ["The simile shows fear is like metal.", "The onomatopoeia makes fear sound like clanking.", "The personification proves fear is a person."], "Chains are associated with being bound and unable to move, so the metaphor suggests fear limits and traps the person.", "stretch"],
          ["“The wind howled, the rain hammered and the thunder roared.” What is the effect of this personification?", "It makes the storm feel threatening and alive.", ["It suggests the storm is gentle and calming.", "It shows the weather is completely silent.", "It compares the storm to a summer's day."], "Giving the storm human actions such as howling, hammering and roaring makes it seem powerful, aggressive and almost alive.", "core"]
        ],
        gen: "en-poetic-devices"
      },
      {
        id: "non-fiction-analysis",
        year: 8,
        name: "Analysing non-fiction",
        unit: "Reading",
        blurb: "Examine purpose, bias and the techniques writers use to persuade.",
        facts: [
          ["Purpose", "the reason a writer has produced a text, such as to inform, persuade, entertain or advise"],
          ["Audience", "the group of readers a text is written for"],
          ["Form", "the type or format of a text, such as a letter, article, speech or review"],
          ["Bias", "an unfair preference for or against one side of an argument"],
          ["Fact", "a statement that can be proved true or false with evidence"],
          ["Opinion", "a statement that expresses a belief or judgement rather than a provable fact"],
          ["Headline", "a short, attention-grabbing title that sums up or teases the main story"],
          ["Subheading", "a short title that divides an article into sections"],
          ["Rhetorical question", "a question asked for effect rather than to get an answer"],
          ["Anecdote", "a short personal story used to illustrate a point"],
          ["Statistics", "numerical data used to support an argument or give information"],
          ["Expert quote", "the words of a specialist used to add authority to a text"],
          ["Tone", "the writer's attitude towards the subject, shown through their word choices"],
          ["Register", "the level of formality of a text, shaped by purpose and audience"],
          ["Direct address", "speaking straight to the reader using words such as “you” or “we”"]
        ],
        extras: [
          ["“A new study found that 68% of students felt more focused after a short walk.” What is the role of the statistic?", "It provides numerical evidence to make the claim more convincing.", ["It creates a humorous tone.", "It directly insults the reader.", "It replaces the need for a clear purpose."], "The percentage is statistical evidence that supports the claim about students feeling more focused.", "core"],
          ["“The café's coffee is decent, but the hour-long wait is unforgivable.” What is the writer's tone?", "Critical and frustrated", ["Joyful and celebratory", "Neutral and completely factual", "Apologetic and shy"], "The word “unforgivable” signals strong criticism and frustration, even though the coffee is given faint praise.", "core"],
          ["Which statement is an opinion rather than a fact?", "Homework is the best way to prepare for exams.", ["The school day ends at 3:15 p.m.", "The library has 1,200 books.", "The River Thames flows through London."], "“Best” is a value judgement that cannot be proved true or false, so the statement is an opinion.", "foundation"],
          ["Why might a travel writer include a short personal story in an article?", "To engage readers and make the place feel vivid and real.", ["To list every road in the town.", "To confuse the reader about the destination.", "To avoid describing the place at all."], "Anecdotes add human interest and help readers imagine the place through a real experience.", "core"],
          ["Which technique is used in “You deserve a break. Book your escape today.”?", "Direct address", ["Statistics", "Expert quote", "Anecdote"], "The word “You” speaks directly to the reader, which is direct address.", "foundation"],
          ["Which headline is most biased?", "Council's “disastrous” plan wastes millions", ["Council approves new cycle lane", "Library to extend opening hours", "Roadworks begin on Monday"], "Loaded words such as “disastrous” and “wastes” show a one-sided judgement rather than neutral reporting.", "stretch"],
          ["How does a subheading help a reader?", "It signals the topic of a section and helps the reader navigate.", ["It gives the author's home address.", "It replaces every fact in the article.", "It guarantees the article is unbiased."], "Subheadings break a text into sections and tell readers what each part covers.", "foundation"],
          ["Which sentence uses emotive language to persuade?", "The brilliant scheme was ruined by lazy officials.", ["The scheme was reviewed by the council on Tuesday.", "The report contains 42 pages and three maps.", "The meeting began at 6 p.m. in the town hall."], "“Brilliant” and “lazy” are loaded, emotive words that push the reader to take sides.", "core"]
        ]
      },
      {
        id: "persuasive-writing",
        year: 8,
        name: "Writing to persuade",
        unit: "Writing",
        blurb: "Use rhetoric, evidence and structure to win an argument.",
        facts: [
          ["Ethos", "a persuasive appeal based on the speaker's credibility, character or authority"],
          ["Pathos", "a persuasive appeal that aims to stir the audience's emotions"],
          ["Logos", "a persuasive appeal based on logic, reason and evidence"],
          ["Rule of three", "listing three connected ideas or words to make a point memorable"],
          ["Direct address", "using “you” or “we” to speak straight to the audience"],
          ["Rhetorical question", "a question asked for persuasive effect that does not need an answer"],
          ["Anaphora", "repeating the same word or phrase at the start of successive clauses or sentences"],
          ["Imperative verb", "a command word such as “act”, “imagine” or “vote” that tells the reader to do something"],
          ["Emotive language", "word choices that create strong feelings in the reader"],
          ["Counter-argument", "an opposing view that a writer acknowledges before answering it"],
          ["Rebuttal", "the part of an argument that explains why an opposing view is weak or wrong"],
          ["Call to action", "a clear instruction telling the audience what to do next"],
          ["Anecdote", "a short personal story used to make an argument feel more real"],
          ["Evidence", "facts, examples or statistics used to support a claim"],
          ["Modal verb", "a verb such as must, should or could that shows obligation, possibility or certainty"]
        ],
        extras: [
          ["“Every minute we delay, another library closes. Every minute we delay, another child loses a place to read.” Which technique is most clearly used?", "Anaphora", ["Rule of three", "Statistics", "Expert quote"], "The phrase “Every minute we delay” is repeated at the start of successive sentences, which is anaphora.", "core"],
          ["Which sentence is an imperative direct address?", "Join us today and make your voice heard.", ["Many people joined us today.", "We joined the campaign last year.", "Joining us today would be useful."], "“Join” is an imperative verb commanding the reader, and “us” and “your” speak directly to them.", "core"],
          ["“Our plan is cheaper, fairer and faster.” Which technique is used?", "Rule of three", ["Anecdote", "Statistics", "Oxymoron"], "Three short comparative adjectives are listed together for emphasis and memorability: the rule of three.", "foundation"],
          ["Why might a writer include a counter-argument?", "To show awareness of other views and strengthen their case by answering them.", ["To avoid giving any opinion at all.", "To make their argument shorter and less clear.", "To repeat the same point three times."], "Acknowledging an opposing view and then rebutting it can make the writer seem fair and their own argument more convincing.", "stretch"],
          ["Which opening best builds ethos in a speech about online safety?", "As a police officer who has investigated online crime for fifteen years, I have seen the harm it causes.", ["Online safety is something we should all think about more.", "I once felt worried about the internet.", "Please listen to me because I am right."], "Ethos relies on credibility. The speaker's fifteen years of professional experience establishes authority on online crime.", "core"],
          ["Which sentence uses a modal verb to show obligation?", "Schools must provide at least one hour of sport each day.", ["Schools provide sport each day.", "Schools provided sport last year.", "Schools are places where sport happens."], "“Must” is a modal verb that expresses obligation or duty.", "foundation"],
          ["Which phrase uses emotive language?", "heartbreaking waste", ["some money was spent", "a change to the budget", "the council met on Tuesday"], "“Heartbreaking” and “waste” stir strong feelings of loss and disapproval.", "foundation"],
          ["Which call to action is clearest?", "Sign the petition today.", ["Something should probably change at some point.", "It would be nice if people thought about this.", "The issue is very interesting to many people."], "A call to action gives a direct, specific instruction. “Sign the petition today” tells the audience exactly what to do.", "core"]
        ]
      },
      {
        id: "confusable-words",
        year: 8,
        name: "Spelling & confusable words",
        unit: "Spelling",
        blurb: "Tell commonly mixed-up words apart and use them correctly.",
        facts: [
          ["their", "a possessive determiner meaning “belonging to them”"],
          ["there", "an adverb meaning “in that place” or “at that point”"],
          ["they're", "a contraction of “they are”"],
          ["your", "a possessive determiner meaning “belonging to you”"],
          ["you're", "a contraction of “you are”"],
          ["its", "a possessive determiner meaning “belonging to it”, written without an apostrophe"],
          ["to", "a preposition or part of an infinitive verb, as in “to school” or “to run”"],
          ["too", "an adverb meaning “also” or “excessively”"],
          ["two", "the number 2"],
          ["affect", "usually a verb meaning “to influence or make a difference to”"],
          ["effect", "usually a noun meaning “a result or outcome”"],
          ["practice", "a noun meaning “repeated activity to improve a skill” or “a doctor's workplace”"],
          ["practise", "a verb meaning “to do something repeatedly to improve”"],
          ["advice", "a noun meaning “a suggestion about what someone should do”"],
          ["advise", "a verb meaning “to give a suggestion or recommendation”"],
          ["accept", "a verb meaning “to agree to receive or to agree with something”"],
          ["except", "a preposition meaning “not including” or “apart from”"],
          ["loose", "an adjective meaning “not tight or not firmly fixed”"],
          ["lose", "a verb meaning “to fail to keep something” or “to be defeated”"]
        ],
        extras: [
          ["Choose the word that correctly completes the sentence: “The team was disappointed to ___ the final.”", "lose", ["loose", "loss", "lost"], "Lose is the verb meaning to fail to win or keep. Loose is an adjective meaning not tight.", "foundation"],
          ["Choose the word that correctly completes the sentence: “___ going to love this film.”", "They're", ["Their", "There", "Theirs"], "They're is the contraction of “they are”: They are going to love this film.", "foundation"],
          ["Choose the word that correctly completes the sentence: “The new rule had a big ___ on attendance.”", "effect", ["affect", "affecting", "effective"], "Effect is a noun meaning a result. Affect is usually a verb meaning to influence.", "core"],
          ["Choose the word that correctly completes the sentence: “She gave me some useful ___ about revising.”", "advice", ["advise", "advices", "advises"], "Advice is the noun; advise is the verb meaning to give advice.", "core"],
          ["Choose the word that correctly completes the sentence: “Everyone was invited ___ Sam, who was ill.”", "except", ["accept", "expect", "excerpt"], "Except means “not including”. Accept means to receive or agree to something.", "core"],
          ["Choose the word that correctly completes the sentence: “I have ___ brothers and one sister.”", "two", ["to", "too", "tow"], "Two is the number 2. Too means “also” or “excessively”, and to is a preposition or part of an infinitive.", "foundation"],
          ["Choose the word that correctly completes the sentence: “It was ___ hot to play outside.”", "too", ["to", "two", "tow"], "Too means “excessively” here. To is a preposition or part of an infinitive.", "foundation"],
          ["Choose the word that correctly completes the sentence: “I need to ___ for the match every day.”", "practise", ["practice", "practis", "practisee"], "In British English, practise is the verb and practice is the noun.", "core"],
          ["Choose the word that correctly completes the sentence: “___ welcome to join us for lunch.”", "You're", ["Your", "Yours", "You"], "You're is the contraction of “you are”: You are welcome to join us.", "foundation"],
          ["Choose the word that correctly completes the sentence: “The rope was ___ and slipped off the load.”", "loose", ["lose", "loss", "loos"], "Loose is an adjective meaning not tight. Lose is a verb meaning to fail to keep or win.", "core"]
        ],
        gen: "en-confusable-sentences"
      },

      /* ============================ YEAR 9 ============================ */
      {
        id: "character-theme",
        year: 9,
        name: "Character & theme",
        unit: "Literary analysis",
        blurb: "Analyse how writers build characters and develop big ideas.",
        facts: [
          ["Protagonist", "the main character around whom the story is built"],
          ["Antagonist", "a character or force that opposes the protagonist"],
          ["Foil", "a character whose qualities contrast with another character, highlighting their traits"],
          ["Characterisation", "the ways an author reveals a character's personality and motives"],
          ["Direct characterisation", "when the writer tells the reader directly what a character is like"],
          ["Indirect characterisation", "when the writer shows a character's traits through speech, actions, thoughts or others' reactions"],
          ["Dynamic character", "a character who changes significantly over the course of a text"],
          ["Static character", "a character who stays largely the same throughout a text"],
          ["Motive", "the reason behind a character's actions"],
          ["Theme", "a central idea or issue explored in a text, such as ambition or loyalty"],
          ["Moral", "a lesson about right and wrong that a story may teach"],
          ["Motif", "a recurring image, word or idea that helps develop a theme"],
          ["Conflict", "the struggle between opposing forces that drives a plot"],
          ["Internal conflict", "a struggle inside a character's mind, such as a choice between duty and desire"],
          ["External conflict", "a struggle between a character and an outside force, such as another person or nature"]
        ],
        extras: [
          ["Read: “When the prize was announced, Jonah clapped the loudest — even though everyone knew he had wanted it most.” What does this suggest about Jonah?", "He is gracious enough to hide his disappointment and celebrate the winner.", ["He did not really want the prize.", "He was angry that someone else entered the competition.", "He had not noticed who won the prize."], "Jonah wanted the prize most, yet clapped the loudest. This suggests he controls his disappointment and behaves generously towards the winner.", "stretch"],
          ["Which quotation shows indirect characterisation?", "Nora checked the lock three times before leaving.", ["Nora was anxious.", "Nora was a careful person.", "The narrator explains that Nora always worried."], "Indirect characterisation shows traits through actions. Checking the lock three times reveals Nora's anxiety without naming it.", "core"],
          ["Which option is a theme rather than a plot event?", "The cost of ambition", ["Macbeth murders King Duncan.", "Banquo meets three witches.", "Malcolm becomes king of Scotland."], "A theme is a central idea explored by the text. “The cost of ambition” is an idea, while the other options are plot events.", "foundation"],
          ["Why might a writer include a foil?", "To highlight another character's qualities through contrast.", ["To slow the plot with unnecessary description.", "To replace the need for a conflict.", "To make every character behave identically."], "A foil contrasts with a main character, so the differences make that character's traits stand out.", "core"],
          ["Which struggle is an internal conflict?", "A soldier must decide whether to report his friend for stealing.", ["A sailor battles a violent storm at sea.", "Two rival teams compete for the final place.", "A village argues with a developer over new housing."], "Internal conflict happens inside a character's mind, such as the soldier's difficult moral choice. The other conflicts involve outside forces.", "core"],
          ["Which term describes a character who changes from selfish to generous?", "Dynamic character", ["Static character", "Antagonist", "Foil"], "A dynamic character changes significantly during the story.", "foundation"],
          ["What is a motif?", "A recurring image, word or idea that helps develop a theme.", ["The final event that resolves the plot.", "A character who never changes.", "A short summary at the start of a story."], "A motif repeats throughout a text and helps build a theme, such as repeated images of blood in Macbeth.", "core"],
          ["In a story, the protagonist is best described as which of these?", "The main character around whom the story is built", ["The character who always opposes the hero", "The narrator of every story", "The character who never changes"], "The protagonist is the central character. An opponent is the antagonist, and not every narrator is a character in the story.", "foundation"]
        ]
      },
      {
        id: "structure-form",
        year: 9,
        name: "Structure & form",
        unit: "Literary analysis",
        blurb: "Trace plots, poetic forms and the effects of structural choices.",
        facts: [
          ["Exposition", "the opening part of a story that introduces characters, setting and situation"],
          ["Inciting incident", "the event that sets the main conflict in motion"],
          ["Rising action", "the series of events that build tension towards the climax"],
          ["Climax", "the turning point of highest tension where the main conflict comes to a head"],
          ["Falling action", "the events after the climax that show the results of the conflict"],
          ["Resolution", "the ending where the main conflict is settled or its outcome is shown"],
          ["Flashback", "a scene that interrupts the present action to show something that happened earlier"],
          ["Foreshadowing", "a hint or clue about something that will happen later"],
          ["Chronological order", "events told in the order they happen"],
          ["In medias res", "beginning a story in the middle of the action"],
          ["Frame narrative", "a story told within another story"],
          ["Circular structure", "when a text ends by returning to its opening idea, image or situation"],
          ["Volta", "a turning point in a poem, often marked by a change in argument, tone or focus"],
          ["Enjambment", "running a sentence or phrase over the end of a line without a pause"],
          ["Caesura", "a pause within a line of poetry, often created by punctuation"],
          ["Stanza", "a group of lines forming a unit in a poem"],
          ["Refrain", "a repeated line or phrase in a poem or song"],
          ["Sonnet", "a fourteen-line poem, often with a turn in argument between the octave and sestet or at the final couplet"]
        ],
        extras: [
          ["Which term describes a hint early in a novel that a character will later betray the hero?", "Foreshadowing", ["Flashback", "Exposition", "Caesura"], "Foreshadowing is a clue or hint about later events; a flashback looks back at what has already happened.", "foundation"],
          ["A novel opens with the hero already running from a burning building. What structural technique is this?", "In medias res", ["Chronological order", "Frame narrative", "Resolution"], "In medias res means beginning in the middle of the action, then filling in context later.", "core"],
          ["Why might a writer begin and end with the same image?", "It can create a sense of closure or show how things have changed.", ["It proves the writer has run out of ideas.", "It removes the need for any conflict.", "It makes the text impossible to follow."], "Returning to an opening image is circular structure. The repetition can give closure or highlight change.", "core"],
          ["What is the effect of a short, one-line stanza after a long descriptive one?", "It draws attention to the line and creates a pause or impact.", ["It makes the poem completely rhyme.", "It explains the poet's biography.", "It removes the poem's rhythm entirely."], "A stanza break isolates the short line, making it stand out and slowing the reader down.", "stretch"],
          ["In a poem, what is a volta?", "A turn in the argument, tone or focus.", ["A repeated chorus at the end of every line.", "A pause caused by a comma in the middle of a line.", "A fourteen-line poem about love."], "A volta is a turning point in a poem, often where the speaker's idea or attitude shifts.", "core"],
          ["Which structural step comes immediately after the climax?", "Falling action", ["Resolution", "Inciting incident", "Exposition"], "Falling action shows the results of the climax before the final resolution.", "foundation"],
          ["What effect can enjambment create?", "It keeps a sentence moving across lines, which can build pace or make the reader read on.", ["It always makes every line rhyme.", "It marks the end of a poem's argument.", "It removes all punctuation from the poem."], "Because there is no pause at the line break, enjambment can increase momentum or create a sense of flow.", "stretch"],
          ["What does caesura do?", "It creates a pause within a line for emphasis or rhythm.", ["It repeats a whole stanza word for word.", "It joins two poems together.", "It gives the poem a regular fourteen-line shape."], "Caesura is a pause inside a line, often made by punctuation, which can slow the rhythm or highlight a phrase.", "core"]
        ]
      },
      {
        id: "descriptive-narrative",
        year: 9,
        name: "Descriptive & narrative writing",
        unit: "Writing",
        blurb: "Control pace, structure and detail in vivid descriptive writing.",
        facts: [
          ["Zooming in", "focusing closely on a small detail in a scene to slow the pace and concentrate the reader's attention"],
          ["Zooming out", "moving from a close detail to a wider view of the scene or setting"],
          ["Semantic field", "a group of words connected by a shared theme, used to create a consistent mood"],
          ["Sensory imagery", "language that appeals to sight, sound, smell, taste or touch"],
          ["Pathetic fallacy", "using weather or setting to reflect the mood of a scene"],
          ["Short sentence", "a brief sentence used to create impact, shock or tension"],
          ["Varied sentence openings", "starting sentences in different ways to keep prose engaging and control rhythm"],
          ["Show, don't tell", "revealing emotion through action, dialogue and detail rather than direct statement"],
          ["Motif", "a recurring image or idea that helps hold a description or story together"],
          ["Flashback", "a scene that moves back in time from the main narrative"],
          ["Time shift", "a move forward or backward in time, often marked by a new paragraph or discourse marker"],
          ["Discourse marker", "a word or phrase such as “Later” or “Meanwhile” that signals a shift in time or focus"],
          ["Ellipsis", "three dots used to show a pause, a trailing thought or building suspense"],
          ["Extended metaphor", "a comparison developed across several sentences or a whole description"],
          ["Cyclical structure", "returning to an opening image or phrase at the end to create closure"]
        ],
        extras: [
          ["Which sentence uses a discourse marker to show a time shift?", "Hours later, the street was silent.", ["The street was silent and dark.", "Silent, the street waited.", "The silent street felt cold."], "“Hours later” is a discourse marker: it tells the reader that time has moved on.", "foundation"],
          ["Which description best shows fear rather than telling?", "Her fingers tightened around the strap as the floorboards creaked upstairs.", ["She was very scared.", "Fear filled her completely.", "She felt afraid and nervous."], "Tightening fingers and the creaking floorboards show fear through physical detail instead of naming the emotion.", "core"],
          ["What is the effect of zooming in on a single raindrop on a window before describing a busy city?", "It slows the pace and focuses attention on a small detail before widening the scene.", ["It makes the city disappear from the description completely.", "It speeds up the description by skipping all detail.", "It changes the text into a set of instructions."], "Zooming in creates a close focus that slows the reader down. Zooming out afterwards then reveals the wider city.", "stretch"],
          ["Which opening uses pathetic fallacy to create a tense mood?", "A low wind dragged litter across the empty car park.", ["Sunlight sparkled on the happy crowd below.", "Blue skies welcomed the cheerful visitors.", "Birds sang brightly in the warm morning air."], "The low wind, litter and empty car park create unease, so the setting reflects a tense mood.", "core"],
          ["Which sentence uses an ellipsis effectively to build suspense?", "She reached for the handle... and stopped.", ["She... reached... for... the... handle.", "She reached for the handle... quickly.", "She reached... for the handle and opened it at once."], "The ellipsis places a pause just before the crucial moment, making the reader wait to find out what happens.", "core"],
          ["Which group of words belongs to a semantic field of cold?", "frost, shiver, icicle, bitter", ["torch, tent, trail, compass", "feast, laughter, music, dance", "engine, ticket, platform, rail"], "Frost, shiver, icicle and bitter all relate to cold and together build a wintry mood.", "foundation"],
          ["Why might a writer use a cyclical ending in a descriptive piece?", "To create a sense of closure or show how the scene or speaker has changed.", ["To introduce a completely unrelated setting.", "To list every object mentioned earlier in alphabetical order.", "To remove the need for paragraphs."], "Returning to the opening image or phrase can round off the piece and highlight change or continuity.", "stretch"],
          ["Which revision best varies sentence openings in: “The wind rattled the windows. The rain hammered the roof. The thunder shook the house.”?", "The wind rattled the windows. Against the roof, the rain hammered. With a crash, the thunder shook the house.", ["The wind rattled the windows. The wind shook the roof. The wind blew the house.", "The wind rattled the windows. The rain hammered the roof. The thunder shook the house loudly.", "Rattling the windows, the rain and thunder shook the house with wind."], "The first option keeps the meaning while changing how two sentences begin. The other options repeat openings, add only an adverb, or muddle the meaning.", "stretch"]
        ]
      },
      {
        id: "rhetoric-argument",
        year: 9,
        name: "Argument & rhetoric",
        unit: "Writing",
        blurb: "Build sound arguments and spot flawed reasoning.",
        facts: [
          ["Claim", "the main point or position a writer is arguing for"],
          ["Premise", "a reason or statement offered as support for a claim"],
          ["Evidence", "facts, examples, statistics or expert views used to support a claim"],
          ["Logical fallacy", "a flaw in reasoning that makes an argument unreliable"],
          ["Straw man", "misrepresenting an opposing view to make it easier to attack"],
          ["Ad hominem", "attacking a person rather than their argument"],
          ["False dilemma", "presenting only two options when more may exist, often as “either ... or ...”"],
          ["Slippery slope", "claiming one small step will inevitably lead to a chain of extreme consequences without evidence"],
          ["Circular reasoning", "using the conclusion as evidence for itself"],
          ["Anecdotal evidence", "relying on a personal story or isolated example as proof of a general claim"],
          ["Generalisation", "a broad statement drawn from limited examples, often using words like “all” or “every”"],
          ["Concession", "admitting that an opposing point has some validity"],
          ["Rebuttal", "explaining why an opposing argument is weak or wrong"],
          ["Tone", "the writer's attitude, which can be reasonable, mocking, urgent or measured"]
        ],
        extras: [
          ["“You can't trust her plan to reduce litter because she was once fined for dropping rubbish.” Which fallacy is this?", "Ad hominem", ["False dilemma", "Slippery slope", "Circular reasoning"], "The argument attacks the person's past behaviour instead of examining the merits of her plan. This is ad hominem.", "core"],
          ["“Either we ban all cars from town or the high street will die.” Which fallacy is this?", "False dilemma", ["Ad hominem", "Straw man", "Anecdotal evidence"], "The speaker presents only two extreme options when other solutions may exist. This is a false dilemma.", "core"],
          ["“If we allow students to use phones at break, soon they will refuse to learn at all.” Which fallacy is this?", "Slippery slope", ["Circular reasoning", "False dilemma", "Ad hominem"], "The argument claims one small change will inevitably cause an extreme chain of events without evidence. This is a slippery slope.", "stretch"],
          ["Which sentence includes a concession before a rebuttal?", "Homework can help pupils consolidate learning; however, too much can crowd out sleep and hobbies.", ["Homework is bad because it is bad.", "Either we ban homework completely or pupils will fail.", "My cousin never did homework and still became a doctor."], "The first clause concedes that homework has a benefit; “however” then introduces the rebuttal about excessive homework.", "core"],
          ["Which is the strongest evidence for the claim that a school library should stay open later?", "A survey of 420 students found that 63% could not visit before 4 p.m.", ["Everyone knows libraries are good.", "One student said the library is nice.", "Libraries have books and computers in them."], "The survey gives specific, relevant data about students' ability to visit, directly supporting the claim.", "core"],
          ["What is wrong with the argument “This policy is bad because it is a bad policy”?", "It uses circular reasoning.", ["It attacks a person rather than an idea.", "It relies on a slippery slope.", "It presents a false dilemma."], "The argument assumes the conclusion (“it is bad”) and offers no independent reason, which is circular reasoning.", "stretch"],
          ["Which sentence uses a generalisation?", "All teenagers are addicted to their phones.", ["Some teenagers use phones for homework.", "A survey of 200 teenagers found that 40% use phones for more than three hours a day.", "My brother uses his phone to revise."], "“All teenagers” is a broad claim drawn from limited examples, so it is a generalisation.", "foundation"],
          ["Which response best rebuts “Sport costs too much to run after school”?", "The county's 2025 pilot found that after-school sport cost less than the savings from improved attendance.", ["People who dislike sport are lazy.", "Sport has always been part of school.", "Either we fund sport or we cancel all lessons."], "This response directly addresses the cost claim with specific evidence. The others attack people, dodge the point or create a false dilemma.", "stretch"]
        ]
      },
      {
        id: "analysis-vocabulary",
        year: 9,
        name: "Vocabulary for analysis",
        unit: "Vocabulary",
        blurb: "Use precise analytical verbs to explain meaning and effect.",
        facts: [
          ["Conveys", "communicates or makes a feeling or idea clear to the reader"],
          ["Implies", "suggests something without stating it directly"],
          ["Emphasises", "gives special importance or weight to an idea"],
          ["Contrasts", "shows a clear difference between two things"],
          ["Juxtaposes", "places two ideas or images side by side to highlight their difference"],
          ["Evokes", "brings a feeling, memory or image to mind"],
          ["Reflects", "shows or mirrors a feeling, idea or situation"],
          ["Foreshadows", "hints at what will happen later in the text"],
          ["Symbolises", "uses an object or image to stand for a deeper idea"],
          ["Criticises", "points out faults or problems in something, often indirectly"],
          ["Challenges", "questions or pushes back against an idea or attitude"],
          ["Celebrates", "praises or shows admiration for something"],
          ["Subverts", "undermines or overturns an expected idea or convention"],
          ["Portrays", "represents or describes someone or something in a particular way"]
        ],
        extras: [
          ["Which verb best fits the gap: “The writer ___ a sense of unease through the repeated image of the locked door”?", "evokes", ["criticises", "celebrates", "subverts"], "“Evokes” means brings a feeling to mind, so the writer evokes a sense of unease.", "core"],
          ["In “The writer challenges the idea that wealth brings happiness”, what does “challenges” mean?", "Questions or argues against it.", ["Agrees with it completely.", "Describes it in a neutral way.", "Praises it enthusiastically."], "To challenge an idea is to question it or push back against it.", "foundation"],
          ["Which analysis sentence is most precise?", "The verb “shrieked” suggests a piercing, uncontrollable sound and creates a sense of panic.", ["The writer uses a verb, which is good.", "The word “shrieked” is a very nice word.", "The writer uses lots of words to describe the sound."], "The first sentence names the word, its method (a verb) and explains the specific effect: a piercing sound and panic. The others are vague or just praise the writer.", "stretch"],
          ["“The writer uses the storm to symbolise the family's anger.” What does “symbolise” mean?", "Stands for a deeper idea beyond its literal meaning.", ["Describes the weather forecast in detail.", "Repeats the same word several times.", "Ends the story with a surprise."], "When something symbolises an idea, it represents a deeper meaning beyond its literal form.", "core"],
          ["Which word shows that a writer presents an idea indirectly?", "Implies", ["States", "Repeats", "Lists"], "To imply is to suggest something without stating it directly.", "foundation"],
          ["Which verb best completes: “The final line ___ a sense of loss”?", "conveys", ["criticises", "celebrates", "subverts"], "“Conveys” means communicates or makes a feeling clear: the final line conveys a sense of loss.", "core"],
          ["Which sentence is a comment on structure rather than word choice?", "The writer withholds the truth until the final paragraph.", ["The verb “shattered” suggests sudden violence.", "The simile “like glass” emphasises fragility.", "The repeated “s” sounds create a hissing effect."], "Withholding information until the final paragraph is a structural choice about order and timing; the other options analyse words and imagery.", "stretch"],
          ["Which word best describes a text that overturns a reader's expectation?", "Subverts", ["Celebrates", "Reflects", "Implies"], "To subvert is to undermine or overturn an expected idea or convention.", "core"]
        ]
      },

      /* ============================ YEAR 10 ============================ */
      {
        id: "macbeth",
        year: 10,
        name: "Macbeth",
        unit: "Shakespeare",
        blurb: "Explore ambition, guilt and power in Shakespeare's tragedy.",
        facts: [
          ["Macbeth", "a Scottish nobleman and respected soldier who becomes king after murdering Duncan"],
          ["Lady Macbeth", "Macbeth's ambitious wife who urges him to kill Duncan and later descends into guilt and madness"],
          ["King Duncan", "the generous King of Scotland whom Macbeth murders"],
          ["Banquo", "Macbeth's fellow general and friend, whose descendants the witches say will be kings"],
          ["Macduff", "the nobleman who kills Macbeth after Macbeth has his wife and children murdered"],
          ["The Three Witches", "supernatural figures who greet Macbeth with prophecies, including that he will become king"],
          ["“Fair is foul, and foul is fair”", "the witches' line in Act 1 Scene 1 suggesting that appearances are deceptive and moral order is inverted"],
          ["“Look like the innocent flower, / But be the serpent under't”", "Lady Macbeth's advice to Macbeth to hide treacherous plans behind a welcoming appearance"],
          ["“Is this a dagger which I see before me”", "Macbeth's soliloquy in Act 2 Scene 1 before Duncan's murder, showing hallucination and inner conflict"],
          ["“Out, damned spot”", "Lady Macbeth's sleepwalking line in Act 5 Scene 1 as she tries to wash imagined blood from her hands"],
          ["“Life's but a walking shadow”", "Macbeth's Act 5 soliloquy after Lady Macbeth's death, expressing despair and the meaningless brevity of life"],
          ["Regicide", "the act of killing a king"],
          ["Tyranny", "cruel and oppressive rule; Macbeth becomes a tyrant after taking the crown"],
          ["Divine right of kings", "the belief that a monarch is chosen by God, making Duncan's murder a sin against God as well as a crime"],
          ["Jacobean", "relating to the reign of King James I from 1603 to 1625, the period when Macbeth was first performed"],
          ["Equivocation", "speaking with double meaning so as to deceive, a theme linked to the witches' prophecies and the Porter scene"]
        ],
        extras: [
          ["Why did Shakespeare include the witches for a Jacobean audience?", "They reflect contemporary beliefs about witchcraft and appealed to King James I's interest in the subject.", ["They provide comic relief unrelated to the plot.", "They prove that Banquo is the villain.", "They remove Macbeth's ambition from the play."], "Many in Jacobean England feared witchcraft, and King James I had written about it. The witches would fascinate and unsettle the audience while driving Macbeth's ambition.", "core"],
          ["What does the dagger soliloquy reveal about Macbeth before the murder?", "He is conflicted and hallucinating; his ambition clashes with his conscience.", ["He feels completely calm and certain about killing Duncan.", "He has decided to warn Duncan and abandon the plan.", "He believes Lady Macbeth has already killed the king."], "Macbeth sees a phantom dagger and questions whether it is real. This shows his troubled mind and his struggle before the murder.", "core"],
          ["Which best explains Lady Macbeth's “unsex me here” speech?", "She asks the spirits to remove her gentleness so she can carry out the murder.", ["She wishes to become king instead of her husband.", "She asks to be forgiven for Duncan's murder.", "She wants the witches to make her a mother."], "Lady Macbeth fears her feminine nature may make her hesitate, so she calls on spirits to make her ruthless enough to kill Duncan.", "stretch"],
          ["How does Macbeth's character change from Act 1 to Act 5?", "From brave and hesitant to ruthless, paranoid and despairing.", ["From cowardly to gentle and forgiving.", "From kind and loyal to kind and loyal again.", "From peaceful to cheerful and hopeful."], "At the start Macbeth is praised as a brave warrior but is torn over murder. By Act 5 he has killed without restraint, fears betrayal and sees life as meaningless.", "core"],
          ["Why does Macbeth arrange the murder of Banquo?", "The witches said Banquo's descendants would be kings, so Macbeth fears him and wants to protect his crown.", ["Banquo has stolen money from Macbeth's castle.", "Banquo is working for King Duncan's sons.", "Lady Macbeth is in love with Banquo."], "Macbeth remembers the prophecy that Banquo's descendants will be kings. He sees Banquo as a threat and tries to stop the prophecy by having him killed.", "core"],
          ["What is the dramatic irony of Duncan saying the castle “hath a pleasant seat”?", "Duncan praises the castle's welcoming air while the audience knows Macbeth and Lady Macbeth plan to kill him there.", ["Duncan knows about the murder plot but pretends not to.", "The audience does not know who Lady Macbeth is.", "Macbeth has already confessed the murder to Duncan."], "Dramatic irony occurs when the audience knows more than a character. The audience knows the castle is a trap, while Duncan feels safe and welcome.", "stretch"],
          ["What does blood symbolise throughout Macbeth?", "Guilt and the consequences of murder, which cannot easily be washed away.", ["The warmth of friendship and loyalty.", "The hope of peace and forgiveness.", "The beauty of the Scottish landscape."], "Blood appears on Macbeth's hands and the daggers, and Lady Macbeth imagines a spot she cannot wash out. It comes to stand for guilt that cannot be erased.", "core"],
          ["How does Shakespeare present Lady Macbeth's guilt in Act 5?", "Through sleepwalking, obsessive hand-washing and fragmented speech.", ["Through a long speech in which she laughs at the murders.", "By showing her celebrating with Macbeth at a banquet.", "By having her lead an army against Macduff."], "In the sleepwalking scene Lady Macbeth rubs her hands as if washing them and refers to “damned spot”. Her broken speech and obsession show her mind has collapsed under guilt.", "core"]
        ]
      },
      {
        id: "christmas-carol",
        year: 10,
        name: "A Christmas Carol",
        unit: "19th-century novel",
        blurb: "Track Scrooge's transformation and Dickens's moral message.",
        facts: [
          ["Author", "Charles Dickens"],
          ["Publication", "first published in December 1843"],
          ["Stave", "the word Dickens uses for a chapter in A Christmas Carol; the novella has five staves"],
          ["Ebenezer Scrooge", "the miserly, cold-hearted businessman who changes after the spirits' visits"],
          ["Bob Cratchit", "Scrooge's underpaid clerk and a loving father to Tiny Tim"],
          ["Tiny Tim", "Bob Cratchit's sickly youngest son, whose possible death helps move Scrooge to change"],
          ["Fred", "Scrooge's cheerful nephew, who invites him to Christmas dinner every year"],
          ["Jacob Marley", "Scrooge's former business partner, who returns as a ghost wrapped in chains"],
          ["Ghost of Christmas Past", "the spirit who shows Scrooge scenes from his earlier life"],
          ["Ghost of Christmas Present", "the joyful spirit who shows Scrooge how others live now"],
          ["Ghost of Christmas Yet to Come", "the silent, hooded spirit who shows Scrooge a future without him"],
          ["“Bah! Humbug!”", "Scrooge's dismissive catchphrase showing his contempt for Christmas early in the novella"],
          ["“Solitary as an oyster”", "the simile Dickens uses to describe Scrooge's isolation at the start"],
          ["“Mankind was my business”", "Marley's ghost's warning that human responsibility mattered more than profit"],
          ["“I will honour Christmas in my heart”", "Scrooge's promise to change after the spirits' visits"],
          ["Didactic", "writing intended to teach a moral or social lesson"],
          ["Allegory", "a story whose characters and events represent deeper moral or political ideas"],
          ["Malthusian view", "the belief that population growth causes poverty and that helping the poor encourages idleness, an attitude Scrooge voices when refusing charity"]
        ],
        extras: [
          ["Why did Dickens write A Christmas Carol?", "To criticise Victorian attitudes to poverty and urge readers to show compassion and social responsibility.", ["To give a detailed history of the British railway system.", "To persuade readers that businessmen should work even harder for profit.", "To celebrate the joys of solitary study and avoiding neighbours."], "Dickens wanted to expose the suffering of the Victorian poor and challenge the greed and indifference of wealthy people like Scrooge.", "core"],
          ["What does Marley's chain symbolise?", "The consequences of a life devoted to greed and ignoring others.", ["The wealth that Marley earned honestly and shared.", "The freedom Marley found after death.", "The strength of Scrooge and Marley's friendship."], "Marley's chain is made of cash-boxes, keys, padlocks and purses. It shows how greed in life becomes a burden and punishment after death.", "core"],
          ["How does Dickens present Scrooge at the start of the novella?", "Cold, isolated and miserly, with little empathy for others.", ["Warm, generous and surrounded by friends.", "Cheerful, playful and fond of parties.", "Humble, shy and unsure of his wealth."], "Dickens uses cold imagery and the simile “solitary as an oyster” to show Scrooge's emotional coldness and isolation.", "foundation"],
          ["What is the purpose of the Ghost of Christmas Present showing Ignorance and Want?", "To warn readers about the dangers of neglecting the poor, especially children.", ["To entertain Scrooge with a magic trick.", "To show that Scrooge is already generous.", "To prove that the Cratchits are wealthy."], "The two children, Ignorance and Want, represent the terrible effects of poverty and neglect. Their warning challenges Scrooge and Victorian society.", "stretch"],
          ["Which best describes the novella's structure?", "Five staves forming a journey through past, present and future that leads to Scrooge's transformation.", ["A single long speech by Scrooge with no other characters.", "A diary written by Tiny Tim in time order.", "A collection of unrelated ghost stories with no main character."], "The five staves move through time as three spirits visit Scrooge, each revealing more about his choices until he changes in Stave 5.", "core"],
          ["What does Fred represent in the novella?", "Warmth, family and the true spirit of Christmas, which Scrooge rejects at first.", ["Greed and a love of money above all else.", "The cruelty of the Victorian prison system.", "The ghost of Scrooge's dead sister."], "Fred is cheerful and generous, inviting Scrooge to dinner every year. He stands for Christmas kindness and family connection.", "core"],
          ["How does Tiny Tim affect Scrooge?", "His vulnerability and possible death prompt Scrooge to feel responsible and change.", ["He frightens Scrooge into staying away from the Cratchits.", "He tricks Scrooge into giving him money.", "He has no effect on Scrooge at all."], "Seeing Tiny Tim's illness and the family's grief in the future makes Scrooge realise he must act with compassion rather than greed.", "core"],
          ["Which quotation best shows Scrooge's transformation?", "I am as light as a feather, I am as happy as an angel, I am as merry as a schoolboy.", ["Bah! Humbug!", "Solitary as an oyster", "Are there no prisons?"], "This joyful list of similes in Stave 5 shows Scrooge's new lightness and happiness, contrasting sharply with his cold opening “Bah! Humbug!”.", "stretch"]
        ]
      },
      {
        id: "fiction-analysis",
        year: 10,
        name: "Fiction reading & analysis",
        unit: "Reading",
        blurb: "Analyse narration, structure and ambiguity in fiction extracts.",
        facts: [
          ["Narrative voice", "the perspective from which a story is told"],
          ["First-person narrator", "a narrator who is a character in the story and uses “I”"],
          ["Third-person omniscient narrator", "an outside narrator who knows the thoughts and feelings of all characters"],
          ["Third-person limited narrator", "an outside narrator who focuses on the thoughts and feelings of one character"],
          ["Unreliable narrator", "a narrator whose account may be inaccurate or misleading"],
          ["Structural shift", "a change in focus, time or perspective that affects how the reader understands events"],
          ["Cyclical structure", "a text that returns to its opening image, phrase or situation at the end"],
          ["Flashback", "a scene that moves back in time to reveal past events"],
          ["Foil", "a character whose contrast with another character highlights particular qualities"],
          ["Dramatic irony", "when the reader or audience knows something that a character does not"],
          ["Ambiguity", "when a text can be interpreted in more than one way, leaving meaning uncertain"],
          ["Motif", "a recurring image or idea that develops a theme"],
          ["Pathetic fallacy", "using weather or setting to reflect mood"],
          ["Semantic field", "words linked by a shared meaning or theme"],
          ["Connotation", "the ideas or feelings a word suggests beyond its literal meaning"]
        ],
        extras: [
          ["Read: “I knew I had locked the door. I remembered turning the key, hearing the click. So why was it standing open now?” Which effect does the first-person narration create?", "It puts the reader inside the narrator's confusion and limited knowledge.", ["It lets the reader know every character's thoughts.", "It makes the extract completely factual and unbiased.", "It proves that someone else locked the door."], "The “I” narrator shares only what they know and feel, so the reader experiences their confusion directly and cannot yet explain why the door is open.", "core"],
          ["Read: “Elena smiled at the crowd and waved. No one noticed her trembling hand behind the podium.” What does the contrast reveal?", "She is hiding anxiety behind a confident public manner.", ["She is completely relaxed and enjoying the event.", "She dislikes the crowd and wants them to leave.", "She has forgotten how to wave at the crowd."], "The smile and wave suggest confidence, while the hidden trembling hand reveals anxiety. The contrast shows she is concealing her true feelings.", "core"],
          ["In a play, the audience knows a character is innocent, but the other characters do not. Which term describes this?", "Dramatic irony", ["Pathetic fallacy", "Flashback", "Ambiguity"], "Dramatic irony occurs when the audience knows something important that the characters on stage do not.", "foundation"],
          ["Why might a writer use an unreliable narrator?", "To make readers question the truth and piece together events for themselves.", ["To guarantee that every statement is completely accurate.", "To remove all tension from the story.", "To explain the writer's own opinions directly."], "An unreliable narrator may distort or misunderstand events, so readers must read critically and decide what to believe.", "stretch"],
          ["What is the effect of a one-sentence paragraph in a tense scene?", "It stands out and creates a pause or shock, increasing tension.", ["It makes the scene feel calm and slow.", "It adds several new characters at once.", "It explains the writer's plan in detail."], "A single-sentence paragraph is visually isolated. This makes the sentence hit harder and can create a dramatic pause.", "core"],
          ["Which best explains the effect of a cyclical structure?", "It gives a sense of closure and can highlight how a character or situation has changed.", ["It makes the ending completely unrelated to the opening.", "It removes the need for any character development.", "It proves the story has no narrator."], "Returning to the opening image or phrase rounds off the text and lets readers compare the beginning with the end.", "core"],
          ["In “The corridor swallowed the last of the light”, what does “swallowed” suggest?", "Darkness taking over completely, creating an ominous mood.", ["The corridor is bright and welcoming.", "Someone is eating a meal in the corridor.", "The light is growing stronger and warmer."], "“Swallowed” suggests the darkness consumes the light entirely, which makes the setting feel threatening.", "core"],
          ["Which analysis uses subject terminology accurately?", "The writer's use of the verb “clawed” suggests desperate, painful movement.", ["The writer's use of the verb “clawed” is a simile comparing two things.", "The writer's use of the noun “clawed” creates alliteration.", "The writer's use of the adjective “clawed” is pathetic fallacy."], "“Clawed” is a verb showing an action. The analysis correctly names the word class and explains the effect.", "stretch"]
        ]
      },
      {
        id: "narrative-descriptive",
        year: 10,
        name: "Narrative & descriptive writing",
        unit: "Writing",
        blurb: "Plan and craft stories and descriptions with deliberate control.",
        facts: [
          ["Narrative writing", "writing that tells a story with characters, setting and a plot"],
          ["Descriptive writing", "writing that paints a vivid picture of a person, place or moment, often using sensory detail"],
          ["Planned structure", "organising a piece into a clear beginning, development, climax and ending"],
          ["Narrative hook", "an opening that grabs the reader's interest"],
          ["Rising tension", "increasing suspense or conflict as events build towards a climax"],
          ["Resolution", "the ending where the conflict or tension is settled"],
          ["Show, don't tell", "revealing feelings through action, dialogue and sensory detail"],
          ["Sentence variety", "mixing sentence lengths and structures to control pace and emphasis"],
          ["Semantic field", "a set of words related by a shared theme, used to create a consistent mood"],
          ["Cyclical structure", "ending a piece by returning to its opening image, phrase or idea"],
          ["Shift in focus", "moving the reader's attention from one subject or place to another"],
          ["Conscious crafting", "making deliberate choices about structure, vocabulary and punctuation for effect"],
          ["Discourse marker", "a word or phrase that signals a shift in time, place or topic"],
          ["Extended metaphor", "a comparison developed across several sentences or a whole piece"],
          ["Pathetic fallacy", "using weather or setting to reflect a mood"]
        ],
        extras: [
          ["Which opening is the strongest narrative hook?", "The door was already open when I reached the top of the stairs.", ["I woke up and had breakfast.", "It was a sunny Saturday in July.", "This is a story about a journey."], "The first option raises immediate questions: who opened the door, and what is inside? The other openings are flat or announce the story instead of starting it.", "core"],
          ["Which sentence best uses a shift in focus to move from a busy station to one person?", "Beyond the crowd, a boy stood alone beneath the departures board.", ["The station was busy with lots of people and trains.", "A boy was at the station and there were many people there too.", "The departures board showed many trains for the crowd."], "The sentence moves from the wide view of the crowd to one isolated boy, narrowing the reader's attention.", "core"],
          ["Why is paragraphing important in narrative writing?", "It signals shifts in time, place, speaker or focus and helps control pace.", ["It makes every sentence the same length.", "It removes the need for punctuation inside sentences.", "It guarantees the story has no narrator."], "New paragraphs help readers follow changes in time, setting or speaker, and a single-line paragraph can slow or sharpen the pace.", "foundation"],
          ["Which sentence uses a discourse marker correctly to signal a time shift?", "Ten minutes later, the lights went out.", ["The lights went out.", "The lights went out in the room.", "The lights went out and the room was dark."], "“Ten minutes later” is a discourse marker that tells the reader time has passed since the previous event.", "foundation"],
          ["Which is the best example of “show, don't tell” for relief?", "He let out a breath he had not realised he was holding and sank onto the bench.", ["He felt relieved.", "Relief washed over him.", "He was very relieved indeed."], "The action of releasing a held breath and sinking onto the bench shows relief physically, without naming the emotion.", "core"],
          ["Which technique is used in “The city exhaled as the last train pulled away”?", "Personification", ["Simile", "Onomatopoeia", "Oxymoron"], "The city is given the human action of exhaling, so the technique is personification.", "foundation"],
          ["A student writes a story that begins and ends with the same line: “The gate creaked open.” What is this technique?", "Cyclical structure", ["Flashback", "Pathetic fallacy", "In medias res"], "Returning to the opening line at the end creates a circular or cyclical structure, giving closure and inviting comparison.", "core"],
          ["Which sentence pair varies sentence length most effectively to create tension?", "The corridor stretched ahead. Then the lights died.", ["The corridor stretched ahead of me and I walked down it slowly because it was dark.", "The corridor was long. The corridor was dark. The corridor was quiet.", "Walking down the long corridor, I saw that the lights were still on."], "The longer opening followed by a short, abrupt sentence makes the moment feel sudden and creates tension.", "stretch"]
        ]
      },
      {
        id: "gcse-spag",
        year: 10,
        name: "GCSE spelling, punctuation & grammar",
        unit: "Grammar",
        blurb: "Secure the grammar and punctuation marks that lift your grade.",
        facts: [
          ["Complex sentence", "a sentence with a main clause and at least one subordinate clause"],
          ["Compound sentence", "a sentence with two or more main clauses joined by a coordinating conjunction or semicolon"],
          ["Simple sentence", "a sentence made of one main clause, with no extra clauses"],
          ["Main clause", "a clause that can stand alone as a complete sentence"],
          ["Subordinate clause", "a clause that cannot stand alone and depends on a main clause"],
          ["Relative clause", "a clause beginning with a relative pronoun such as who, which or that that adds information about a noun"],
          ["Subordinating conjunction", "a word such as although, because, since or while that introduces a subordinate clause"],
          ["Coordinating conjunction", "a word such as and, but, or, so or yet that joins words or clauses of equal importance"],
          ["Fronted adverbial", "a word or phrase at the start of a sentence that describes when, where or how, followed by a comma"],
          ["Parenthesis", "extra information inserted into a sentence, marked by a pair of commas, brackets or dashes"],
          ["Semicolon", "a punctuation mark that can join two related main clauses or separate items in a complex list"],
          ["Colon", "a punctuation mark that introduces a list, explanation or quotation"],
          ["Apostrophe for possession", "an apostrophe used to show that something belongs to someone or something"],
          ["Apostrophe for contraction", "an apostrophe used to show that letters have been omitted, as in “do not” → “don't”"],
          ["Comma splice", "the error of joining two main clauses with only a comma"],
          ["Active voice", "when the subject performs the action, as in “The storm destroyed the shed”"],
          ["Passive voice", "when the subject is affected by the action, as in “The shed was destroyed by the storm”"],
          ["Standard English", "the form of English used in formal writing and often expected in exams, such as “we were” rather than “we was”"]
        ],
        extras: [
          ["Which sentence correctly uses a semicolon?", "The wind howled; the windows rattled all night.", ["The wind howled; and the windows rattled all night.", "The wind howled, the windows rattled all night.", "The wind howled; because the windows rattled all night."], "A semicolon joins two related main clauses without a conjunction. The other options add an unnecessary conjunction, use only a comma, or create a fragment.", "core"],
          ["Which sentence contains a comma splice?", "The shop was closed, we went home.", ["The shop was closed, so we went home.", "The shop was closed; we went home.", "Because the shop was closed, we went home."], "A comma splice joins two main clauses with only a comma. The other sentences use a conjunction, a semicolon or a subordinate clause correctly.", "core"],
          ["Which sentence uses parenthesis correctly?", "The museum, which opened in 1998, attracts thousands of visitors.", ["The museum which opened in 1998, attracts thousands of visitors.", "The museum, which opened in 1998 attracts thousands, of visitors.", "The museum which, opened in 1998, attracts thousands of visitors."], "The extra information “which opened in 1998” is enclosed by a matching pair of commas, one before and one after.", "core"],
          ["Which sentence uses Standard English?", "She was chosen to represent the school.", ["She were chosen to represent the school.", "Her was chosen to represent the school.", "She was chose to represent the school."], "Standard English uses the correct subject pronoun “she”, the correct past participle “chosen” and the singular verb “was”.", "foundation"],
          ["Which revision changes “The goal was scored by Amira in the final minute” into the active voice?", "Amira scored the goal in the final minute.", ["The goal scored Amira in the final minute.", "In the final minute was scored the goal by Amira.", "The goal was scoring by Amira in the final minute."], "In the active voice the subject performs the action. Amira now does the scoring.", "core"],
          ["Which sentence uses a colon correctly?", "There was only one thing left to pack: her boots.", ["There was only one thing left to pack; her boots, a map and a coat.", "There was only one thing left to pack, her boots.", "There was only one thing left to pack: and her boots."], "A colon introduces the explanation or item that follows. The other options misuse a semicolon or comma, or place a colon before “and”.", "core"],
          ["Which sentence begins with a fronted adverbial used correctly?", "After the final bell, the hall quickly emptied.", ["After the final bell the hall, quickly emptied.", "The hall quickly emptied after the final bell, into the rain.", "After, the final bell the hall quickly emptied."], "“After the final bell” is a fronted adverbial telling us when, and it is followed by a comma before the main clause.", "core"],
          ["In “The teachers' meeting began at four”, what does the apostrophe show?", "A meeting belonging to several teachers.", ["A meeting belonging to one teacher.", "The contraction “the teachers are”.", "A missing letter in the word “teachers”."], "The apostrophe comes after the plural “teachers”, so it shows that several teachers own or attend the meeting.", "stretch"]
        ],
        gen: "en-punctuation-marks"
      },

      /* ============================ YEAR 11 ============================ */
      {
        id: "inspector-calls",
        year: 11,
        name: "An Inspector Calls",
        unit: "Modern drama",
        blurb: "Examine responsibility, class and Priestley's dramatic methods.",
        facts: [
          ["Playwright", "J. B. Priestley"],
          ["First performance", "Moscow, 1945; the play reached London in 1946"],
          ["Setting", "a single evening in spring 1912, in the dining room of the Birling family's home in Brumley"],
          ["Inspector Goole", "the mysterious inspector who investigates Eva Smith's death and challenges the Birling family's responsibility"],
          ["Arthur Birling", "a wealthy factory owner who believes in self-help and dismisses social responsibility"],
          ["Sybil Birling", "Arthur's wife, a snobbish chair of a charity who refuses Eva help"],
          ["Sheila Birling", "Arthur and Sybil's daughter, engaged to Gerald; she feels genuine remorse and changes"],
          ["Eric Birling", "the Birlings' son, an alcoholic who got Eva Smith pregnant and stole money to support her"],
          ["Gerald Croft", "Sheila's fiancé, the son of Lord and Lady Croft, who had an affair with Eva Smith"],
          ["Eva Smith", "the young working-class woman whose death each character is connected to; she also uses the name Daisy Renton"],
          ["Dramatic irony", "Priestley uses it so the audience knows the Birlings' optimistic claims about 1912 are wrong, as the Titanic sank and the World Wars followed"],
          ["“Unsinkable, absolutely unsinkable”", "Arthur Birling's claim about the Titanic, undercut by dramatic irony as the audience knows it sank in 1912"],
          ["“A man has to mind his own business and look after himself and his own”", "Arthur Birling's individualistic philosophy that Priestley challenges"],
          ["“We are members of one body. We are responsible for each other”", "the Inspector's central message about collective social responsibility"],
          ["“If men will not learn that lesson, then they will be taught it in fire and blood and anguish”", "the Inspector's warning about the consequences of ignoring responsibility, often linked to the coming World Wars"],
          ["Capitalist", "someone who supports an economic system based on private ownership and profit, like Arthur Birling"],
          ["Socialist", "someone who believes wealth and resources should be shared more equally, closer to Priestley's views"],
          ["The final twist", "the phone call announcing that a police inspector is coming, which restores tension and suggests the family cannot escape responsibility"]
        ],
        extras: [
          ["Why did Priestley set the play in 1912 but write it in 1945?", "To use dramatic irony, because post-war audiences know the Birlings' confident predictions are wrong, and to challenge attitudes after the Second World War.", ["To avoid mentioning any real historical events.", "To show that nothing has changed between 1912 and 1945.", "To make the play a light comedy about fashion in 1912."], "The audience knows the Titanic sank in 1912 and that two World Wars followed. This undercuts Birling's confident speeches and makes his selfish views seem foolish.", "core"],
          ["What does the Inspector's surname “Goole” suggest?", "It sounds like “ghoul”, hinting that he may be ghostly or a moral conscience rather than an ordinary policeman.", ["It proves he is related to the Birling family.", "It shows he is a real police officer from London.", "It suggests he is a wealthy factory owner."], "“Goole” sounds like “ghoul”. The pun adds mystery and makes the Inspector seem more like a supernatural or moral force than a routine officer.", "stretch"],
          ["How does Sheila change during the play?", "She moves from a sheltered, self-centred young woman to someone who accepts responsibility and challenges her parents.", ["She becomes more selfish and refuses to admit any guilt.", "She forgets about Eva Smith as soon as Gerald returns.", "She decides to marry Eric instead of Gerald."], "At first Sheila is pleased with her engagement and her new ring. After learning of her role in Eva's dismissal, she shows real remorse and stands up to her parents.", "core"],
          ["What is the effect of the play unfolding in continuous real time?", "It creates tension and a sense of pressure as the Inspector controls the pace of one unbroken enquiry.", ["It gives the characters long breaks to relax and forget what happened.", "It allows the family to leave the house and start new lives.", "It shows the audience several different families at once."], "The action takes place in one evening and unfolds without a time gap. This makes the Inspector's questioning feel relentless, as the characters cannot escape or pause the enquiry.", "stretch"],
          ["Which pair refuses to accept responsibility at the end of the play?", "Arthur and Sybil Birling", ["Sheila and Eric Birling", "Gerald and Sheila Birling", "Eric and Gerald Croft"], "Sheila and Eric accept guilt, but Arthur and Sybil remain defensive and more concerned with their reputation and money.", "core"],
          ["How does Priestley use the younger generation in the play?", "Sheila and Eric accept responsibility, offering hope that attitudes can change.", ["They behave exactly like their parents throughout the play.", "They are shown as the only characters who care about money.", "They refuse to listen to the Inspector at any point."], "Sheila and Eric are horrified by their actions and accept responsibility. They contrast with the older Birlings and suggest hope for a fairer future.", "core"],
          ["What does Eva Smith represent in the play?", "The treatment of working-class women and the need for collective social responsibility.", ["The wealth and privilege of the upper classes.", "A rival factory owner who competes with Arthur Birling.", "A member of the Birling family who hides her identity."], "Eva is never seen on stage but is connected to every character. She represents the vulnerable working-class people ignored by the wealthy Birlings.", "core"],
          ["Why is the final phone call important?", "It restores tension and suggests the family cannot escape the consequences of their actions.", ["It proves that the Inspector was definitely an ordinary policeman.", "It shows that Eva Smith is still alive and well.", "It resolves the play as a happy ending for the Birlings."], "Just as the family begins to relax, the phone rings and announces a police inspector is on his way. The play ends with renewed tension and a sense of inescapable responsibility.", "stretch"],
          ["Which quotation best sums up the Inspector's message?", "We are members of one body. We are responsible for each other.", ["A man has to mind his own business and look after himself and his own.", "Unsinkable, absolutely unsinkable.", "Girls of that class—"], "The Inspector's line calls for collective responsibility. Birling's line expresses selfish individualism, while “Unsinkable” and “Girls of that class” reveal Birling's foolishness and Mrs Birling's prejudice.", "core"]
        ]
      },
      {
        id: "power-conflict-poetry",
        year: 11,
        name: "Power & Conflict poetry",
        unit: "Poetry",
        blurb: "Compare fifteen poems on power, conflict and human cost.",
        facts: [
          ["Ozymandias", "poem by Percy Bysshe Shelley about a ruined statue of a proud king and the temporary nature of power"],
          ["London", "poem by William Blake that criticises the misery, poverty and oppressive institutions of London in the 1790s"],
          ["Extract from The Prelude", "autobiographical poem by William Wordsworth in which a boy steals a boat and is changed by the power of nature"],
          ["My Last Duchess", "dramatic monologue by Robert Browning in which a jealous Duke reveals he had his wife killed"],
          ["The Charge of the Light Brigade", "poem by Alfred Lord Tennyson that commemorates the doomed cavalry charge in the Crimean War and praises the soldiers' courage"],
          ["Exposure", "poem by Wilfred Owen about the freezing, exhausting horror of trench warfare and the power of weather over soldiers"],
          ["Storm on the Island", "poem by Seamus Heaney about a community's fear of a violent storm, exploring nature's power and human vulnerability"],
          ["Bayonet Charge", "poem by Ted Hughes about a soldier's terrifying rush into battle and the loss of patriotic ideals"],
          ["Remains", "poem by Simon Armitage about a soldier haunted by guilt after shooting a looter in Basra, exploring memory and trauma"],
          ["Poppies", "poem by Jane Weir about a mother's grief and anxiety as her son leaves for war, told through everyday domestic details"],
          ["War Photographer", "poem by Carol Ann Duffy about a photographer developing images of suffering and feeling torn between conflict zones and comfortable England"],
          ["Tissue", "poem by Imtiaz Dharker that uses paper as a metaphor for human power, fragility and the structures that shape lives"],
          ["The Emigrée", "poem by Carol Rumens about a woman's idealised memories of her lost homeland, contrasting memory with present reality"],
          ["Checking Out Me History", "poem by John Agard that challenges the omission of Black historical figures from British education and asserts his own identity"],
          ["Kamikaze", "poem by Beatrice Garland about a Japanese kamikaze pilot who turns back from his mission and the shame and isolation that follow"],
          ["“Look on my Works, ye Mighty, and despair!”", "Ozymandias's boast carved on the pedestal, now surrounded by empty desert"],
          ["“mind-forg'd manacles”", "Blake's phrase in London for the self-imposed and institutional constraints that trap people"],
          ["“theirs not to reason why”", "Tennyson's line in The Charge of the Light Brigade praising the soldiers' obedience and duty"],
          ["“his bloody life in my bloody hands”", "the speaker's anguished line in Remains, showing guilt and trauma after the killing"],
          ["“Nothing beside remains”", "the closing image of Ozymandias's ruined statue, showing how time destroys human power"]
        ],
        extras: [
          ["In which poem does the speaker remember a homeland that “tastes of sunlight”?", "The Emigrée", ["Tissue", "Kamikaze", "Poppies"], "In The Emigrée, Carol Rumens presents an idealised memory of a lost homeland, describing it as bright and sunlit despite its present troubles.", "core"],
          ["In Exposure, what is the main enemy the soldiers face?", "The freezing weather and endless waiting.", ["A cavalry charge across open ground.", "A naval blockade of the harbour.", "A forest fire spreading towards the trenches."], "Owen's poem focuses on the cold, wind and snow that wear the soldiers down as they wait in the trenches. The weather is more deadly than the enemy.", "foundation"],
          ["In My Last Duchess, how does the Duke reveal his jealousy and control?", "Through a dramatic monologue that shows his possessiveness and cold attitude to his wife's death.", ["Through a conversation in which he apologises for his behaviour.", "Through a love letter in which he praises his wife's freedom.", "Through a speech in which he blames the servant for everything."], "The Duke speaks alone to an envoy and reveals that he resented his wife's smiles and had her killed. His calm, controlling tone exposes his jealousy and power.", "core"],
          ["What does “theirs not to reason why” suggest in The Charge of the Light Brigade?", "The soldiers' obedience and duty despite knowing the order may be fatal.", ["The soldiers are free to choose whether to fight.", "The generals are brave and careful leaders.", "The cavalry charge was a great victory."], "The line stresses that the soldiers obeyed orders without questioning them, even though the charge was dangerously flawed. Tennyson honours their courage and duty.", "core"],
          ["How is conflict presented in Poppies?", "As an emotional experience for those left behind, focused on a mother's loss and memory.", ["As a celebration of military strategy and victory.", "As a argument between two opposing generals.", "As a comic story about a family holiday."], "Weir's poem focuses on a mother remembering her son and letting him go. Conflict is felt at home through grief, anxiety and everyday objects such as poppies, a coat and a door.", "core"],
          ["In Remains, why does the speaker repeat “his bloody life in my bloody hands”?", "The repetition of “bloody” conveys guilt and trauma; he cannot forget the killing.", ["It shows that the speaker is proud of what he did.", "It proves the looter was not really hurt.", "It makes the poem a cheerful celebration of war."], "The repeated word “bloody” links the looter's death to the speaker's guilt. The line returns to him after the shooting, showing trauma and intrusive memory.", "core"],
          ["What does Agard do in Checking Out Me History?", "He celebrates Black historical figures omitted from his schooling and asserts his own identity.", ["He argues that history should only be taught in one language.", "He praises the British education system without criticism.", "He writes a love poem about a historical castle."], "Agard contrasts the figures he was taught about with Black heroes such as Toussaint L'Ouverture and Mary Seacole. His dialect and non-standard spelling assert his identity and challenge a narrow curriculum.", "stretch"],
          ["Which quotation directly follows Ozymandias's boast and undercuts it?", "Nothing beside remains.", ["I met a traveller from an antique land", "Two vast and trunkless legs of stone", "The hand that mocked them, and the heart that fed"], "Immediately after the boast “Look on my Works, ye Mighty, and despair!”, the poem states “Nothing beside remains.” The empty desert proves that the king's power has vanished.", "stretch"],
          ["In Kamikaze, what happens to the pilot who turns back?", "He returns home but is treated as though he no longer existed, bringing shame and silence to his family.", ["He is welcomed home as a hero and celebrated by his village.", "He flies straight back to complete his mission without hesitation.", "He moves to a new country and forgets his family."], "Garland's poem shows the pilot choosing life and returning home, but his family and community treat him as if he were dead. The poem explores duty, shame and the cost of survival.", "core"]
        ]
      },
      {
        id: "unseen-poetry",
        year: 11,
        name: "Unseen poetry",
        unit: "Poetry",
        blurb: "Read unfamiliar poems closely and write confident analysis.",
        facts: [
          ["Unseen poetry", "a poem you have not studied before, which you analyse using skills rather than memorised notes"],
          ["Speaker", "the voice that speaks in a poem, which is not necessarily the poet"],
          ["Form", "the overall shape or type of a poem, such as a sonnet, dramatic monologue or free verse"],
          ["Free verse", "poetry without a regular rhyme scheme or fixed metre"],
          ["Blank verse", "unrhymed poetry written in iambic pentameter"],
          ["Stanza", "a group of lines forming a unit in a poem"],
          ["Rhyme scheme", "the pattern of rhymes at the ends of lines, often shown with letters such as ABAB"],
          ["Enjambment", "running a sentence or phrase over the end of a line without a pause"],
          ["Caesura", "a pause within a line, often created by punctuation"],
          ["Volta", "a turning point in a poem, often where the argument, tone or focus changes"],
          ["Refrain", "a repeated line or group of lines in a poem"],
          ["Metre", "the regular pattern of stressed and unstressed syllables in a poem"],
          ["Iambic pentameter", "a line of five iambs, each with an unstressed syllable followed by a stressed syllable"],
          ["Tone", "the speaker's or poet's attitude towards the subject"],
          ["Mood", "the feeling or atmosphere a poem creates in the reader"],
          ["Theme", "a central idea the poem explores, such as loss, identity or time"]
        ],
        extras: [
          ["Read the poem. “The key still turns. The hall still smells of toast. / I hang my coat where yours once hung, and wait / for footsteps on the stair. The clock repeats. / The kettle boils for one. I call it home.” What is the speaker's situation?", "Someone close has gone, and the speaker is acutely aware of their absence.", ["The speaker is moving into a brand-new house with friends.", "The speaker is preparing a large party for the whole street.", "The speaker is repairing broken clocks and kettles."], "The empty coat hook, the footsteps that never come and the kettle boiling for one all show that someone is missing from the speaker's home.", "core"],
          ["Read the poem. “The key still turns. The hall still smells of toast. / I hang my coat where yours once hung, and wait / for footsteps on the stair. The clock repeats. / The kettle boils for one. I call it home.” Which word best describes the mood?", "Melancholic", ["Exuberant", "Furious", "Playful"], "The quiet details of absence and waiting create a sad, reflective mood, which is best described as melancholic.", "foundation"],
          ["Read the poem. “The key still turns. The hall still smells of toast. / I hang my coat where yours once hung, and wait / for footsteps on the stair. The clock repeats. / The kettle boils for one. I call it home.” Which sense does the line “The hall still smells of toast” appeal to?", "Smell", ["Hearing", "Sight", "Touch"], "“Smells of toast” directly appeals to the sense of smell and makes the memory of the home feel physical and real.", "foundation"],
          ["Read the poem. “The key still turns. The hall still smells of toast. / I hang my coat where yours once hung, and wait / for footsteps on the stair. The clock repeats. / The kettle boils for one. I call it home.” What is the effect of “The kettle boils for one”?", "It highlights the speaker's loneliness through a small everyday detail.", ["It shows the speaker is expecting a big crowd.", "It proves the speaker dislikes tea and coffee.", "It suggests the kitchen is being rebuilt."], "Boiling the kettle for one turns an ordinary routine into a painful reminder that the speaker is alone.", "core"],
          ["Read the poem. “The key still turns. The hall still smells of toast. / I hang my coat where yours once hung, and wait / for footsteps on the stair. The clock repeats. / The kettle boils for one. I call it home.” Which line best shows that the speaker is waiting for someone?", "for footsteps on the stair", ["The key still turns.", "The clock repeats.", "I call it home."], "The phrase “and wait for footsteps on the stair” shows the speaker listening hopefully for someone who has not arrived.", "foundation"],
          ["Read the poem. “The key still turns. The hall still smells of toast. / I hang my coat where yours once hung, and wait / for footsteps on the stair. The clock repeats. / The kettle boils for one. I call it home.” The poem uses mostly short sentences with frequent full stops. What effect does this create?", "A measured, halted rhythm that mirrors the speaker's stillness and grief.", ["A fast, chaotic pace like an action scene.", "A humorous, joking tone throughout.", "A sense that nothing unusual has happened."], "Most sentences are short and end with full stops, and several share a line. This creates a quiet, stopped rhythm that matches the speaker's stillness and sadness.", "stretch"],
          ["Read the poem. “The key still turns. The hall still smells of toast. / I hang my coat where yours once hung, and wait / for footsteps on the stair. The clock repeats. / The kettle boils for one. I call it home.” Which analysis sentence is strongest?", "The verb “wait” suggests the speaker cannot yet accept the absence.", ["The poem is sad because it is sad.", "The writer uses lots of words in the poem.", "The word “key” proves the speaker is a locksmith."], "The first option zooms in on a specific word, names its word class and explains what it reveals about the speaker's feelings. The other options are vague or illogical.", "core"],
          ["Read the poem. “The key still turns. The hall still smells of toast. / I hang my coat where yours once hung, and wait / for footsteps on the stair. The clock repeats. / The kettle boils for one. I call it home.” What does the title “Empty House” suggest before we read on?", "Absence and loss, even though the speaker is still in the house.", ["A comedy about moving house.", "An adventure story about a burglary.", "A guide to buying furniture."], "The title creates expectations of emptiness and loss. The poem then shows that the house is not literally empty: it feels empty because someone is missing.", "core"]
        ]
      },
      {
        id: "transactional-writing",
        year: 11,
        name: "Transactional writing",
        unit: "Writing",
        blurb: "Shape letters, articles, speeches and reviews for purpose and audience.",
        facts: [
          ["Transactional writing", "non-fiction writing such as letters, articles, speeches, reviews or leaflets written for a clear purpose and audience"],
          ["Purpose", "the reason for writing, such as to argue, persuade, explain, inform or advise"],
          ["Audience", "the intended readers, whose age, knowledge and expectations shape choices"],
          ["Form", "the type of text and its expected conventions, such as an article's headline or a letter's greeting and sign-off"],
          ["Register", "the level of formality chosen to suit purpose and audience"],
          ["Article", "a piece for a newspaper, magazine or website, often with a headline and a clear viewpoint"],
          ["Speech", "a spoken address to an audience, often using direct address, rhetorical questions and a call to action"],
          ["Formal letter", "a letter using a polite tone and formal conventions such as a clear greeting and sign-off"],
          ["Leaflet", "a short informational or persuasive text, often using headings, bullet points and short sections"],
          ["Review", "a piece that gives an opinion on a book, film, product or event, supported by reasons and examples"],
          ["Headline", "a short title that attracts attention and signals the topic or angle of an article"],
          ["Paragraphing", "organising ideas into clear paragraphs, each focused on one point, with linking words between them"],
          ["Discourse marker", "a word or phrase such as “Furthermore” or “However” that links and signals ideas"],
          ["Rhetorical question", "a question used for persuasive effect rather than to receive an answer"],
          ["Call to action", "a direct instruction telling the reader or audience what to do"],
          ["Sign-off", "the closing of a letter, such as “Yours sincerely” or “Kind regards”"]
        ],
        extras: [
          ["Which greeting is most appropriate for a formal letter to a named headteacher?", "Dear Ms Patel,", ["Hey!", "Yo, headteacher,", "Hiya Mrs P,"], "A formal letter to a named person uses “Dear”, their title and surname, and a comma: “Dear Ms Patel,”.", "foundation"],
          ["If a formal letter begins “Dear Sir or Madam”, which sign-off is correct in formal British style?", "Yours faithfully", ["Yours sincerely", "Cheers", "Love from"], "When the recipient is unnamed (“Dear Sir or Madam”), formal British style uses “Yours faithfully”. Use “Yours sincerely” when you know the person's name.", "core"],
          ["You are writing a speech to Year 11 about revision stress. Which opening best suits the audience and purpose?", "Hands up if you have ever stared at a blank page at midnight.", ["Dear Sir or Madam, I write to complain about the bins.", "Once upon a time in a distant kingdom...", "This leaflet explains how to recycle paper."], "The first opening uses direct address and a relatable situation to engage a Year 11 audience immediately. The others use the wrong form or tone.", "core"],
          ["Which feature is most typical of a leaflet?", "Clear headings and short sections.", ["Long paragraphs with no headings.", "A single 500-word paragraph.", "A formal sign-off such as “Yours faithfully”."], "Leaflets are designed to be scanned quickly, so headings, bullet points and short sections are typical.", "foundation"],
          ["What should a review include?", "A clear opinion supported by reasons and examples.", ["Only a list of prices with no opinion.", "A made-up story with no judgement.", "A formal complaint about a different product."], "A review gives the writer's judgement on a book, film, product or event, then supports that judgement with specific reasons and examples.", "core"],
          ["Which sentence uses a discourse marker to add a point?", "Furthermore, the new library would provide a quiet place to study.", ["The new library would provide a quiet place to study.", "The library is new and has a quiet place to study.", "Quietly, the new library would provide a place to study."], "“Furthermore” is a discourse marker that signals an additional point is being added to the argument.", "foundation"],
          ["Which title works best for an article arguing that school should start later?", "Why the 8 a.m. bell is failing our students", ["Schools: A Very Long History of Buildings", "My Favourite Breakfasts, Ranked", "A Guide to Filing Your Homework"], "The first title names the issue (the 8 a.m. start) and signals a clear argument (it is failing students). The others do not match the topic or purpose.", "core"],
          ["What is the main difference between an article and a speech?", "An article is written for readers, while a speech is composed to be spoken aloud to an audience.", ["A speech can never use rhetorical questions.", "An article never has a title.", "A speech must always be formal, while an article must be informal."], "An article is read, so layout and headlines matter. A speech is heard, so rhythm, direct address and repetition matter more.", "core"]
        ]
      },
      {
        id: "language-evaluation",
        year: 11,
        name: "Language analysis & evaluation",
        unit: "Reading",
        blurb: "Make precise judgements and back them up with close analysis.",
        facts: [
          ["Evaluation", "making a judgement about a text's effect or quality, supported with evidence"],
          ["Analysis", "breaking down how language and structure create meaning and effect"],
          ["Evidence", "a precise quotation or reference used to support an idea"],
          ["Explain", "to say how and why evidence supports a point, using accurate subject terminology"],
          ["Effect", "the impact a writer's choice has on the reader"],
          ["Writer's methods", "the techniques a writer uses, including word choice, imagery, structure and sentence form"],
          ["Word choice", "the specific words a writer selects for meaning, tone or effect"],
          ["Sentence form", "the type or length of a sentence, such as a short simple sentence or a complex sentence"],
          ["Structure", "how a text is organised, including its beginning, shifts in focus and ending"],
          ["Tone", "the writer's attitude towards the subject or reader"],
          ["Register", "the level of formality in a text"],
          ["Inference", "a conclusion drawn from clues in the text rather than stated directly"],
          ["Connotation", "the feelings or ideas a word suggests beyond its literal meaning"],
          ["Bias", "an unfair preference for one side, which can affect how a text presents facts"],
          ["Rhetorical question", "a question used for effect rather than to get an answer"],
          ["Counter-argument", "an opposing viewpoint that a writer responds to"]
        ],
        extras: [
          ["Read: “The factory gates groaned open. Beyond them, a crowd of umbrellas waited in the rain, silent except for the shuffle of feet.” Which words best describe the mood created?", "Tense and gloomy", ["Cheerful and sunny", "Comic and silly", "Calm and welcoming"], "The groaning gates, rain, umbrellas and silence create a heavy, uneasy atmosphere that is tense and gloomy.", "core"],
          ["Read: “The factory gates groaned open. Beyond them, a crowd of umbrellas waited in the rain, silent except for the shuffle of feet.” How does “groaned” affect the description?", "It personifies the gates and suggests the factory is weary or reluctant, adding an ominous tone.", ["It is a simile comparing the gates to a person.", "It shows the crowd is laughing loudly.", "It makes the factory sound brand new."], "“Groaned” gives the gates a human sound of effort or pain. This personification makes the setting feel old, reluctant and slightly threatening.", "stretch"],
          ["Read: “The factory gates groaned open. Beyond them, a crowd of umbrellas waited in the rain, silent except for the shuffle of feet.” What does the silence of the crowd suggest?", "Anticipation or anxiety; they are waiting for something serious.", ["They are celebrating noisily.", "They have all gone home.", "They are singing in the rain."], "A large crowd that is silent except for shuffling feet seems tense and expectant, as if waiting for something important or worrying.", "core"],
          ["Read: “The factory gates groaned open. Beyond them, a crowd of umbrellas waited in the rain, silent except for the shuffle of feet.” Which sentence gives the strongest evaluation of the extract's ending?", "The writer effectively builds tension by focusing on small sounds instead of dialogue, leaving the reader unsure of what will happen.", ["The extract ends with the word “feet”, which is a nice word.", "The writer uses some nouns and verbs in the extract.", "The extract is about a factory and it is quite good."], "The first sentence makes a clear judgement (“effectively builds tension”) and explains the method (focusing on small sounds) and its effect on the reader. The others are vague or just identify word classes.", "stretch"],
          ["In an evaluation question, which response is strongest?", "The writer uses short sentences to create tension, as shown by “No one moved.” The abrupt form makes the moment feel frozen and uncertain.", ["The writer uses short sentences and that is a technique.", "There are lots of techniques in the text, such as sentences and words.", "Short sentences are always used in every book."], "A strong response names the method, quotes precise evidence and explains how the technique creates an effect. The other options are vague or inaccurate.", "core"],
          ["Which word describes a writer's attitude if they mock a proposal?", "Dismissive", ["Admiring", "Apologetic", "Reverent"], "To mock something is to make fun of it or treat it as foolish, which shows a dismissive attitude.", "foundation"],
          ["Why should you avoid simply listing techniques in an analysis?", "Because you must explain how each technique creates meaning and effect, not just name it.", ["Because techniques are never used in good writing.", "Because quotations should never be included.", "Because only the writer's biography matters."], "Feature spotting only names devices. Strong analysis explains how a specific word or structure shapes meaning and affects the reader.", "foundation"],
          ["Which sentence correctly uses the word “connotation”?", "The word “home” has warm connotations of safety and belonging.", ["The word “home” has four letters and two vowels.", "The word “home” is a type of punctuation mark.", "The word “home” is always an adverb in every sentence."], "Connotation refers to the feelings and ideas a word suggests beyond its literal meaning. “Home” can suggest warmth, safety and belonging.", "core"],
          ["A writer describes a new housing estate as “a scar on the hillside”. Which evaluation is most precise?", "The metaphor creates a negative impression, suggesting the estate damages and disfigures the landscape.", ["The simile shows the estate is beautiful.", "The alliteration proves the writer supports the estate.", "The onomatopoeia makes the hillside sound noisy."], "“A scar” is a metaphor: it compares the estate to a mark left by injury. Scars suggest permanent damage, so the image criticises the estate's effect on the landscape.", "stretch"]
        ]
      }
    ]
  });
})();
