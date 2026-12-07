/* GrammarQuest course library. Content is bilingual and runs entirely in the browser. */
const GrammarQuestData = (() => {
  const make = (id, title, asTitle, level, icon, intro, asIntro, points, examples, quiz) => ({id,title,asTitle,level,icon,intro,asIntro,points,examples,quiz});
  const lessons = [
    make('sentence-basics','Sentence foundations','বাক্যৰ মূল কথা','foundation','✧','Understand what makes a complete sentence, how words work together, and how to build clear statements and questions.','এটা সম্পূৰ্ণ বাক্য কেনেকৈ গঠিত হয়, শব্দবোৰে কেনেকৈ একেলগে কাম কৰে আৰু স্পষ্ট উক্তি বা প্ৰশ্ন কেনেকৈ লিখিব লাগে শিকক।',[
      ['What is a sentence?','বাক্য কাক বোলে?','A sentence is a group of words that expresses a complete thought. It usually begins with a capital letter and ends with a full stop, question mark or exclamation mark.','সম্পূৰ্ণ অৰ্থ প্ৰকাশ কৰা শব্দসমষ্টিক বাক্য বোলে। সাধাৰণতে বাক্যৰ আৰম্ভণি ডাঙৰ আখৰে হয় আৰু শেষত full stop, question mark বা exclamation mark থাকে।'],
      ['Subject and predicate','কৰ্তা আৰু বিধেয়','The subject tells us who or what the sentence is about. The predicate says something about the subject and contains the verb.','Subject-এ বাক্যটো কাৰ বা কিহৰ বিষয়ে কোৱা হৈছে জনায়। Predicate-এ subject-ৰ বিষয়ে তথ্য দিয়ে আৰু ইয়াত verb থাকে।'],
      ['Four sentence purposes','বাক্যৰ চাৰি প্ৰকাৰ','A statement gives information; a question asks; a command or request tells someone to act; an exclamation expresses strong feeling.','Statement-এ তথ্য দিয়ে; question-এ প্ৰশ্ন কৰে; command/request-এ কাম কৰিবলৈ কয়; exclamation-এ তীব্ৰ অনুভূতি প্ৰকাশ কৰে।'],
      ['Word order','শব্দৰ ক্ৰম','A common English pattern is Subject + Verb + Object: “Rina reads a book.” Keep the usual order unless a question or special structure requires a change.','ইংৰাজীৰ সাধাৰণ গঠন Subject + Verb + Object: “Rina reads a book.” প্ৰশ্ন বা বিশেষ গঠন নহ’লে এই ক্ৰম বজাই ৰাখক।']
    ],[
      ['The children are playing.','ল’ৰা-ছোৱালীবোৰে খেলি আছে।','A complete statement: subject + verb phrase.'],
      ['Where do you live?','তুমি ক’ত থাকা?','A question ends with a question mark.'],
      ['Please close the door.','অনুগ্ৰহ কৰি দুৱাৰখন বন্ধ কৰা।','A polite request.']
    ],[
      ['Which group is a complete sentence?',['Because it was raining','The blue school bag','Mira opened the window.','After the long journey'],2,'A complete sentence expresses a full thought and has a subject and a finite verb.','সম্পূৰ্ণ বাক্যই পূৰ্ণ অৰ্থ প্ৰকাশ কৰে আৰু সাধাৰণতে subject আৰু finite verb থাকে।'],
      ['In “The birds sing sweetly”, what is the subject?',['sing sweetly','The birds','sweetly','birds sing'],1,'“The birds” is who the sentence is about.','“The birds” হৈছে বাক্যটো যাৰ বিষয়ে কোৱা হৈছে।'],
      ['Which punctuation mark ends a direct question?',['.','!','? ',':'],2,'A direct question ends with a question mark.','সৰল প্ৰশ্নৰ শেষত question mark (?) ব্যৱহাৰ কৰা হয়।'],
      ['Choose the usual English word order.',['Object + Subject + Verb','Verb + Object + Subject','Subject + Verb + Object','Subject + Object + Verb'],2,'The common pattern is Subject + Verb + Object.','সাধাৰণ ইংৰাজী বাক্যৰ ক্ৰম হৈছে Subject + Verb + Object।']
    ]),
    make('parts-of-speech','The eight parts of speech','Parts of Speech — শব্দৰ শ্ৰেণী','foundation','▤','Learn the eight word classes and the job each word performs in a sentence.','ইংৰাজী ভাষাৰ আঠটা শব্দ-শ্ৰেণী আৰু বাক্যত প্ৰতিটো শব্দৰ কাম শিকক।',[
      ['The eight classes','আঠটা শ্ৰেণী','Noun, pronoun, verb, adjective, adverb, preposition, conjunction and interjection are the traditional eight parts of speech.','Noun, pronoun, verb, adjective, adverb, preposition, conjunction আৰু interjection হৈছে পৰম্পৰাগত আঠটা parts of speech।'],
      ['Words have jobs','শব্দৰ কাম','A noun names; a pronoun replaces a noun; a verb shows action or state; an adjective describes a noun.','Noun-এ নাম বুজায়; pronoun-এ noun-ৰ সলনি বহে; verb-এ কাম বা অৱস্থা বুজায়; adjective-এ noun-ৰ গুণ বৰ্ণনা কৰে।'],
      ['More word classes','আন শব্দ-শ্ৰেণী','An adverb modifies a verb, adjective or adverb. A preposition shows relationships. A conjunction joins words or clauses.','Adverb-এ verb, adjective বা আন adverb-ৰ অৰ্থ সলনি/বিশেষিত কৰে। Preposition-এ সম্পৰ্ক দেখুৱায়। Conjunction-এ শব্দ বা clause সংযোগ কৰে।'],
      ['Interjections','Interjection','An interjection expresses a sudden feeling: “Oh!”, “Wow!” or “Alas!” It is often followed by an exclamation mark.','Interjection-এ হঠাৎ হোৱা অনুভূতি প্ৰকাশ কৰে: “Oh!”, “Wow!” বা “Alas!”। ইয়াৰ পাছত প্ৰায়ে exclamation mark থাকে।']
    ],[
      ['The clever fox ran quickly.','চতুৰ শিয়ালটো দ্ৰুতগতিত দৌৰিলে।','clever = adjective; quickly = adverb.'],
      ['Wow! That is a beautiful painting.','বাঃ! এইখন এখন ধুনীয়া ছবি।','Wow is an interjection.'],
      ['We walked through the garden.','আমি বাগিচাখনৰ মাজেৰে খোজ কাঢ়িলোঁ।','through is a preposition.']
    ],[
      ['Which part of speech names a person, place, thing or idea?',['Verb','Noun','Adverb','Conjunction'],1,'A noun names a person, place, thing or idea.','Noun-এ ব্যক্তি, ঠাই, বস্তু বা ধাৰণাৰ নাম বুজায়।'],
      ['In “She sings beautifully”, which word is the adverb?',['She','sings','beautifully','none'],2,'Beautifully tells how she sings.','Beautifully-এ গান গোৱাৰ ধৰণ বুজায়।'],
      ['Which word joins two ideas?',['under','and','happy','quickly'],1,'“And” is a conjunction.','“And” হৈছে conjunction।'],
      ['“Hurray!” is an example of a/an…',['adjective','preposition','interjection','pronoun'],2,'An interjection expresses a sudden feeling.','Interjection-এ হঠাৎ অনুভূতি প্ৰকাশ কৰে।']
    ]),
    make('nouns','Nouns: names that matter','Noun — নামবাচক শব্দ','foundation','Aa','Explore common, proper, collective, abstract and material nouns, plus number and possession.','Common, proper, collective, abstract আৰু material noun-ৰ লগতে singular, plural আৰু possessive ৰূপ শিকক।',[
      ['Kinds of nouns','Noun-ৰ প্ৰকাৰ','Common nouns name general people or things (teacher, river). Proper nouns name specific ones and begin with capitals (Asha, India).','Common noun-এ সাধাৰণ ব্যক্তি বা বস্তুৰ নাম বুজায় (teacher, river)। Proper noun-এ নিৰ্দিষ্ট নাম বুজায় আৰু ডাঙৰ আখৰে আৰম্ভ হয় (Asha, India)।'],
      ['Collective, abstract, material','সমষ্টিবাচক, ভাববাচক, পদাৰ্থবাচক','A collective noun names a group (team). An abstract noun names an idea or quality (honesty). A material noun names a substance (gold).','Collective noun-এ গোট বুজায় (team)। Abstract noun-এ ভাব বা গুণ বুজায় (honesty)। Material noun-এ পদাৰ্থ বুজায় (gold)।'],
      ['Singular and plural','একবচন আৰু বহুবচন','Most nouns add -s or -es. Some change form: child → children, man → men, mouse → mice. A few are unchanged: sheep → sheep.','বহু noun-ত -s বা -es যোগ হয়। কিছুমানৰ ৰূপ সলনি হয়: child → children, man → men। কিছুমান একে থাকে: sheep → sheep।'],
      ['Possessive nouns','অধিকাৰ বুজোৱা noun','Use apostrophe + s for most singular possessives (the girl’s bag). For plural nouns ending in s, add an apostrophe (the students’ room).','বেছিভাগ একবচন noun-ৰ অধিকাৰ বুজাবলৈ apostrophe + s ব্যৱহাৰ কৰক (the girl’s bag)। s-ত শেষ হোৱা বহুবচন noun-ত apostrophe যোগ হয় (the students’ room)।']
    ],[
      ['Guwahati is a beautiful city.','গুৱাহাটী এখন ধুনীয়া চহৰ।','Guwahati = proper noun; city = common noun.'],
      ['The team celebrated its victory.','দলটোৱে নিজৰ জয় উদ্‌যাপন কৰিলে।','team is a collective noun.'],
      ['Honesty is a valuable quality.','সততা এটা মূল্যৱান গুণ।','Honesty is an abstract noun.']
    ],[
      ['Which is a proper noun?',['mountain','teacher','Brahmaputra','country'],2,'Brahmaputra is the specific name of a river.','Brahmaputra এখন নিৰ্দিষ্ট নদীৰ নাম।'],
      ['Which noun is abstract?',['table','wisdom','silver','flock'],1,'Wisdom is an idea or quality, not a physical object.','Wisdom এটা গুণ/ধাৰণা; হাতেৰে ধৰিব পৰা বস্তু নহয়।'],
      ['Choose the correct plural of “child”.',['childs','childes','children','childrens'],2,'The plural of child is children.','Child-ৰ বহুবচন children।'],
      ['Which is correct?',['the girls bag','the girl bag’s','the girl’s bag','the girls’s bag'],2,'A singular possessive usually takes apostrophe + s.','একবচন possessive-ত সাধাৰণতে apostrophe + s ব্যৱহাৰ হয়।']
    ]),
    make('pronouns','Pronouns: avoid repetition','Pronoun — সৰ্বনাম','foundation','◉','Use personal, possessive, reflexive, demonstrative, relative and indefinite pronouns accurately.','Personal, possessive, reflexive, demonstrative, relative আৰু indefinite pronoun শুদ্ধভাৱে ব্যৱহাৰ কৰিবলৈ শিকক।',[
      ['Personal pronouns','ব্যক্তিবাচক সৰ্বনাম','I, you, he, she, it, we and they are subject forms. Me, him, her, us and them are object forms.','I, you, he, she, it, we আৰু they subject ৰূপ। Me, him, her, us আৰু them object ৰূপ।'],
      ['Possessive forms','অধিকাৰ বুজোৱা ৰূপ','Possessive determiners come before nouns (my book). Possessive pronouns stand alone (The book is mine).','Possessive determiner noun-ৰ আগত বহে (my book)। Possessive pronoun অকলে ব্যৱহাৰ হয় (The book is mine)।'],
      ['Reflexive and demonstrative','আত্মবাচক আৰু নিৰ্দেশক','Myself, yourself and themselves refer back to the subject. This/that are singular; these/those are plural.','Myself, yourself, themselves আদি subject-লৈ উভতি বুজায়। This/that একবচন; these/those বহুবচন।'],
      ['Relative and indefinite','সম্বন্ধবাচক আৰু অনিৰ্দিষ্ট','Who usually refers to people; which to things; that to people or things in defining clauses. Someone, anything and everybody are indefinite pronouns.','Who সাধাৰণতে মানুহৰ বাবে; which বস্তুৰ বাবে; that মানুহ বা বস্তুৰ বাবে ব্যৱহাৰ হয়। Someone, anything, everybody আদি indefinite pronoun।']
    ],[
      ['Rina is kind. She helps everyone.','ৰীণা দয়ালু। তাই সকলোকে সহায় কৰে।','She avoids repeating Rina.'],
      ['This is my pen; that one is yours.','এইটো মোৰ কলম; সেইটো তোমাৰ।','my is a determiner; yours is a possessive pronoun.'],
      ['The boy who won is my cousin.','জয়ী হোৱা ল’ৰাজন মোৰ সম্পৰ্কীয়।','who introduces a relative clause.']
    ],[
      ['Choose the correct object pronoun: “Please call ___.”',['I','my','me','mine'],2,'Me is the object form of I.','I-ৰ object ৰূপ হৈছে me।'],
      ['Which is a possessive pronoun?',['their','theirs','they','them'],1,'Theirs stands alone and shows ownership.','Theirs অকলে বহে আৰু অধিকাৰ বুজায়।'],
      ['Choose the correct word: “___ are my new shoes.”',['This','That','These','It'],2,'These is used with plural nouns or plural things.','বহুবচনৰ বাবে these ব্যৱহাৰ হয়।'],
      ['“The woman who teaches us is kind.” Who is…',['a relative pronoun','an adverb','a conjunction','an article'],0,'Who introduces information about the noun woman.','Who-এ woman-ৰ বিষয়ে অতিৰিক্ত তথ্য দিয়া clause আৰম্ভ কৰিছে।']
    ]),
    make('articles','Articles and determiners','Article আৰু Determiner','foundation','▣','Choose a, an, the or no article, and use other determiners to show quantity and reference.','A, an, the বা article নলগোৱা ক্ষেত্ৰ চিনাক্ত কৰক; পৰিমাণ আৰু নিৰ্দিষ্টতা বুজোৱা determiner-ও শিকক।',[
      ['A and an','A আৰু An','Use a before a consonant sound (a university, a book). Use an before a vowel sound (an apple, an hour). Sound, not spelling, decides.','Consonant sound-ৰ আগত a (a book, a university) আৰু vowel sound-ৰ আগত an (an apple, an hour) ব্যৱহাৰ হয়। বানান নহয়, উচ্চাৰণৰ sound গুৰুত্বপূৰ্ণ।'],
      ['The','The-ৰ ব্যৱহাৰ','Use the for something specific, already mentioned, unique or understood from context: the sun, the book on the desk.','নিৰ্দিষ্ট, আগতে উল্লেখ কৰা, একমাত্ৰ বা প্ৰসংগৰ পৰা বুজা বস্তুৰ বাবে the ব্যৱহাৰ কৰক: the sun, the book on the desk।'],
      ['Zero article','Article নলগোৱা','Plural or uncountable nouns can be used generally without an article: “Books are useful.” “Water is essential.”','সাধাৰণ অৰ্থত plural বা uncountable noun-ৰ আগত article নাথাকিব পাৰে: “Books are useful.” “Water is essential.”'],
      ['Determiners','নিৰ্ধাৰক শব্দ','This, those, my, each, every, some, any, much, many and enough help identify or quantify nouns.','This, those, my, each, every, some, any, much, many আৰু enough-এ noun নিৰ্দিষ্ট বা পৰিমাণ বুজায়।']
    ],[
      ['She waited for an hour.','তাই এঘণ্টা অপেক্ষা কৰিলে।','Hour begins with a vowel sound.'],
      ['The moon looks bright tonight.','আজি ৰাতি জোনটো উজ্জ্বল দেখাইছে।','The moon is unique in this context.'],
      ['Many students enjoy music.','বহু শিক্ষাৰ্থীয়ে সংগীত উপভোগ কৰে।','Many is used with countable plural nouns.']
    ],[
      ['Choose the correct article: “___ honest person”.',['A','An','The only','No article'],1,'Honest begins with a vowel sound because h is silent.','Honest-ত h নুশুনা যায়; শব্দটো vowel sound-ৰে আৰম্ভ হয়।'],
      ['“I saw a dog. ___ dog was brown.”',['A','An','The','No article'],2,'The refers to the dog already mentioned.','আগতে উল্লেখ কৰা dog-টোৰ বাবে the ব্যৱহাৰ হৈছে।'],
      ['Choose the natural general statement.',['The water is essential for life.','Water is essential for life.','A water is essential for life.','An water is essential for life.'],1,'Uncountable water is general here, so no article is needed.','ইয়াত water সাধাৰণ অৰ্থত uncountable noun; article নালাগে।'],
      ['Which determiner fits: “___ student must bring an ID card.”',['Every','Much','A few','Several of'],0,'Every is followed by a singular countable noun.','Every-ৰ পাছত একবচন countable noun বহে।']
    ]),
    make('adjectives','Adjectives: add detail','Adjective — বিশেষণ','foundation','◇','Describe nouns, compare qualities and place adjectives in a natural order.','Noun-ৰ গুণ বৰ্ণনা, তুলনা আৰু adjective-ৰ স্বাভাৱিক ক্ৰম শিকক।',[
      ['What adjectives do','Adjective-ৰ কাম','Adjectives describe nouns or pronouns: a bright room, a careful driver, the room is bright.','Adjective-এ noun বা pronoun-ৰ গুণ বৰ্ণনা কৰে: a bright room, a careful driver, the room is bright।'],
      ['Degrees of comparison','তুলনাৰ স্তৰ','Use the positive form (tall), comparative (-er / more tall → taller / more useful) and superlative (-est / most useful).','Positive (tall), comparative (taller / more useful) আৰু superlative (tallest / most useful) ৰূপ ব্যৱহাৰ কৰক।'],
      ['Irregular forms','অনিয়মীয়া ৰূপ','Good → better → best; bad → worse → worst; far → farther/further → farthest/furthest.','Good → better → best; bad → worse → worst; far → farther/further → farthest/furthest — এইবোৰ মনত ৰাখক।'],
      ['Adjective order','Adjective-ৰ ক্ৰম','When several adjectives come before a noun, a useful pattern is opinion, size, age, shape, colour, origin, material, purpose: a lovely small old red bag.','একে noun-ৰ আগত বহু adjective আহিলে সাধাৰণ ক্ৰম: মতামত, আকাৰ, বয়স, আকৃতি, ৰং, উৎপত্তি, পদাৰ্থ, উদ্দেশ্য।']
    ],[
      ['It was a difficult question.','সেইটো এটা কঠিন প্ৰশ্ন আছিল।','Difficult describes question.'],
      ['This road is wider than that one.','এই ৰাস্তাটো সেইটোৰ তুলনাত বহল।','Wider is comparative.'],
      ['She bought a beautiful old wooden chair.','তাই এখন ধুনীয়া পুৰণি কাঠৰ চকী কিনিলে।','Opinion + age + material.']
    ],[
      ['Choose the comparative form of “careful”.',['carefuller','more careful','most careful','carefulest'],1,'Longer adjectives commonly use more for the comparative.','দীঘল adjective-ৰ comparative ৰূপত সাধাৰণতে more ব্যৱহাৰ হয়।'],
      ['Complete: “This is the ___ film I have seen.”',['good','better','best','most better'],2,'Best is the superlative form of good.','Good-ৰ superlative ৰূপ best।'],
      ['Which word is an adjective?',['softly','softness','soft','soften'],2,'Soft describes a noun, as in a soft pillow.','Soft-এ noun-ৰ গুণ বুজায়।'],
      ['Choose the natural order.',['a wooden small lovely box','a lovely small wooden box','a small wooden lovely box','a box lovely wooden small'],1,'Opinion usually comes before size and material.','Opinion সাধাৰণতে size আৰু material-ৰ আগত আহে।']
    ]),
    make('adverbs','Adverbs: describe how and when','Adverb — ক্ৰিয়া বিশেষণ','foundation','◌','Use adverbs to add information about manner, time, place, frequency and degree.','কাম কেনেকৈ, কেতিয়া, ক’ত, কিমান সঘনাই বা কিমান পৰিমাণে হয় সেয়া adverb-এ বুজায়।',[
      ['Types of adverbs','Adverb-ৰ প্ৰকাৰ','Manner: slowly; time: yesterday; place: nearby; frequency: often; degree: very.','Manner: slowly; time: yesterday; place: nearby; frequency: often; degree: very — এইবোৰ adverb-ৰ প্ৰকাৰ।'],
      ['Adjective or adverb?','Adjective নে Adverb?','An adjective describes a noun (a quick runner). An adverb often describes a verb (runs quickly).','Adjective-এ noun বৰ্ণনা কৰে (a quick runner)। Adverb-এ প্ৰায়ে verb বৰ্ণনা কৰে (runs quickly)।'],
      ['Position','অৱস্থান','Frequency adverbs usually come before the main verb but after be: “She often reads”; “She is always kind.”','Frequency adverb সাধাৰণতে main verb-ৰ আগত, কিন্তু be verb-ৰ পাছত বহে: “She often reads”; “She is always kind.”'],
      ['Common traps','সাধাৰণ ভুল','Good is an adjective; well is usually an adverb. Hard means with effort; hardly means almost not. Late and lately have different meanings.','Good adjective; well সাধাৰণতে adverb। Hard মানে পৰিশ্ৰমে; hardly মানে প্ৰায় নহয়। Late আৰু lately-ৰ অৰ্থ পৃথক।']
    ],[
      ['He answered politely.','তেওঁ ভদ্ৰভাৱে উত্তৰ দিলে।','Politely tells how he answered.'],
      ['We will meet tomorrow.','আমি কাইলৈ লগ পাম।','Tomorrow tells when.'],
      ['She is very confident.','তাই যথেষ্ট আত্মবিশ্বাসী।','Very modifies the adjective confident.']
    ],[
      ['Which is an adverb of frequency?',['beautiful','often','table','under'],1,'Often tells how frequently something happens.','Often-এ কাম কিমান সঘনাই হয় বুজায়।'],
      ['Choose the correct sentence.',['He speaks fluent.','He speaks fluently.','He fluently is speak.','He speak fluent.'],1,'Fluently is the adverb modifying speaks.','Speaks-ৰ ধৰণ বুজাবলৈ fluently adverb লাগে।'],
      ['Complete: “She is ___ late.”',['usual','usually','use','useful'],1,'Frequency adverbs follow the be verb.','Be verb-ৰ পাছত frequency adverb বহে।'],
      ['“He works hard” means…',['He almost never works.','He works with effort.','He is a hard object.','He works late only.'],1,'Hard means with effort; hardly means almost not.','Hard মানে পৰিশ্ৰমে; hardly-ৰ অৰ্থ প্ৰায় নহয়।']
    ]),
    make('verbs','Verbs and verb forms','Verb — ক্ৰিয়া','foundation','↗','Recognise action and linking verbs, auxiliaries, transitive and intransitive verbs, and finite forms.','Action আৰু linking verb, auxiliary, transitive আৰু intransitive verb চিনাক্ত কৰিবলৈ শিকক।',[
      ['Action and linking verbs','কাম আৰু সংযোগকাৰী verb','Action verbs show an action (write, jump). Linking verbs connect the subject to a description or identity (be, seem, become).','Action verb-এ কাম বুজায় (write, jump)। Linking verb-এ subject-ক বৰ্ণনা বা পৰিচয়ৰ সৈতে সংযোগ কৰে (be, seem, become)।'],
      ['Main and helping verbs','মূল আৰু সহায়ক verb','A main verb carries the central meaning. Helping verbs such as be, have, do and modals help form tense, questions, negatives and voice.','Main verb-এ মূল অৰ্থ বহন কৰে। Be, have, do আৰু modal আদি helping verb-এ tense, question, negative আৰু voice গঠন কৰে।'],
      ['Transitive and intransitive','কৰ্ম থকা আৰু নথকা verb','A transitive verb takes an object (She opened the door). An intransitive verb does not need one (The baby smiled).','Transitive verb-ৰ object লাগে (She opened the door)। Intransitive verb-ৰ object নালাগে (The baby smiled)।'],
      ['Verb forms','Verb-ৰ ৰূপ','Base, past, past participle and -ing forms: write, wrote, written, writing. Regular verbs usually add -ed; irregular verbs must be learned.','Base, past, past participle আৰু -ing ৰূপ: write, wrote, written, writing। Regular verb-ত সাধাৰণতে -ed যোগ হয়; irregular verb মনত ৰাখিব লাগে।']
    ],[
      ['The soup tastes delicious.','চুপটো সোৱাদযুক্ত।','Tastes is a linking verb here.'],
      ['They have completed the task.','তেওঁলোকে কামটো সম্পূৰ্ণ কৰিছে।','Have is helping; completed is the main verb.'],
      ['The child laughed.','শিশুটিয়ে হাঁহিলে।','Laughed does not take an object here.']
    ],[
      ['Which is a linking verb in “The sky became dark”?',['sky','became','dark','the'],1,'Became links sky with the description dark.','Became-এ sky-ক dark বৰ্ণনাৰ সৈতে সংযোগ কৰিছে।'],
      ['Choose the past participle of “write”.',['wrote','writing','written','writes'],2,'The forms are write, wrote, written.','Write-ৰ ৰূপ: write, wrote, written।'],
      ['Which sentence contains a transitive verb?',['The baby slept.','The bell rang.','Maya kicked the ball.','The leaves fell.'],2,'Kicked has the object “the ball”.','Kicked-ৰ object হৈছে “the ball”।'],
      ['In “She is reading”, is is…',['the main action verb','a helping verb','an adjective','a conjunction'],1,'Is helps form the present continuous tense.','Is-এ present continuous গঠন কৰাত সহায় কৰিছে।']
    ]),
    make('present-tenses','Present tense: four useful forms','Present Tense — চাৰি ৰূপ','intermediate','◷','Choose among simple, continuous, perfect and perfect continuous present forms.','Simple, continuous, perfect আৰু perfect continuous present tense-ৰ ব্যৱহাৰ বুজক।',[
      ['Simple present','Simple Present','Use for habits, facts and regular events. Add -s/-es with he, she and it: “She works”; “Water boils at 100°C.”','অভ্যাস, সত্য আৰু নিয়মীয়া কামৰ বাবে ব্যৱহাৰ হয়। He/she/it-ৰ সৈতে verb-ত -s/-es যোগ হয়: “She works”।'],
      ['Present continuous','Present Continuous','Am/is/are + verb-ing describes an action happening now or a temporary situation: “I am studying.”','এতিয়া চলি থকা বা সাময়িক কাম বুজায়: am/is/are + verb-ing — “I am studying.”'],
      ['Present perfect','Present Perfect','Have/has + past participle links a past action to the present: “They have finished.” Use since for a starting point and for for a duration.','অতীতৰ কামৰ বৰ্তমানৰ সৈতে সম্পৰ্ক বুজায়: have/has + past participle। Starting point-ৰ বাবে since, সময়সীমাৰ বাবে for।'],
      ['Present perfect continuous','Present Perfect Continuous','Have/has been + verb-ing emphasises an activity continuing over a period: “She has been reading for an hour.”','কিছু সময় ধৰি চলি থকা কামত জোৰ দিয়ে: have/has been + verb-ing — “She has been reading for an hour.”']
    ],[
      ['My father reads the newspaper every morning.','মোৰ দেউতাই প্ৰতিদিনে পুৱা বাতৰি কাকত পঢ়ে।','Habit: simple present.'],
      ['We are learning English now.','আমি এতিয়া ইংৰাজী শিকি আছোঁ।','Action happening now: present continuous.'],
      ['I have known her since 2020.','মই ২০২০ চনৰ পৰা তেওঁক চিনি পাওঁ।','Since + starting point.']
    ],[
      ['Choose the correct form: “He ___ to school every day.”',['go','goes','is go','going'],1,'He is third-person singular, so use goes.','He third-person singular; সেয়ে goes ব্যৱহাৰ হয়।'],
      ['“Look! It ___.”',['rains','is raining','has rain','rain'],1,'An action happening now takes present continuous.','এতিয়া চলি থকা কামৰ বাবে present continuous লাগে।'],
      ['Complete: “We ___ our work already.”',['finish','are finishing','have finished','has finished'],2,'We takes have + past participle.','We-ৰ সৈতে have + past participle ব্যৱহাৰ হয়।'],
      ['Choose the correct duration form.',['I have waited since two hours.','I have been waiting for two hours.','I am waiting for two hours ago.','I wait since two hours.'],1,'For is used with a duration; the structure is have been + -ing.','সময়সীমাৰ বাবে for; গঠন have been + -ing।']
    ]),
    make('past-future-tenses','Past and future tense','Past আৰু Future Tense','intermediate','◴','Describe finished past events, actions in progress, earlier past events and different ways of expressing the future.','অতীতত সম্পূৰ্ণ হোৱা, চলি থকা, তাৰো আগৰ ঘটনা আৰু ভৱিষ্যতৰ কামৰ ৰূপ শিকক।',[
      ['Simple past','Simple Past','Use for a finished past action, often with a finished time: “We visited Delhi last year.”','অতীতত সম্পূৰ্ণ হোৱা কামৰ বাবে: “We visited Delhi last year.”'],
      ['Past continuous and perfect','Past Continuous আৰু Perfect','Was/were + -ing shows an action in progress at a past time. Had + past participle shows an action completed before another past event.','অতীতৰ কোনো সময়ত চলি থকা কাম: was/were + -ing। আন এটা অতীত ঘটনাৰ আগতে সম্পূৰ্ণ হোৱা কাম: had + past participle।'],
      ['Past perfect continuous','Past Perfect Continuous','Had been + -ing emphasises duration before a past point: “They had been travelling for hours.”','অতীতৰ এটা সময়ৰ আগলৈকে কিমান সময় ধৰি কাম চলিছিল বুজায়: had been + -ing।'],
      ['Future forms','Future-ৰ ৰূপ','Will often expresses a prediction or instant decision. Be going to expresses a plan or evidence-based prediction. Present continuous can express a fixed arrangement.','Will-এ প্ৰায়ে ভৱিষ্যদ্বাণী বা তৎক্ষণাৎ সিদ্ধান্ত বুজায়। Be going to-এ পৰিকল্পনা বা প্ৰমাণভিত্তিক অনুমান। Present continuous-এ নিৰ্ধাৰিত ব্যৱস্থা বুজাব পাৰে।']
    ],[
      ['She was cooking when I arrived.','মই আহোঁতে তাই ৰান্ধি আছিল।','Past continuous + simple past.'],
      ['The train had left before we reached the station.','আমি ষ্টেচন পোৱাৰ আগতেই ৰে’লখন গুচি গৈছিল।','Past perfect happened first.'],
      ['We are meeting the principal tomorrow.','আমি কাইলৈ অধ্যক্ষক লগ ধৰিম।','Present continuous for a fixed arrangement.']
    ],[
      ['Complete: “They ___ the museum yesterday.”',['visit','visited','have visit','are visiting'],1,'Yesterday marks a finished past time.','Yesterday-এ সম্পূৰ্ণ অতীত সময় বুজায়; visited লাগে।'],
      ['“I ___ dinner when the phone rang.”',['cook','was cooking','have cooked','will cook'],1,'The longer action was in progress when another event happened.','আন ঘটনা ঘটোঁতে চলি থকা কামৰ বাবে was cooking।'],
      ['Choose the correct past perfect form.',['She has left before I came.','She had left before I came.','She lefts before I came.','She have left before I came.'],1,'Had left happened before the later past event came.','Came-ৰ আগতে had left হৈছিল।'],
      ['Which sentence expresses a planned arrangement?',['I am meeting Anu at six.','I met Anu at six yesterday.','I have met Anu.','I meet Anu every week.'],0,'Present continuous can describe a fixed future arrangement.','Present continuous-এ নিৰ্ধাৰিত ভৱিষ্যৎ ব্যৱস্থা বুজাব পাৰে।']
    ]),
    make('subject-verb','Subject–verb agreement','Subject–Verb Agreement','intermediate','⇄','Make the verb agree with its subject in number and person, including tricky structures.','Subject-ৰ number আৰু person অনুসৰি verb মিলোৱা শিকক; জটিল গঠনো বুজক।',[
      ['Basic agreement','মৌলিক নিয়ম','A singular third-person subject usually takes -s/-es in the simple present: “The child plays.” A plural subject uses the base form: “The children play.”','Simple present-ত একবচন third-person subject-ৰ সৈতে সাধাৰণতে -s/-es লাগে: “The child plays.” বহুবচনত base form: “The children play.”'],
      ['Subjects joined by and/or','And/Or-ৰে যুক্ত subject','Two subjects joined by and usually take a plural verb. With or/nor, the verb generally agrees with the nearer subject.','And-ৰে যুক্ত দুটা subject-ৰ সৈতে সাধাৰণতে plural verb। Or/nor-ত verb-এ ওচৰৰ subject-ৰ সৈতে মিল খায়।'],
      ['Quantity and collective nouns','পৰিমাণ আৰু collective noun','Each, every, everybody and someone are grammatically singular. A team or family is often singular when acting as one unit.','Each, every, everybody আৰু someone ব্যাকৰণগতভাৱে একবচন। Team বা family-এ এটা গোট হিচাপে কাম কৰিলে প্ৰায়ে একবচন verb লয়।'],
      ['Ignore intervening phrases','মাজৰ phrase-ত বিভ্ৰান্ত নহ’ব','In “The box of pencils is heavy”, the subject is box, not pencils. Find the true subject before choosing the verb.','“The box of pencils is heavy” বাক্যত subject হৈছে box, pencils নহয়। Verb বাছোঁতে প্ৰকৃত subject চিনাক্ত কৰক।']
    ],[
      ['Each of the players is ready.','প্ৰতিজন খেলুৱৈ সাজু।','Each is singular.'],
      ['My brother and sister live nearby.','মোৰ ভাই আৰু ভনী ওচৰতে থাকে।','Two subjects joined by and take a plural verb.'],
      ['The bouquet of roses smells lovely.','গোলাপৰ থোপাটো সুন্দৰ গোন্ধায়।','Bouquet is the subject, not roses.']
    ],[
      ['Choose the correct verb: “The list of names ___ here.”',['are','is','were','have'],1,'The head subject is list, which is singular.','মূল subject list একবচন; সেয়ে is।'],
      ['“Everyone ___ a chance.”',['deserve','deserves','deserving','have deserve'],1,'Everyone is grammatically singular.','Everyone ব্যাকৰণগতভাৱে একবচন।'],
      ['Choose the correct sentence.',['Meera and Tara is friends.','Meera and Tara are friends.','Meera and Tara was friends.','Meera and Tara be friends.'],1,'Two subjects joined by and take are.','And-ৰে যুক্ত দুটা subject-ৰ সৈতে are ব্যৱহাৰ হয়।'],
      ['“Either the teacher or the students ___ responsible.”',['is','are','was','has'],1,'With or, the verb agrees with the nearer subject: students.','Or-ৰ ক্ষেত্ৰত ওচৰৰ subject students plural; সেয়ে are।']
    ]),
    make('modals','Modal verbs: possibility and purpose','Modal Verb — সম্ভাৱনা আৰু উদ্দেশ্য','intermediate','◈','Use can, could, may, might, must, should, will and would to express ability, permission, advice and certainty.','ক্ষমতা, অনুমতি, পৰামৰ্শ, বাধ্যবাধকতা আৰু সম্ভাৱনা বুজাবলৈ can, could, may, might, must, should, will আৰু would ব্যৱহাৰ কৰক।',[
      ['Ability and possibility','ক্ষমতা আৰু সম্ভাৱনা','Can describes present ability or possibility. Could can describe past ability or a polite request. May and might express possibility.','Can-এ বৰ্তমানৰ ক্ষমতা বা সম্ভাৱনা; could-এ অতীতৰ ক্ষমতা বা ভদ্ৰ অনুৰোধ; may/might-এ সম্ভাৱনা বুজায়।'],
      ['Permission and requests','অনুমতি আৰু অনুৰোধ','May I…? is formal permission. Can I…? is common in everyday speech. Could/Would you…? makes a request polite.','May I…? আনুষ্ঠানিক অনুমতি। Can I…? দৈনন্দিন কথাত সাধাৰণ। Could/Would you…? ভদ্ৰ অনুৰোধ।'],
      ['Advice and obligation','পৰামৰ্শ আৰু বাধ্যবাধকতা','Should gives advice. Must expresses strong necessity or obligation. Have to often expresses an external rule or requirement.','Should-এ পৰামৰ্শ; must-এ শক্তিশালী প্ৰয়োজন বা বাধ্যবাধকতা; have to-এ প্ৰায়ে বাহ্যিক নিয়ম/প্ৰয়োজন বুজায়।'],
      ['Modal grammar','Modal-ৰ গঠন','A modal is followed by the base form of a verb: “She can swim,” not “can swims.” Do not add -s to the modal.','Modal-ৰ পাছত verb-ৰ base form বহে: “She can swim”, “can swims” নহয়। Modal-ত -s যোগ নহয়।']
    ],[
      ['You should get enough sleep.','তোমাৰ পৰ্যাপ্ত টোপনি লোৱা উচিত।','Should gives advice.'],
      ['May I borrow your pen?','মই তোমাৰ কলমটো ধাৰ ল’ব পাৰোঁনে?','May asks formal permission.'],
      ['We must wear helmets.','আমি helmet পিন্ধিবই লাগিব।','Must expresses a strong rule.']
    ],[
      ['Which modal gives advice?',['must','should','might','can'],1,'Should is commonly used for advice.','পৰামৰ্শ দিবলৈ should ব্যৱহাৰ হয়।'],
      ['Choose the correct form.',['He can speaks French.','He can speak French.','He cans speak French.','He can to speak French.'],1,'A modal is followed by the base verb.','Modal-ৰ পাছত verb-ৰ base form বহে।'],
      ['Which is the most polite request?',['Give me the notes.','Could you share the notes, please?','You share notes.','Must share notes.'],1,'Could you…? is a polite request form.','Could you…? এটা ভদ্ৰ অনুৰোধৰ গঠন।'],
      ['“It might rain” expresses…',['certainty','past ability','possibility','obligation'],2,'Might expresses possibility.','Might-এ সম্ভাৱনা বুজায়।']
    ]),
    make('prepositions','Prepositions: relationships in space and time','Preposition — স্থান আৰু সময়ৰ সম্পৰ্ক','intermediate','⌖','Use prepositions of place, time, movement and common word partnerships.','স্থান, সময়, গতি আৰু প্ৰচলিত শব্দ-যোৰত preposition-ৰ সঠিক ব্যৱহাৰ শিকক।',[
      ['Place','স্থান','At marks a point; in marks an enclosed area or larger place; on marks a surface: at the gate, in Guwahati, on the table.','At-এ এটা স্থান/বিন্দু; in-এ ভিতৰ বা ডাঙৰ অঞ্চল; on-এ পৃষ্ঠ বুজায়: at the gate, in Guwahati, on the table।'],
      ['Time','সময়','At is used for clock times; on for days and dates; in for months, years and longer periods: at 6, on Monday, in July, in 2026.','ঘড়ীৰ সময়ত at; দিন/তাৰিখত on; মাহ/বছৰ/দীঘল সময়ত in: at 6, on Monday, in July, in 2026।'],
      ['Movement','গতি','To shows a destination; into shows movement from outside to inside; across means from one side to another; through means passing within.','To-এ গন্তব্য; into-এ বাহিৰৰ পৰা ভিতৰলৈ গতি; across-এ এফালৰ পৰা আনফাললৈ; through-এ ভিতৰেৰে পাৰ হোৱা বুজায়।'],
      ['Fixed combinations','নিৰ্দিষ্ট ব্যৱহাৰ','Learn common combinations: interested in, good at, depend on, afraid of, listen to, arrive at (a point) / in (a city or country).','প্ৰচলিত phrase মনত ৰাখক: interested in, good at, depend on, afraid of, listen to, arrive at (স্থান) / in (চহৰ/দেশ)।']
    ],[
      ['The keys are on the shelf.','চাবিবোৰ শ্বেল্ফখনৰ ওপৰত আছে।','On describes a surface.'],
      ['Our exam is on Friday in March.','আমাৰ পৰীক্ষা মাৰ্চ মাহৰ শুকুৰবাৰে।','On + day; in + month.'],
      ['She is interested in science.','তাই বিজ্ঞানত আগ্ৰহী।','Interested in is a fixed combination.']
    ],[
      ['Choose the correct preposition: “The meeting starts ___ 9 a.m.”',['in','on','at','by'],2,'At is used with clock times.','ঘড়ীৰ সময়ৰ সৈতে at ব্যৱহাৰ হয়।'],
      ['“My birthday is ___ 12 May.”',['at','on','in','into'],1,'On is used with specific dates.','নিৰ্দিষ্ট তাৰিখৰ সৈতে on ব্যৱহাৰ হয়।'],
      ['Choose the correct combination.',['good in mathematics','good at mathematics','good on mathematics','good for mathematics'],1,'The standard expression is good at.','প্ৰচলিত সঠিক phrase হৈছে good at।'],
      ['The boy jumped ___ the pool.',['into','at','on','between'],0,'Into shows movement from outside to inside.','Into-এ বাহিৰৰ পৰা ভিতৰলৈ গতি বুজায়।']
    ]),
    make('conjunctions','Conjunctions: connect ideas','Conjunction — সংযোগকাৰী শব্দ','intermediate','∞','Join words, phrases and clauses with coordinating, subordinating and correlative conjunctions.','Coordinating, subordinating আৰু correlative conjunction-ৰে শব্দ, phrase আৰু clause সংযোগ কৰক।',[
      ['Coordinating conjunctions','সমমান সংযোগ','For, and, nor, but, or, yet and so (FANBOYS) join elements of equal grammatical importance.','For, and, nor, but, or, yet আৰু so (FANBOYS)-এ সমান ব্যাকৰণগত গুৰুত্বৰ অংশ সংযোগ কৰে।'],
      ['Subordinating conjunctions','অধীন সংযোগ','Because, although, when, while, if, unless and since introduce a dependent clause and show a relationship such as reason, contrast or time.','Because, although, when, while, if, unless আৰু since-এ dependent clause আৰম্ভ কৰি কাৰণ, বিপৰীততা বা সময়ৰ সম্পৰ্ক দেখুৱায়।'],
      ['Correlative pairs','যুগ্ম conjunction','Use pairs together: either…or, neither…nor, both…and, not only…but also. Keep the joined structures parallel.','যুগ্ম ৰূপ একেলগে ব্যৱহাৰ কৰক: either…or, neither…nor, both…and, not only…but also। দুয়োফালৰ গঠন সমান্তৰাল ৰাখক।'],
      ['Punctuation','যতি-চিহ্ন','Use a comma before a coordinating conjunction when it joins two independent clauses: “I called, but nobody answered.”','দুটা independent clause সংযোগ কৰিলে coordinating conjunction-ৰ আগত comma ব্যৱহাৰ কৰক: “I called, but nobody answered.”']
    ],[
      ['I stayed home because it was raining.','বৰষুণ দি থকাৰ বাবে মই ঘৰত থাকিলোঁ।','Because introduces a reason.'],
      ['Both Riya and Kabir enjoy music.','ৰীয়া আৰু কবিৰ দুয়োজনে সংগীত ভাল পায়।','Both…and is a correlative pair.'],
      ['She is tired, yet she continues.','তাই ভাগৰি পৰিছে, তথাপি আগবাঢ়িছে।','Yet expresses contrast.']
    ],[
      ['Which conjunction shows contrast?',['because','although','therefore','and'],1,'Although introduces a contrast.','Although-এ বিপৰীততা বুজায়।'],
      ['Complete: “You can have ___ tea ___ coffee.”',['both / nor','either / or','neither / and','not / nor'],1,'Either…or presents a choice.','Either…or-এ দুটা বিকল্পৰ মাজৰ এটা বুজায়।'],
      ['Choose the correct sentence.',['I was hungry because I ate.','I was hungry, so I ate.','I was hungry although so I ate.','I was hungry and because ate.'],1,'So connects the reason/result relationship in this sentence.','So-এ ইয়াত ফলাফল সংযোগ কৰিছে।'],
      ['Which word introduces a time clause?',['unless','when','but','or'],1,'When can introduce a time clause.','When-এ সময়বাচক clause আৰম্ভ কৰিব পাৰে।']
    ]),
    make('phrases-clauses','Phrases and clauses','Phrase আৰু Clause','intermediate','⌘','Tell phrases from clauses and use independent and dependent clauses to make richer sentences.','Phrase আৰু clause-ৰ পাৰ্থক্য বুজি independent আৰু dependent clause-ৰে উন্নত বাক্য গঠন কৰক।',[
      ['Phrase','Phrase কাক বোলে?','A phrase is a group of related words that does not contain a subject–verb combination expressing a complete idea: “under the old bridge”.','Phrase হৈছে সম্পৰ্কিত শব্দসমষ্টি; ইয়াত সম্পূৰ্ণ ভাব প্ৰকাশ কৰা subject–verb গঠন নাথাকে: “under the old bridge”।'],
      ['Clause','Clause কাক বোলে?','A clause contains a subject and a verb: “the children laughed”. It may be independent or dependent.','Clause-ত subject আৰু verb থাকে: “the children laughed”। ই independent বা dependent হ’ব পাৰে।'],
      ['Independent clause','স্বাধীন clause','An independent clause expresses a complete thought and can stand alone: “The rain stopped.”','Independent clause-এ সম্পূৰ্ণ ভাব প্ৰকাশ কৰে আৰু অকলে বাক্য হ’ব পাৰে: “The rain stopped.”'],
      ['Dependent clause','অধীন clause','A dependent clause cannot stand alone: “because the rain stopped”. Attach it to an independent clause: “We went outside because the rain stopped.”','Dependent clause অকলে সম্পূৰ্ণ বাক্য নহয়: “because the rain stopped”। ইয়াক independent clause-ৰ সৈতে যুক্ত কৰক।']
    ],[
      ['The girl with curly hair is my friend.','কোঁকড়া চুলিৰ ছোৱালীজনী মোৰ বান্ধৱী।','with curly hair is a prepositional phrase.'],
      ['When the bell rang, the class began.','ঘণ্টা বাজোঁতেই শ্ৰেণী আৰম্ভ হ’ল।','When the bell rang is dependent.'],
      ['The sun set, and the stars appeared.','সূৰ্য অস্ত গ’ল আৰু তৰাবোৰ ওলাল।','Two independent clauses are joined.']
    ],[
      ['Which is a phrase?',['the baby cried','because I was late','under the tall tree','she is reading'],2,'Under the tall tree has no subject–verb combination.','Under the tall tree-ত subject–verb গঠন নাই।'],
      ['Which clause can stand alone?',['although it was cold','when the bus arrived','the children laughed','because she smiled'],2,'The children laughed expresses a complete thought.','The children laughed-এ সম্পূৰ্ণ ভাব প্ৰকাশ কৰে।'],
      ['A dependent clause…',['always stands alone','cannot express a complete thought by itself','has no verb ever','is always one word'],1,'A dependent clause needs a main clause to complete the thought.','Dependent clause-ৰ ভাব সম্পূৰ্ণ কৰিবলৈ main clause লাগে।'],
      ['Which sentence is correctly punctuated?',['Because I was tired. I slept early.','I slept early because I was tired.','I slept early, because. I was tired.','Because I was tired,'],1,'The dependent clause is attached to a main clause.','Dependent clause-টো main clause-ৰ সৈতে যুক্ত হৈছে।']
    ]),
    make('voice','Active and passive voice','Active আৰু Passive Voice','advanced','⇆','Change the focus of a sentence by using active or passive voice without changing its basic meaning.','বাক্যৰ মূল অৰ্থ নসলনি কৰি active বা passive voice ব্যৱহাৰেৰে গুৰুত্বৰ স্থান সলনি কৰক।',[
      ['Active voice','Active Voice','In active voice, the subject performs the action: “The chef prepared the meal.”','Active voice-ত subject-এ কাম কৰে: “The chef prepared the meal.”'],
      ['Passive voice','Passive Voice','In passive voice, the receiver becomes the subject: object + suitable be form + past participle. “The meal was prepared (by the chef).”','Passive voice-ত কাম গ্ৰহণ কৰা বস্তু subject হয়: object + উপযুক্ত be form + past participle।'],
      ['Tense and agreement','Tense আৰু agreement','Keep the tense by changing be: is cleaned (present), was cleaned (past), will be cleaned (future), has been cleaned (present perfect).','Tense বজাই ৰাখিবলৈ be সলনি কৰক: is cleaned (present), was cleaned (past), will be cleaned (future), has been cleaned (present perfect)।'],
      ['When to use passive','Passive কেতিয়া ব্যৱহাৰ কৰিব?','Use passive when the action or receiver matters more than the doer, or when the doer is unknown or unimportant. Do not force passive where active is clearer.','কৰোঁতাতকৈ কাম বা গ্ৰহণকাৰী গুৰুত্বপূৰ্ণ হ’লে, অথবা কৰোঁতা অজ্ঞাত/অপ্ৰয়োজনীয় হ’লে passive ব্যৱহাৰ কৰক। স্পষ্ট active বাক্য জোৰকৈ passive নকৰিব।']
    ],[
      ['Active: The team won the match.','দলটোৱে খেলখন জিকিলে।','The team performs the action.'],
      ['Passive: The match was won by the team.','খেলখন দলটোৱে জিকা হৈছিল।','The match becomes the subject.'],
      ['The road is being repaired.','ৰাস্তাটো মেৰামতি কৰি থকা হৈছে।','Present continuous passive.']
    ],[
      ['Choose the passive form: “They clean the room.”',['The room cleaned them.','The room is cleaned by them.','The room was clean by them.','The room has cleaning.'],1,'Simple present passive = am/is/are + past participle.','Simple present passive = am/is/are + past participle।'],
      ['Change to passive: “The chef cooked the food.”',['The food is cooked by the chef.','The food was cooked by the chef.','The food has cook by the chef.','The chef was cooked by the food.'],1,'The active verb is simple past, so use was cooked.','Active verb simple past; সেয়ে was cooked।'],
      ['In passive voice, the subject usually…',['performs the action','receives the action','is always a person','is removed'],1,'The passive subject receives the action.','Passive subject-এ কামটো গ্ৰহণ কৰে।'],
      ['Which sentence is passive?',['The dog chased the ball.','Mina wrote a letter.','The window was broken.','The children are laughing.'],2,'Was broken is a passive construction.','Was broken passive গঠন।']
    ]),
    make('reported-speech','Direct and reported speech','Direct আৰু Reported Speech','advanced','❞','Report statements, questions and commands while adjusting pronouns, tense and time expressions.','উক্তি, প্ৰশ্ন আৰু নিৰ্দেশ report কৰোঁতে pronoun, tense আৰু সময়বাচক শব্দ সঠিকভাৱে সলনি কৰক।',[
      ['Direct and reported','প্ৰত্যক্ষ আৰু পৰোক্ষ উক্তি','Direct speech quotes exact words: He said, “I am tired.” Reported speech gives the meaning: He said that he was tired.','Direct speech-ত হুবহু কথা উদ্ধৃত হয়। Reported speech-ত অৰ্থ জনোৱা হয়, quotation mark নাথাকে।'],
      ['Tense backshift','Tense সলনি','When the reporting verb is in the past, the tense often moves one step back: am/is → was; are → were; will → would; present perfect → past perfect.','Reporting verb অতীতত হ’লে tense প্ৰায়ে এধাপ অতীতলৈ যায়: am/is → was; are → were; will → would; present perfect → past perfect।'],
      ['Pronouns and time','Pronoun আৰু সময়','Change pronouns and words such as now → then, today → that day, tomorrow → the next day and here → there according to context.','প্ৰসংগ অনুসৰি pronoun আৰু now → then, today → that day, tomorrow → the next day, here → there আদি সলনি কৰক।'],
      ['Questions and commands','প্ৰশ্ন আৰু নিৰ্দেশ','Reported yes/no questions use if or whether and statement word order. Wh-questions keep the question word. Commands often use told/asked + object + to-infinitive.','Yes/no প্ৰশ্নত if/whether আৰু statement word order ব্যৱহাৰ হয়। Wh-question-ত প্ৰশ্নবাচক শব্দ থাকে। নিৰ্দেশত told/asked + object + to-infinitive ব্যৱহাৰ হয়।']
    ],[
      ['Direct: “I am busy,” she said.','তাই ক’লে, “মই ব্যস্ত।”','Reported: She said that she was busy.'],
      ['Direct: “Where do you live?” he asked.','তেওঁ সুধিলে, “তুমি ক’ত থাকা?”','Reported: He asked where I lived.'],
      ['Direct: “Please sit down,” the teacher said.','শিক্ষকে ক’লে, “অনুগ্ৰহ কৰি বহা।”','Reported: The teacher asked us to sit down.']
    ],[
      ['Choose the correct report: He said, “I am happy.”',['He said he is happy.','He said that he was happy.','He says that I was happy.','He said that he happy.'],1,'Past reporting verb commonly causes am → was.','Past reporting verb-ৰ বাবে am → was হয়।'],
      ['She asked, “Do you like tea?”',['She asked that I liked tea.','She asked if I liked tea.','She asked do I like tea.','She asked if did I liked tea.'],1,'Yes/no reported questions use if/whether + statement order.','Yes/no reported question-ত if/whether + statement order হয়।'],
      ['“I will call you tomorrow,” he said.',['He said he will call me tomorrow.','He said he would call me the next day.','He said I would call him the next day.','He said he called me tomorrow.'],1,'Will becomes would; tomorrow becomes the next day.','Will → would; tomorrow → the next day।'],
      ['Report the command: “Open your books,” the teacher said.',['The teacher said open books.','The teacher told us to open our books.','The teacher asked that we opened books.','The teacher told to open us books.'],1,'Commands use told + object + to-infinitive.','Command-ত told + object + to-infinitive ব্যৱহাৰ হয়।']
    ]),
    make('punctuation','Punctuation and capitalisation','Punctuation আৰু Capitalisation','foundation','¶','Make writing easier to read with accurate capital letters, commas, apostrophes and end punctuation.','শুদ্ধ capital letter, comma, apostrophe আৰু বাক্য-শেষৰ চিহ্নেৰে লিখনি সহজপাঠ্য কৰক।',[
      ['Capital letters','ডাঙৰ আখৰ','Capitalise the first word of a sentence, names of people and places, days, months, languages and the pronoun I.','বাক্যৰ প্ৰথম শব্দ, ব্যক্তি/ঠাইৰ নাম, বাৰ, মাহ, ভাষা আৰু I সৰ্বনাম ডাঙৰ আখৰে লিখক।'],
      ['End punctuation','বাক্যৰ শেষৰ চিহ্ন','Use a full stop for a statement, a question mark for a direct question and an exclamation mark for a strong feeling or forceful exclamation.','Statement-ত full stop; direct question-ত question mark; তীব্ৰ অনুভূতিত exclamation mark ব্যৱহাৰ কৰক।'],
      ['Commas','Comma-ৰ ব্যৱহাৰ','Use commas in lists, after introductory words or clauses when helpful, and around non-essential information. Avoid joining two complete sentences with only a comma.','তালিকা, আৰম্ভণিৰ phrase/clause আৰু অতিৰিক্ত তথ্য পৃথক কৰিবলৈ comma ব্যৱহাৰ কৰক। কেৱল comma-ৰে দুটা সম্পূৰ্ণ বাক্য জোৰা নলগাব।'],
      ['Apostrophes and quotation marks','Apostrophe আৰু উদ্ধৃতি চিহ্ন','Apostrophes show possession (the teacher’s desk) or contractions (don’t). Quotation marks surround someone’s exact words.','Apostrophe-এ অধিকাৰ (the teacher’s desk) বা সংক্ষিপ্ত ৰূপ (don’t) বুজায়। Quotation mark-এ হুবহু উক্তি আগুৰি ৰাখে।']
    ],[
      ['My sister lives in Assam.','মোৰ ভনী অসমত থাকে।','Assam is a proper name and takes a capital.'],
      ['We bought apples, oranges and bananas.','আমি আপেল, কমলা আৰু কল কিনিলোঁ।','Commas separate items in a list.'],
      ['Ravi said, “I will be there soon.”','ৰবিয়ে ক’লে, “মই সোনকালে তাত থাকিম।”','Quotation marks show exact words.']
    ],[
      ['Which sentence is correctly capitalised?',['i study english.','I study English.','I study english.','i Study English.'],1,'I and English are capitalised.','I আৰু English ডাঙৰ আখৰে আৰম্ভ হয়।'],
      ['Choose the correct punctuation: “What time is it___”',['.','!','?',','],2,'A direct question ends with a question mark.','Direct question-ৰ শেষত question mark।'],
      ['Which form shows possession?',['the boys room','the boy’s room','the boys’s room','the boy room’s'],1,'A singular noun takes apostrophe + s.','একবচন noun-ত apostrophe + s লাগে।'],
      ['Which is a comma splice?',['I ran, and I won.','I ran; I won.','I ran, I won.','Because I ran, I won.'],2,'Two independent clauses should not be joined by only a comma.','দুটা independent clause কেৱল comma-ৰে জোৰা নলগাব।']
    ]),
    make('conditionals','Conditionals: if and possibility','Conditional — If বাক্য','advanced','⤷','Use zero, first, second and third conditionals to express facts, real possibilities and unreal situations.','সত্য, বাস্তৱ সম্ভাৱনা আৰু কল্পিত পৰিস্থিতি বুজাবলৈ zero, first, second আৰু third conditional শিকক।',[
      ['Zero conditional','Zero Conditional','If + present simple, present simple. Use for general truths and routines: “If you heat ice, it melts.”','If + present simple, present simple। সাধাৰণ সত্য বা নিয়ম বুজায়: “If you heat ice, it melts.”'],
      ['First conditional','First Conditional','If + present simple, will + base verb. Use for a real future possibility: “If it rains, we will stay inside.”','If + present simple, will + base verb। ভৱিষ্যতৰ বাস্তৱ সম্ভাৱনা: “If it rains, we will stay inside.”'],
      ['Second conditional','Second Conditional','If + past simple, would + base verb. Use for an unreal or unlikely present/future situation: “If I had wings, I would fly.”','If + past simple, would + base verb। বৰ্তমান/ভৱিষ্যতৰ কল্পিত বা কম সম্ভাৱনীয় অৱস্থা বুজায়।'],
      ['Third conditional','Third Conditional','If + past perfect, would have + past participle. Use for an unreal past and its imagined result: “If I had left earlier, I would have caught the bus.”','If + past perfect, would have + past participle। অতীতৰ নঘটা ঘটনা আৰু তাৰ কল্পিত ফলাফল বুজায়।']
    ],[
      ['If you mix red and blue, you get purple.','ৰঙা আৰু নীলা মিহলালে বেঙুনীয়া ৰং পোৱা যায়।','Zero conditional: a general fact.'],
      ['If we hurry, we will catch the bus.','আমি খৰধৰ কৰিলে বাছখন ধৰিব পাৰিম।','First conditional: a real future possibility.'],
      ['If I had studied, I would have passed.','মই পঢ়া হ’লে উত্তীৰ্ণ হ’লোঁহেঁতেন।','Third conditional: an imagined past result.']
    ],[
      ['Which form expresses a general truth?',['First conditional','Second conditional','Zero conditional','Third conditional'],2,'Zero conditional uses present simple in both clauses.','Zero conditional-ত দুয়োটা clause-ত present simple হয়।'],
      ['Complete: “If it rains, we ___ at home.”',['stayed','would stay yesterday','will stay','have stayed yesterday'],2,'First conditional: if + present, will + base verb.','First conditional: if + present, will + base verb।'],
      ['Choose the second conditional.',['If I see him, I will tell him.','If I were rich, I would travel.','If you heat ice, it melts.','If I had known, I would have called.'],1,'Past simple + would + base verb expresses an unreal present/future.','Past simple + would + base verb-এ কল্পিত বৰ্তমান/ভৱিষ্যৎ বুজায়।'],
      ['Complete: “If she had left earlier, she ___ the train.”',['will catch','would catch','would have caught','catches'],2,'Third conditional uses would have + past participle.','Third conditional-ত would have + past participle লাগে।']
    ]),
    make('common-errors','Common errors and clear writing','সাধাৰণ ভুল আৰু স্পষ্ট লিখনি','advanced','✎','Avoid common learner errors and make sentences concise, consistent and natural.','ইংৰাজী শিকোঁতে হোৱা সাধাৰণ ভুল এৰাই সংক্ষিপ্ত, সামঞ্জস্যপূৰ্ণ আৰু স্বাভাৱিক বাক্য লিখক।',[
      ['Common word confusions','একেধৰণৰ শব্দৰ বিভ্ৰান্তি','Your = belonging to you; you’re = you are. Their = belonging to them; there = place; they’re = they are. Its = belonging to it; it’s = it is.','Your = তোমাৰ; you’re = you are। Their = তেওঁলোকৰ; there = ঠাই; they’re = they are। Its = ইয়াৰ; it’s = it is।'],
      ['Countable and uncountable','গণনাযোগ্য আৰু অগণনীয়','Use many/fewer with countable nouns and much/less with uncountable nouns: many books, fewer chairs, much water, less sugar.','Countable noun-ৰ সৈতে many/fewer আৰু uncountable noun-ৰ সৈতে much/less: many books, fewer chairs, much water, less sugar।'],
      ['Natural expressions','স্বাভাৱিক phrase','Say “discuss the issue” (not discuss about), “married to” (not married with), “listen to” and “explain something to someone”.','“discuss the issue” (discuss about নহয়), “married to”, “listen to” আৰু “explain something to someone” ব্যৱহাৰ কৰক।'],
      ['Clarity and consistency','স্পষ্টতা আৰু সামঞ্জস্য','Avoid unnecessary repetition, keep verb tense consistent, use parallel forms in lists, and make sure each pronoun clearly refers to a noun.','অপ্ৰয়োজনীয় পুনৰাবৃত্তি এৰাওক, tense একে ধৰণে ৰাখক, তালিকাত parallel form ব্যৱহাৰ কৰক আৰু pronoun-ৰ স্পষ্ট antecedent ৰাখক।']
    ],[
      ['You’re going to enjoy the lesson.','তুমি পাঠটো উপভোগ কৰিবা।','You’re = you are.'],
      ['There are fewer chairs but less space.','তাত চকী কম, কিন্তু ঠাই কম পৰিমাণৰ।','Fewer + countable; less + uncountable.'],
      ['She enjoys reading, swimming and cycling.','তাই পঢ়া, সাঁতোৰা আৰু চাইকেল চলোৱা ভাল পায়।','Parallel -ing forms.']
    ],[
      ['Choose the correct sentence.',['Your welcome.','You’re welcome.','Youre welcome.','You are welcome?'],1,'You’re is the contraction of you are.','You’re হৈছে you are-ৰ সংক্ষিপ্ত ৰূপ।'],
      ['Choose the correct phrase.',['discuss about the plan','discuss the plan','discuss on the plan','discuss to the plan'],1,'Discuss is transitive here; it does not need about.','Discuss-ৰ পাছত ইয়াত about নালাগে।'],
      ['Complete: “There are ___ people today.”',['less','much','fewer','little'],2,'People is countable plural, so fewer is appropriate.','People গণনাযোগ্য বহুবচন; সেয়ে fewer।'],
      ['Which list is parallel?',['to read, swimming, and cycle','reading, swimming, and cycling','read, swimming, and cycling','reading, to swim, and cycle'],1,'All three items use the -ing form.','তিনিওটা অংশত -ing ৰূপ ব্যৱহাৰ হৈছে।']
    ])
  ];

  const phrases = [
    {en:'The more you practise, the more confident you become.',as:'যিমান বেছি অনুশীলন কৰিবা, সিমানেই আত্মবিশ্বাসী হ’বা।'},
    {en:'Could you please speak a little more slowly?',as:'অনুগ্ৰহ কৰি অলপ লাহে লাহে ক’ব পাৰিবনে?'},
    {en:'I would like to improve my English every day.',as:'মই প্ৰতিদিনে মোৰ ইংৰাজী উন্নত কৰিব বিচাৰোঁ।'},
    {en:'Learning from mistakes is part of progress.',as:'ভুলৰ পৰা শিকাটো উন্নতিৰ এটা অংশ।'},
    {en:'Would you mind explaining that one more time?',as:'আপুনি সেইটো আৰু এবাৰ বুজাই দিবনে?'},
    {en:'I am getting better because I keep practising.',as:'মই নিয়মীয়াকৈ অনুশীলন কৰি আছোঁ বাবে উন্নতি কৰি আছোঁ।'}
  ];

  const games = {
    rescue: [
      {q:'She go to school every day.',opts:['She goes to school every day.','She going to school every day.','She gone to school every day.'],a:0,why:'Use goes with a third-person singular subject in the simple present.'},
      {q:'I have saw that movie.',opts:['I have see that movie.','I have seen that movie.','I has seen that movie.'],a:1,why:'Have is followed by the past participle: seen.'},
      {q:'The books is on the table.',opts:['The books are on the table.','The books am on the table.','The books be on the table.'],a:0,why:'The plural subject books takes are.'},
      {q:'He is good in mathematics.',opts:['He is good on mathematics.','He is good at mathematics.','He is good for mathematics.'],a:1,why:'The standard expression is good at.'},
      {q:'If I will see her, I will tell her.',opts:['If I see her, I will tell her.','If I saw her, I will told her.','If I sees her, I tell her.'],a:0,why:'In the first conditional, use present simple after if.'}
    ],
    detective: [
      {word:'carefully',opts:['Noun','Adverb','Adjective','Preposition'],a:1,why:'Carefully describes how an action is performed.'},
      {word:'honesty',opts:['Verb','Conjunction','Abstract noun','Adverb'],a:2,why:'Honesty names a quality or idea, so it is an abstract noun.'},
      {word:'although',opts:['Conjunction','Pronoun','Adjective','Noun'],a:0,why:'Although connects a dependent clause and expresses contrast.'},
      {word:'beneath',opts:['Adverb','Preposition','Verb','Interjection'],a:1,why:'Beneath shows a spatial relationship.'},
      {word:'beautiful',opts:['Adjective','Noun','Verb','Conjunction'],a:0,why:'Beautiful describes a noun.'}
    ],
    builder: [
      {words:['every','reads','morning','she','the newspaper'],answer:'She reads the newspaper every morning.'},
      {words:['is','a','Guwahati','city','beautiful'],answer:'Guwahati is a beautiful city.'},
      {words:['because','stayed','it','we','rained','home'],answer:'We stayed home because it rained.'},
      {words:['has','for','two hours','been','he','studying'],answer:'He has been studying for two hours.'}
    ]
  };

  const badges = [
    {id:'first-step',icon:'🌱',name:'First Step',asName:'প্ৰথম পদক্ষেপ',desc:'Complete your first lesson.',asDesc:'প্ৰথম পাঠ সম্পূৰ্ণ কৰক।',test:p=>p.completed.length>=1},
    {id:'curious-mind',icon:'🧠',name:'Curious Mind',asName:'জিজ্ঞাসু মন',desc:'Complete 5 lessons.',asDesc:'৫টা পাঠ সম্পূৰ্ণ কৰক।',test:p=>p.completed.length>=5},
    {id:'grammar-guide',icon:'📘',name:'Grammar Guide',asName:'ব্যাকৰণৰ বন্ধু',desc:'Complete 10 lessons.',asDesc:'১০টা পাঠ সম্পূৰ্ণ কৰক।',test:p=>p.completed.length>=10},
    {id:'quest-master',icon:'🏆',name:'Quest Master',asName:'Quest Master',desc:'Complete all 20 lessons.',asDesc:'২০টা পাঠ সম্পূৰ্ণ কৰক।',test:p=>p.completed.length>=20},
    {id:'xp-starter',icon:'✨',name:'XP Starter',asName:'XP Starter',desc:'Earn 100 XP.',asDesc:'১০০ XP অৰ্জন কৰক।',test:p=>p.xp>=100},
    {id:'xp-pro',icon:'💎',name:'XP Pro',asName:'XP Pro',desc:'Earn 500 XP.',asDesc:'৫০০ XP অৰ্জন কৰক।',test:p=>p.xp>=500},
    {id:'three-day',icon:'🔥',name:'On a Roll',asName:'ধাৰাবাহিকতা',desc:'Build a 3-day streak.',asDesc:'৩ দিনৰ streak গঢ়ক।',test:p=>p.streak>=3},
    {id:'week-warrior',icon:'🌟',name:'Week Warrior',asName:'সপ্তাহৰ বিজয়ী',desc:'Build a 7-day streak.',asDesc:'৭ দিনৰ streak গঢ়ক।',test:p=>p.streak>=7},
    {id:'quiz-ace',icon:'🎯',name:'Quiz Ace',asName:'Quiz Ace',desc:'Answer 25 questions correctly.',asDesc:'২৫টা প্ৰশ্নৰ উত্তৰ শুদ্ধকৈ দিয়ক।',test:p=>p.correct>=25},
    {id:'perfect-round',icon:'💯',name:'Perfect Round',asName:'নিখুঁত উত্তৰ',desc:'Get 5 questions right in a row.',asDesc:'একে ধাৰে ৫টা শুদ্ধ উত্তৰ দিয়ক।',test:p=>p.bestRun>=5}
  ];


  // Extra step-by-step study guidance and worked practice examples for every topic.
  const studyTips = {"sentence-basics":"Check that the sentence expresses a complete thought. Find the subject and finite verb before adding details.","parts-of-speech":"Classify each word by the job it performs in this sentence; the same word can belong to different classes in different contexts.","nouns":"Check whether the noun is countable, singular or plural, and whether it names a general or specific thing.","pronouns":"Make sure every pronoun has a clear noun reference and that its subject or object form is correct.","articles":"Choose a/an by sound, the for a specific identifiable noun, and no article for many general plural or uncountable nouns.","adjectives":"Use adjectives to describe nouns; compare two with a comparative and a whole group with a superlative.","adverbs":"Ask whether the word describes a verb, adjective or another adverb. Check its position in the sentence.","verbs":"Identify the main verb and any helping verb. Check the tense and the correct base, past or participle form.","present-tenses":"Choose the tense by asking whether the action is a habit, happening now, connected to the present, or continuing over time.","past-future-tenses":"Use past forms to show completed events, background actions and earlier past events; choose future forms by intention and certainty.","subject-verb":"Find the true subject, ignore phrases between subject and verb, and match singular or plural forms.","modals":"A modal is followed by the base verb. Select the modal that best expresses ability, advice, permission, obligation or possibility.","prepositions":"Learn common preposition combinations as complete phrases. For time, remember at (clock time), on (day/date), in (month/year/period).","conjunctions":"Identify the relationship between ideas—addition, contrast, choice, reason or result—before choosing a conjunction.","phrases-clauses":"Look for a subject and finite verb to identify a clause. Decide whether that clause can stand alone.","voice":"In passive voice, use the correct form of be plus the past participle; keep the original tense and meaning.","reported-speech":"When reporting, check pronouns, tense, time words and question word order from the reporter's point of view.","punctuation":"Read aloud, pause where the meaning requires it, and check sentence endings, commas, apostrophes and capital letters.","conditionals":"Identify whether the condition is a general truth, real future possibility, imagined present/future, or unreal past.","common-errors":"Proofread in stages: sentence completeness, agreement, tense, word choice, articles, prepositions, spelling and punctuation."};
  const studyTipsAs = {"sentence-basics":"বাক্যটোৱে সম্পূৰ্ণ অৰ্থ প্ৰকাশ কৰিছেনে চাওক। প্ৰথমে subject আৰু finite verb চিনাক্ত কৰক।","parts-of-speech":"শব্দটোৱে বাক্যত কি কাম কৰিছে তাৰ ওপৰত শ্ৰেণী নিৰ্ভৰ কৰে; একেটা শব্দ বেলেগ বাক্যত বেলেগ শ্ৰেণী হ’ব পাৰে।","nouns":"Noun-টো countable নে uncountable, singular নে plural, সাধাৰণ নে নিৰ্দিষ্ট—পৰীক্ষা কৰক।","pronouns":"প্ৰতিটো pronoun-এ কোন noun-ক বুজাইছে স্পষ্ট হওক আৰু subject/object ৰূপ শুদ্ধ হওক।","articles":"A/an sound অনুসৰি, নিৰ্দিষ্ট noun-ৰ বাবে the আৰু সাধাৰণ plural/uncountable noun-ৰ আগত বহু সময়ত article নালাগে।","adjectives":"Noun বৰ্ণনা কৰিবলৈ adjective ব্যৱহাৰ কৰক; দুটাৰ তুলনাত comparative আৰু গোটৰ ভিতৰত superlative ব্যৱহাৰ কৰক।","adverbs":"শব্দটোৱে verb, adjective নে আন adverb বৰ্ণনা কৰিছে চিনাক্ত কৰক আৰু তাৰ স্থান পৰীক্ষা কৰক।","verbs":"Main আৰু helping verb চিনাক্ত কৰি tense আৰু verb-ৰ সঠিক ৰূপ বাছক।","present-tenses":"কামটো অভ্যাস, এতিয়া চলি থকা, বৰ্তমানৰ সৈতে জড়িত নে সময়জুৰি চলি থকা—সেই অনুসৰি tense বাছক।","past-future-tenses":"অতীতৰ সম্পূৰ্ণ কাম, চলি থকা পটভূমি আৰু আগতে হোৱা কাম পৃথক কৰক; ভৱিষ্যতৰ অৰ্থ অনুসৰি ৰূপ বাছক।","subject-verb":"প্ৰকৃত subject বিচাৰি মাজৰ phrase উপেক্ষা কৰি singular/plural অনুসৰি verb মিলাওক।","modals":"Modal-ৰ পাছত base verb বহে। সামৰ্থ্য, পৰামৰ্শ, অনুমতি, বাধ্যবাধকতা বা সম্ভাৱনা অনুসৰি modal বাছক।","prepositions":"Preposition-যুক্ত phrase একেলগে শিকক। সময়ৰ বাবে at (ঘড়ীৰ সময়), on (দিন/তাৰিখ), in (মাহ/বছৰ) মনত ৰাখক।","conjunctions":"Conjunction বাছনিৰ আগতে ভাব দুটাৰ সম্পৰ্ক—যোগ, বিপৰীত, বিকল্প, কাৰণ বা ফলাফল—চিনাক্ত কৰক।","phrases-clauses":"Clause চিনিবলৈ subject আৰু finite verb বিচাৰক; clause-টো অকলে সম্পূৰ্ণ হয় নে নহয় চাওক।","voice":"Passive voice-ত be-ৰ সঠিক ৰূপ আৰু past participle ব্যৱহাৰ কৰি মূল tense আৰু অৰ্থ বজাই ৰাখক।","reported-speech":"Reported speech-ত reporter-ৰ দৃষ্টিকোণ অনুসৰি pronoun, tense, সময়বাচক শব্দ আৰু question word order পৰীক্ষা কৰক।","punctuation":"উচ্চাৰণ কৰি পঢ়ক আৰু বাক্যৰ শেষ, comma, apostrophe আৰু capital letter পৰীক্ষা কৰক।","conditionals":"চৰ্তটো সাধাৰণ সত্য, বাস্তৱ ভৱিষ্যৎ সম্ভাৱনা, কল্পিত বৰ্তমান/ভৱিষ্যৎ নে অবাস্তৱ অতীত—চিনাক্ত কৰক।","common-errors":"ধাপে ধাপে proofreading কৰক: বাক্যৰ সম্পূৰ্ণতা, agreement, tense, শব্দ, article, preposition, spelling আৰু punctuation।"};
  lessons.forEach(lesson => {
    lesson.studyTip = studyTips[lesson.id] || '';
    lesson.studyTipAs = studyTipsAs[lesson.id] || '';
    lesson.extraExamples = lesson.quiz.map(q => [q[0], 'Answer: ' + q[1][q[2]], q[3]]);
  });
  return {lessons,phrases,games,badges};
})();
