import type {Exercise,Lesson,Level,Word} from './content';

type Turn=[string,string[],string,string];
type Scenario={level:Level;id:string;title:string;description:string;explanation:string;words:[string,string,string][];turns:Turn[]};
const scenarios:Scenario[]=[
  {
    "level": "A1",
    "id": "conversation-a1-shop",
    "title": "Рыжик в магазине",
    "description": "Вежливо покупаем продукты",
    "explanation": "В магазине говори Can I have...? (Можно мне...?), How much is...? (Сколько стоит...?), Here you are (Вот, пожалуйста). Отвечай по смыслу реплики.",
    "words": [
      [
        "change",
        "сдача",
        "Here is your change."
      ],
      [
        "receipt",
        "чек",
        "May I have a receipt?"
      ]
    ],
    "turns": [
      [
        "Рыжик: Hello! Can I help you?",
        [
          "Yes, please. I need some apples.",
          "I was at home yesterday.",
          "I cannot speak Russian."
        ],
        "Yes, please. I need some apples.",
        "Вежливый ответ на Can I help you? — Yes, please."
      ],
      [
        "Рыжик: How many apples would you like?",
        [
          "Three, please.",
          "At three o'clock.",
          "In the kitchen."
        ],
        "Three, please.",
        "How many спрашивает количество."
      ],
      [
        "Рыжик: Red or green apples?",
        [
          "Red ones, please.",
          "I am twenty.",
          "My brother is tall."
        ],
        "Red ones, please.",
        "Нужно выбрать цвет яблок."
      ],
      [
        "Рыжик: Anything else?",
        [
          "A bottle of water, please.",
          "It is Monday.",
          "I live near here."
        ],
        "A bottle of water, please.",
        "Anything else? — Что-нибудь ещё?"
      ],
      [
        "Рыжик: That will be six pounds.",
        [
          "Here you are.",
          "My name is Alex.",
          "It is cloudy."
        ],
        "Here you are.",
        "Here you are — вот, пожалуйста, при передаче денег."
      ],
      [
        "Рыжик: Would you like a receipt?",
        [
          "Yes, please.",
          "I was reading.",
          "She is happy."
        ],
        "Yes, please.",
        "Предложение чека: Yes, please."
      ],
      [
        "Рыжик: Here is your change.",
        [
          "Thank you!",
          "I go to school.",
          "No, I am not."
        ],
        "Thank you!",
        "За сдачу вежливо благодарят."
      ],
      [
        "Рыжик: Have a nice day!",
        [
          "You too!",
          "Six pounds.",
          "Two apples."
        ],
        "You too!",
        "You too! — И вам!"
      ]
    ]
  },
  {
    "level": "A2",
    "id": "conversation-a2-hotel",
    "title": "Бронирование гостиницы",
    "description": "Решаем бытовые вопросы в поездке",
    "explanation": "I have a reservation — у меня бронирование. Could you...? — вежливая просьба. I'd like to... — я хотел бы... Используй понятные ответы по ситуации.",
    "words": [
      [
        "reservation",
        "бронирование",
        "I have a reservation."
      ],
      [
        "available",
        "свободный",
        "Is a room available?"
      ]
    ],
    "turns": [
      [
        "Рыжик: Good evening. How can I help you?",
        [
          "I have a reservation under the name Alex.",
          "I have never flown a plane.",
          "I played tennis yesterday."
        ],
        "I have a reservation under the name Alex.",
        "При заселении сообщают о бронировании."
      ],
      [
        "Рыжик: Could I see your passport?",
        [
          "Of course. Here it is.",
          "The room is very large.",
          "I do not like buses."
        ],
        "Of course. Here it is.",
        "Сотрудник просит показать паспорт."
      ],
      [
        "Рыжик: You booked a room for two nights, correct?",
        [
          "Yes, that's correct.",
          "I have two brothers.",
          "It is almost noon."
        ],
        "Yes, that's correct.",
        "Подтверждаем срок бронирования."
      ],
      [
        "Рыжик: Would you prefer a quiet room?",
        [
          "Yes, if one is available.",
          "I went yesterday.",
          "I can swim."
        ],
        "Yes, if one is available.",
        "Ответ на вопрос о тихом номере."
      ],
      [
        "Рыжик: Your room is on the third floor.",
        [
          "Is there a lift?",
          "I have a headache.",
          "That is my favourite film."
        ],
        "Is there a lift?",
        "Уместно уточнить, есть ли лифт."
      ],
      [
        "Рыжик: Breakfast is served from seven to ten.",
        [
          "Thank you. Where is the restaurant?",
          "The train was late.",
          "I would buy a bicycle."
        ],
        "Thank you. Where is the restaurant?",
        "Уместно спросить, где завтракать."
      ],
      [
        "Рыжик: The restaurant is next to reception.",
        [
          "Great, thank you!",
          "I dislike winter.",
          "There were three cats."
        ],
        "Great, thank you!",
        "На ответ о местоположении благодарим."
      ],
      [
        "Рыжик: Please call reception if you need anything.",
        [
          "I will. Thank you for your help.",
          "I had called yesterday.",
          "I do not have a car."
        ],
        "I will. Thank you for your help.",
        "Вежливое завершение беседы."
      ]
    ]
  },
  {
    "level": "B1",
    "id": "conversation-b1-interview",
    "title": "Собеседование на работу",
    "description": "Объясняем опыт и задаём вопросы",
    "explanation": "На собеседовании приводим конкретные примеры: I have worked...; I was responsible for...; I would like to... Отвечай содержательно, с учётом контекста.",
    "words": [
      [
        "strength",
        "сильная сторона",
        "Communication is my strength."
      ],
      [
        "deadline",
        "срок",
        "We met the deadline."
      ]
    ],
    "turns": [
      [
        "Рыжик: Could you tell me about your previous role?",
        [
          "I was responsible for coordinating a small team.",
          "I have a red bicycle.",
          "The museum closes at five."
        ],
        "I was responsible for coordinating a small team.",
        "Вопрос об опыте требует описания обязанностей."
      ],
      [
        "Рыжик: What was your biggest achievement?",
        [
          "I helped deliver a project two weeks early.",
          "I drink tea every day.",
          "My favourite colour is blue."
        ],
        "I helped deliver a project two weeks early.",
        "Нужно привести конкретное достижение."
      ],
      [
        "Рыжик: How do you usually handle a tight deadline?",
        [
          "I prioritise tasks and communicate risks early.",
          "I never answer emails.",
          "I would like to visit Paris."
        ],
        "I prioritise tasks and communicate risks early.",
        "Уместно объяснить рабочую стратегию."
      ],
      [
        "Рыжик: Can you describe a problem you solved?",
        [
          "Our system failed, so I organised a temporary workaround.",
          "There is a shop near my home.",
          "I was born in spring."
        ],
        "Our system failed, so I organised a temporary workaround.",
        "Приведи ситуацию и действие для решения проблемы."
      ],
      [
        "Рыжик: Why are you interested in this position?",
        [
          "It matches my skills and offers room to develop.",
          "My train is late today.",
          "We are going to the cinema."
        ],
        "It matches my skills and offers room to develop.",
        "Назови связь должности с навыками и целями."
      ],
      [
        "Рыжик: What would you improve about your teamwork?",
        [
          "I would ask for feedback more regularly.",
          "I can count to ten.",
          "Yesterday was sunny."
        ],
        "I would ask for feedback more regularly.",
        "Уместна рефлексия и конкретный план развития."
      ],
      [
        "Рыжик: Do you have any questions for us?",
        [
          "How does your team measure success?",
          "What is your favourite animal?",
          "Is the park open on Sunday?"
        ],
        "How does your team measure success?",
        "Вопрос о критериях успеха связан с ролью."
      ],
      [
        "Рыжик: Thank you for your time.",
        [
          "Thank you. I look forward to hearing from you.",
          "No, I didn't buy milk.",
          "A ticket to the station, please."
        ],
        "Thank you. I look forward to hearing from you.",
        "Вежливое завершение собеседования."
      ]
    ]
  },
  {
    "level": "B2",
    "id": "conversation-b2-debate",
    "title": "Дебаты: работа из дома",
    "description": "Аргументируем и признаём ограничения",
    "explanation": "При аргументации различаем утверждения и доказательства: The evidence suggests...; However...; A potential drawback is... Выбираем осторожные и логически связанные реплики.",
    "words": [
      [
        "trade-off",
        "компромисс между выгодами",
        "Every policy involves trade-offs."
      ],
      [
        "evidence",
        "доказательства",
        "We need reliable evidence."
      ]
    ],
    "turns": [
      [
        "Рыжик: Should every company allow employees to work remotely?",
        [
          "It depends on the role and the evidence available.",
          "Every worker certainly becomes less productive.",
          "All offices should close tomorrow."
        ],
        "It depends on the role and the evidence available.",
        "Взвешенный ответ учитывает контекст и данные."
      ],
      [
        "Рыжик: Supporters say remote work improves wellbeing.",
        [
          "That may be true, although experiences differ across teams.",
          "That proves productivity always increases.",
          "Wellbeing cannot be discussed."
        ],
        "That may be true, although experiences differ across teams.",
        "Признаём аргумент, не преувеличивая вывод."
      ],
      [
        "Рыжик: What evidence would strengthen that claim?",
        [
          "Longitudinal data comparing similar teams could help.",
          "A single anonymous comment proves everything.",
          "We do not need a comparison."
        ],
        "Longitudinal data comparing similar teams could help.",
        "Сопоставимые данные во времени более убедительны."
      ],
      [
        "Рыжик: Some managers worry about new employees.",
        [
          "They may need structured mentoring and opportunities for informal learning.",
          "New employees never need guidance.",
          "Mentoring is unrelated to onboarding."
        ],
        "They may need structured mentoring and opportunities for informal learning.",
        "Учитываем положение новых сотрудников."
      ],
      [
        "Рыжик: Does a positive survey prove the policy works?",
        [
          "Not necessarily; voluntary responses may introduce selection bias.",
          "Yes, any survey proves causation.",
          "Only negative surveys are trustworthy."
        ],
        "Not necessarily; voluntary responses may introduce selection bias.",
        "Опрос может страдать от смещения выборки."
      ],
      [
        "Рыжик: What might be a fair compromise?",
        [
          "Shared office days with flexibility and clear exceptions.",
          "One rule without any exceptions.",
          "Cancel the policy without collecting evidence."
        ],
        "Shared office days with flexibility and clear exceptions.",
        "Компромисс сочетает сотрудничество и гибкость."
      ],
      [
        "Рыжик: How would you evaluate the new approach?",
        [
          "Track retention, collaboration and wellbeing over time.",
          "Ask just one employee once.",
          "Measure only hours spent in the office."
        ],
        "Track retention, collaboration and wellbeing over time.",
        "Нужно учитывать разные показатели на протяжении времени."
      ],
      [
        "Рыжик: Can you summarise your position?",
        [
          "Hybrid work may be beneficial, provided its trade-offs are monitored.",
          "Hybrid work always fails.",
          "The issue has no practical consequences."
        ],
        "Hybrid work may be beneficial, provided its trade-offs are monitored.",
        "Вывод осторожный, условный и соответствует аргументам."
      ]
    ]
  }
];

/** Curated branching-style response choices with spoken prompts. No microphone permission needed. */
export const conversationLessons:Lesson[]=scenarios.map(scene=>{
 const words:Word[]=scene.words.map(([word,translation,example])=>({word,translation,example,ipa:''}));
 const exercises:Exercise[]=scene.turns.map(([prompt,options,answer,explanation],index)=>({
   kind:'dialogue',
   prompt:'Выбери подходящую реплику',
   passage:prompt,
   audio:prompt.slice(prompt.indexOf(':')+1).trim(),
   options,
   answer,
   explanation:`Шаг ${index+1}: ${explanation}`
 }));
 return {id:scene.id,level:scene.level,title:scene.title,description:scene.description,explanation:scene.explanation,words,exercises};
});
