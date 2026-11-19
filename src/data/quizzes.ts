export type QuizQuestion = {
  question: { en: string; mn: string };
  options: { en: string; mn: string }[];
  correctIndex: number;
  explanation: { en: string; mn: string };
};

export type QuizDifficulty = 'easy' | 'medium' | 'hard';

export type Quiz = {
  id: string;
  icon: string;
  color: string;
  difficulty: QuizDifficulty;
  title: { en: string; mn: string };
  description: { en: string; mn: string };
  questions: QuizQuestion[];
};

export const quizzes: Quiz[] = [
  {
    id: 'science-basics',
    icon: 'Atom',
    color: 'accent',
    difficulty: { en: 'Easy', mn: 'Хялбар' },
    title: {
      en: 'Science Basics',
      mn: 'Шинжлэх ухааны үндэс',
    },
    description: {
      en: 'Test your knowledge of the scientific method, biology, and physics.',
      mn: 'Шинжлэх ухааны арга, биологи, физикийн мэдлэгээ шалга.',
    },
    questions: [
      {
        question: {
          en: 'What is the first step of the scientific method?',
          mn: 'Шинжлэх ухааны аргын эхний алхам юу вэ?',
        },
        options: [
          { en: 'Form a hypothesis', mn: 'Таамаг гаргах' },
          { en: 'Make an observation', mn: 'Ажиглалт хийх' },
          { en: 'Conduct an experiment', mn: 'Туршилт хийх' },
          { en: 'Draw a conclusion', mn: 'Дүгнэлт гаргах' },
        ],
        correctIndex: 1,
        explanation: {
          en: 'The scientific method starts with making an observation about the natural world.',
          mn: 'Шинжлэх ухааны арга байгалийн ертөнцийг ажиглахаас эхэлдэг.',
        },
      },
      {
        question: {
          en: 'What gas do plants absorb from the atmosphere for photosynthesis?',
          mn: 'Ургамал фотосинтез хийхээр агаар мандалас ямар хий шингээдэг вэ?',
        },
        options: [
          { en: 'Oxygen', mn: 'Хүчилтөрөгч' },
          { en: 'Nitrogen', mn: 'Азот' },
          { en: 'Carbon dioxide', mn: 'Нүүрсхүчлийн хий' },
          { en: 'Hydrogen', mn: 'Устөрөгч' },
        ],
        correctIndex: 2,
        explanation: {
          en: 'Plants absorb carbon dioxide and release oxygen during photosynthesis.',
          mn: 'Ургамал фотосинтезийн үед нүүрсхүчлийн хий шингээж, хүчилтөрөгч ялгаруулдаг.',
        },
      },
      {
        question: {
          en: 'What is the chemical symbol for water?',
          mn: 'Усны химийн тэмдэглэгээ юу вэ?',
        },
        options: [
          { en: 'CO2', mn: 'CO2' },
          { en: 'H2O', mn: 'H2O' },
          { en: 'O2', mn: 'O2' },
          { en: 'NaCl', mn: 'NaCl' },
        ],
        correctIndex: 1,
        explanation: {
          en: 'Water is H2O — two hydrogen atoms bonded to one oxygen atom.',
          mn: 'Ус нь H2O — хоёр устөрөгчийн атом нэг хүчилтөрөгчийн атомтай холбогдсон.',
        },
      },
      {
        question: {
          en: 'Which planet is known as the "Red Planet"?',
          mn: '"Улаан гараг" гэж ямар гарагийг нэрлэдэг вэ?',
        },
        options: [
          { en: 'Venus', mn: 'Сугар' },
          { en: 'Jupiter', mn: 'Бар' },
          { en: 'Mars', mn: 'Ангараг' },
          { en: 'Saturn', mn: 'Санч' },
        ],
        correctIndex: 2,
        explanation: {
          en: 'Mars is called the Red Planet because of its reddish appearance from iron oxide.',
          mn: 'Ангараг гарагийн гадаргуу дахь төмрийн исэлийн улмаас улаавтар өнгөтэй болсон.',
        },
      },
      {
        question: {
          en: 'What force keeps objects on the ground?',
          mn: 'Юу нь юмсыг газар дээр барьдаг вэ?',
        },
        options: [
          { en: 'Magnetism', mn: 'Соронзон хүч' },
          { en: 'Gravity', mn: 'Таталцлын хүч' },
          { en: 'Friction', mn: 'Үрэлтийн хүч' },
          { en: 'Inertia', mn: 'Инерц' },
        ],
        correctIndex: 1,
        explanation: {
          en: 'Gravity is the force that pulls objects toward the center of the Earth.',
          mn: 'Таталцлын хүч нь юмсыг дэлхийн төв рүү татдаг.',
        },
      },
    ],
  },
  {
    id: 'math-quiz',
    icon: 'Calculator',
    color: 'brand',
    difficulty: { en: 'Medium', mn: 'Дунд' },
    title: {
      en: 'Mathematics Challenge',
      mn: 'Математикийн сорилт',
    },
    description: {
      en: 'Test your skills in arithmetic, algebra, and geometry.',
      mn: 'Арифметик, алгебр, геометрийн чадвараа шалга.',
    },
    questions: [
      {
        question: {
          en: 'What is 15% of 200?',
          mn: '200-ын 15% хэд вэ?',
        },
        options: [
          { en: '15', mn: '15' },
          { en: '25', mn: '25' },
          { en: '30', mn: '30' },
          { en: '45', mn: '45' },
        ],
        correctIndex: 2,
        explanation: {
          en: '15% of 200 = 0.15 × 200 = 30.',
          mn: '200-ын 15% = 0.15 × 200 = 30.',
        },
      },
      {
        question: {
          en: 'If x + 7 = 12, what is x?',
          mn: 'x + 7 = 12 бол x хэд вэ?',
        },
        options: [
          { en: '3', mn: '3' },
          { en: '5', mn: '5' },
          { en: '7', mn: '7' },
          { en: '19', mn: '19' },
        ],
        correctIndex: 1,
        explanation: {
          en: 'Subtract 7 from both sides: x = 12 - 7 = 5.',
          mn: 'Хоёр талаас 7 хасана: x = 12 - 7 = 5.',
        },
      },
      {
        question: {
          en: 'What is the area of a triangle with base 8 and height 6?',
          mn: 'Суурь 8, өндөр 6 гурвалжны талбай хэд вэ?',
        },
        options: [
          { en: '24', mn: '24' },
          { en: '48', mn: '48' },
          { en: '14', mn: '14' },
          { en: '32', mn: '32' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Area = (base × height) / 2 = (8 × 6) / 2 = 24.',
          mn: 'Талбай = (суурь × өндөр) / 2 = (8 × 6) / 2 = 24.',
        },
      },
      {
        question: {
          en: 'What is 7 × 8?',
          mn: '7 × 8 хэд вэ?',
        },
        options: [
          { en: '54', mn: '54' },
          { en: '56', mn: '56' },
          { en: '58', mn: '58' },
          { en: '64', mn: '64' },
        ],
        correctIndex: 1,
        explanation: {
          en: '7 × 8 = 56.',
          mn: '7 × 8 = 56.',
        },
      },
      {
        question: {
          en: 'What is the value of 2³?',
          mn: '2³ хэд вэ?',
        },
        options: [
          { en: '6', mn: '6' },
          { en: '8', mn: '8' },
          { en: '9', mn: '9' },
          { en: '16', mn: '16' },
        ],
        correctIndex: 1,
        explanation: {
          en: '2³ = 2 × 2 × 2 = 8.',
          mn: '2³ = 2 × 2 × 2 = 8.',
        },
      },
    ],
  },
  {
    id: 'world-knowledge',
    icon: 'Globe2',
    color: 'warm',
    difficulty: { en: 'Medium', mn: 'Дунд' },
    title: {
      en: 'World Knowledge',
      mn: 'Дэлхийн мэдлэг',
    },
    description: {
      en: 'Geography, history, and cultures from around the world.',
      mn: 'Газар зүй, түүх, дэлхийн соёл.',
    },
    questions: [
      {
        question: {
          en: 'What is the largest continent by area?',
          mn: 'Талбайгаар хамгийн том тив юу вэ?',
        },
        options: [
          { en: 'Africa', mn: 'Африк' },
          { en: 'Asia', mn: 'Ази' },
          { en: 'North America', mn: 'Хойд Америк' },
          { en: 'Europe', mn: 'Европ' },
        ],
        correctIndex: 1,
        explanation: {
          en: 'Asia is the largest continent, covering about 30% of Earth\'s land area.',
          mn: 'Ази бол дэлхийн газар нутгийн 30%-ийг эзэлдэг хамгийн том тив.',
        },
      },
      {
        question: {
          en: 'Which country has the largest population?',
          mn: 'Хамгийн олон хүн амтай улс юу вэ?',
        },
        options: [
          { en: 'United States', mn: 'АНУ' },
          { en: 'India', mn: 'Энэтхэг' },
          { en: 'China', mn: 'Хятад' },
          { en: 'Indonesia', mn: 'Индонез' },
        ],
        correctIndex: 1,
        explanation: {
          en: 'As of 2023, India surpassed China as the most populous country.',
          mn: '2023 оноос Энэтхэг Хятадаас давж хамгийн олон хүн амтай улс болсон.',
        },
      },
      {
        question: {
          en: 'What is the capital of Mongolia?',
          mn: 'Монгол Улсын нийслэл юу вэ?',
        },
        options: [
          { en: 'Erdenet', mn: 'Эрдэнэт' },
          { en: 'Ulaanbaatar', mn: 'Улаанбаатар' },
          { en: 'Darkhan', mn: 'Дархан' },
          { en: 'Khovd', mn: 'Ховд' },
        ],
        correctIndex: 1,
        explanation: {
          en: 'Ulaanbaatar is the capital and largest city of Mongolia.',
          mn: 'Улаанбаатар бол Монгол Улсын нийслэл, хамгийн том хот.',
        },
      },
      {
        question: {
          en: 'The Great Wall is located in which country?',
          mn: 'Их цагаан хэрэм хаана байрладаг вэ?',
        },
        options: [
          { en: 'Japan', mn: 'Япон' },
          { en: 'Korea', mn: 'Солонгос' },
          { en: 'China', mn: 'Хятад' },
          { en: 'India', mn: 'Энэтхэг' },
        ],
        correctIndex: 2,
        explanation: {
          en: 'The Great Wall of China stretches over 21,000 kilometers.',
          mn: 'Хятадын Их цагаан хэрэм 21,000 км-ээс урт сунжирсан.',
        },
      },
      {
        question: {
          en: 'Which ocean is the largest?',
          mn: 'Хамгийн том далай юу вэ?',
        },
        options: [
          { en: 'Atlantic Ocean', mn: 'Атлантын далай' },
          { en: 'Indian Ocean', mn: 'Энэтхэгийн далай' },
          { en: 'Arctic Ocean', mn: 'Хойд мөсөн далай' },
          { en: 'Pacific Ocean', mn: 'Номхон далай' },
        ],
        correctIndex: 3,
        explanation: {
          en: 'The Pacific Ocean is the largest and deepest ocean on Earth.',
          mn: 'Номхон далай бол дэлхийн хамгийн том, хамгийн гүн далай.',
        },
      },
    ],
  },
  {
    id: 'english-grammar',
    icon: 'BookOpen',
    color: 'brand',
    difficulty: { en: 'Easy', mn: 'Хялбар' },
    title: {
      en: 'English Grammar Quiz',
      mn: 'Англи хэлний дүрмийн тест',
    },
    description: {
      en: 'Parts of speech, tenses, and sentence structure.',
      mn: 'Хэлний хэсэг, цаг, өгүүлбэрийн бүтэц.',
    },
    questions: [
      {
        question: {
          en: 'Which word is a noun in: "The cat sat on the mat"?',
          mn: '"The cat sat on the mat" өгүүлбэрт аль нь нэр үг вэ?',
        },
        options: [
          { en: 'sat', mn: 'sat' },
          { en: 'on', mn: 'on' },
          { en: 'cat', mn: 'cat' },
          { en: 'the', mn: 'the' },
        ],
        correctIndex: 2,
        explanation: {
          en: '"Cat" is a noun — it names a thing (an animal).',
          mn: '"Cat" нь нэр үг — амьтны нэр.',
        },
      },
      {
        question: {
          en: 'What is the past tense of "go"?',
          mn: '"Go" үйл үгийн өнгөрсөн цаг юу вэ?',
        },
        options: [
          { en: 'goed', mn: 'goed' },
          { en: 'went', mn: 'went' },
          { en: 'gone', mn: 'gone' },
          { en: 'going', mn: 'going' },
        ],
        correctIndex: 1,
        explanation: {
          en: '"Go" is irregular: its past tense is "went".',
          mn: '"Go" нь буруу үйл үг: өнгөрсөн цаг нь "went".',
        },
      },
      {
        question: {
          en: 'Which sentence is correct?',
          mn: 'Аль өгүүлбэр зөв вэ?',
        },
        options: [
          { en: 'She don\'t like tea.', mn: 'She don\'t like tea.' },
          { en: 'She doesn\'t likes tea.', mn: 'She doesn\'t likes tea.' },
          { en: 'She doesn\'t like tea.', mn: 'She doesn\'t like tea.' },
          { en: 'She not like tea.', mn: 'She not like tea.' },
        ],
        correctIndex: 2,
        explanation: {
          en: 'With "she", use "doesn\'t" + base verb: "She doesn\'t like tea."',
          mn: '"She"-тэй "doesn\'t" + үндсэн үйл үг хэрэглэнэ: "She doesn\'t like tea."',
        },
      },
      {
        question: {
          en: 'What type of word describes a noun?',
          mn: 'Нэр үгийг тодорхойлдог үгийн төрөл юу вэ?',
        },
        options: [
          { en: 'Adverb', mn: 'Дайвар үг' },
          { en: 'Adjective', mn: 'Тодорхойлох үг' },
          { en: 'Verb', mn: 'Үйл үг' },
          { en: 'Conjunction', mn: 'Холбоос үг' },
        ],
        correctIndex: 1,
        explanation: {
          en: 'An adjective describes or modifies a noun, like "beautiful" in "beautiful day".',
          mn: 'Тодорхойлох үг нь нэр үгийг тодорхойлно, жишээ нь "beautiful day" дахь "beautiful".',
        },
      },
      {
        question: {
          en: 'Choose the correct article: "I saw ___ elephant."',
          mn: 'Зөв тодорхойлогч сонго: "I saw ___ elephant."',
        },
        options: [
          { en: 'a', mn: 'a' },
          { en: 'an', mn: 'an' },
          { en: 'the', mn: 'the' },
          { en: 'no article', mn: 'тодорхойлогчгүй' },
        ],
        correctIndex: 1,
        explanation: {
          en: 'Use "an" before words starting with a vowel sound: "an elephant".',
          mn: 'Эгшиг авиатай үгний өмнө "an" хэрэглэнэ: "an elephant".',
        },
      },
    ],
  },
];
