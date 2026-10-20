import type { Lesson } from './content';

/** Curated beginner lessons; IDs are stable for persisted study events. */
export const beginnerLessons: Lesson[] = [
  {
    id: 'a1-articles', level: 'A1', title: 'A, an и the',
    description: 'Учимся говорить о предметах',
    explanation: 'A ставим перед согласным звуком: a cat. An — перед гласным звуком: an apple. The используем, когда собеседник понимает, о каком конкретно предмете речь.',
    words: [{word:'apple',translation:'яблоко',ipa:'/ˈæpəl/',example:'I have an apple.'},{word:'umbrella',translation:'зонт',ipa:'/ʌmˈbrelə/',example:'This is an umbrella.'}],
    exercises: [
      {kind:'choice',prompt:'I have _____ apple.',options:['a','an','the'],answer:'an',explanation:'Apple начинается с гласного звука, поэтому an.'},
      {kind:'choice',prompt:'She has _____ cat.',options:['an','a','are'],answer:'a',explanation:'Cat начинается с согласного звука, поэтому a.'},
      {kind:'write',prompt:'Впиши артикль: It is _____ umbrella.',answer:'an',explanation:'Umbrella начинается с гласного звука.'},
      {kind:'read',prompt:'Что лежит на столе?',passage:'I have a book and an apple. The apple is on the table.',options:['An apple','A cat','An umbrella'],answer:'An apple',explanation:'The apple is on the table.'}
    ]
  },
  {
    id:'a1-daily-routine',level:'A1',title:'Мой обычный день',
    description:'Present Simple и повседневные привычки',
    explanation:'Present Simple описывает привычки: I work every day. С he/she/it добавляем -s: She works. Вопросы с you строим через do: Do you work?',
    words:[{word:'breakfast',translation:'завтрак',ipa:'/ˈbrekfəst/',example:'I eat breakfast at eight.'},{word:'usually',translation:'обычно',ipa:'/ˈjuːʒuəli/',example:'I usually get up at seven.'}],
    exercises:[
      {kind:'choice',prompt:'She _____ at eight.',options:['work','works','working'],answer:'works',explanation:'С she в Present Simple добавляем -s.'},
      {kind:'choice',prompt:'_____ you drink tea?',options:['Do','Does','Are'],answer:'Do',explanation:'С you вопрос в Present Simple начинается с do.'},
      {kind:'listen',prompt:'Во сколько человек встаёт?',audio:'I get up at seven every day.',options:['At seven','At eight','At nine'],answer:'At seven',explanation:'I get up at seven.'},
      {kind:'write',prompt:'Впиши: I _____ breakfast at eight.',answer:'eat',explanation:'С I используем начальную форму глагола: eat.'}
    ]
  },
  {
    id:'a1-places',level:'A1',title:'В моём городе',
    description:'There is, there are и места',
    explanation:'There is — есть один предмет. There are — есть несколько. There is a park. There are two shops. Предлоги: next to — рядом с, opposite — напротив.',
    words:[{word:'library',translation:'библиотека',ipa:'/ˈlaɪbrəri/',example:'The library is next to the park.'},{word:'street',translation:'улица',ipa:'/striːt/',example:'I live on this street.'}],
    exercises:[
      {kind:'choice',prompt:'There _____ two parks.',options:['is','are','am'],answer:'are',explanation:'С множественным числом используем there are.'},
      {kind:'choice',prompt:'There _____ a library.',options:['are','is','have'],answer:'is',explanation:'С одним предметом используем there is.'},
      {kind:'read',prompt:'Что находится рядом с парком?',passage:'My town has a small park. The library is next to the park. There are two shops opposite the library.',options:['A library','A school','A hospital'],answer:'A library',explanation:'The library is next to the park.'},
      {kind:'write',prompt:'Впиши: There _____ three shops.',answer:'are',explanation:'Three shops — множественное число.'}
    ]
  },
  {
    id:'a2-present-continuous',level:'A2',title:'Что происходит сейчас?',
    description:'Present Continuous в жизни',
    explanation:'Present Continuous: am/is/are + глагол с -ing. I am reading now. She is cooking. Для привычек используем Present Simple, для действия сейчас — Present Continuous.',
    words:[{word:'currently',translation:'в настоящее время',ipa:'/ˈkʌrəntli/',example:'I am currently studying.'},{word:'waiting',translation:'ожидание; ожидающий',ipa:'/ˈweɪtɪŋ/',example:'I am waiting for the bus.'}],
    exercises:[
      {kind:'choice',prompt:'She _____ cooking now.',options:['am','is','are'],answer:'is',explanation:'С she используем is + cooking.'},
      {kind:'choice',prompt:'They are _____ football.',options:['play','plays','playing'],answer:'playing',explanation:'После are нужен глагол с -ing.'},
      {kind:'listen',prompt:'Что человек делает сейчас?',audio:'I am waiting for the bus.',options:['Waiting for the bus','Driving a car','Reading a book'],answer:'Waiting for the bus',explanation:'I am waiting for the bus.'},
      {kind:'write',prompt:'Впиши: I _____ studying English now.',answer:'am',explanation:'С I используется am.'}
    ]
  },
  {
    id:'a2-comparatives',level:'A2',title:'Сравниваем вещи',
    description:'Bigger, cheaper, more interesting',
    explanation:'К коротким прилагательным обычно добавляем -er: small → smaller. Перед длинными ставим more: more interesting. После сравнительной формы часто идёт than.',
    words:[{word:'expensive',translation:'дорогой',ipa:'/ɪkˈspensɪv/',example:'This hotel is more expensive.'},{word:'comfortable',translation:'удобный',ipa:'/ˈkʌmftəbəl/',example:'This chair is more comfortable.'}],
    exercises:[
      {kind:'choice',prompt:'This bag is _____ than mine.',options:['big','bigger','biggest'],answer:'bigger',explanation:'Big → bigger, удваиваем g.'},
      {kind:'choice',prompt:'This book is _____ interesting.',options:['more','most','many'],answer:'more',explanation:'More interesting — сравнительная степень.'},
      {kind:'read',prompt:'Какой билет дешевле?',passage:'The bus ticket costs five pounds. The train ticket costs twelve pounds. The bus is cheaper.',options:['The bus ticket','The train ticket','They cost the same'],answer:'The bus ticket',explanation:'Five pounds is less than twelve pounds.'},
      {kind:'write',prompt:'Впиши: My house is _____ than yours. (small)',answer:'smaller',explanation:'Small → smaller.'}
    ]
  },
  {
    id:'a2-future-plans',level:'A2',title:'Планы на выходные',
    description:'Going to и будущее',
    explanation:'Be going to + глагол выражает план: I am going to visit my friend. Will часто используем для решения, принятого сейчас: I will help you.',
    words:[{word:'weekend',translation:'выходные',ipa:'/ˌwiːkˈend/',example:'We are going to travel this weekend.'},{word:'plan',translation:'план',ipa:'/plæn/',example:'I have a plan for Saturday.'}],
    exercises:[
      {kind:'choice',prompt:'We are going _____ visit our friends.',options:['to','for','at'],answer:'to',explanation:'Be going to + начальная форма глагола.'},
      {kind:'choice',prompt:'I think I _____ help you.',options:['will','am','do'],answer:'will',explanation:'Will help — решение помочь.'},
      {kind:'listen',prompt:'Что запланировано на субботу?',audio:'On Saturday, we are going to visit our grandparents.',options:['Visit grandparents','Go to work','Buy a car'],answer:'Visit grandparents',explanation:'We are going to visit our grandparents.'},
      {kind:'write',prompt:'Впиши: She is going _____ study tonight.',answer:'to',explanation:'Going to + study.'}
    ]
  }
];
