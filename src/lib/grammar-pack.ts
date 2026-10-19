import type {Lesson, Level, Exercise} from './content';

type Unit={level:Level;id:string;title:string;rule:string;questions:string[][]};
/** Manually authored grammar syllabi: 8 concepts per CEFR level. */
const units:Unit[]=[
  {
    "level": "A1",
    "id": "grammarpack-a1-01",
    "title": "Личные местоимения",
    "rule": "I — я, you — ты/вы, he — он, she — она, we — мы, they — они.",
    "questions": [
      [
        "_____ am a student.",
        "I",
        "He",
        "They"
      ],
      [
        "_____ is my sister.",
        "She",
        "We",
        "You"
      ],
      [
        "_____ are friends.",
        "We",
        "He",
        "It"
      ],
      [
        "_____ is our cat.",
        "It",
        "I",
        "They"
      ]
    ]
  },
  {
    "level": "A1",
    "id": "grammarpack-a1-02",
    "title": "To be в утверждениях",
    "rule": "С I используем am, с he/she/it — is, с we/you/they — are.",
    "questions": [
      [
        "I _____ happy.",
        "am",
        "is",
        "are"
      ],
      [
        "The cat _____ hungry.",
        "is",
        "am",
        "are"
      ],
      [
        "You _____ welcome.",
        "are",
        "am",
        "is"
      ],
      [
        "We _____ ready.",
        "are",
        "is",
        "am"
      ]
    ]
  },
  {
    "level": "A1",
    "id": "grammarpack-a1-03",
    "title": "Отрицание с to be",
    "rule": "Отрицание образуется при помощи not: am not, is not/isn't, are not/aren't.",
    "questions": [
      [
        "He _____ at school today.",
        "isn't",
        "aren't",
        "don't"
      ],
      [
        "They _____ tired.",
        "aren't",
        "isn't",
        "doesn't"
      ],
      [
        "I am _____ late.",
        "not",
        "no",
        "never to"
      ],
      [
        "She is _____ a teacher.",
        "not",
        "don't",
        "doesn't"
      ]
    ]
  },
  {
    "level": "A1",
    "id": "grammarpack-a1-04",
    "title": "Притяжательные прилагательные",
    "rule": "My — мой, your — твой, his — его, her — её, our — наш, their — их.",
    "questions": [
      [
        "This is _____ book. I bought it.",
        "my",
        "his",
        "their"
      ],
      [
        "Anna loves _____ dog.",
        "her",
        "our",
        "his"
      ],
      [
        "We clean _____ room.",
        "our",
        "your",
        "his"
      ],
      [
        "They visit _____ parents.",
        "their",
        "my",
        "her"
      ]
    ]
  },
  {
    "level": "A1",
    "id": "grammarpack-a1-05",
    "title": "Единственное и множественное число",
    "rule": "Часто добавляем -s: book → books. После two требуется множественное число.",
    "questions": [
      [
        "I have two _____.",
        "cats",
        "cat",
        "cat's"
      ],
      [
        "Three _____ are on the table.",
        "books",
        "book",
        "bookes"
      ],
      [
        "This _____ is red.",
        "apple",
        "apples",
        "apple's"
      ],
      [
        "There are four _____ here.",
        "chairs",
        "chair",
        "chair's"
      ]
    ]
  },
  {
    "level": "A1",
    "id": "grammarpack-a1-06",
    "title": "Указательные слова",
    "rule": "This — этот рядом; that — тот вдали; these — эти рядом; those — те вдали.",
    "questions": [
      [
        "_____ is my pen here.",
        "This",
        "These",
        "Those"
      ],
      [
        "_____ are my shoes here.",
        "These",
        "This",
        "That"
      ],
      [
        "_____ is a mountain over there.",
        "That",
        "These",
        "This"
      ],
      [
        "_____ are our houses over there.",
        "Those",
        "That",
        "This"
      ]
    ]
  },
  {
    "level": "A1",
    "id": "grammarpack-a1-07",
    "title": "Предлоги места",
    "rule": "In — внутри, on — на поверхности, under — под, between — между.",
    "questions": [
      [
        "The keys are _____ the bag.",
        "in",
        "on",
        "between"
      ],
      [
        "The cup is _____ the table.",
        "on",
        "in",
        "between"
      ],
      [
        "The cat is _____ the bed.",
        "under",
        "between",
        "in"
      ],
      [
        "The shop is _____ the bank and the cafe.",
        "between",
        "under",
        "on"
      ]
    ]
  },
  {
    "level": "A1",
    "id": "grammarpack-a1-08",
    "title": "Present Simple: отрицание",
    "rule": "С I/you/we/they: do not/don't. С he/she/it: does not/doesn't. После does not глагол в начальной форме.",
    "questions": [
      [
        "I _____ like cold tea.",
        "don't",
        "doesn't",
        "am not"
      ],
      [
        "She _____ work here.",
        "doesn't",
        "don't",
        "isn't"
      ],
      [
        "They _____ play tennis.",
        "don't",
        "doesn't",
        "aren't"
      ],
      [
        "He doesn't _____ meat.",
        "eat",
        "eats",
        "eating"
      ]
    ]
  },
  {
    "level": "A2",
    "id": "grammarpack-a2-01",
    "title": "Countable и uncountable",
    "rule": "С исчисляемыми используем many, a few. С неисчисляемыми — much, a little.",
    "questions": [
      [
        "How _____ water do we need?",
        "much",
        "many",
        "few"
      ],
      [
        "There are _____ apples in the bowl.",
        "many",
        "much",
        "little"
      ],
      [
        "I need a _____ milk.",
        "little",
        "few",
        "many"
      ],
      [
        "We have a _____ chairs available.",
        "few",
        "little",
        "much"
      ]
    ]
  },
  {
    "level": "A2",
    "id": "grammarpack-a2-02",
    "title": "Should и shouldn't",
    "rule": "Should + глагол выражает совет: You should rest. Отрицание shouldn't.",
    "questions": [
      [
        "You _____ see a doctor.",
        "should",
        "must to",
        "should to"
      ],
      [
        "He _____ stay up too late.",
        "shouldn't",
        "doesn't should",
        "not should"
      ],
      [
        "We should _____ now.",
        "leave",
        "leaves",
        "leaving"
      ],
      [
        "_____ I call her?",
        "Should",
        "Do should",
        "Am should"
      ]
    ]
  },
  {
    "level": "A2",
    "id": "grammarpack-a2-03",
    "title": "Must и have to",
    "rule": "Must и have to обозначают необходимость. Mustn't — запрет, don't have to — отсутствие необходимости.",
    "questions": [
      [
        "You _____ wear a seatbelt.",
        "must",
        "must to",
        "musting"
      ],
      [
        "You _____ smoke here; it is forbidden.",
        "mustn't",
        "don't have to",
        "needn't to"
      ],
      [
        "We _____ to leave early.",
        "have",
        "must",
        "should"
      ],
      [
        "I _____ have to work tomorrow; it is a holiday.",
        "don't",
        "mustn't",
        "am not"
      ]
    ]
  },
  {
    "level": "A2",
    "id": "grammarpack-a2-04",
    "title": "Past Simple: вопросы",
    "rule": "Для вопросов о прошлом используем Did + начальная форма. В ответе Yes, I did / No, I didn't.",
    "questions": [
      [
        "_____ you see the film?",
        "Did",
        "Do",
        "Were"
      ],
      [
        "Did she _____ yesterday?",
        "call",
        "called",
        "calls"
      ],
      [
        "No, I _____.",
        "didn't",
        "don't",
        "wasn't to"
      ],
      [
        "Where did they _____?",
        "go",
        "went",
        "gone"
      ]
    ]
  },
  {
    "level": "A2",
    "id": "grammarpack-a2-05",
    "title": "Past Continuous",
    "rule": "Was/were + -ing описывает действие в процессе в прошлом.",
    "questions": [
      [
        "I _____ reading at eight.",
        "was",
        "were",
        "am"
      ],
      [
        "They _____ playing outside.",
        "were",
        "was",
        "are"
      ],
      [
        "She was _____ dinner.",
        "cooking",
        "cook",
        "cooked"
      ],
      [
        "What _____ you doing?",
        "were",
        "was",
        "did"
      ]
    ]
  },
  {
    "level": "A2",
    "id": "grammarpack-a2-06",
    "title": "First Conditional",
    "rule": "Реальное условие: If + Present Simple, will + глагол.",
    "questions": [
      [
        "If it rains, we _____ stay home.",
        "will",
        "would",
        "did"
      ],
      [
        "If I _____ time, I will call.",
        "have",
        "had",
        "will have"
      ],
      [
        "She will pass if she _____.",
        "studies",
        "will study",
        "studied"
      ],
      [
        "If we leave now, we _____ arrive early.",
        "will",
        "would",
        "had"
      ]
    ]
  },
  {
    "level": "A2",
    "id": "grammarpack-a2-07",
    "title": "Used to",
    "rule": "Used to + глагол означает привычку в прошлом, которая сейчас изменилась.",
    "questions": [
      [
        "I used to _____ here.",
        "live",
        "lived",
        "living"
      ],
      [
        "She _____ to walk to school.",
        "used",
        "uses",
        "was"
      ],
      [
        "Did you use to _____ chess?",
        "play",
        "played",
        "playing"
      ],
      [
        "We didn't use to _____ coffee.",
        "drink",
        "drank",
        "drinking"
      ]
    ]
  },
  {
    "level": "A2",
    "id": "grammarpack-a2-08",
    "title": "Too и enough",
    "rule": "Too + adjective — слишком; adjective + enough — достаточно; enough + noun.",
    "questions": [
      [
        "This bag is _____ heavy for me.",
        "too",
        "enough",
        "many"
      ],
      [
        "She is old _____ to drive.",
        "enough",
        "too",
        "very"
      ],
      [
        "We have _____ chairs for everyone.",
        "enough",
        "too",
        "much of"
      ],
      [
        "The tea is too hot to _____.",
        "drink",
        "drinking",
        "drank"
      ]
    ]
  },
  {
    "level": "B1",
    "id": "grammarpack-b1-01",
    "title": "Present Perfect Continuous",
    "rule": "Have/has been + -ing описывает действие, продолжающееся до сих пор.",
    "questions": [
      [
        "I have been _____ all morning.",
        "working",
        "work",
        "worked"
      ],
      [
        "She _____ been studying for hours.",
        "has",
        "have",
        "had"
      ],
      [
        "How long have you been _____ here?",
        "living",
        "live",
        "lived"
      ],
      [
        "They have _____ waiting since noon.",
        "been",
        "being",
        "be"
      ]
    ]
  },
  {
    "level": "B1",
    "id": "grammarpack-b1-02",
    "title": "Past Perfect",
    "rule": "Had + V3 выражает действие раньше другого события в прошлом.",
    "questions": [
      [
        "She had _____ before I arrived.",
        "left",
        "leave",
        "leaving"
      ],
      [
        "We _____ finished before midnight.",
        "had",
        "have",
        "did"
      ],
      [
        "He had never _____ sushi before.",
        "tried",
        "try",
        "trying"
      ],
      [
        "When I called, they had already _____.",
        "gone",
        "went",
        "go"
      ]
    ]
  },
  {
    "level": "B1",
    "id": "grammarpack-b1-03",
    "title": "Relative clauses",
    "rule": "Who — для людей, which — для предметов, where — для мест, whose — принадлежность.",
    "questions": [
      [
        "The woman _____ called is my aunt.",
        "who",
        "which",
        "where"
      ],
      [
        "The book _____ I bought is useful.",
        "which",
        "who",
        "where"
      ],
      [
        "The city _____ I was born is small.",
        "where",
        "who",
        "whose"
      ],
      [
        "The man _____ car broke down called us.",
        "whose",
        "who",
        "which"
      ]
    ]
  },
  {
    "level": "B1",
    "id": "grammarpack-b1-04",
    "title": "Passive Voice",
    "rule": "Пассив: be + past participle. The house was built in 1990.",
    "questions": [
      [
        "The bridge was _____ in 2010.",
        "built",
        "build",
        "building"
      ],
      [
        "English is _____ here.",
        "spoken",
        "speak",
        "speaking"
      ],
      [
        "The letter _____ sent yesterday.",
        "was",
        "has",
        "did"
      ],
      [
        "The rooms are _____ every day.",
        "cleaned",
        "clean",
        "cleaning"
      ]
    ]
  },
  {
    "level": "B1",
    "id": "grammarpack-b1-05",
    "title": "Modals of deduction",
    "rule": "Must выражает уверенный вывод, might — возможность, can't — невозможность.",
    "questions": [
      [
        "He _____ be tired; he ran a marathon.",
        "must",
        "can't",
        "mustn't"
      ],
      [
        "It _____ rain later; the sky is cloudy.",
        "might",
        "can't to",
        "mustn't to"
      ],
      [
        "That _____ be John; he is abroad.",
        "can't",
        "must",
        "should"
      ],
      [
        "They _____ be at home; the lights are on.",
        "might",
        "don't",
        "didn't"
      ]
    ]
  },
  {
    "level": "B1",
    "id": "grammarpack-b1-06",
    "title": "Gerund or infinitive",
    "rule": "Enjoy + -ing; decide + to-infinitive; avoid + -ing; hope + to-infinitive.",
    "questions": [
      [
        "I enjoy _____ books.",
        "reading",
        "read",
        "to read"
      ],
      [
        "She decided _____ early.",
        "to leave",
        "leaving",
        "leave"
      ],
      [
        "He avoids _____ late.",
        "arriving",
        "arrive",
        "to arrive"
      ],
      [
        "We hope _____ soon.",
        "to meet",
        "meeting",
        "meet"
      ]
    ]
  },
  {
    "level": "B1",
    "id": "grammarpack-b1-07",
    "title": "Linking ideas",
    "rule": "Although — хотя, because — потому что, therefore — следовательно, despite — несмотря на.",
    "questions": [
      [
        "_____ it rained, we went outside.",
        "Although",
        "Because of",
        "Despite"
      ],
      [
        "We stayed home _____ it was raining.",
        "because",
        "although",
        "despite"
      ],
      [
        "It was late; _____, we left.",
        "therefore",
        "although",
        "despite"
      ],
      [
        "_____ the rain, they played.",
        "Despite",
        "Although",
        "Because"
      ]
    ]
  },
  {
    "level": "B1",
    "id": "grammarpack-b1-08",
    "title": "Reported questions",
    "rule": "Косвенный вопрос использует прямой порядок слов: She asked where I lived.",
    "questions": [
      [
        "She asked where I _____.",
        "lived",
        "did live",
        "live did"
      ],
      [
        "He wanted to know _____ I was ready.",
        "if",
        "that",
        "what"
      ],
      [
        "They asked why she _____ late.",
        "was",
        "did was",
        "is being"
      ],
      [
        "I asked him _____ he worked.",
        "where",
        "did where",
        "what did"
      ]
    ]
  },
  {
    "level": "B2",
    "id": "grammarpack-b2-01",
    "title": "Mixed conditionals",
    "rule": "Смешанные условные предложения связывают прошлое и настоящее: If I had studied, I would have a job now.",
    "questions": [
      [
        "If I had studied medicine, I _____ be a doctor now.",
        "would",
        "will",
        "had"
      ],
      [
        "If she weren't so shy, she _____ have spoken yesterday.",
        "would",
        "will",
        "does"
      ],
      [
        "If he had saved money, he _____ be travelling now.",
        "would",
        "will",
        "had"
      ],
      [
        "I would know the answer now if I _____ listened.",
        "had",
        "have",
        "would"
      ]
    ]
  },
  {
    "level": "B2",
    "id": "grammarpack-b2-02",
    "title": "Inversion in formal English",
    "rule": "После Never, Rarely, Not only возможна инверсия: Never have I seen..., Rarely do we...",
    "questions": [
      [
        "Never _____ I seen such a result.",
        "have",
        "had to",
        "do have"
      ],
      [
        "Rarely _____ we hear such news.",
        "do",
        "are",
        "have to"
      ],
      [
        "Not only _____ she apologise, but she helped.",
        "did",
        "was",
        "has to"
      ],
      [
        "Under no circumstances _____ you share your password.",
        "should",
        "are",
        "do to"
      ]
    ]
  },
  {
    "level": "B2",
    "id": "grammarpack-b2-03",
    "title": "Advanced passive",
    "rule": "Сложные формы пассива: is believed to..., is said to have..., must be completed.",
    "questions": [
      [
        "The plan is believed _____ effective.",
        "to be",
        "being",
        "be"
      ],
      [
        "The building is said _____ built in 1890.",
        "to have been",
        "to be",
        "having"
      ],
      [
        "The report must _____ completed today.",
        "be",
        "being",
        "have"
      ],
      [
        "The measures are expected _____ costs.",
        "to reduce",
        "reducing",
        "reduce"
      ]
    ]
  },
  {
    "level": "B2",
    "id": "grammarpack-b2-04",
    "title": "Modal perfect",
    "rule": "Must have + V3 — уверенный вывод о прошлом; might have — возможность; should have — упущенный совет.",
    "questions": [
      [
        "She must have _____ already.",
        "left",
        "leave",
        "leaving"
      ],
      [
        "He might have _____ the train.",
        "missed",
        "miss",
        "missing"
      ],
      [
        "You should have _____ me.",
        "called",
        "call",
        "calling"
      ],
      [
        "They can't have _____ the truth.",
        "known",
        "knew",
        "know"
      ]
    ]
  },
  {
    "level": "B2",
    "id": "grammarpack-b2-05",
    "title": "Participle clauses",
    "rule": "Причастный оборот сокращает придаточное: Having finished the report, she left.",
    "questions": [
      [
        "_____ finished the report, she left.",
        "Having",
        "Have",
        "Had"
      ],
      [
        "_____ by the results, he changed his mind.",
        "Surprised",
        "Surprise",
        "Surprising to"
      ],
      [
        "_____ carefully, the proposal was accepted.",
        "Written",
        "Writing",
        "Write"
      ],
      [
        "_____ the risks, she continued.",
        "Knowing",
        "Known",
        "Knew"
      ]
    ]
  },
  {
    "level": "B2",
    "id": "grammarpack-b2-06",
    "title": "Emphasis and cleft sentences",
    "rule": "It was...that/who... помогает выделить важную информацию.",
    "questions": [
      [
        "It was Anna _____ solved the issue.",
        "who",
        "where",
        "what"
      ],
      [
        "It is the cost _____ concerns us.",
        "that",
        "who",
        "whose"
      ],
      [
        "What I need _____ more time.",
        "is",
        "are",
        "be"
      ],
      [
        "It was yesterday _____ we met.",
        "that",
        "what",
        "whose"
      ]
    ]
  },
  {
    "level": "B2",
    "id": "grammarpack-b2-07",
    "title": "Concession and contrast",
    "rule": "Nevertheless, whereas, despite, although передают разные виды противопоставления.",
    "questions": [
      [
        "The data were limited; _____, the team proceeded.",
        "nevertheless",
        "because",
        "therefore"
      ],
      [
        "She prefers tea, _____ I prefer coffee.",
        "whereas",
        "because",
        "unless"
      ],
      [
        "_____ the delay, we arrived on time.",
        "Despite",
        "Although",
        "However"
      ],
      [
        "_____ he disagreed, he listened carefully.",
        "Although",
        "Despite",
        "However"
      ]
    ]
  },
  {
    "level": "B2",
    "id": "grammarpack-b2-08",
    "title": "Academic reporting verbs",
    "rule": "Suggest, claim, acknowledge, maintain помогают точнее передавать позицию источника.",
    "questions": [
      [
        "The authors _____ that the sample was small.",
        "acknowledge",
        "prove to",
        "agree that to"
      ],
      [
        "The findings _____ a possible connection.",
        "suggest",
        "must prove",
        "are meaning"
      ],
      [
        "Critics _____ that the policy is unfair.",
        "argue",
        "suggest to",
        "are argued"
      ],
      [
        "The report _____ that further research is needed.",
        "concludes",
        "conclude to",
        "has conclusion"
      ]
    ]
  }
];
export const grammarPack:Lesson[]=units.map(unit=>{
  const items=unit.questions.map(([prompt,answer,wrongA,wrongB])=>({
    prompt,answer,options:[answer,wrongA,wrongB],filled:prompt.replace('_____',answer)
  }));
  const choices:Exercise[]=items.map((item,index)=>({
    kind:'choice',prompt:item.prompt,options:item.options,answer:item.answer,
    explanation:`Правильный вариант: «${item.filled}». ${unit.rule}`
  }));
  const audio=items[0].filled;
  const audioOptions=items.slice(0,3).map(x=>x.filled);
  const text=items.map(x=>x.filled).join(' ');
  const readAnswer=items[2].filled;
  return {
    id:unit.id, level:unit.level, title:unit.title,
    description:'Грамматика: правило, примеры, чтение, аудирование и письмо',
    explanation:unit.rule,words:[],
    exercises:[
      ...choices,
      {kind:'listen',prompt:'Какое предложение ты услышал?',audio,options:audioOptions,answer:audio,
        explanation:`Была произнесена фраза: ${audio}`},
      {kind:'listen',prompt:'Прослушай второй пример и выбери его',audio:items[3].filled,
        options:[items[3].filled,items[1].filled,items[2].filled],answer:items[3].filled,
        explanation:`Второй пример: ${items[3].filled}`},
      {kind:'read',prompt:'Какое предложение из текста содержит третий пример правила?',passage:text,
        options:[readAnswer,items[0].filled,items[1].filled],answer:readAnswer,
        explanation:`Найди в тексте: ${readAnswer}. ${unit.rule}`},
      {kind:'write',prompt:`Впиши слово: ${items[0].prompt}`,answer:items[0].answer,
        explanation:`Правильно: ${items[0].filled}. ${unit.rule}`}
    ]
  };
});
