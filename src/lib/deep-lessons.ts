import type { Lesson, Exercise, Level, Word } from './content';

type Item = {level:Level;id:string;title:string;rule:string;dialogue:string;grammar:[string,string[],string,string][];question:string;answers:string[];correct:string;write:[string,string];audio:string;hear:string[];words:[string,string,string][]};
const units:Item[] = [
  {
    "level": "A1",
    "id": "grammar-a1-questions",
    "title": "Задаём вопросы",
    "rule": "В Present Simple с I/you/we/they используем do, с he/she/it — does. После do/does глагол без -s: Does she work?",
    "dialogue": "Mia: Do you live near here?\nLeo: Yes, I do. I live next to the library.\nMia: Does your sister live here too?\nLeo: No, she doesn't. She lives in Astana.",
    "grammar": [
      [
        "_____ you live here?",
        [
          "Do",
          "Does",
          "Is"
        ],
        "Do",
        "С you в Present Simple используем Do."
      ],
      [
        "_____ your brother work here?",
        [
          "Do",
          "Does",
          "Are"
        ],
        "Does",
        "С he/brother нужен Does."
      ],
      [
        "Does he _____ coffee?",
        [
          "likes",
          "like",
          "liking"
        ],
        "like",
        "После does идёт начальная форма."
      ],
      [
        "She _____ live in this city.",
        [
          "don't",
          "doesn't",
          "isn't"
        ],
        "doesn't",
        "Отрицание с she: doesn't + глагол."
      ]
    ],
    "question": "Где живёт сестра Leo?",
    "answers": [
      "In Astana",
      "Next to the library",
      "Near Mia"
    ],
    "correct": "In Astana",
    "write": [
      "_____ she speak English?",
      "Does"
    ],
    "audio": "Does your sister live here too?",
    "hear": [
      "Does your sister live here too?",
      "Do your sisters work here?",
      "Is your sister studying?"
    ],
    "words": [
      [
        "question",
        "вопрос",
        "I have a question."
      ],
      [
        "answer",
        "ответ",
        "What is your answer?"
      ]
    ]
  },
  {
    "level": "A1",
    "id": "grammar-a1-can",
    "title": "Умею и могу",
    "rule": "Can означает способность или возможность: I can swim. После can всегда начальная форма глагола без to и -s: She can dance. Отрицание cannot/can't.",
    "dialogue": "Nina: Can you ride a bicycle?\nSam: Yes, I can, but I can't drive a car.\nNina: Can your brother swim?\nSam: Yes. He can swim very well.",
    "grammar": [
      [
        "She can _____ fast.",
        [
          "runs",
          "run",
          "to run"
        ],
        "run",
        "После can используется глагол без окончаний."
      ],
      [
        "I _____ drive a car. I am only twelve.",
        [
          "can't",
          "doesn't",
          "don't"
        ],
        "can't",
        "Can't означает отсутствие способности."
      ],
      [
        "_____ you help me?",
        [
          "Do",
          "Can",
          "Are"
        ],
        "Can",
        "Can you...? — вежливая просьба."
      ],
      [
        "He _____ swim very well.",
        [
          "can",
          "cans",
          "to can"
        ],
        "can",
        "Can не меняется по лицам."
      ]
    ],
    "question": "Чего Sam не умеет делать?",
    "answers": [
      "Drive a car",
      "Ride a bicycle",
      "Speak English"
    ],
    "correct": "Drive a car",
    "write": [
      "She _____ play the piano.",
      "can"
    ],
    "audio": "Can you ride a bicycle?",
    "hear": [
      "Can you ride a bicycle?",
      "Can you read this book?",
      "Can you drive a bus?"
    ],
    "words": [
      [
        "ability",
        "способность",
        "Swimming is a useful ability."
      ],
      [
        "help",
        "помощь",
        "Can you help me?"
      ]
    ]
  },
  {
    "level": "A2",
    "id": "grammar-a2-past",
    "title": "Прошедшее время в истории",
    "rule": "Past Simple: правильные глаголы получают -ed (visit → visited), неправильные запоминаем (go → went). В вопросе Did + начальная форма: Did you go?",
    "dialogue": "Anna: Did you visit your grandmother yesterday?\nBen: Yes, I did. We cooked dinner together.\nAnna: Did you go home early?\nBen: No, I went home at nine.",
    "grammar": [
      [
        "We _____ dinner yesterday.",
        [
          "cook",
          "cooked",
          "cooking"
        ],
        "cooked",
        "Yesterday указывает на завершённое прошедшее."
      ],
      [
        "I _____ to the market last Sunday.",
        [
          "go",
          "went",
          "gone"
        ],
        "went",
        "Past Simple глагола go — went."
      ],
      [
        "Did she _____ you?",
        [
          "called",
          "call",
          "calls"
        ],
        "call",
        "После did нужна начальная форма."
      ],
      [
        "They _____ see the film.",
        [
          "didn't",
          "don't",
          "aren't"
        ],
        "didn't",
        "Отрицание в Past Simple: didn't + глагол."
      ]
    ],
    "question": "Во сколько Ben вернулся домой?",
    "answers": [
      "At nine",
      "At seven",
      "Early in the morning"
    ],
    "correct": "At nine",
    "write": [
      "Yesterday I _____ my friend. (visit)",
      "visited"
    ],
    "audio": "Did you visit your grandmother yesterday?",
    "hear": [
      "Did you visit your grandmother yesterday?",
      "Will you visit your grandfather tomorrow?",
      "Do you visit your family every week?"
    ],
    "words": [
      [
        "yesterday",
        "вчера",
        "Yesterday was a busy day."
      ],
      [
        "together",
        "вместе",
        "We cooked together."
      ]
    ]
  },
  {
    "level": "A2",
    "id": "grammar-a2-perfect",
    "title": "Опыт и результаты",
    "rule": "Present Perfect: have/has + третья форма глагола. Говорим об опыте без конкретного прошлого времени: Have you ever been to London? С yesterday используем Past Simple.",
    "dialogue": "Tom: Have you ever been to Almaty?\nSara: Yes, I have. I visited it two years ago.\nTom: Have you tried skiing there?\nSara: No, I haven't, but I have climbed a mountain.",
    "grammar": [
      [
        "She has _____ her homework.",
        [
          "finish",
          "finished",
          "finishing"
        ],
        "finished",
        "Has + причастие прошедшего времени."
      ],
      [
        "Have you ever _____ to London?",
        [
          "be",
          "been",
          "was"
        ],
        "been",
        "Have been to — побывал."
      ],
      [
        "I _____ the museum yesterday.",
        [
          "have visited",
          "visited",
          "visit"
        ],
        "visited",
        "С yesterday используется Past Simple."
      ],
      [
        "He _____ never tried skiing.",
        [
          "have",
          "has",
          "is"
        ],
        "has",
        "С he используем has."
      ]
    ],
    "question": "Что Sara уже делала?",
    "answers": [
      "Climbed a mountain",
      "Tried skiing",
      "Visited London"
    ],
    "correct": "Climbed a mountain",
    "write": [
      "I have never _____ this film. (see)",
      "seen"
    ],
    "audio": "Have you ever been to Almaty?",
    "hear": [
      "Have you ever been to Almaty?",
      "Did you move to Almaty yesterday?",
      "Are you travelling to Astana?"
    ],
    "words": [
      [
        "ever",
        "когда-либо",
        "Have you ever been abroad?"
      ],
      [
        "never",
        "никогда",
        "I have never tried skiing."
      ]
    ]
  },
  {
    "level": "B1",
    "id": "grammar-b1-conditional",
    "title": "Если бы у меня было время",
    "rule": "Second Conditional для воображаемых ситуаций: If + Past Simple, would + глагол. If I had more time, I would learn French. В формальном варианте: If I were you...",
    "dialogue": "Emma: What would you do if you had a free year?\nAlex: I would travel around Asia.\nEmma: Would you study another language?\nAlex: Yes. If I had enough time, I would learn Japanese.",
    "grammar": [
      [
        "If I had money, I _____ buy a bicycle.",
        [
          "will",
          "would",
          "had"
        ],
        "would",
        "Second Conditional: would + глагол."
      ],
      [
        "If she _____ more time, she would volunteer.",
        [
          "has",
          "had",
          "will have"
        ],
        "had",
        "После if используем Past Simple."
      ],
      [
        "If I _____ you, I would ask for help.",
        [
          "was",
          "were",
          "am"
        ],
        "were",
        "Устойчивый совет: If I were you."
      ],
      [
        "He would travel if he _____ leave work.",
        [
          "could",
          "can",
          "will"
        ],
        "could",
        "Could — форма для гипотетической возможности."
      ]
    ],
    "question": "Какой язык Alex хотел бы изучать?",
    "answers": [
      "Japanese",
      "French",
      "Spanish"
    ],
    "correct": "Japanese",
    "write": [
      "If I had time, I _____ read more books.",
      "would"
    ],
    "audio": "What would you do if you had a free year?",
    "hear": [
      "What would you do if you had a free year?",
      "What will you do next weekend?",
      "What did you do last year?"
    ],
    "words": [
      [
        "hypothetical",
        "гипотетический",
        "That is a hypothetical situation."
      ],
      [
        "volunteer",
        "заниматься волонтёрством",
        "I would volunteer at a shelter."
      ]
    ]
  },
  {
    "level": "B1",
    "id": "grammar-b1-reported",
    "title": "Передаём чужие слова",
    "rule": "Reported speech: при пересказе слов в прошлом часто происходит согласование времён: 'I am tired' → She said she was tired; 'I will help' → He said he would help.",
    "dialogue": "Lena: What did Omar say about the project?\nNora: He said he was busy yesterday.\nLena: Did he promise to finish it?\nNora: Yes. He said he would send the report today.",
    "grammar": [
      [
        "She said she _____ tired.",
        [
          "is",
          "was",
          "will"
        ],
        "was",
        "В прошедшем пересказе am/is часто становится was."
      ],
      [
        "He said he _____ help us.",
        [
          "would",
          "will",
          "can"
        ],
        "would",
        "Will в косвенной речи часто меняется на would."
      ],
      [
        "They told me they _____ ready.",
        [
          "were",
          "are",
          "was"
        ],
        "were",
        "В прошедшем пересказе are → were."
      ],
      [
        "I asked _____ he lived.",
        [
          "where",
          "that",
          "because"
        ],
        "where",
        "Косвенный вопрос с вопросительным словом where."
      ]
    ],
    "question": "Что Omar обещал отправить?",
    "answers": [
      "A report",
      "A ticket",
      "An invitation"
    ],
    "correct": "A report",
    "write": [
      "He said he _____ busy.",
      "was"
    ],
    "audio": "He said he would send the report today.",
    "hear": [
      "He said he would send the report today.",
      "He said he had sent the report yesterday.",
      "He says he sends reports every day."
    ],
    "words": [
      [
        "promise",
        "обещать",
        "He made a promise."
      ],
      [
        "report",
        "отчёт",
        "The report is ready."
      ]
    ]
  },
  {
    "level": "B2",
    "id": "grammar-b2-third-conditional",
    "title": "Если бы всё сложилось иначе",
    "rule": "Third Conditional — нереальное прошлое: If + Past Perfect, would have + past participle. If I had left earlier, I would have caught the train.",
    "dialogue": "Dana: Why did you miss the interview?\nNoah: The train was delayed. If I had left earlier, I would have arrived on time.\nDana: Would you have got the job?\nNoah: I don't know, but I would have had a chance.",
    "grammar": [
      [
        "If she had known, she _____ called.",
        [
          "would have",
          "will have",
          "would"
        ],
        "would have",
        "Главная часть Third Conditional: would have + V3."
      ],
      [
        "If we _____ earlier, we would have arrived on time.",
        [
          "left",
          "had left",
          "have left"
        ],
        "had left",
        "После if требуется Past Perfect: had + V3."
      ],
      [
        "He would have passed if he _____ harder.",
        [
          "studied",
          "had studied",
          "studies"
        ],
        "had studied",
        "Нереальное прошлое: if + had studied."
      ],
      [
        "If I had seen her, I _____ said hello.",
        [
          "would have",
          "would",
          "will have"
        ],
        "would have",
        "Результат в прошлом выражаем would have said."
      ]
    ],
    "question": "Почему Noah пропустил собеседование?",
    "answers": [
      "The train was delayed",
      "He was ill",
      "He forgot the date"
    ],
    "correct": "The train was delayed",
    "write": [
      "If I had studied, I _____ have passed.",
      "would"
    ],
    "audio": "If I had left earlier, I would have arrived on time.",
    "hear": [
      "If I had left earlier, I would have arrived on time.",
      "If I leave now, I will arrive on time.",
      "If I left earlier, I would arrive on time."
    ],
    "words": [
      [
        "regret",
        "сожаление",
        "She expressed regret."
      ],
      [
        "opportunity",
        "возможность",
        "I missed an opportunity."
      ]
    ]
  },
  {
    "level": "B2",
    "id": "grammar-b2-hedging",
    "title": "Осторожные формулировки и аргументы",
    "rule": "В академическом английском осторожные выводы звучат убедительнее: may, might, appear to, seem to, suggest. Contrast: however, nevertheless. Evidence suggests — данные указывают, но не доказывают.",
    "dialogue": "Mira: Do these results prove the new method works?\nIsaac: Not necessarily. The data suggest it may be effective, but the sample was small.\nMira: So what should the report say?\nIsaac: It appears promising; however, further research is needed.",
    "grammar": [
      [
        "The results _____ suggest a change.",
        [
          "may",
          "must to",
          "are"
        ],
        "may",
        "May выражает вероятность без категоричного утверждения."
      ],
      [
        "The new method appears _____ effective.",
        [
          "be",
          "to be",
          "being"
        ],
        "to be",
        "Appear to + infinitive."
      ],
      [
        "The sample was small. _____, further research is needed.",
        [
          "However",
          "Because",
          "Although"
        ],
        "However",
        "However вводит противопоставление или оговорку."
      ],
      [
        "The data _____ that more research is needed.",
        [
          "suggest",
          "proves",
          "certain"
        ],
        "suggest",
        "Suggest that передаёт осторожный вывод."
      ]
    ],
    "question": "Почему Isaac не считает результат доказанным?",
    "answers": [
      "The sample was small",
      "The study was cancelled",
      "The method was illegal"
    ],
    "correct": "The sample was small",
    "write": [
      "The evidence _____ that more tests are needed.",
      "suggests"
    ],
    "audio": "The data suggest it may be effective.",
    "hear": [
      "The data suggest it may be effective.",
      "The data prove it is always effective.",
      "There is no data for this method."
    ],
    "words": [
      [
        "evidence",
        "доказательства",
        "The evidence is limited."
      ],
      [
        "further",
        "дальнейший",
        "Further research is needed."
      ]
    ]
  }
];

