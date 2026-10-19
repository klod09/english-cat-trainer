import type { Lesson, Level, Exercise, Word } from './content';

/** Four editorially authored stories, one for each CEFR level. */
type Question=[string,string[],string,string];
type Story={level:Level;id:string;title:string;intro:string;passage:string;words:[string,string,string][];qa:Question[];writing:[string,string];listening:string;listeningOptions:string[];grammar:Question;followup:Question};
const stories:Story[]=[
  {
    "level": "A1",
    "id": "story-a1-cafe",
    "title": "В кафе с Рыжиком",
    "intro": "Учимся заказывать еду и спрашивать цену. Can I have...? — просьба. How much is...? — вопрос о цене.",
    "passage": "Waiter: Good morning! What would you like?\nAnna: Can I have a cheese sandwich and a cup of tea, please?\nWaiter: Of course. Would you like milk in your tea?\nAnna: No, thank you. How much is the sandwich?\nWaiter: It is five pounds. The tea is two pounds.\nAnna: Here are seven pounds. Thank you!",
    "words": [
      [
        "sandwich",
        "сэндвич",
        "A cheese sandwich, please."
      ],
      [
        "cup",
        "чашка",
        "A cup of tea, please."
      ]
    ],
    "qa": [
      [
        "Что заказывает Анна?",
        [
          "A cheese sandwich and tea",
          "Coffee and cake",
          "Soup and water"
        ],
        "A cheese sandwich and tea",
        "Anna asks for a cheese sandwich and a cup of tea."
      ],
      [
        "Сколько стоит чай?",
        [
          "Two pounds",
          "Five pounds",
          "Seven pounds"
        ],
        "Two pounds",
        "The waiter says: The tea is two pounds."
      ],
      [
        "Хочет ли Анна молоко?",
        [
          "No",
          "Yes",
          "She does not say"
        ],
        "No",
        "Anna says: No, thank you."
      ],
      [
        "Сколько Анна платит всего?",
        [
          "Seven pounds",
          "Five pounds",
          "Ten pounds"
        ],
        "Seven pounds",
        "Пять за сэндвич и два за чай: семь фунтов."
      ]
    ],
    "writing": [
      "Can I _____ a sandwich, please?",
      "have"
    ],
    "listening": "Would you like milk in your tea?",
    "listeningOptions": [
      "Would you like milk in your tea?",
      "Would you like sugar in your coffee?",
      "Would you like cheese on your bread?"
    ],
    "grammar": [
      "How _____ is the sandwich?",
      [
        "many",
        "much",
        "old"
      ],
      "much",
      "How much спрашивает цену."
    ],
    "followup": [
      "Waiter: What would you like? Anna: _____",
      [
        "Can I have a sandwich, please?",
        "Yesterday I go to school.",
        "I am seven years old."
      ],
      "Can I have a sandwich, please?",
      "Can I have...? — вежливая просьба."
    ]
  },
  {
    "level": "A2",
    "id": "story-a2-weekend",
    "title": "Неожиданные выходные",
    "intro": "Past Simple и Past Continuous: I was walking when it started raining. Продолжающееся действие прерывается событием.",
    "passage": "Last Saturday, Maya and Leo planned to visit a lake. When they left home, the sun was shining. While they were walking to the bus stop, it started raining heavily. They missed the bus because they ran back for umbrellas. Instead of cancelling their trip, they went to a small museum near their house. Maya had never visited it before. In the afternoon the rain stopped, and they enjoyed a picnic in the park. Their day was different from the plan, but they still had fun.",
    "words": [
      [
        "umbrella",
        "зонт",
        "Take an umbrella."
      ],
      [
        "instead",
        "вместо этого",
        "We went to a museum instead."
      ]
    ],
    "qa": [
      [
        "Почему друзья пропустили автобус?",
        [
          "They went back for umbrellas",
          "The bus broke down",
          "They woke up late"
        ],
        "They went back for umbrellas",
        "Они вернулись за зонтами и пропустили автобус."
      ],
      [
        "Куда они пошли вместо озера?",
        [
          "To a museum",
          "To a cinema",
          "To a hotel"
        ],
        "To a museum",
        "Они решили посетить небольшой музей."
      ],
      [
        "Что изменилось после полудня?",
        [
          "The rain stopped",
          "It began to snow",
          "The museum closed"
        ],
        "The rain stopped",
        "In the afternoon the rain stopped."
      ],
      [
        "Как они оценили свой день?",
        [
          "They still had fun",
          "They hated it",
          "They stayed at home"
        ],
        "They still had fun",
        "План изменился, но день им понравился."
      ]
    ],
    "writing": [
      "While they _____ walking, it started raining.",
      "were"
    ],
    "listening": "While they were walking to the bus stop, it started raining heavily.",
    "listeningOptions": [
      "While they were walking to the bus stop, it started raining heavily.",
      "When they reached the lake, it started snowing.",
      "They were waiting for a train when the sun appeared."
    ],
    "grammar": [
      "When they left home, the sun _____ shining.",
      [
        "were",
        "was",
        "is"
      ],
      "was",
      "С sun используем was + ing."
    ],
    "followup": [
      "They _____ the bus because they went back.",
      [
        "missed",
        "have missed",
        "missing"
      ],
      "missed",
      "Past Simple — завершённое событие."
    ]
  },
  {
    "level": "B1",
    "id": "story-b1-volunteer",
    "title": "Добровольцы в библиотеке",
    "intro": "Сообщаем о причинах, уступках и результатах: although, because, therefore. Учимся понимать мнение и вывод автора.",
    "passage": "Our neighbourhood library was going to close because it had very few visitors. A group of local residents decided to help. Although none of us had organised a community event before, we planned a reading weekend. We invited families, asked writers to speak and created a small book exchange. At first, I was worried that nobody would come. However, over eighty people attended on Saturday alone. The librarian told us that visits had doubled compared with the previous month. The council agreed to keep the library open for another year. We learned that a small project can make a difference when people work together. Next month we are going to organise a children's storytelling afternoon.",
    "words": [
      [
        "resident",
        "житель",
        "Residents helped the library."
      ],
      [
        "council",
        "совет",
        "The council made a decision."
      ]
    ],
    "qa": [
      [
        "Почему библиотека могла закрыться?",
        [
          "It had very few visitors",
          "Its roof was damaged",
          "There were no books"
        ],
        "It had very few visitors",
        "В начале текста названа причина: very few visitors."
      ],
      [
        "Что сделали волонтёры?",
        [
          "Organised a reading weekend",
          "Built a new library",
          "Sold all the books"
        ],
        "Organised a reading weekend",
        "Они организовали выходные чтения и обмен книгами."
      ],
      [
        "Что произошло после мероприятия?",
        [
          "Visits doubled",
          "All writers left",
          "The library closed immediately"
        ],
        "Visits doubled",
        "Библиотекарь сказал, что посещения удвоились."
      ],
      [
        "Какая главная мысль текста?",
        [
          "Working together can make a difference",
          "Libraries should be free only on weekends",
          "Planning events never works"
        ],
        "Working together can make a difference",
        "История показывает силу совместных действий."
      ]
    ],
    "writing": [
      "_____ none of us had experience, we organised an event.",
      "Although"
    ],
    "listening": "The council agreed to keep the library open for another year.",
    "listeningOptions": [
      "The council agreed to keep the library open for another year.",
      "The council decided to close the library next week.",
      "The librarian refused to organise any events."
    ],
    "grammar": [
      "The library was in danger _____ it had few visitors.",
      [
        "because",
        "although",
        "however"
      ],
      "because",
      "Because вводит причину."
    ],
    "followup": [
      "_____ we were worried, many people came.",
      [
        "Although",
        "Because of",
        "Therefore"
      ],
      "Although",
      "Although показывает уступку."
    ]
  },
  {
    "level": "B2",
    "id": "story-b2-remote-work",
    "title": "Гибридная работа: аргументы и данные",
    "intro": "Отделяем наблюдения от выводов, оцениваем ограничения исследования и формулируем взвешенное мнение: suggests, however, may.",
    "passage": "A medium-sized technology company introduced a hybrid working policy that allowed staff to work from home three days a week. Six months later, an internal survey suggested that employees felt more satisfied with their work-life balance. However, the results were less straightforward than management had expected. While experienced staff reported fewer interruptions, several new employees said they struggled to receive informal guidance. The survey was also voluntary, so the people who responded may not have represented the workforce as a whole. Managers therefore proposed a revised policy: teams would meet in person on two shared days, and every new employee would be assigned a mentor. Supporters argued that the change preserved flexibility while improving collaboration. Critics warned that commuting costs could still place an unequal burden on workers living farther away. The company decided to test the revised approach before adopting it permanently, acknowledging that neither productivity nor wellbeing could be measured by a single survey.",
    "words": [
      [
        "workforce",
        "рабочая сила",
        "The workforce includes new employees."
      ],
      [
        "mentor",
        "наставник",
        "Each new employee has a mentor."
      ]
    ],
    "qa": [
      [
        "Что ограничивает достоверность опроса?",
        [
          "Participation was voluntary",
          "It lasted two years",
          "No employee responded"
        ],
        "Participation was voluntary",
        "Добровольные ответы могут быть нерепрезентативными."
      ],
      [
        "Кому особенно не хватало неформальной помощи?",
        [
          "New employees",
          "Experienced staff",
          "Customers"
        ],
        "New employees",
        "New employees struggled to receive informal guidance."
      ],
      [
        "Что предложили руководители?",
        [
          "Two shared office days and mentors",
          "Five remote days for everyone",
          "Cancel all meetings"
        ],
        "Two shared office days and mentors",
        "Предложены два общих офисных дня и наставники."
      ],
      [
        "Почему компания решила протестировать изменения?",
        [
          "One survey cannot measure everything",
          "The survey proved productivity fell",
          "The policy was illegal"
        ],
        "One survey cannot measure everything",
        "Вывод текста: одного опроса недостаточно для оценки результатов."
      ]
    ],
    "writing": [
      "The survey _____ that employees felt more satisfied.",
      "suggested"
    ],
    "listening": "The people who responded may not have represented the workforce as a whole.",
    "listeningOptions": [
      "The people who responded may not have represented the workforce as a whole.",
      "The survey proved every employee preferred working remotely.",
      "The company required all employees to return immediately."
    ],
    "grammar": [
      "The findings _____ that satisfaction improved, but they do not prove it.",
      [
        "suggest",
        "proves",
        "must"
      ],
      "suggest",
      "Suggest выражает осторожный вывод."
    ],
    "followup": [
      "The policy was flexible. _____, it created challenges for newcomers.",
      [
        "However",
        "Moreover",
        "Therefore"
      ],
      "However",
      "However противопоставляет два наблюдения."
    ]
  }
];

export const storyLessons:Lesson[]=stories.map(story=>{
  const words:Word[]=story.words.map(([word,translation,example])=>({word,translation,example,ipa:''}));
  const choices=(items:Question[]):Exercise[]=>items.map(([prompt,options,answer,explanation])=>({kind:'choice',prompt,options,answer,explanation}));
  const reading:Exercise[]=story.qa.map(([prompt,options,answer,explanation])=>({kind:'read',prompt,options,answer,explanation,passage:story.passage}));
  return {
    id:story.id,level:story.level,title:story.title,
    description:'Читаем историю, слушаем диалог и делаем выводы',
    explanation:story.intro,words,
    exercises:[
      ...reading,
      {kind:'listen',prompt:'Прослушай фразу из истории',audio:story.listening,options:story.listeningOptions,answer:story.listening,explanation:'Нужная фраза: '+story.listening},
      ...choices([story.grammar,story.followup]),
      {kind:'write',prompt:story.writing[0],answer:story.writing[1],explanation:'Правильный ответ: '+story.writing[1]+'. '+story.intro}
    ]
  };
});
