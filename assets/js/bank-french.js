/* Revora French question bank — Years 7–11 (KS3 & GCSE-style). */
(function () {
  "use strict";
  const RB = window.RevoraBank;
  const topics = [];

  topics.push(
    {
      id: "greetings-introductions",
      year: 7,
      name: "Greetings & introductions",
      unit: "Vocabulary",
      blurb: "Say hello, introduce yourself and ask simple personal questions.",
      facts: [
        ["Bonjour", "Hello / Good morning"],
        ["Bonsoir", "Good evening"],
        ["Bonne nuit", "Good night"],
        ["Au revoir", "Goodbye"],
        ["Comment tu t'appelles ?", "What is your name? (informal)"],
        ["Je m'appelle...", "My name is..."],
        ["Comment ça va ?", "How are you?"],
        ["Ça va bien, merci", "I am well, thank you"],
        ["Ça ne va pas", "I am not well"],
        ["J'ai douze ans", "I am twelve years old"],
        ["Quel âge as-tu ?", "How old are you? (informal)"],
        ["Enchanté(e)", "Nice to meet you"],
        ["S'il vous plaît", "Please (formal or plural)"],
        ["Merci beaucoup", "Thank you very much"]
      ],
      extras: [
        ["It is 8 p.m. and you greet a neighbour. Which greeting fits best?", "Bonsoir", ["Bonjour", "Bonne nuit", "Au revoir"], "Bonsoir means good evening and is used when you meet someone in the evening. Bonne nuit is said when going to bed.", "foundation"],
        ["How do you ask a friend informally, “How are you?”", "Comment ça va ?", ["Comment tu t'appelles ?", "Quel âge as-tu ?", "Où habites-tu ?"], "Comment ça va ? means How are you? It is the usual informal question among friends.", "foundation"],
        ["A new classmate says « Enchanté(e) ». What do they mean?", "Nice to meet you", ["Goodbye", "How old are you?", "See you tomorrow"], "Enchanté(e) literally means enchanted or delighted and is used when meeting someone for the first time.", "core"],
        ["Which sentence correctly says “I am twelve years old”?", "J'ai douze ans", ["Je suis douze ans", "J'ai douze année", "Je douze ans"], "In French you say j'ai douze ans — literally I have twelve years. The verb is avoir, not être, and ans does not take an -e in the plural here.", "core"],
        ["Which phrase is the most polite way to say “please” to a teacher?", "S'il vous plaît", ["S'il te plaît", "Merci beaucoup", "De rien"], "S'il vous plaît is the formal or plural form. S'il te plaît is informal and is used with people you know well.", "core"],
        ["You leave a shop in the evening. Which phrase means “Goodbye”?", "Au revoir", ["Bonjour", "Bonsoir", "Enchanté(e)"], "Au revoir means goodbye. Bonsoir is a greeting, not a farewell.", "foundation"]
      ]
    },
    {
      id: "family-pets",
      year: 7,
      name: "Family & pets",
      unit: "Vocabulary",
      blurb: "Talk about your family, describe people and name common pets.",
      facts: [
        ["mon père", "my father"],
        ["ma mère", "my mother"],
        ["mon frère", "my brother"],
        ["ma sœur", "my sister"],
        ["mes parents", "my parents"],
        ["mon grand-père", "my grandfather"],
        ["ma grand-mère", "my grandmother"],
        ["le chien", "the dog"],
        ["le chat", "the cat"],
        ["le lapin", "the rabbit"],
        ["le poisson rouge", "the goldfish"],
        ["J'ai un frère", "I have one brother"],
        ["Je suis enfant unique", "I am an only child"],
        ["Nous sommes cinq dans ma famille", "There are five of us in my family"]
      ],
      extras: [
        ["Which is the correct possessive for « sœur »?", "ma sœur", ["mon sœur", "mes sœur", "ma frère"], "Sœur is feminine singular, so it takes ma. Mon is used before a feminine noun only when the next word starts with a vowel or mute h.", "foundation"],
        ["How do you say “my grandparents”?", "mes grands-parents", ["mon grands-parents", "mes grand-pères", "ma grands-mères"], "Grands-parents is plural, so it takes mes. The singular is mon grand-père or ma grand-mère.", "core"],
        ["What does « Je n'ai pas d'animaux » mean?", "I don't have any pets", ["I have two pets", "I love animals", "My animals are small"], "Je n'ai pas means I do not have. After a negative, de replaces un, une or des before a plural noun: pas d'animaux.", "core"],
        ["Which sentence correctly says “I have two cats”?", "J'ai deux chats", ["J'ai deux chat", "Je ai deux chats", "J'ai deux chien"], "Chats must be plural to agree with deux. J'ai uses elision, not je ai.", "core"],
        ["What does « le lapin » mean?", "the rabbit", ["the dog", "the goldfish", "the cat"], "Le lapin is the rabbit. Le chien is the dog and le chat is the cat.", "foundation"],
        ["Which sentence means “I am an only child”?", "Je suis enfant unique", ["J'ai un enfant unique", "Je suis un frère", "Nous sommes enfants uniques"], "Je suis enfant unique means I am an only child. Enfant unique is used for a boy or a girl.", "stretch"]
      ]
    },
    {
      id: "school-classroom",
      year: 7,
      name: "School & classroom",
      unit: "Vocabulary",
      blurb: "Name school subjects, classroom objects and talk about your timetable.",
      facts: [
        ["l'école", "the school"],
        ["le collège", "secondary school (ages 11–15 in France)"],
        ["le lycée", "upper secondary school (ages 15–18 in France)"],
        ["une matière", "a school subject"],
        ["les mathématiques", "mathematics"],
        ["l'anglais", "English"],
        ["le français", "French"],
        ["l'histoire", "history"],
        ["la géographie", "geography"],
        ["les sciences", "science"],
        ["un stylo", "a pen"],
        ["un cahier", "an exercise book"],
        ["un professeur", "a teacher"],
        ["J'aime les maths", "I like maths"]
      ],
      extras: [
        ["Which subject is « la géographie »?", "Geography", ["History", "Science", "English"], "La géographie is geography. L'histoire is history.", "foundation"],
        ["In which object do you usually write your classwork?", "un cahier", ["un stylo", "une règle", "un sac"], "Un cahier is an exercise book. Un stylo is the pen you write with.", "foundation"],
        ["How do you say “I like English”?", "J'aime l'anglais", ["J'aime le anglais", "Je aime l'anglais", "J'aime anglais"], "Use the definite article with school subjects: l'anglais. J'aime contracts to j'aime.", "core"],
        ["Which school in France is for students aged about 15–18?", "le lycée", ["le collège", "l'école primaire", "la maternelle"], "Le lycée is upper secondary school, usually for ages 15–18. Le collège is for ages 11–15.", "core"],
        ["Which sentence says “I do not like history”?", "Je n'aime pas l'histoire", ["J'aime l'histoire", "Je n'aime pas le français", "Je n'aime pas les maths"], "Je n'aime pas l'histoire uses the negative ne...pas around the verb and names history.", "core"],
        ["What is « un professeur »?", "a teacher", ["a pupil", "a classroom", "an exercise book"], "Un professeur is a teacher. Un élève is a pupil.", "foundation"]
      ]
    },
    {
      id: "numbers-dates",
      year: 7,
      name: "Numbers, dates & birthdays",
      unit: "Vocabulary",
      blurb: "Use French numbers, days, months and dates confidently.",
      gen: "fr-numbers-dates",
      facts: [
        ["un", "one (1)"],
        ["deux", "two (2)"],
        ["cinq", "five (5)"],
        ["dix", "ten (10)"],
        ["quinze", "fifteen (15)"],
        ["vingt", "twenty (20)"],
        ["trente", "thirty (30)"],
        ["cinquante", "fifty (50)"],
        ["cent", "one hundred (100)"],
        ["lundi", "Monday"],
        ["janvier", "January"],
        ["le quatorze juillet", "14 July (Bastille Day)"],
        ["Quelle est la date de ton anniversaire ?", "What is the date of your birthday?"],
        ["Mon anniversaire est le 3 mai", "My birthday is on 3 May"]
      ],
      extras: [
        ["Which number comes straight after « quatorze »?", "quinze", ["seize", "treize", "quatre"], "Quatorze is 14 and quinze is 15. Treize is 13 and seize is 16.", "foundation"],
        ["How do you say “Wednesday” in French?", "mercredi", ["mardi", "jeudi", "lundi"], "Mercredi is Wednesday. Mardi is Tuesday and jeudi is Thursday.", "foundation"],
        ["Which month comes straight after « mars »?", "avril", ["mai", "février", "juin"], "Avril is April and follows mars (March). Mai is May.", "foundation"],
        ["What is « soixante-dix » in digits?", "70", ["60", "17", "77"], "Soixante-dix is literally sixty-ten, the French way of saying 70. Soixante is 60.", "core"],
        ["Which is the correct way to write “1 May”?", "le premier mai", ["le un mai", "le première mai", "le premiers mai"], "For the first day of a month, French uses le premier, not le un. Premier is masculine singular to agree with jour (day).", "stretch"],
        ["Which date is Bastille Day in France?", "le 14 juillet", ["le 14 juin", "le 14 août", "le 4 juillet"], "Bastille Day is la fête nationale on 14 July — le quatorze juillet.", "foundation"]
      ]
    }
  );

  topics.push(
    {
      id: "hobbies-opinions",
      year: 7,
      name: "Hobbies & opinions",
      unit: "Vocabulary",
      blurb: "Say what you like to do and give simple opinions.",
      facts: [
        ["J'aime...", "I like..."],
        ["Je n'aime pas...", "I don't like..."],
        ["J'adore...", "I love..."],
        ["Je déteste...", "I hate..."],
        ["le sport", "sport"],
        ["la musique", "music"],
        ["la lecture", "reading"],
        ["le dessin", "drawing"],
        ["le cinéma", "the cinema"],
        ["les jeux vidéo", "video games"],
        ["faire du vélo", "to go cycling"],
        ["jouer au football", "to play football"],
        ["écouter de la musique", "to listen to music"],
        ["C'est ennuyeux", "It is boring"]
      ],
      extras: [
        ["Which sentence means “I love reading”?", "J'adore la lecture", ["J'aime le dessin", "Je déteste la lecture", "J'adore le cinéma"], "J'adore means I love and la lecture means reading. J'aime is weaker than J'adore.", "foundation"],
        ["What does « C'est génial » mean?", "It's great", ["It's boring", "It's difficult", "It's small"], "C'est génial means It's great. C'est ennuyeux means It's boring.", "foundation"],
        ["Which verb is used before « au football »?", "jouer", ["faire", "aller", "écouter"], "Use jouer + à + sport for team and ball games: jouer au football. Faire is used for activities such as faire du vélo.", "core"],
        ["How do you say “I don't like video games”?", "Je n'aime pas les jeux vidéo", ["J'aime les jeux vidéo", "Je n'aime pas la lecture", "Je déteste le sport"], "Je n'aime pas means I don't like, and les jeux vidéo means video games.", "core"],
        ["What does « faire du vélo » mean?", "to go cycling", ["to play football", "to listen to music", "to watch TV"], "Faire du vélo means to go cycling. Vélo is short for bicyclette, a bicycle.", "foundation"],
        ["Which reply gives a positive opinion about music?", "J'aime la musique", ["Je déteste la musique", "Je n'aime pas la musique", "C'est ennuyeux"], "J'aime la musique means I like music, which is a positive opinion. The other options are negative.", "core"]
      ]
    },
    {
      id: "town-directions",
      year: 8,
      name: "Town & directions",
      unit: "Vocabulary",
      blurb: "Find your way around town and give simple directions.",
      facts: [
        ["la ville", "the town / city"],
        ["la rue", "the street"],
        ["la place", "the town square"],
        ["la gare", "the train station"],
        ["la boulangerie", "the bakery"],
        ["la pharmacie", "the pharmacy"],
        ["le supermarché", "the supermarket"],
        ["à droite", "on the right"],
        ["à gauche", "on the left"],
        ["tout droit", "straight ahead"],
        ["tournez à droite", "turn right (formal or plural)"],
        ["traversez la rue", "cross the street (formal or plural)"],
        ["Où est la gare, s'il vous plaît ?", "Where is the train station, please?"],
        ["C'est loin d'ici ?", "Is it far from here?"]
      ],
      extras: [
        ["Which direction means “straight ahead”?", "tout droit", ["à droite", "à gauche", "loin d'ici"], "Tout droit means straight ahead. À droite means on the right and à gauche means on the left.", "foundation"],
        ["Which building sells bread and pastries?", "la boulangerie", ["la pharmacie", "la gare", "la place"], "Une boulangerie is a bakery. La pharmacie sells medicines and la gare is the train station.", "foundation"],
        ["A teacher gives you a formal instruction to turn left. Which is correct?", "Tournez à gauche", ["Tourne à gauche", "Tournez à droite", "Traversez à gauche"], "The formal or plural command uses the -ez form: tournez. Tourne is the informal tu form.", "core"],
        ["Which question asks “Is it far from here?”", "C'est loin d'ici ?", ["Où est la gare ?", "C'est à droite ?", "Qu'est-ce que c'est ?"], "Loin means far and d'ici means from here, so C'est loin d'ici ? asks whether something is far from here.", "core"],
        ["Where do you go to buy medicine in a French town?", "à la pharmacie", ["à la boulangerie", "à la gare", "à la place"], "Une pharmacie is a pharmacy, where medicines are bought. In France it is usually marked by a green cross.", "foundation"],
        ["What does « la place » mean when you are reading a town map?", "the town square", ["the street", "the station", "the shop"], "Une place is an open square in a town. Une rue is a street.", "core"]
      ]
    },
    {
      id: "food-cafes",
      year: 8,
      name: "Food & cafés",
      unit: "Vocabulary",
      blurb: "Order food and drinks in a café or restaurant.",
      facts: [
        ["le pain", "bread"],
        ["le fromage", "cheese"],
        ["le poulet", "chicken"],
        ["le poisson", "fish"],
        ["les légumes", "vegetables"],
        ["les fruits", "fruit(s)"],
        ["l'eau", "water"],
        ["le jus d'orange", "orange juice"],
        ["un sandwich au jambon", "a ham sandwich"],
        ["Je voudrais...", "I would like..."],
        ["Qu'est-ce que vous prenez ?", "What would you like to have? (formal)"],
        ["L'addition, s'il vous plaît", "The bill, please"],
        ["C'est délicieux", "It is delicious"],
        ["Je suis végétarien(ne)", "I am vegetarian"]
      ],
      extras: [
        ["You want to order politely. Which sentence should you use?", "Je voudrais un sandwich", ["Donne-moi un sandwich", "Je suis un sandwich", "Un sandwich !"], "Je voudrais is the polite conditional form of vouloir, meaning I would like. Donne-moi is a blunt command.", "core"],
        ["How do you ask for the bill in a café?", "L'addition, s'il vous plaît", ["Le menu, s'il vous plaît", "L'eau, s'il vous plaît", "Le pain, s'il vous plaît"], "L'addition means the bill. Le menu is the menu and l'eau is water.", "core"],
        ["What is « le jus d'orange »?", "orange juice", ["orange cake", "orange cheese", "orange water"], "Le jus means juice, so le jus d'orange is orange juice.", "foundation"],
        ["Which item in this list is a vegetable?", "les haricots verts", ["le poulet", "le fromage", "le pain"], "Les haricots verts are green beans, a vegetable. Le poulet is chicken, le fromage is cheese and le pain is bread.", "core"],
        ["What does « le poulet » mean?", "chicken", ["fish", "cheese", "bread"], "Le poulet is chicken. Le poisson is fish.", "foundation"],
        ["A waiter asks « Qu'est-ce que vous prenez ? ». What do they want to know?", "What you would like to order", ["Where you live", "How old you are", "What time it is"], "Prendre literally means to take, but in a café Qu'est-ce que vous prenez ? means What would you like to have?", "stretch"]
      ]
    },
    {
      id: "free-time-sport",
      year: 8,
      name: "Free time & sport",
      unit: "Vocabulary",
      blurb: "Talk about sport, instruments and what you do in your free time.",
      gen: "fr-present-er",
      facts: [
        ["le temps libre", "free time"],
        ["faire du sport", "to do sport"],
        ["jouer au tennis", "to play tennis"],
        ["faire de la natation", "to go swimming"],
        ["jouer de la guitare", "to play the guitar"],
        ["le week-end", "the weekend"],
        ["le matin", "the morning"],
        ["l'après-midi", "the afternoon"],
        ["le soir", "the evening"],
        ["Je joue au basket", "I play basketball"],
        ["Je fais de la danse", "I do dance"],
        ["Je regarde la télé", "I watch TV"],
        ["Je retrouve mes amis", "I meet up with my friends"],
        ["Je ne fais rien", "I do nothing"]
      ],
      extras: [
        ["Which verb goes with « de la guitare »?", "jouer", ["faire", "aller", "regarder"], "Use jouer + de + instrument: jouer de la guitare. Faire is used for sports and activities such as faire du sport.", "core"],
        ["How do you say “to go swimming”?", "faire de la natation", ["jouer à la natation", "faire du natation", "aller la natation"], "The set phrase is faire de la natation. Natation is feminine, so use de la.", "core"],
        ["What does « le week-end » mean?", "the weekend", ["the weekday", "the morning", "the evening"], "Le week-end is borrowed from English and means the weekend.", "foundation"],
        ["Which sentence correctly uses « jouer » to mean “I play basketball”?", "Je joue au basket", ["Je fais du basket", "Je joue de basket", "Je regarde le basket"], "Jouer + à + sport gives jouer au basket. Je fais du basket is also correct French, but it uses faire, not jouer.", "core"],
        ["Which sentence correctly says “I do dance”?", "Je fais de la danse", ["Je joue de la danse", "Je fais du danse", "Je regarde la danse"], "Faire de la danse is the standard phrase. Danse is feminine, so the partitive is de la.", "core"],
        ["Choose the correct translation of “I meet up with my friends”.", "Je retrouve mes amis", ["Je regarde mes amis", "Je retrouve mon amis", "Je fais mes amis"], "Retrouver quelqu'un means to meet up with someone. Mes amis is plural, so amis takes an -s.", "stretch"]
      ]
    }
  );

  topics.push(
    {
      id: "holidays",
      year: 8,
      name: "Holidays",
      unit: "Vocabulary",
      blurb: "Talk about where you go on holiday and how you travel.",
      facts: [
        ["les vacances", "the holidays"],
        ["aller en vacances", "to go on holiday"],
        ["à la plage", "at the beach"],
        ["à la montagne", "in the mountains"],
        ["à l'étranger", "abroad"],
        ["en France", "in France"],
        ["en Espagne", "in Spain"],
        ["en avion", "by plane"],
        ["en train", "by train"],
        ["en voiture", "by car"],
        ["à vélo", "by bike"],
        ["l'hôtel", "the hotel"],
        ["le camping", "the campsite"],
        ["Je vais à la plage avec ma famille", "I go to the beach with my family"]
      ],
      extras: [
        ["Which preposition is used before « Espagne »?", "en", ["à", "au", "aux"], "Espagne is a feminine country, so French uses en Espagne. Au is used for masculine countries such as le Portugal → au Portugal.", "core"],
        ["How do you say “by train”?", "en train", ["au train", "à train", "dans train"], "The set phrase for means of transport is en train, en voiture, en avion. À vélo is the exception and means by bike.", "foundation"],
        ["Which sentence correctly says “I go on holiday to France”?", "Je vais en vacances en France", ["Je vais en vacances à France", "Je vais en vacances au France", "Je vais en vacances en Espagne"], "Use en before feminine countries: en France. À and au are wrong here, and en Espagne means to Spain.", "core"],
        ["Where do you sleep if you stay at a campsite?", "dans un camping", ["dans un hôtel", "à la plage", "en avion"], "Un camping is a campsite, where people stay in tents or caravans. Un hôtel is a hotel.", "foundation"],
        ["What does « à l'étranger » mean?", "abroad", ["at the beach", "in the mountains", "at the hotel"], "À l'étranger means abroad, in another country. Étranger means foreign.", "core"],
        ["Which activity would you most naturally do « à la montagne »?", "faire de la randonnée", ["nager dans la mer", "prendre l'avion", "visiter un parc d'attractions"], "Faire de la randonnée means to go hiking, which is a typical mountain activity. Nager dans la mer means to swim in the sea.", "core"]
      ]
    },
    {
      id: "house-home",
      year: 8,
      name: "House & home",
      unit: "Vocabulary",
      blurb: "Describe your home, rooms and furniture.",
      gen: "fr-adjectives",
      facts: [
        ["la maison", "the house"],
        ["l'appartement", "the flat / apartment"],
        ["la chambre", "the bedroom"],
        ["la cuisine", "the kitchen"],
        ["le salon", "the living room"],
        ["la salle de bains", "the bathroom"],
        ["les toilettes", "the toilet(s)"],
        ["le jardin", "the garden"],
        ["le garage", "the garage"],
        ["la table", "the table"],
        ["la chaise", "the chair"],
        ["le lit", "the bed"],
        ["Il y a trois chambres", "There are three bedrooms"],
        ["J'habite dans une maison", "I live in a house"]
      ],
      extras: [
        ["In which room do you usually cook?", "la cuisine", ["la chambre", "le salon", "la salle de bains"], "La cuisine is the kitchen, where meals are cooked. La chambre is the bedroom.", "foundation"],
        ["Which sentence correctly says “There is a garden”?", "Il y a un jardin", ["Il est un jardin", "C'est un jardin", "Il a un jardin"], "Il y a means there is or there are. C'est un jardin means it is a garden, not there is a garden.", "core"],
        ["Which word means “the living room”?", "le salon", ["la salle de bains", "la cuisine", "la chambre"], "Le salon is the living room. La salle de bains is the bathroom.", "foundation"],
        ["Which sentence says “I live in a flat”?", "J'habite dans un appartement", ["J'habite dans une appartement", "J'habite un appartement dans", "Je habite dans un appartement"], "Appartement is masculine singular, so it takes un. J'habite uses elision.", "core"],
        ["Where do people usually park a car at home?", "dans le garage", ["dans la cuisine", "dans le jardin", "dans la salle de bains"], "Un garage is a building for parking a car. A garden is not mainly for parking.", "foundation"],
        ["Which piece of furniture is used for sleeping?", "le lit", ["la chaise", "la table", "le jardin"], "Le lit is the bed. La chaise is a chair and la table is a table.", "foundation"]
      ]
    },
    {
      id: "healthy-living",
      year: 9,
      name: "Healthy living & body",
      unit: "Vocabulary",
      blurb: "Talk about food, exercise, routines and healthy choices.",
      facts: [
        ["la santé", "health"],
        ["manger sainement", "to eat healthily"],
        ["faire de l'exercice", "to exercise"],
        ["dormir huit heures", "to sleep eight hours"],
        ["boire beaucoup d'eau", "to drink plenty of water"],
        ["les légumes verts", "green vegetables"],
        ["la malbouffe", "junk food"],
        ["le sucre", "sugar"],
        ["fumer", "to smoke"],
        ["le corps", "the body"],
        ["la tête", "the head"],
        ["le ventre", "the stomach / belly"],
        ["J'ai mal à la tête", "I have a headache"],
        ["Il faut faire du sport", "You have to do sport / exercise"]
      ],
      extras: [
        ["How do you say “I have a headache”?", "J'ai mal à la tête", ["J'ai mal au tête", "J'ai tête mal", "Je suis mal à la tête"], "The fixed phrase is avoir mal à + body part: j'ai mal à la tête. Tête is feminine, so use à la.", "core"],
        ["Which habit is healthy?", "Manger cinq fruits et légumes par jour", ["Fumer tous les jours", "Manger beaucoup de sucre", "Ne jamais dormir"], "Eating five portions of fruit and vegetables a day is a healthy habit. Smoking, too much sugar and never sleeping are not.", "foundation"],
        ["What does « la malbouffe » mean?", "junk food", ["healthy food", "school meals", "fresh vegetables"], "La malbouffe is junk food: food that is high in fat, sugar or salt and low in nutrients. Mal literally means badly.", "core"],
        ["Which phrase means “to drink plenty of water”?", "boire beaucoup d'eau", ["boire peu d'eau", "manger beaucoup d'eau", "dormir beaucoup d'eau"], "Boire means to drink, beaucoup means a lot and eau means water.", "foundation"],
        ["What does « Il faut » followed by an infinitive express?", "One must / It is necessary to", ["I would like to", "I used to", "I am going to"], "Il faut + infinitive expresses necessity or obligation: Il faut faire du sport means one must do exercise.", "core"],
        ["Which body part is « le ventre »?", "the stomach", ["the head", "the hand", "the foot"], "Le ventre is the stomach or belly. La tête is the head.", "foundation"]
      ]
    },
    {
      id: "technology-media",
      year: 9,
      name: "Technology & media",
      unit: "Vocabulary",
      blurb: "Talk about phones, computers, TV and time online.",
      facts: [
        ["le téléphone portable", "the mobile phone"],
        ["l'ordinateur", "the computer"],
        ["les réseaux sociaux", "social media / social networks"],
        ["un message", "a message"],
        ["envoyer un texto", "to send a text message"],
        ["télécharger", "to download"],
        ["regarder des vidéos", "to watch videos"],
        ["jouer en ligne", "to play online"],
        ["les jeux vidéo", "video games"],
        ["le mot de passe", "the password"],
        ["Je passe trop de temps devant l'écran", "I spend too much time in front of the screen"],
        ["Je préfère lire un livre", "I prefer to read a book"],
        ["les informations", "the news"],
        ["un influenceur", "an influencer"]
      ],
      extras: [
        ["Which French verb means “to download”?", "télécharger", ["envoyer", "regarder", "jouer"], "Télécharger means to download. Envoyer means to send.", "foundation"],
        ["How do you say “social media”?", "les réseaux sociaux", ["les jeux vidéo", "les informations", "les messages"], "Les réseaux sociaux literally means the social networks and is the usual term for social media.", "core"],
        ["What does « le mot de passe » mean?", "the password", ["the username", "the message", "the screen"], "Un mot de passe is literally a pass word: a password.", "foundation"],
        ["Which sentence means “I spend too much time in front of the screen”?", "Je passe trop de temps devant l'écran", ["Je passe beaucoup de temps devant l'écran", "Je passe trop de temps sur l'écran", "Je regarde trop de temps l'écran"], "Trop de means too much, passer du temps means to spend time and devant l'écran means in front of the screen.", "stretch"],
        ["Which reply is safest if a stranger online asks for your password?", "Je ne partage jamais mon mot de passe", ["Je donne mon mot de passe à tout le monde", "Je mets mon mot de passe en ligne", "Je dis mon mot de passe à un inconnu"], "Never share a password. Je ne partage jamais means I never share.", "core"],
        ["What does « les informations » mean in a media context?", "the news", ["the adverts", "the passwords", "the video games"], "Les informations, often shortened to les infos, means the news on TV, radio or online.", "core"]
      ]
    }
  );

  topics.push(
    {
      id: "festivals-celebrations",
      year: 9,
      name: "Festivals & celebrations",
      unit: "Vocabulary",
      blurb: "Describe festivals, celebrations and special days in France.",
      facts: [
        ["une fête", "a festival / celebration"],
        ["Noël", "Christmas"],
        ["le Nouvel An", "New Year"],
        ["la Saint-Valentin", "Valentine's Day"],
        ["la fête nationale", "Bastille Day / French national day (14 July)"],
        ["la fête des mères", "Mother's Day"],
        ["un anniversaire", "a birthday"],
        ["un cadeau", "a present / gift"],
        ["un feu d'artifice", "a firework display"],
        ["un défilé", "a parade"],
        ["un jour férié", "a public holiday"],
        ["la galette des Rois", "the King Cake (eaten at Epiphany)"],
        ["On célèbre...", "We celebrate..."],
        ["Joyeux Noël !", "Merry Christmas!"]
      ],
      extras: [
        ["Which French public holiday falls on 14 July?", "la fête nationale", ["la Saint-Valentin", "la fête des mères", "le Nouvel An"], "La fête nationale, or Bastille Day, is celebrated on 14 July, the date the Bastille prison was stormed in 1789.", "core"],
        ["What do you traditionally give someone on their birthday?", "un cadeau", ["un défilé", "un jour férié", "un feu d'artifice"], "Un cadeau is a present or gift. Un défilé is a parade.", "foundation"],
        ["What is « un feu d'artifice »?", "a firework display", ["a birthday cake", "a street parade", "a public holiday"], "Un feu d'artifice is a firework display, often seen on 14 July.", "core"],
        ["When is « la Saint-Valentin »?", "le 14 février", ["le 14 juillet", "le 25 décembre", "le 1er janvier"], "La Saint-Valentin is Valentine's Day on 14 February — le quatorze février.", "foundation"],
        ["What does « un jour férié » mean?", "a public holiday", ["a birthday", "a firework", "a parade"], "Un jour férié is an official public holiday when many businesses are closed.", "core"],
        ["How do you wish someone “Merry Christmas” in French?", "Joyeux Noël !", ["Bonne année !", "Joyeux anniversaire !", "Bonne fête !"], "Joyeux Noël means Merry Christmas. Bonne année means Happy New Year and joyeux anniversaire means happy birthday.", "foundation"]
      ]
    },
    {
      id: "environment-town",
      year: 9,
      name: "Environment & where I live",
      unit: "Vocabulary",
      blurb: "Talk about where you live and how to look after the environment.",
      facts: [
        ["l'environnement", "the environment"],
        ["le recyclage", "recycling"],
        ["trier les déchets", "to sort rubbish"],
        ["la pollution", "pollution"],
        ["les déchets", "rubbish / waste"],
        ["le réchauffement climatique", "global warming / climate change"],
        ["économiser l'eau", "to save water"],
        ["les transports en commun", "public transport"],
        ["une piste cyclable", "a cycle lane"],
        ["la campagne", "the countryside"],
        ["le quartier", "the neighbourhood"],
        ["les espaces verts", "green spaces"],
        ["Il faut protéger la planète", "We must protect the planet"],
        ["Dans ma ville, il y a trop de voitures", "In my town, there are too many cars"]
      ],
      extras: [
        ["Which action helps to protect the environment?", "trier les déchets", ["laisser le robinet ouvert", "jeter les déchets par terre", "prendre la voiture pour tout"], "Trier les déchets means sorting rubbish for recycling. The other actions waste water, litter or create more emissions.", "foundation"],
        ["What does « les transports en commun » mean?", "public transport", ["traffic jams", "cycle lanes", "company cars"], "Les transports en commun are shared public transport such as buses and trains.", "core"],
        ["How do you say “to save water”?", "économiser l'eau", ["gaspiller l'eau", "boire l'eau", "polluer l'eau"], "Économiser means to save, so économiser l'eau is to save water. Gaspiller means to waste.", "core"],
        ["What is « une piste cyclable »?", "a cycle lane", ["a bus stop", "a car park", "a green space"], "Une piste cyclable is a cycle lane or cycle path reserved for bicycles.", "foundation"],
        ["Which sentence means “We must protect the planet”?", "Il faut protéger la planète", ["Il faut polluer la planète", "Il faut quitter la planète", "Il faut chauffer la planète"], "Il faut + infinitive means one must, and protéger la planète means protect the planet.", "core"],
        ["Which place is the opposite of « la ville »?", "la campagne", ["le quartier", "le centre-ville", "la banlieue"], "La campagne is the countryside, the opposite of la ville, the town or city.", "core"],
        ["What does « le quartier » mean?", "the neighbourhood", ["the countryside", "the recycling", "the weather"], "Un quartier is a neighbourhood or district within a town or city.", "foundation"]
      ]
    },
    {
      id: "future-plans-jobs",
      year: 9,
      name: "Future plans & jobs",
      unit: "Vocabulary",
      blurb: "Talk about jobs and what you are going to do in the future.",
      facts: [
        ["un métier", "a job / profession"],
        ["un médecin", "a doctor"],
        ["un professeur", "a teacher"],
        ["un ingénieur", "an engineer"],
        ["un infirmier / une infirmière", "a nurse"],
        ["un pompier", "a firefighter"],
        ["un avocat / une avocate", "a lawyer"],
        ["Je voudrais devenir...", "I would like to become..."],
        ["Je vais travailler...", "I am going to work..."],
        ["plus tard", "later / in the future"],
        ["gagner de l'argent", "to earn money"],
        ["aider les gens", "to help people"],
        ["un stage", "a work placement / internship"],
        ["les études", "studies / education"]
      ],
      extras: [
        ["Which job is most closely linked to caring for patients in hospital?", "infirmier / infirmière", ["avocat / avocate", "ingénieur", "boulanger"], "Un infirmier or une infirmière is a nurse, who cares for patients. Un avocat is a lawyer.", "foundation"],
        ["How do you say “I would like to become a doctor”?", "Je voudrais devenir médecin", ["Je voudrais devenir un médecin", "Je veux devenu médecin", "Je voudrais deviens médecin"], "Devenir is followed directly by the profession without an article: devenir médecin. Voudrais is the polite conditional.", "core"],
        ["What does « un stage » mean in a work context?", "a work placement", ["a salary", "a strike", "a degree"], "Un stage is a period of work experience or internship. A stage in English is une scène.", "core"],
        ["Which sentence uses the near future correctly for “I am going to work”?", "Je vais travailler", ["Je vais travaille", "Je vais travaillerai", "Je aller travailler"], "The near future is aller in the present + infinitive: je vais travailler. The second verb stays in the infinitive.", "core"],
        ["Who designs and builds machines, roads and structures?", "un ingénieur", ["un pompier", "un avocat", "un professeur"], "Un ingénieur is an engineer, who designs and builds machines, structures and systems.", "foundation"],
        ["What does « gagner de l'argent » mean?", "to earn money", ["to spend money", "to borrow money", "to save time"], "Gagner de l'argent means to earn money. Dépenser means to spend.", "core"]
      ]
    },
    {
      id: "identity-relationships",
      year: 10,
      name: "Identity & relationships",
      unit: "Vocabulary",
      blurb: "Describe yourself, family and friends, and explain what makes a good friend.",
      facts: [
        ["Je m'entends bien avec...", "I get on well with..."],
        ["Je me dispute avec...", "I argue with..."],
        ["un ami fidèle", "a loyal friend"],
        ["de bonne humeur", "in a good mood"],
        ["de mauvaise humeur", "in a bad mood"],
        ["généreux / généreuse", "generous"],
        ["travailleur / travailleuse", "hard-working"],
        ["patient / patiente", "patient"],
        ["drôle", "funny"],
        ["Je m'inquiète pour...", "I worry about..."],
        ["se confier à quelqu'un", "to confide in someone"],
        ["avoir confiance en soi", "to be confident / to have self-confidence"],
        ["On se ressemble", "We are alike"],
        ["On se comprend", "We understand each other"]
      ],
      extras: [
        ["Which phrase describes a loyal friend?", "un ami fidèle", ["un ami drôle", "un ami généreux", "un ami patient"], "Fidèle means loyal or faithful. The other adjectives describe different qualities.", "core"],
        ["What does « Je m'entends bien avec ma sœur » mean?", "I get on well with my sister", ["I argue with my sister", "I look like my sister", "I worry about my sister"], "S'entendre bien avec quelqu'un means to get on well with someone. Se disputer avec means to argue with.", "core"],
        ["What is the feminine form of « travailleur »?", "travailleuse", ["travailleure", "travailleur", "travailleuses"], "Travailleur becomes travailleuse in the feminine singular. Travailleuses is feminine plural.", "stretch"],
        ["How do you say “I argue with my brother”?", "Je me dispute avec mon frère", ["Je m'entends bien avec mon frère", "Je me dispute mon frère", "Je dispute avec mon frère"], "Se disputer avec quelqu'un means to argue with someone. The reflexive pronoun me is needed with je.", "core"],
        ["What does « avoir confiance en soi » mean?", "to be confident / to have self-confidence", ["to be worried", "to be in a bad mood", "to be generous"], "Avoir confiance en soi literally means to have confidence in oneself.", "core"],
        ["Which adjective means “funny”?", "drôle", ["généreux", "patient", "fidèle"], "Drôle means funny. Généreux means generous and patient means patient.", "foundation"]
      ]
    }
  );

  topics.push(
    {
      id: "local-area-travel",
      year: 10,
      name: "Local area, holidays & travel",
      unit: "Vocabulary",
      blurb: "Describe your local area and talk about holidays and travel plans.",
      facts: [
        ["ma région", "my region / area"],
        ["un village", "a village"],
        ["à la campagne", "in the countryside"],
        ["un centre commercial", "a shopping centre"],
        ["une zone piétonne", "a pedestrian zone"],
        ["les monuments historiques", "historic monuments"],
        ["un office de tourisme", "a tourist information office"],
        ["une auberge de jeunesse", "a youth hostel"],
        ["un billet aller-retour", "a return ticket"],
        ["le quai", "the platform (at a station)"],
        ["partir en vacances", "to go on holiday"],
        ["visiter les environs", "to explore the surrounding area"],
        ["Il y a beaucoup à faire", "There is a lot to do"],
        ["Ma ville est animée le week-end", "My town is lively at the weekend"]
      ],
      extras: [
        ["What is « un billet aller-retour »?", "a return ticket", ["a one-way ticket", "a platform ticket", "a travel guide"], "Aller-retour means go-return, so un billet aller-retour is a return ticket. Un aller simple is a one-way ticket.", "core"],
        ["Which place can help a tourist find information about local sights?", "un office de tourisme", ["une auberge de jeunesse", "un centre commercial", "un quai"], "Un office de tourisme is a tourist information office. An auberge de jeunesse is a youth hostel.", "foundation"],
        ["Where do you wait for a train to depart?", "sur le quai", ["à l'auberge de jeunesse", "au centre commercial", "à la campagne"], "Le quai is the platform at a station. Sur le quai means on the platform.", "foundation"],
        ["What does « une zone piétonne » mean?", "a pedestrian zone", ["a shopping centre", "a cycle lane", "a train platform"], "Piéton means pedestrian, so une zone piétonne is an area where cars are not allowed.", "core"],
        ["Which sentence means “There is a lot to do”?", "Il y a beaucoup à faire", ["Il y a rien à faire", "Il y a beaucoup de faire", "Il est beaucoup à faire"], "Il y a beaucoup à faire uses il y a (there is) + beaucoup (a lot) + à faire (to do).", "core"],
        ["Which phrase means “to explore the surrounding area”?", "visiter les environs", ["visiter les magasins", "partir en vacances", "habiter en ville"], "Les environs means the surrounding area, so visiter les environs is to explore or visit nearby places.", "stretch"]
      ]
    },
    {
      id: "school-education",
      year: 10,
      name: "School & education",
      unit: "Vocabulary",
      blurb: "Compare school life and talk about rules, subjects and your opinions.",
      facts: [
        ["le règlement intérieur", "the school rules / internal rules"],
        ["une matière obligatoire", "a compulsory subject"],
        ["une matière facultative", "an optional subject"],
        ["le baccalauréat (le bac)", "the French school-leaving exams"],
        ["la récréation", "break time / recess"],
        ["la cantine", "the school canteen"],
        ["les devoirs", "homework"],
        ["un bulletin scolaire", "a school report"],
        ["réussir à un examen", "to pass an exam"],
        ["rater un examen", "to fail an exam"],
        ["Il est interdit de...", "It is forbidden to..."],
        ["On doit...", "One must / We have to..."],
        ["Je trouve que...", "I think that / I find that..."],
        ["À mon avis...", "In my opinion..."]
      ],
      extras: [
        ["Which phrase means “It is forbidden to...”?", "Il est interdit de...", ["Il est permis de...", "On doit...", "Il faut..."], "Interdit means forbidden. Il est interdit de fumer means It is forbidden to smoke.", "core"],
        ["What is « la cantine »?", "the school canteen", ["the school report", "the break time", "the school rules"], "La cantine is the school canteen, where pupils eat lunch.", "foundation"],
        ["How do you say “I think that school is useful”?", "Je trouve que l'école est utile", ["Je trouve que l'école est inutile", "Je pense l'école est utile", "Je trouve l'école que est utile"], "Je trouve que is followed by a clause: je trouve que l'école est utile. The que cannot be left out.", "core"],
        ["Which adjective describes a subject that all pupils must take?", "obligatoire", ["facultatif", "interdit", "facultative"], "Obligatoire means compulsory. Facultatif or facultative means optional.", "core"],
        ["What does « réussir à un examen » mean?", "to pass an exam", ["to fail an exam", "to revise for an exam", "to skip an exam"], "Réussir à un examen means to pass or succeed in an exam. Rater un examen means to fail it.", "foundation"],
        ["Which expression introduces an opinion?", "À mon avis", ["À bientôt", "Tout à coup", "Par exemple"], "À mon avis means in my opinion. À bientôt means see you soon and par exemple means for example.", "foundation"]
      ]
    },
    {
      id: "free-time-food-festivals",
      year: 10,
      name: "Free time, food & festivals",
      unit: "Vocabulary",
      blurb: "Talk about leisure, food traditions and festivals in the French-speaking world.",
      facts: [
        ["les loisirs", "leisure activities / hobbies"],
        ["la gastronomie", "the cuisine / food culture"],
        ["un plat régional", "a regional dish"],
        ["les crêpes", "crêpes / thin pancakes"],
        ["la Chandeleur", "Candlemas (crêpe day, 2 February)"],
        ["le carnaval", "carnival"],
        ["le Mardi gras", "Shrove Tuesday / Pancake Day"],
        ["la musique francophone", "French-language music"],
        ["un film sous-titré", "a subtitled film"],
        ["une exposition", "an exhibition"],
        ["un match de football", "a football match"],
        ["faire la fête", "to celebrate / to party"],
        ["goûter", "to taste / to try (food)"],
        ["Je m'intéresse à...", "I am interested in..."]
      ],
      extras: [
        ["On which date do French families often eat crêpes for La Chandeleur?", "le 2 février", ["le 14 juillet", "le 25 décembre", "le 1er mai"], "La Chandeleur is celebrated on 2 February. Many families make crêpes on this day.", "core"],
        ["What does « un film sous-titré » mean?", "a subtitled film", ["a silent film", "a cartoon film", "a film trailer"], "Sous-titré means subtitled: the original dialogue is shown with text at the bottom of the screen.", "core"],
        ["Which phrase means “I am interested in French-language music”?", "Je m'intéresse à la musique francophone", ["Je m'intéresse à la musique anglaise", "Je n'aime pas la musique francophone", "Je m'intéresse de la musique francophone"], "S'intéresser à means to be interested in, so the preposition is à: je m'intéresse à la musique francophone.", "stretch"],
        ["What is « la gastronomie »?", "food culture / cuisine", ["a football match", "an exhibition", "a carnival"], "La gastronomie refers to a region's or country's cooking and food culture.", "core"],
        ["Which description best matches a carnival?", "Un défilé avec des costumes et de la musique", ["Un examen écrit à l'école", "Un repas silencieux à la bibliothèque", "Une journée de devoirs"], "Un carnaval usually involves a parade, costumes and music. The other options describe an exam, a silent library meal or homework.", "foundation"],
        ["Which verb means “to taste” or “to try” food?", "goûter", ["regarder", "écouter", "habiter"], "Goûter means to taste or try food. Regarder means to watch and écouter means to listen.", "foundation"]
      ]
    },
    {
      id: "present-perfect-future",
      year: 10,
      name: "Grammar: present, perfect & near future",
      unit: "Grammar",
      blurb: "Master the present, perfect and near future tenses.",
      gen: "fr-tenses",
      facts: [
        ["je parle", "I speak / I am speaking (present)"],
        ["nous finissons", "we finish / we are finishing (present)"],
        ["ils vendent", "they sell / they are selling (present)"],
        ["j'ai parlé", "I spoke / I have spoken (perfect)"],
        ["tu as fini", "you finished / you have finished (perfect)"],
        ["il est allé", "he went / he has gone (perfect, with être)"],
        ["elle est partie", "she left / she has left (perfect, with être)"],
        ["nous avons regardé", "we watched / we have watched (perfect)"],
        ["je vais parler", "I am going to speak (near future)"],
        ["tu vas finir", "you are going to finish (near future)"],
        ["elle va aller", "she is going to go (near future)"],
        ["Le passé composé se forme avec avoir ou être + ...", "le participe passé"],
        ["Le futur proche se forme avec aller au présent + ...", "l'infinitif"],
        ["Avec être au passé composé, le participe passé s'accorde avec...", "le sujet"]
      ],
      extras: [
        ["Which sentence means “I watched a film yesterday”?", "J'ai regardé un film hier", ["Je regarde un film hier", "Je vais regarder un film hier", "J'ai regarder un film hier"], "The completed action in the past uses the passé composé: j'ai regardé. The past participle of regarder ends in -é.", "core"],
        ["Choose the correct perfect tense: Elle ___ à Paris. (aller)", "est allée", ["a allé", "est allé", "a allée"], "Aller uses être in the passé composé, and the past participle agrees with the feminine subject elle: elle est allée.", "stretch"],
        ["Which is the near future form of « nous mangeons »?", "nous allons manger", ["nous mangeons aller", "nous allons mangé", "nous allons mangeons"], "The near future is aller in the present + infinitive: nous allons manger.", "core"],
        ["Which auxiliary verb do most French verbs use in the passé composé?", "avoir", ["être", "aller", "faire"], "Most verbs form the passé composé with avoir + past participle. A smaller group, including aller and venir, uses être.", "core"],
        ["How do you say “I am going to finish my homework”?", "Je vais finir mes devoirs", ["Je vais fini mes devoirs", "Je finis aller mes devoirs", "J'ai fini mes devoirs"], "Je vais + infinitive finir expresses the near future. Mes devoirs is plural, meaning my homework.", "core"],
        ["Which sentence is in the present tense?", "Je joue au football", ["J'ai joué au football", "Je vais jouer au football", "J'avais joué au football"], "Je joue is the present tense. J'ai joué is the perfect, je vais jouer is the near future and j'avais joué is the pluperfect.", "foundation"]
      ]
    }
  );

  topics.push(
    {
      id: "global-issues-environment",
      year: 11,
      name: "Global issues & environment",
      unit: "Vocabulary",
      blurb: "Discuss global problems, solutions and sustainable choices.",
      facts: [
        ["les problèmes mondiaux", "global issues"],
        ["la pauvreté", "poverty"],
        ["la faim dans le monde", "world hunger"],
        ["les droits de l'homme", "human rights"],
        ["les sans-abri", "homeless people"],
        ["le changement climatique", "climate change"],
        ["les énergies renouvelables", "renewable energy"],
        ["réduire les émissions de CO2", "to reduce CO2 emissions"],
        ["la couche d'ozone", "the ozone layer"],
        ["la sécheresse", "drought"],
        ["les inondations", "floods"],
        ["le développement durable", "sustainable development"],
        ["Il faut agir maintenant", "We must act now"],
        ["une association caritative", "a charity"]
      ],
      extras: [
        ["Which phrase means “renewable energy”?", "les énergies renouvelables", ["les énergies fossiles", "les émissions de CO2", "les catastrophes naturelles"], "Les énergies renouvelables are renewable energies such as wind, solar and hydroelectric power. Les énergies fossiles are fossil fuels.", "core"],
        ["What does « la sécheresse » mean?", "drought", ["flooding", "earthquake", "pollution"], "La sécheresse is a drought: a long period with little or no rain. Les inondations are floods.", "core"],
        ["Which sentence calls for action to reduce CO2 emissions?", "Il faut réduire les émissions de CO2", ["Il faut augmenter les émissions de CO2", "Il faut ignorer le climat", "Il faut gaspiller l'énergie"], "Il faut réduire les émissions de CO2 means we must reduce CO2 emissions. Augmenter means to increase.", "core"],
        ["How do you say “homeless people”?", "les sans-abri", ["les sans-papiers", "les droits de l'homme", "les associations"], "Les sans-abri literally means those without shelter: homeless people. Les sans-papiers means undocumented migrants.", "stretch"],
        ["What does « le développement durable » mean?", "sustainable development", ["world hunger", "renewable energy", "human rights"], "Le développement durable means sustainable development: meeting today's needs without harming future generations.", "core"],
        ["Which organisation exists to help people in need?", "une association caritative", ["une entreprise de mode", "un club de football", "une station-service"], "Une association caritative is a charity. The other options are a fashion company, a football club and a petrol station.", "foundation"]
      ]
    },
    {
      id: "career-future-study",
      year: 11,
      name: "Career & future study",
      unit: "Vocabulary",
      blurb: "Talk about future study, training and career choices.",
      facts: [
        ["l'université", "university"],
        ["une formation professionnelle", "vocational training"],
        ["un apprentissage", "an apprenticeship"],
        ["un CV", "a CV / résumé"],
        ["une lettre de motivation", "a cover letter"],
        ["un entretien d'embauche", "a job interview"],
        ["un emploi à temps plein", "a full-time job"],
        ["un emploi à temps partiel", "a part-time job"],
        ["le chômage", "unemployment"],
        ["un salaire", "a salary / wage"],
        ["postuler pour un poste", "to apply for a job"],
        ["une carrière", "a career"],
        ["Je voudrais étudier...", "I would like to study..."],
        ["avoir de l'ambition", "to be ambitious"]
      ],
      extras: [
        ["Which document lists your education and experience when you apply for a job?", "un CV", ["un salaire", "un entretien", "un apprentissage"], "Un CV (curriculum vitæ) lists your education, skills and experience. Un entretien is an interview.", "foundation"],
        ["What is « un entretien d'embauche »?", "a job interview", ["a job application", "a pay rise", "a work placement"], "Un entretien is an interview and embauche means hiring, so un entretien d'embauche is a job interview.", "core"],
        ["How do you say “a part-time job”?", "un emploi à temps partiel", ["un emploi à temps plein", "un emploi saisonnier", "un emploi du temps"], "À temps partiel means part-time. À temps plein means full-time, and un emploi du temps is a timetable.", "core"],
        ["Which phrase means “to apply for a job”?", "postuler pour un poste", ["chercher un poste", "gagner un poste", "quitter un poste"], "Postuler pour un poste means to apply for a job. Chercher means to look for and quitter means to leave.", "core"],
        ["What does « une lettre de motivation » mean?", "a cover letter", ["a reference letter", "a job contract", "a school report"], "Une lettre de motivation is a cover letter explaining why you want a job or course. Motivation here means your reasons for applying.", "core"],
        ["Which pathway in France combines paid work with training and study?", "un apprentissage", ["le chômage", "un entretien", "un salaire"], "Un apprentissage is an apprenticeship: a contract that combines work with training. Le chômage means unemployment.", "stretch"]
      ]
    },
    {
      id: "future-conditional",
      year: 11,
      name: "Grammar: future & conditional tenses",
      unit: "Grammar",
      blurb: "Use the future and conditional tenses to talk about plans and wishes.",
      gen: "fr-future-conditional",
      facts: [
        ["je parlerai", "I will speak (future)"],
        ["tu finiras", "you will finish (future)"],
        ["il vendra", "he will sell (future)"],
        ["nous irons", "we will go (future)"],
        ["vous ferez", "you will do / make (future)"],
        ["ils auront", "they will have (future)"],
        ["je voudrais", "I would like (conditional)"],
        ["tu pourrais", "you could (conditional)"],
        ["elle aimerait", "she would like / love (conditional)"],
        ["nous serions", "we would be (conditional)"],
        ["Le futur simple de « être » (je)", "je serai"],
        ["Le conditionnel de « aller » (je)", "j'irais"],
        ["Le radical du futur pour les verbes en -er", "l'infinitif + terminaisons ai, as, a, ons, ez, ont"],
        ["Le conditionnel se forme avec le radical du futur + ...", "les terminaisons de l'imparfait (-ais, -ais, -ait, -ions, -iez, -aient)"]
      ],
      extras: [
        ["Which sentence means “I will go to university”?", "J'irai à l'université", ["Je vais à l'université", "J'irais à l'université", "J'allais à l'université"], "J'irai is the futur simple of aller with je. J'irais is the conditional and j'allais is the imperfect.", "core"],
        ["What does « je voudrais » mean?", "I would like", ["I will want", "I used to want", "I have wanted"], "Je voudrais is the conditional of vouloir and is used for polite requests: I would like.", "foundation"],
        ["Choose the correct future form: Demain, nous ___ (finir) nos devoirs.", "finirons", ["finissons", "finirez", "finirions"], "For regular -ir verbs, add the future endings to the infinitive: finir + ons → finirons. Finirions is conditional.", "core"],
        ["Which is the conditional form of « pouvoir » with « je »?", "je pourrais", ["je pourrai", "je peux", "je pouvais"], "Pouvoir has the future stem pourr-. Je pourrais is conditional (could); je pourrai is future (will be able to).", "core"],
        ["How do you say “If I had money, I would travel”?", "Si j'avais de l'argent, je voyagerais", ["Si j'ai de l'argent, je voyagerais", "Si j'avais de l'argent, je voyagerai", "Si j'aurais de l'argent, je voyagerais"], "Hypothetical si sentences use si + imperfect, then conditional: si j'avais..., je voyagerais. Never use a future or conditional straight after si.", "stretch"],
        ["Which future form is irregular?", "être → je serai", ["parler → je parlerai", "finir → je finirai", "regarder → je regarderai"], "Être has the irregular future stem ser-: je serai. Regular -er and -ir verbs keep the infinitive as their stem.", "core"]
      ]
    },
    {
      id: "imperfect-pluperfect",
      year: 11,
      name: "Grammar: imperfect & pluperfect",
      unit: "Grammar",
      blurb: "Describe past habits and background scenes with the imperfect and pluperfect.",
      gen: "fr-imperfect",
      facts: [
        ["je parlais", "I used to speak / I was speaking (imperfect)"],
        ["tu finissais", "you used to finish / you were finishing (imperfect)"],
        ["il avait", "he used to have / he had (imperfect)"],
        ["nous allions", "we used to go / we were going (imperfect)"],
        ["vous étiez", "you used to be / you were (imperfect, formal or plural)"],
        ["ils faisaient", "they used to do / they were doing (imperfect)"],
        ["j'avais parlé", "I had spoken (pluperfect)"],
        ["elle était partie", "she had left (pluperfect)"],
        ["nous avions fini", "we had finished (pluperfect)"],
        ["Les terminaisons de l'imparfait pour « je » et « tu »", "-ais"],
        ["L'imparfait de « être » (je)", "j'étais"],
        ["L'imparfait de « avoir » (nous)", "nous avions"],
        ["Le plus-que-parfait = auxiliaire à l'imparfait + ...", "le participe passé"],
        ["L'imparfait décrit souvent...", "une habitude ou un décor dans le passé"]
      ],
      extras: [
        ["Which sentence describes a repeated past habit?", "Quand j'étais petit, je jouais au football", ["Hier, j'ai joué au football", "Demain, je vais jouer au football", "Aujourd'hui, je joue au football"], "Quand j'étais petit, je jouais au football describes what used to happen regularly in the past, so it uses the imperfect.", "core"],
        ["What does « Nous allions à l'école à pied » mean?", "We used to walk to school", ["We will walk to school", "We are walking to school", "We walked to school yesterday"], "Allions is the imperfect of aller with nous. It describes a repeated past action: we used to go or we went regularly.", "core"],
        ["Choose the correct imperfect form: Autrefois, il ___ (être) timide.", "était", ["a été", "est", "sera"], "The imperfect of être with il is était. Autrefois (in the past, formerly) is a strong clue for the imperfect.", "core"],
        ["Which is the pluperfect of « je finis »?", "j'avais fini", ["j'ai fini", "je finissais", "je finirai"], "The pluperfect is avoir or être in the imperfect + past participle: j'avais fini. J'ai fini is the perfect.", "core"],
        ["Which tense would you use to set the scene or describe the weather in a past story?", "l'imparfait", ["le futur simple", "le présent", "le conditionnel présent"], "The imperfect describes background scenes, weather and ongoing states in the past, while the perfect describes completed events.", "foundation"],
        ["How do you say “She had already left”?", "Elle était déjà partie", ["Elle a déjà parti", "Elle était déjà parti", "Elle avait déjà partie"], "Partir uses être in compound tenses, and the past participle agrees with the feminine subject elle: elle était déjà partie.", "stretch"]
      ]
    }
  );

  topics.push(
    {
      id: "exam-toolkit",
      year: 11,
      name: "Speaking & writing exam toolkit",
      unit: "Speaking & writing",
      blurb: "Use high-scoring phrases and strategies for speaking and writing exams.",
      facts: [
        ["à mon avis", "in my opinion"],
        ["d'une part... d'autre part", "on the one hand... on the other hand"],
        ["cependant", "however"],
        ["par exemple", "for example"],
        ["tout d'abord", "first of all"],
        ["ensuite", "then / next"],
        ["enfin", "finally"],
        ["il faut que + subjonctif", "it is necessary that + subjunctive"],
        ["si + imparfait, conditionnel", "if + imperfect, conditional (hypothetical)"],
        ["j'aurais aimé", "I would have liked"],
        ["ce qui m'inquiète, c'est...", "what worries me is..."],
        ["afin de + infinitif", "in order to + infinitive"],
        ["bien que + subjonctif", "although + subjunctive"],
        ["Pour gagner des points, il faut varier...", "les temps, les connecteurs et le vocabulaire"]
      ],
      extras: [
        ["Which connector introduces a contrasting idea?", "cependant", ["tout d'abord", "ensuite", "par exemple"], "Cependant means however and introduces a contrast. Tout d'abord means first of all and ensuite means then.", "core"],
        ["Which phrase means “first of all”?", "tout d'abord", ["cependant", "enfin", "d'autre part"], "Tout d'abord means first of all and helps structure an argument. Enfin means finally.", "foundation"],
        ["Which expression requires the subjunctive after it?", "bien que", ["parce que", "d'abord", "cependant"], "Bien que (although) is followed by the subjunctive: bien qu'il pleuve. Parce que is followed by the indicative.", "stretch"],
        ["Complete the sentence: « Si j'avais plus de temps, je ___ plus. » (voyager)", "voyagerais", ["voyagerai", "voyageais", "voyager"], "After si + imperfect, use the conditional in the main clause: si j'avais..., je voyagerais.", "core"],
        ["Which phrase means “what worries me is...”?", "ce qui m'inquiète, c'est...", ["ce que j'aime, c'est...", "à mon avis...", "tout d'abord..."], "Ce qui m'inquiète, c'est... literally means what worries me is... and is a useful way to introduce a concern.", "core"],
        ["How do you say “in order to protect the planet”?", "afin de protéger la planète", ["afin que protéger la planète", "pour que protéger la planète", "afin de protège la planète"], "Afin de is followed by an infinitive when there is no change of subject: afin de protéger la planète. Pour que and afin que need the subjunctive.", "stretch"],
        ["What does « d'une part... d'autre part » mean?", "on the one hand... on the other hand", ["first... then", "for example... however", "because... so"], "D'une part... d'autre part presents two sides of an argument: on the one hand... on the other hand.", "core"]
      ]
    }
  );

  // End of topic definitions.

  RB.registerSubject({
    id: "french",
    name: "French",
    tagline: "Words, grammar and everyday French.",
    icon: "french",
    theme: "rose",
    blurb: "Build vocabulary and grammar for real conversations.",
    topics: topics
  });

  RB.registerGenerator("fr-numbers-dates", function (rng, H) {
    const units = ["zéro", "un", "deux", "trois", "quatre", "cinq", "six", "sept", "huit", "neuf", "dix", "onze", "douze", "treize", "quatorze", "quinze", "seize"];
    const tens = { 20: "vingt", 30: "trente", 40: "quarante", 50: "cinquante", 60: "soixante" };
    function frenchNumber(n) {
      if (n < 17) return units[n];
      if (n < 20) return "dix-" + units[n - 10];
      if (n < 70) {
        const t = Math.floor(n / 10) * 10;
        const u = n % 10;
        if (u === 0) return tens[t];
        if (u === 1) return tens[t] + " et un";
        return tens[t] + "-" + units[u];
      }
      if (n < 80) {
        if (n === 70) return "soixante-dix";
        if (n === 71) return "soixante et onze";
        return "soixante-" + frenchNumber(n - 60);
      }
      if (n === 80) return "quatre-vingts";
      return "quatre-vingt-" + frenchNumber(n - 80);
    }
    const out = [];
    const seen = new Set();
    let guard = 0;
    while (out.length < 12 && guard++ < 200) {
      const a = rng.int(2, 14);
      const b = rng.int(2, 12);
      const key = Math.min(a, b) + "+" + Math.max(a, b);
      if (seen.has(key)) continue;
      seen.add(key);
      const sum = a + b;
      const offsets = rng.shuffle([-12, -10, -3, -2, -1, 1, 2, 3, 10, 12]);
      const wrongNums = [];
      for (let i = 0; i < offsets.length && wrongNums.length < 3; i++) {
        const cand = sum + offsets[i];
        if (cand > 0 && cand !== sum && !wrongNums.includes(cand) && frenchNumber(cand) !== frenchNumber(sum)) {
          wrongNums.push(cand);
        }
      }
      if (wrongNums.length < 3) continue;
      const answer = frenchNumber(sum);
      out.push(H.mcq(
        "Combien font " + a + " + " + b + " ? Donne la réponse en lettres françaises.",
        answer,
        wrongNums.map(frenchNumber),
        a + " + " + b + " = " + sum + ", qui s'écrit « " + answer + " » en français.",
        { diff: sum > 60 ? "stretch" : "core" }
      ));
    }
    return out;
  });

  RB.registerGenerator("fr-present-er", function (rng, H) {
    const verbs = ["aimer", "adorer", "jouer", "regarder", "écouter", "parler", "habiter", "travailler", "visiter", "détester", "chanter", "danser"];
    const pronouns = ["je", "tu", "il", "elle", "nous", "vous", "ils", "elles"];
    const endings = { je: "e", tu: "es", il: "e", elle: "e", nous: "ons", vous: "ez", ils: "ent", elles: "ent" };
    const out = [];
    const seen = new Set();
    let guard = 0;
    while (out.length < 12 && guard++ < 400) {
      const verb = rng.pick(verbs);
      const pronoun = rng.pick(pronouns);
      const key = verb + "|" + pronoun;
      if (seen.has(key)) continue;
      seen.add(key);
      const stem = verb.slice(0, -2);
      const elide = pronoun === "je" && /^[aeiouyàâäéèêëîïôöûüh]/i.test(verb);
      function makeForm(ending) {
        return elide ? "j'" + stem + ending : pronoun + " " + stem + ending;
      }
      const correct = makeForm(endings[pronoun]);
      const otherEndings = [];
      Object.keys(endings).forEach(function (p) {
        const e = endings[p];
        if (e !== endings[pronoun] && !otherEndings.includes(e)) otherEndings.push(e);
      });
      const wrongs = rng.sample(otherEndings, 3).map(makeForm);
      if (wrongs.length < 3) continue;
      const displaySubject = elide ? "j'" : pronoun + " ";
      out.push(H.mcq(
        "Conjugue au présent : " + displaySubject + "___ (" + verb + ").",
        correct,
        wrongs,
        "Au présent, " + verb + " avec " + pronoun + " s'écrit « " + correct + " ». Les terminaisons des verbes en -er sont -e, -es, -e, -ons, -ez, -ent.",
        { diff: "core" }
      ));
    }
    return out;
  });

  RB.registerGenerator("fr-adjectives", function (rng, H) {
    const adjectives = [
      { m: "grand", f: "grande", mp: "grands", fp: "grandes" },
      { m: "petit", f: "petite", mp: "petits", fp: "petites" },
      { m: "content", f: "contente", mp: "contents", fp: "contentes" },
      { m: "joli", f: "jolie", mp: "jolis", fp: "jolies" },
      { m: "cher", f: "chère", mp: "chers", fp: "chères" },
      { m: "froid", f: "froide", mp: "froids", fp: "froides" },
      { m: "intelligent", f: "intelligente", mp: "intelligents", fp: "intelligentes" },
      { m: "actif", f: "active", mp: "actifs", fp: "actives" },
      { m: "sportif", f: "sportive", mp: "sportifs", fp: "sportives" },
      { m: "bavard", f: "bavarde", mp: "bavards", fp: "bavardes" },
      { m: "gentil", f: "gentille", mp: "gentils", fp: "gentilles" },
      { m: "poli", f: "polie", mp: "polis", fp: "polies" }
    ];
    const subjects = [
      { label: "Il est", key: "m", desc: "masculin singulier" },
      { label: "Elle est", key: "f", desc: "féminin singulier" },
      { label: "Ils sont", key: "mp", desc: "masculin pluriel" },
      { label: "Elles sont", key: "fp", desc: "féminin pluriel" }
    ];
    const out = [];
    const seen = new Set();
    let guard = 0;
    while (out.length < 12 && guard++ < 300) {
      const adj = rng.pick(adjectives);
      const s = rng.pick(subjects);
      const key = adj.m + "|" + s.key;
      if (seen.has(key)) continue;
      seen.add(key);
      const correct = adj[s.key];
      const wrongs = [adj.m, adj.f, adj.mp, adj.fp].filter(function (form) { return form !== correct; });
      if (wrongs.length < 3) continue;
      out.push(H.mcq(
        "Accord de l'adjectif : " + s.label + " ___ (" + adj.m + ").",
        correct,
        wrongs,
        "Avec « " + s.label + " » (" + s.desc + "), l'adjectif " + adj.m + " devient « " + correct + " ».",
        { diff: s.key === "m" ? "core" : "stretch" }
      ));
    }
    return out;
  });

  RB.registerGenerator("fr-tenses", function (rng, H) {
    const out = [];
    const subjects = ["je", "tu", "il", "nous", "vous", "ils"];

    /* Present tense of four high-frequency irregular verbs. */
    const present = {
      "être": { je: "suis", tu: "es", il: "est", nous: "sommes", vous: "êtes", ils: "sont" },
      "avoir": { je: "ai", tu: "as", il: "a", nous: "avons", vous: "avez", ils: "ont" },
      "aller": { je: "vais", tu: "vas", il: "va", nous: "allons", vous: "allez", ils: "vont" },
      "faire": { je: "fais", tu: "fais", il: "fait", nous: "faisons", vous: "faites", ils: "font" }
    };
    const presentVerbs = Object.keys(present);
    const seenA = new Set();
    let guardA = 0;
    while (seenA.size < 8 && guardA++ < 300) {
      const verb = rng.pick(presentVerbs);
      const pronoun = rng.pick(subjects);
      const key = verb + "|" + pronoun;
      if (seenA.has(key)) continue;
      seenA.add(key);
      const table = present[verb];
      const correct = table[pronoun];
      const allForms = [];
      subjects.forEach(function (p) {
        if (!allForms.includes(table[p])) allForms.push(table[p]);
      });
      const wrongs = rng.sample(allForms.filter(function (f) { return f !== correct; }), 3);
      if (wrongs.length < 3) continue;
      const elide = pronoun === "je" && (verb === "avoir" || verb === "aller");
      const displaySubject = elide ? "j'" : pronoun + " ";
      out.push(H.mcq(
        "Complète au présent : " + displaySubject + "___ (" + verb + ").",
        correct,
        wrongs,
        "Au présent, " + verb + " avec " + pronoun + " se dit « " + correct + " ».",
        { diff: "core" }
      ));
    }

    /* Perfect tense with avoir and regular past participles. */
    const perfectVerbs = [
      { inf: "regarder", pp: "regardé" }, { inf: "jouer", pp: "joué" },
      { inf: "parler", pp: "parlé" }, { inf: "écouter", pp: "écouté" },
      { inf: "danser", pp: "dansé" }, { inf: "chanter", pp: "chanté" },
      { inf: "travailler", pp: "travaillé" }, { inf: "visiter", pp: "visité" },
      { inf: "finir", pp: "fini" }, { inf: "choisir", pp: "choisi" },
      { inf: "réussir", pp: "réussi" }, { inf: "vendre", pp: "vendu" },
      { inf: "perdre", pp: "perdu" }, { inf: "attendre", pp: "attendu" }
    ];
    const aux = { je: "ai", tu: "as", il: "a", nous: "avons", vous: "avez", ils: "ont" };
    const seenB = new Set();
    let guardB = 0;
    while (seenB.size < 8 && guardB++ < 300) {
      const item = rng.pick(perfectVerbs);
      const pronoun = rng.pick(subjects);
      const key = item.inf + "|" + pronoun;
      if (seenB.has(key)) continue;
      seenB.add(key);
      const a = aux[pronoun];
      const correct = a + " " + item.pp;
      const otherAux = [];
      subjects.forEach(function (p) {
        if (aux[p] !== a && !otherAux.includes(aux[p])) otherAux.push(aux[p]);
      });
      const wrongs = rng.sample(otherAux, 2).map(function (x) { return x + " " + item.pp; });
      wrongs.push(a + " " + item.inf);
      const displaySubject = pronoun === "je" ? "j'" : pronoun + " ";
      out.push(H.mcq(
        "Complète au passé composé : " + displaySubject + "___ (" + item.inf + ").",
        correct,
        wrongs,
        "Le passé composé de " + item.inf + " avec " + pronoun + " est « " + correct + " » : auxiliaire avoir au présent + participe passé « " + item.pp + " ».",
        { diff: "core" }
      ));
    }

    /* Near future: aller in the present + infinitive. */
    const futureVerbs = [
      { inf: "regarder", pp: "regardé" }, { inf: "jouer", pp: "joué" },
      { inf: "finir", pp: "fini" }, { inf: "manger", pp: "mangé" },
      { inf: "partir", pp: "parti" }, { inf: "visiter", pp: "visité" },
      { inf: "écouter", pp: "écouté" }, { inf: "travailler", pp: "travaillé" }
    ];
    const aller = { je: "vais", tu: "vas", il: "va", nous: "allons", vous: "allez", ils: "vont" };
    const seenC = new Set();
    let guardC = 0;
    while (seenC.size < 8 && guardC++ < 300) {
      const item = rng.pick(futureVerbs);
      const pronoun = rng.pick(subjects);
      const key = item.inf + "|" + pronoun;
      if (seenC.has(key)) continue;
      seenC.add(key);
      const a = aller[pronoun];
      const correct = a + " " + item.inf;
      const otherAller = [];
      subjects.forEach(function (p) {
        if (aller[p] !== a && !otherAller.includes(aller[p])) otherAller.push(aller[p]);
      });
      const wrongs = rng.sample(otherAller, 2).map(function (x) { return x + " " + item.inf; });
      wrongs.push(a + " " + item.pp);
      out.push(H.mcq(
        "Complète au futur proche : " + pronoun + " ___ (" + item.inf + ").",
        correct,
        wrongs,
        "Le futur proche = aller au présent + infinitif : " + pronoun + " " + correct + ".",
        { diff: "core" }
      ));
    }
    return out;
  });

  RB.registerGenerator("fr-future-conditional", function (rng, H) {
    const endings = { je: "ai", tu: "as", il: "a", nous: "ons", vous: "ez", ils: "ont" };
    const subjects = ["je", "tu", "il", "nous", "vous", "ils"];
    const out = [];

    const regularVerbs = ["parler", "regarder", "jouer", "finir", "choisir", "visiter", "écouter", "travailler"];
    rng.shuffle(regularVerbs).forEach(function (verb) {
      const pronoun = rng.pick(subjects);
      const correct = verb + endings[pronoun];
      const otherEndings = [];
      subjects.forEach(function (p) {
        if (endings[p] !== endings[pronoun]) otherEndings.push(endings[p]);
      });
      const wrongs = rng.sample(otherEndings, 3).map(function (e) { return verb + e; });
      out.push(H.mcq(
        "Futur simple : " + pronoun + " ___ (" + verb + ").",
        correct,
        wrongs,
        "Au futur simple, on ajoute la terminaison « " + endings[pronoun] + " » à l'infinitif " + verb + " : " + pronoun + " " + correct + ".",
        { diff: "core" }
      ));
    });

    const irregular = [
      { inf: "être", stem: "ser" }, { inf: "avoir", stem: "aur" },
      { inf: "aller", stem: "ir" }, { inf: "faire", stem: "fer" },
      { inf: "pouvoir", stem: "pourr" }, { inf: "vouloir", stem: "voudr" },
      { inf: "venir", stem: "viendr" }, { inf: "voir", stem: "verr" },
      { inf: "devoir", stem: "devr" }, { inf: "savoir", stem: "saur" }
    ];
    rng.sample(irregular, 8).forEach(function (item) {
      const pronoun = rng.pick(subjects);
      const correct = item.stem + endings[pronoun];
      const otherEndings = [];
      subjects.forEach(function (p) {
        if (endings[p] !== endings[pronoun]) otherEndings.push(endings[p]);
      });
      const wrongs = rng.sample(otherEndings, 3).map(function (e) { return item.stem + e; });
      out.push(H.mcq(
        "Futur simple (irrégulier) : " + pronoun + " ___ (" + item.inf + ").",
        correct,
        wrongs,
        "Le futur simple de " + item.inf + " est irrégulier : radical « " + item.stem + "- » + terminaison. Avec " + pronoun + " : " + pronoun + " " + correct + ".",
        { diff: "stretch" }
      ));
    });
    return out;
  });

  RB.registerGenerator("fr-imperfect", function (rng, H) {
    const sets = [
      { inf: "parler", forms: { je: "parlais", tu: "parlais", il: "parlait", nous: "parlions", vous: "parliez", ils: "parlaient" } },
      { inf: "finir", forms: { je: "finissais", tu: "finissais", il: "finissait", nous: "finissions", vous: "finissiez", ils: "finissaient" } },
      { inf: "être", forms: { je: "étais", tu: "étais", il: "était", nous: "étions", vous: "étiez", ils: "étaient" } },
      { inf: "avoir", forms: { je: "avais", tu: "avais", il: "avait", nous: "avions", vous: "aviez", ils: "avaient" } },
      { inf: "aller", forms: { je: "allais", tu: "allais", il: "allait", nous: "allions", vous: "alliez", ils: "allaient" } },
      { inf: "faire", forms: { je: "faisais", tu: "faisais", il: "faisait", nous: "faisions", vous: "faisiez", ils: "faisaient" } },
      { inf: "jouer", forms: { je: "jouais", tu: "jouais", il: "jouait", nous: "jouions", vous: "jouiez", ils: "jouaient" } },
      { inf: "regarder", forms: { je: "regardais", tu: "regardais", il: "regardait", nous: "regardions", vous: "regardiez", ils: "regardaient" } }
    ];
    const subjects = ["je", "tu", "il", "nous", "vous", "ils"];
    const elideVerbs = ["être", "avoir", "aller"];
    const out = [];
    const seen = new Set();
    let guard = 0;
    while (out.length < 12 && guard++ < 400) {
      const set = rng.pick(sets);
      const pronoun = rng.pick(subjects);
      const key = set.inf + "|" + pronoun;
      if (seen.has(key)) continue;
      seen.add(key);
      const correct = set.forms[pronoun];
      const allForms = [];
      subjects.forEach(function (p) {
        if (!allForms.includes(set.forms[p])) allForms.push(set.forms[p]);
      });
      const wrongs = rng.sample(allForms.filter(function (f) { return f !== correct; }), 3);
      if (wrongs.length < 3) continue;
      const elide = pronoun === "je" && elideVerbs.includes(set.inf);
      const displaySubject = elide ? "j'" : pronoun + " ";
      out.push(H.mcq(
        "Imparfait : " + displaySubject + "___ (" + set.inf + ").",
        correct,
        wrongs,
        "À l'imparfait, " + set.inf + " avec " + pronoun + " s'écrit « " + correct + " ».",
        { diff: "core" }
      ));
    }
    return out;
  });
})();