export const deepLessons: Lesson[] = units.map(unit => {
 const words:Word[] = unit.words.map(([word,translation,example]) => ({word,translation,example,ipa:''}));
 const exercises:Exercise[] = unit.grammar.map(([prompt,options,answer,explanation])=>({kind:'choice',prompt,options,answer,explanation}));
 exercises.push({kind:'read',prompt:unit.question,passage:unit.dialogue,options:unit.answers,answer:unit.correct,explanation:`Диалог: ${unit.dialogue}`});
 exercises.push({kind:'listen',prompt:'Выбери услышанную фразу',audio:unit.audio,options:unit.hear,answer:unit.audio,explanation:`В аудировании прозвучало: ${unit.audio}`});
 exercises.push({kind:'write',prompt:unit.write[0],answer:unit.write[1],explanation:`Правильный ответ: ${unit.write[1]}. ${unit.rule}`});
 exercises.push({kind:'choice',prompt:'Какой пример грамматически верный?',options:[unit.grammar[0][0].replace('_____', unit.grammar[0][2]), unit.grammar[0][0].replace('_____', unit.grammar[0][1].find(option => option !== unit.grammar[0][2]) ?? ''), unit.grammar[1][0].replace('_____', unit.grammar[1][1].find(option => option !== unit.grammar[1][2]) ?? '')],answer:unit.grammar[0][0].replace('_____', unit.grammar[0][2]),explanation:unit.grammar[0][3]});
 return {id:unit.id,level:unit.level,title:unit.title,description:'Грамматика, диалог и практические задания',explanation:unit.rule,words,exercises};
});
