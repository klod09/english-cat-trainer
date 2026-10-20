import type {Exercise,Level} from './content';
type Item=[string,string[],string,string];
type Dataset={rule:string;items:Item[];audio:[string,string[]][];read:[string,string,string[],string,string];write:[string,string]};
const checks:Record<Level,Dataset>={
  "A1": {
    "rule": "Вопросы и глагол to be, притяжательные слова, Present Simple, can.",
    "items": [
      [
        "She _____ my friend.",
        [
          "is",
          "am",
          "are"
        ],
        "is",
        "С she используем is."
      ],
      [
        "_____ you live in Astana?",
        [
          "Do",
          "Does",
          "Is"
        ],
        "Do",
        "Do используется в вопросе с you."
      ],
      [
        "My brother _____ football on Sundays.",
        [
          "plays",
          "play",
          "playing"
        ],
        "plays",
        "С he/she/it Present Simple: -s."
      ],
      [
        "I _____ swim, but I can't drive.",
        [
          "can",
          "cans",
          "to can"
        ],
        "can",
        "Can + глагол без to."
      ],
      [
        "There _____ two shops on the street.",
        [
          "are",
          "is",
          "am"
        ],
        "are",
        "There are для множественного числа."
      ]
    ],
    "audio": [
      [
        "I get up at seven every morning.",
        [
          "I get up at seven every morning.",
          "I go to bed at seven every evening.",
          "I get up at nine every morning."
        ]
      ],
      [
        "Could I have a glass of water, please?",
        [
          "Could I have a glass of water, please?",
          "Could I have a cup of coffee, please?",
          "Would you like some milk, please?"
        ]
      ]
    ],
    "read": [
      "My name is Max. I live with my parents and my little sister. We have a small house near the park. On weekdays I go to school by bus. At the weekend I like walking with my dog.",
      "Как Max добирается до школы?",
      [
        "By bus",
        "By car",
        "On foot"
      ],
      "By bus",
      "He goes to school by bus."
    ],
    "write": [
      "Напиши форму to be: We _____ happy.",
      "are"
    ]
  },
  "A2": {
    "rule": "Времена прошлого, планы, модальные глаголы и условия.",
    "items": [
      [
        "We _____ a museum yesterday.",
        [
          "visited",
          "have visited",
          "visit"
        ],
        "visited",
        "Yesterday требует Past Simple."
      ],
      [
        "While I _____ dinner, the phone rang.",
        [
          "was cooking",
          "cooked",
          "cook"
        ],
        "was cooking",
        "Past Continuous для длительного фонового действия."
      ],
      [
        "Have you ever _____ to London?",
        [
          "been",
          "was",
          "go"
        ],
        "been",
        "Present Perfect: have + V3."
      ],
      [
        "If it rains, we _____ stay home.",
        [
          "will",
          "would",
          "did"
        ],
        "will",
        "First Conditional: if + Present, will + V."
      ],
      [
        "You _____ wear a seat belt in a car.",
        [
          "must",
          "must to",
          "musting"
        ],
        "must",
        "После must — начальная форма глагола."
      ]
    ],
    "audio": [
      [
        "We are going to visit our grandparents on Saturday.",
        [
          "We are going to visit our grandparents on Saturday.",
          "We visited our grandparents last Sunday.",
          "We are going to visit our friends on Monday."
        ]
      ],
      [
        "The train was delayed, so we took a bus.",
        [
          "The train was delayed, so we took a bus.",
          "The bus was delayed, so we took a train.",
          "The train arrived early, so we walked."
        ]
      ]
    ],
    "read": [
      "Last summer, Emma travelled to the mountains with her family. They rented a small house and spent five days hiking. On the third day, it rained, so they visited a local museum instead. Emma says she has never forgotten the beautiful views.",
      "Что семья сделала в дождливый день?",
      [
        "Visited a museum",
        "Went hiking",
        "Returned home"
      ],
      "Visited a museum",
      "They visited a local museum instead."
    ],
    "write": [
      "Впиши форму go: Yesterday we _____ to the park.",
      "went"
    ]
  },
  "B1": {
    "rule": "Пассив, условные предложения, косвенная речь, относительные местоимения.",
    "items": [
      [
        "If I had more time, I _____ learn Spanish.",
        [
          "would",
          "will",
          "had"
        ],
        "would",
        "Second Conditional: would + глагол."
      ],
      [
        "The bridge _____ built in 2015.",
        [
          "was",
          "has",
          "did"
        ],
        "was",
        "Past Passive: was/were + V3."
      ],
      [
        "She said she _____ tired.",
        [
          "was",
          "is",
          "be"
        ],
        "was",
        "При пересказе в прошедшем am/is обычно превращается в was."
      ],
      [
        "The person _____ called you is my colleague.",
        [
          "who",
          "which",
          "where"
        ],
        "who",
        "Who относится к людям."
      ],
      [
        "I have been _____ here for two years.",
        [
          "working",
          "worked",
          "work"
        ],
        "working",
        "Present Perfect Continuous: have been + ing."
      ]
    ],
    "audio": [
      [
        "The meeting was postponed because the manager was ill.",
        [
          "The meeting was postponed because the manager was ill.",
          "The meeting was cancelled because the office was closed.",
          "The manager postponed the project until Friday."
        ]
      ],
      [
        "If I were you, I would ask for feedback.",
        [
          "If I were you, I would ask for feedback.",
          "If you ask, I will give you feedback.",
          "I asked for feedback yesterday."
        ]
      ]
    ],
    "read": [
      "Our local park used to be neglected, but volunteers organised a clean-up campaign last spring. Although the weather was poor, more than fifty neighbours came. The council later provided new benches. The organiser believes the project succeeded because residents worked together.",
      "Что сделало местное управление после акции?",
      [
        "Provided new benches",
        "Closed the park",
        "Cancelled the campaign"
      ],
      "Provided new benches",
      "The council provided new benches."
    ],
    "write": [
      "Впиши: If I were you, I _____ apply for the job.",
      "would"
    ]
  },
  "B2": {
    "rule": "Условные формы, инверсия, пассив, модальные выводы и аргументация.",
    "items": [
      [
        "If they had left earlier, they _____ have caught the train.",
        [
          "would",
          "will",
          "had"
        ],
        "would",
        "Third Conditional: would have + V3."
      ],
      [
        "Never _____ I seen such a convincing argument.",
        [
          "have",
          "had to",
          "do have"
        ],
        "have",
        "После never возможна инверсия: Never have I."
      ],
      [
        "The results are believed _____ reliable.",
        [
          "to be",
          "being",
          "be"
        ],
        "to be",
        "Complex passive: are believed to be."
      ],
      [
        "She must have _____ the message already.",
        [
          "read",
          "reading",
          "reads"
        ],
        "read",
        "Modal perfect: must have + past participle."
      ],
      [
        "The sample was small; _____, further research is needed.",
        [
          "therefore",
          "although",
          "despite"
        ],
        "therefore",
        "Therefore вводит логическое следствие."
      ]
    ],
    "audio": [
      [
        "The evidence suggests that the policy may improve wellbeing.",
        [
          "The evidence suggests that the policy may improve wellbeing.",
          "The evidence proves that the policy always improves wellbeing.",
          "The evidence suggests that the policy reduces wages."
        ]
      ],
      [
        "The research findings should be interpreted with caution.",
        [
          "The research findings should be interpreted with caution.",
          "The research findings have been rejected without explanation.",
          "The research project should be completed immediately."
        ]
      ]
    ],
    "read": [
      "A company introduced a flexible schedule and reported higher employee satisfaction after six months. However, participation in its survey was voluntary, and the sample was not representative of all departments. Independent researchers suggested that the findings were promising but insufficient to establish causation. The company therefore planned a larger evaluation.",
      "Почему вывод об эффекте политики ограничен?",
      [
        "Survey participation was voluntary and unrepresentative",
        "Every department reported identical results",
        "Researchers confirmed causation"
      ],
      "Survey participation was voluntary and unrepresentative",
      "Добровольный нерепрезентативный опрос не доказывает причинно-следственную связь."
    ],
    "write": [
      "Впиши: Had I _____ earlier, I would have arrived on time.",
      "left"
    ]
  }
};
export const checkpointExtra:Record<Level,Exercise[]>=(Object.fromEntries(Object.entries(checks).map(([level,check])=>{
 const choices:Exercise[]=check.items.map(([prompt,options,answer,explanation])=>({kind:'choice',prompt,options,answer,explanation}));
 const audio:Exercise[]=check.audio.map(([answer,options])=>({kind:'listen',prompt:'Прослушай и выбери правильную фразу',audio:answer,options,answer,explanation:`В записи прозвучало: ${answer}`}));
 const [passage,prompt,options,answer,explanation]=check.read;
 const reading:Exercise={kind:'read',passage,prompt,options,answer,explanation};
 const writing:Exercise={kind:'write',prompt:check.write[0],answer:check.write[1],explanation:`Правильно: ${check.write[1]}. ${check.rule}`};
 return [level,[...choices,...audio,reading,writing]];
})) as Record<Level,Exercise[]>);
