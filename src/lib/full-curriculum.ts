import { grammarPack } from './grammar-pack';
import {contextualExercises,topicContexts} from './topic-contexts';
import type { Lesson, Level, Exercise, Word } from './content';

/**
 * Offline-first CEFR curriculum expansion.
 * Each theme contains four authored vocabulary/context items and four scaffolded
 * sessions (recognition → listening → reading → recall).
 * This is a structured first full-length curriculum, not a substitute for expert
 * linguistic review or high-quality recorded audio.
 */
type Theme = { title: string; explanation: string; entries: string };
const themes: Record<Level, Theme[]> = {
  "A1": [
    {
      "title": "Знакомство",
      "explanation": "My name is Anna. I am from Kazakhstan.",
      "entries": "name^имя^My name is Anna.~country^страна^My country is Kazakhstan.~friend^друг^This is my friend.~hello^привет^Hello, my friend!"
    },
    {
      "title": "Вежливые слова",
      "explanation": "Please, thank you и excuse me помогают говорить вежливо.",
      "entries": "please^пожалуйста^Please open the door.~thanks^спасибо^Thanks for your help.~sorry^извините^Sorry, I am late.~welcome^добро пожаловать^Welcome to our home."
    },
    {
      "title": "Школьные вещи",
      "explanation": "This is my notebook. These are my pencils.",
      "entries": "pencil^карандаш^This pencil is blue.~notebook^тетрадь^My notebook is new.~desk^парта^The book is on the desk.~teacher^учитель^Our teacher is kind."
    },
    {
      "title": "Цвета",
      "explanation": "The sky is blue and the grass is green.",
      "entries": "red^красный^The apple is red.~blue^синий^The sky is blue.~green^зелёный^The grass is green.~yellow^жёлтый^The sun is yellow."
    },
    {
      "title": "Одежда",
      "explanation": "I am wearing a warm coat today.",
      "entries": "coat^пальто^My coat is warm.~shirt^рубашка^His shirt is white.~dress^платье^She wears a blue dress.~shoes^обувь^My shoes are new."
    },
    {
      "title": "Еда",
      "explanation": "I would like some bread and water.",
      "entries": "bread^хлеб^I eat bread for breakfast.~water^вода^I drink water every day.~rice^рис^We have rice for dinner.~cheese^сыр^I like cheese."
    },
    {
      "title": "Напитки",
      "explanation": "Would you like tea or coffee?",
      "entries": "tea^чай^I drink tea in the morning.~coffee^кофе^My father likes coffee.~juice^сок^She drinks orange juice.~milk^молоко^The child drinks milk."
    },
    {
      "title": "Дом",
      "explanation": "There is a table in the kitchen.",
      "entries": "kitchen^кухня^We cook in the kitchen.~bedroom^спальня^My bedroom is small.~window^окно^Please open the window.~door^дверь^Close the door, please."
    },
    {
      "title": "Мебель",
      "explanation": "The lamp is next to the sofa.",
      "entries": "table^стол^The cup is on the table.~chair^стул^Please sit on the chair.~sofa^диван^Our sofa is comfortable.~lamp^лампа^Turn on the lamp."
    },
    {
      "title": "Животные",
      "explanation": "The cat is sleeping under the tree.",
      "entries": "cat^кот^The cat is sleeping.~dog^собака^My dog likes to run.~bird^птица^A bird sings outside.~fish^рыба^The fish swims in the water."
    },
    {
      "title": "Погода",
      "explanation": "It is sunny today but rainy tomorrow.",
      "entries": "sunny^солнечно^It is sunny today.~rainy^дождливо^It is rainy outside.~windy^ветрено^It is windy in autumn.~cloudy^облачно^The sky is cloudy."
    },
    {
      "title": "Время",
      "explanation": "What time is it? It is seven o'clock.",
      "entries": "hour^час^The lesson lasts one hour.~minute^минута^Wait one minute.~today^сегодня^Today is Monday.~tomorrow^завтра^Tomorrow is Tuesday."
    },
    {
      "title": "Транспорт",
      "explanation": "I go to school by bus.",
      "entries": "bus^автобус^I go to work by bus.~train^поезд^The train is late.~bicycle^велосипед^My bicycle is red.~car^автомобиль^My family has a car."
    },
    {
      "title": "Магазин",
      "explanation": "How much is this orange?",
      "entries": "shop^магазин^This shop is open.~price^цена^The price is low.~money^деньги^I have some money.~cash^наличные^I pay in cash."
    },
    {
      "title": "Спорт",
      "explanation": "I play football with my friends.",
      "entries": "football^футбол^We play football on Sunday.~tennis^теннис^She plays tennis.~swimming^плавание^Swimming is fun.~running^бег^Running keeps me healthy."
    },
    {
      "title": "Здоровье",
      "explanation": "I am tired and need to rest.",
      "entries": "head^голова^My head hurts.~hand^рука^Wash your hands.~tired^уставший^I am tired today.~healthy^здоровый^I eat healthy food."
    }
  ],
  "A2": [
    {
      "title": "Путешествие в город",
      "explanation": "We arrived at the station yesterday.",
      "entries": "station^станция^The station is near the hotel.~platform^платформа^Our train leaves from platform two.~luggage^багаж^My luggage is heavy.~passport^паспорт^I have my passport."
    },
    {
      "title": "В аэропорту",
      "explanation": "Our flight was delayed.",
      "entries": "flight^рейс^Our flight leaves at nine.~departure^отправление^Check the departure time.~arrival^прибытие^The arrival was late.~boarding^посадка^Boarding begins soon."
    },
    {
      "title": "Гостиница",
      "explanation": "I booked a double room for two nights.",
      "entries": "reservation^бронирование^I have a reservation.~reception^ресепшен^Ask at reception.~key^ключ^Here is your room key.~towel^полотенце^I need a clean towel."
    },
    {
      "title": "Ресторан",
      "explanation": "Could we see the menu, please?",
      "entries": "menu^меню^Can I see the menu?~order^заказ^Our order is ready.~bill^счёт^Could we have the bill?~dessert^десерт^We shared a dessert."
    },
    {
      "title": "Покупки",
      "explanation": "Can I try this jacket on?",
      "entries": "size^размер^Do you have my size?~receipt^чек^Keep your receipt.~discount^скидка^There is a discount today.~refund^возврат денег^I asked for a refund."
    },
    {
      "title": "Рабочий день",
      "explanation": "I have a meeting after lunch.",
      "entries": "meeting^встреча^The meeting starts at ten.~deadline^срок сдачи^Our deadline is Friday.~colleague^коллега^My colleague is helpful.~schedule^расписание^Check your schedule."
    },
    {
      "title": "Домашние дела",
      "explanation": "I have already cleaned the kitchen.",
      "entries": "laundry^стирка^I do laundry on Saturday.~vacuum^пылесосить^I vacuum the floor.~tidy^прибирать^Please tidy your room.~repair^ремонтировать^We need to repair the door."
    },
    {
      "title": "Выходные",
      "explanation": "We went hiking last weekend.",
      "entries": "picnic^пикник^We had a picnic in the park.~hiking^пеший поход^Hiking is my hobby.~museum^музей^We visited a museum.~concert^концерт^The concert was great."
    },
    {
      "title": "Ориентация в городе",
      "explanation": "Turn left at the traffic lights.",
      "entries": "corner^угол^Turn right at the corner.~crossing^переход^Use the pedestrian crossing.~straight^прямо^Go straight ahead.~opposite^напротив^The bank is opposite the school."
    },
    {
      "title": "Учёба",
      "explanation": "I have been studying English for a year.",
      "entries": "exam^экзамен^I passed the exam.~course^курс^She joined a course.~revision^повторение^Revision helps me remember.~progress^прогресс^I can see my progress."
    },
    {
      "title": "Технологии",
      "explanation": "I downloaded the app yesterday.",
      "entries": "password^пароль^Keep your password private.~download^скачивать^Download the document.~screen^экран^The screen is bright.~message^сообщение^I sent a message."
    },
    {
      "title": "Природа",
      "explanation": "We walked through a beautiful forest.",
      "entries": "forest^лес^We walked through the forest.~lake^озеро^The lake is very deep.~mountain^гора^The mountain is high.~valley^долина^A river runs through the valley."
    },
    {
      "title": "Самочувствие",
      "explanation": "I have had a headache since morning.",
      "entries": "headache^головная боль^I have a headache.~appointment^приём^I made a doctor's appointment.~medicine^лекарство^Take your medicine.~recover^восстанавливаться^I hope you recover soon."
    },
    {
      "title": "События",
      "explanation": "I was cooking when the phone rang.",
      "entries": "celebration^праздник^The celebration was lovely.~invitation^приглашение^I received an invitation.~guest^гость^Every guest was happy.~surprise^сюрприз^It was a nice surprise."
    },
    {
      "title": "Планы",
      "explanation": "We are going to move next year.",
      "entries": "decision^решение^That is an important decision.~future^будущее^Think about your future.~goal^цель^My goal is to speak English.~prepare^готовить^I need to prepare for tomorrow."
    },
    {
      "title": "Опыт",
      "explanation": "Have you ever tried skiing?",
      "entries": "experience^опыт^It was a useful experience.~abroad^за границей^She has worked abroad.~recently^недавно^I have recently moved.~already^уже^I have already finished."
    }
  ],
  "B1": [
    {
      "title": "Дискуссия",
      "explanation": "I see your point, but I disagree.",
      "entries": "opinion^мнение^Everyone has an opinion.~argument^аргумент^Support your argument with facts.~agree^соглашаться^I agree with you.~disagree^не соглашаться^I politely disagree."
    },
    {
      "title": "Образование",
      "explanation": "Education creates new opportunities.",
      "entries": "qualification^квалификация^She earned a qualification.~research^исследование^The research took a year.~lecture^лекция^I attended a lecture.~assignment^задание^The assignment is due tomorrow."
    },
    {
      "title": "Карьера",
      "explanation": "She applied for a position last week.",
      "entries": "career^карьера^He wants to change his career.~interview^собеседование^The interview went well.~salary^зарплата^The salary is competitive.~promotion^повышение^She received a promotion."
    },
    {
      "title": "Работа в команде",
      "explanation": "We need to cooperate to finish on time.",
      "entries": "cooperate^сотрудничать^We cooperate on projects.~responsibility^ответственность^Take responsibility for your work.~feedback^обратная связь^I appreciate your feedback.~conflict^конфликт^We resolved the conflict."
    },
    {
      "title": "Экология",
      "explanation": "We should reduce plastic waste.",
      "entries": "pollution^загрязнение^Air pollution is a problem.~recycle^перерабатывать^We recycle paper and glass.~climate^климат^The climate is changing.~sustainable^устойчивый^We need sustainable solutions."
    },
    {
      "title": "Здоровые привычки",
      "explanation": "Regular exercise improves wellbeing.",
      "entries": "nutrition^питание^Good nutrition matters.~routine^режим^A routine helps me sleep.~stress^стресс^Stress can affect health.~balance^баланс^Work-life balance matters."
    },
    {
      "title": "Финансы",
      "explanation": "We should compare costs before buying.",
      "entries": "budget^бюджет^We created a monthly budget.~expense^расход^Rent is our largest expense.~saving^сбережение^Saving takes discipline.~income^доход^Our income has increased."
    },
    {
      "title": "Новости",
      "explanation": "The article reported a major change.",
      "entries": "headline^заголовок^The headline caught my attention.~source^источник^Check the original source.~report^сообщать^The paper reported the news.~evidence^доказательства^There is no clear evidence."
    },
    {
      "title": "Культура",
      "explanation": "Traditions can differ across regions.",
      "entries": "tradition^традиция^This tradition is centuries old.~custom^обычай^It is a local custom.~heritage^наследие^We protect cultural heritage.~diversity^разнообразие^Diversity makes communities stronger."
    },
    {
      "title": "Путешествия и проблемы",
      "explanation": "Our luggage was lost during the transfer.",
      "entries": "delay^задержка^The delay lasted an hour.~complaint^жалоба^I made a formal complaint.~refund^возврат^They offered a refund.~alternative^альтернатива^We found an alternative route."
    },
    {
      "title": "Отношения",
      "explanation": "Trust develops through honest communication.",
      "entries": "trust^доверие^Trust takes time to build.~support^поддержка^Friends offer support.~misunderstanding^недопонимание^We cleared up the misunderstanding.~respect^уважение^Mutual respect is essential."
    },
    {
      "title": "Решения",
      "explanation": "We considered several options before deciding.",
      "entries": "option^вариант^We have three options.~consequence^последствие^Consider every consequence.~advantage^преимущество^This option has one advantage.~drawback^недостаток^Cost is the main drawback."
    },
    {
      "title": "Наука",
      "explanation": "The experiment produced unexpected results.",
      "entries": "experiment^эксперимент^The experiment was repeated.~result^результат^The result surprised us.~theory^теория^The theory explains the effect.~method^метод^We used a reliable method."
    },
    {
      "title": "Технологии и общество",
      "explanation": "Digital tools have changed how we work.",
      "entries": "privacy^конфиденциальность^Privacy matters online.~access^доступ^Not everyone has internet access.~device^устройство^My device needs an update.~innovation^инновация^Innovation creates new tools."
    },
    {
      "title": "Истории прошлого",
      "explanation": "The building had been empty for years.",
      "entries": "witness^свидетель^A witness described the event.~memory^воспоминание^That is a happy memory.~incident^происшествие^The incident happened at night.~investigate^расследовать^They investigated the incident."
    },
    {
      "title": "Личные цели",
      "explanation": "If I had more time, I would volunteer.",
      "entries": "motivation^мотивация^Motivation can change.~confidence^уверенность^Practice builds confidence.~achievement^достижение^This is a major achievement.~challenge^испытание^It was a difficult challenge."
    }
  ],
  "B2": [
    {
      "title": "Аргументированное эссе",
      "explanation": "A convincing essay supports every claim.",
      "entries": "thesis^тезис^The thesis is clearly stated.~counterargument^контраргумент^Address the counterargument fairly.~coherence^связность^Coherence improves the essay.~conclusion^вывод^The conclusion follows the evidence."
    },
    {
      "title": "Критическое мышление",
      "explanation": "We should question unsupported assumptions.",
      "entries": "assumption^предположение^The assumption may be false.~bias^предвзятость^Bias can distort judgement.~inference^вывод^That inference is reasonable.~validity^обоснованность^We questioned the validity of the claim."
    },
    {
      "title": "Экономика",
      "explanation": "Inflation affects household purchasing power.",
      "entries": "inflation^инфляция^Inflation has increased prices.~recession^рецессия^A recession may reduce employment.~investment^инвестиция^Investment involves risk.~productivity^производительность^Productivity has improved."
    },
    {
      "title": "Бизнес-переговоры",
      "explanation": "Both sides reached a compromise.",
      "entries": "negotiation^переговоры^The negotiation took hours.~concession^уступка^Each side made a concession.~proposal^предложение^They rejected the proposal.~compromise^компромисс^We reached a compromise."
    },
    {
      "title": "Политика и общество",
      "explanation": "Public policy can have unintended effects.",
      "entries": "legislation^законодательство^New legislation was introduced.~accountability^подотчётность^Accountability builds trust.~institution^институт^The institution changed its rules.~reform^реформа^The reform took several years."
    },
    {
      "title": "Устойчивое развитие",
      "explanation": "Long-term planning requires sustainable choices.",
      "entries": "emission^выброс^Carbon emissions must be reduced.~biodiversity^биоразнообразие^Biodiversity is declining.~renewable^возобновляемый^Solar power is renewable.~conservation^сохранение^Conservation protects habitats."
    },
    {
      "title": "Этика",
      "explanation": "The decision raises difficult ethical questions.",
      "entries": "dilemma^дилемма^It was a moral dilemma.~integrity^честность^Integrity matters in leadership.~consent^согласие^Consent must be informed.~principle^принцип^He refused to abandon his principles."
    },
    {
      "title": "Научное исследование",
      "explanation": "The findings require further investigation.",
      "entries": "hypothesis^гипотеза^The hypothesis was tested.~correlation^корреляция^Correlation is not causation.~sample^выборка^The sample was too small.~replicate^воспроизводить^Other teams could not replicate the result."
    },
    {
      "title": "Искусственный интеллект",
      "explanation": "Automation may reshape the labour market.",
      "entries": "algorithm^алгоритм^The algorithm ranks results.~automation^автоматизация^Automation saves time.~transparency^прозрачность^Transparency supports public trust.~oversight^надзор^Human oversight remains necessary."
    },
    {
      "title": "Средства массовой информации",
      "explanation": "Misleading headlines can distort public debate.",
      "entries": "misinformation^дезинформация^Misinformation spreads quickly.~credibility^достоверность^The report lacks credibility.~editorial^редакционный^The editorial criticised the policy.~coverage^освещение^Media coverage was extensive."
    },
    {
      "title": "Литература",
      "explanation": "The narrator reveals an unreliable perspective.",
      "entries": "narrator^рассказчик^The narrator may be unreliable.~metaphor^метафора^The metaphor suggests loss.~ambiguity^неоднозначность^The ending creates ambiguity.~interpretation^интерпретация^Her interpretation was convincing."
    },
    {
      "title": "Психология",
      "explanation": "Cognitive biases influence everyday decisions.",
      "entries": "perception^восприятие^Perception can be selective.~resilience^устойчивость^Resilience develops through practice.~behaviour^поведение^Behaviour changes with context.~impulse^импульс^She resisted the impulse."
    },
    {
      "title": "Глобализация",
      "explanation": "Global trade creates both benefits and risks.",
      "entries": "interdependence^взаимозависимость^Economic interdependence is growing.~migration^миграция^Migration has many causes.~inequality^неравенство^Inequality remains a concern.~supply^поставка^The supply chain was disrupted."
    },
    {
      "title": "Право и ответственность",
      "explanation": "The organisation must comply with the law.",
      "entries": "liability^ответственность по закону^The company accepted liability.~compliance^соблюдение^Compliance is mandatory.~regulation^регулирование^The regulation applies nationwide.~dispute^спор^They settled the dispute."
    },
    {
      "title": "Лидерство",
      "explanation": "Effective leaders adapt to changing circumstances.",
      "entries": "delegation^делегирование^Delegation empowers the team.~initiative^инициатива^She showed initiative.~mentorship^наставничество^Mentorship improves confidence.~adaptability^гибкость^Adaptability is essential."
    },
    {
      "title": "Будущее общества",
      "explanation": "Technological change poses complex challenges.",
      "entries": "uncertainty^неопределённость^We must plan for uncertainty.~scenario^сценарий^We considered several scenarios.~implication^следствие^The implications are significant.~prospect^перспектива^The prospect is encouraging."
    }
  ]
};

const phases = ['Слова и выражения','Слушаем и узнаём','Читаем в контексте','Закрепляем на практике'] as const;
function decode(entries: string): Word[] {
  return entries.split('~').map(item => {
    const [word, translation, example] = item.split('^');
    if (!word || !translation || !example) throw Error('Incomplete curriculum entry');
    return { word, translation, example, ipa: '' };
  });
}
function choice(prompt: string, options: string[], answer: string, explanation: string): Exercise {
  return { kind: 'choice', prompt, options, answer, explanation };
}
function buildExercises(words: Word[], phase: number, level: Level, topicIndex: number): Exercise[] {
  const rotated = [...words.slice(phase % words.length), ...words.slice(0, phase % words.length)];
  const questions: Exercise[] = [];
  // Five recognition items, with the first repeated in a different direction.
  for (let i = 0; i < 4; i++) {
    const item = rotated[i];
    const others = rotated.filter(x => x.word !== item.word);
    const options = [item.translation, others[(i + 1) % others.length].translation, others[(i + 2) % others.length].translation];
    questions.push(choice(`Как перевести «${item.word}»?`, options, item.translation, `${item.word} — ${item.translation}. Пример: ${item.example}`));
  }
  for (let i = 0; i < 2; i++) {
    const item = rotated[(i + phase) % words.length];
    questions.push(choice(`Выбери английское слово: «${item.translation}»`, [item.word, ...rotated.filter(x => x.word !== item.word).slice(0, 2).map(x => x.word)], item.word, `Правильно: ${item.word}. ${item.example}`));
  }
  // Listening uses complete contextual sentences rather than a one-word audio quiz.
  for (let i = 0; i < 2; i++) {
    const item = rotated[(i + 1) % words.length];
    const alternatives = rotated.filter(x => x.word !== item.word).slice(0, 2).map(x => x.example);
    questions.push({
      kind:'listen',
      prompt:'Какое предложение ты услышал?',
      audio:item.example,
      options:[item.example, ...alternatives],
      answer:item.example,
      explanation:`Ты услышал: «${item.example}» Слово ${item.word} означает «${item.translation}».`
    });
  }
  // Reading now involves scanning a four-sentence text rather than one isolated line.
  const reading = rotated[phase % words.length];
  const passage = rotated.map(item => item.example).join(' ');
  const options = [reading.example, 'There is no information about this in the text.', 'All the sentences describe the same person.'];
  questions.push({
    kind:'read',
    prompt:`Какое предложение в тексте содержит слово «${reading.word}»?`,
    passage,
    options,
    answer:reading.example,
    explanation:`Найди в тексте: «${reading.example}». Здесь ${reading.word} — «${reading.translation}».`
  });
  const spelling = rotated[(phase+2)%words.length];
  questions.push({kind:'write', prompt:`Напиши по-английски: «${spelling.translation}».`, answer:spelling.word, explanation:`${spelling.translation} — ${spelling.word}.`});
  // Fourth stage mixes vocabulary recall with a level-appropriate grammar question.
  // This is deterministic and keeps the original exercise count and stored mistake indices.
  if (phase === 3) {
    const scoped = grammarPack.filter(lesson => lesson.level === level);
    const grammarLesson = scoped[topicIndex % scoped.length];
    const grammarItem = grammarLesson.exercises.find(exercise => exercise.kind === 'choice');
    if (grammarItem) questions[5] = {
      ...grammarItem,
      explanation: `Грамматика: ${grammarLesson.title}. ${grammarItem.explanation}`
    };
  }
  return questions;
}

/** 256 staged lessons; original 2,560 tasks plus 768 contextual tasks, appended for stable history. */
export const fullCurriculum: Lesson[] = (Object.entries(themes) as [Level, Theme[]][]).flatMap(([level, topics]) =>
  topics.flatMap((theme, themeIndex) => {
    const words = decode(theme.entries);
    return phases.map((phaseTitle, phase) => ({
      id: `curr-${level.toLowerCase()}-${String(themeIndex+1).padStart(2,'0')}-${phase+1}`,
      level,
      title: `${theme.title}: ${phaseTitle}`,
      description: `Тема ${themeIndex+1} · этап ${phase+1} из 4`,
      explanation: `${theme.explanation} Освой новую лексику в контексте: ${words.map(w=>w.word).join(', ')}.`,
      words: phase === 0 ? words : [],
      exercises: [...buildExercises(words, phase, level, themeIndex),...contextualExercises(level,themeIndex,phase)],
      practicePrompt:topicContexts[level][themeIndex].writing,
    }));
  })
);
