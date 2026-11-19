import type { Lang } from '@/i18n/translations';

export type MaterialSection = {
  heading: { en: string; mn: string };
  items: { en: string; mn: string }[];
};

export type Material = {
  id: string;
  icon: string;
  color: string;
  category: { en: string; mn: string };
  title: { en: string; mn: string };
  summary: { en: string; mn: string };
  content: { en: string; mn: string };
  concepts: MaterialSection;
  definitions: { term: { en: string; mn: string }; definition: { en: string; mn: string } }[];
  formulas: { name: { en: string; mn: string }; formula: { en: string; mn: string }; note: { en: string; mn: string } }[];
  examples: { title: { en: string; mn: string }; explanation: { en: string; mn: string } }[];
  relatedQuizId?: string;
  readTime: number;
};

export const materials: Material[] = [
  {
    id: 'math-foundations',
    icon: 'Calculator',
    color: 'brand',
    category: { en: 'Mathematics', mn: 'Математик' },
    title: { en: 'Foundations of Mathematics', mn: 'Математикийн үндэс' },
    summary: {
      en: 'Numbers, operations, and the building blocks of all mathematical thinking.',
      mn: 'Тоо, үйлдэл, бүх математик сэтгэлгээний үндэс.',
    },
    content: {
      en: 'Mathematics begins with numbers — natural numbers for counting, integers for direction, rationals for fractions, and reals for measurement. The four basic operations (addition, subtraction, multiplication, division) form the foundation. Understanding order of operations (PEMDAS) is essential: Parentheses, Exponents, Multiplication/Division, Addition/Subtraction. Algebra introduces variables — symbols that represent unknown values — letting us solve equations and model real-world problems. Geometry studies shapes, angles, and space, while calculus explores rates of change and accumulation. Every branch builds on these core ideas.',
      mn: 'Математик тооноос эхэлдэг — тоолох байгалийн тоо, чиглэлийн бүхэл тоо, бутархайн рационал тоо, хэмжих бодит тоо. Дөрвөн үндсэн үйлдэл (нэмэх, хасах, үржих, хуваах) үндэс болно. Үйлдлийн дараалал (PEMDAS)-ийг ойлгох чухал: хаалт, зэрэгт, үржих/хуваах, нэмэх/хасах. Алгебр нь хувьсагчтай танилцуулдаг — тодорхойгүй утгыг тэлсэн тэмдэг — ингэснээр тэгшитгэл бодож, бодит ертөнцийг загварчлах боломжтой. Геометр дүрс, өнцөг, орон зайг судалдаг бол калькулус өөрчлөлтийн хурд, хуримтлалыг судалдаг. Бүх салбар эдгээр үндсэн ойлголт дээр тогтдог.',
    },
    concepts: {
      heading: { en: 'Main Concepts', mn: 'Үндсэн ойлголт' },
      items: [
        { en: 'Number systems: natural, integer, rational, real numbers', mn: 'Тооны систем: байгалийн, бүхэл, рационал, бодит тоо' },
        { en: 'Four operations: addition, subtraction, multiplication, division', mn: 'Дөрвөн үйлдэл: нэмэх, хасах, үржих, хуваах' },
        { en: 'Order of operations (PEMDAS rule)', mn: 'Үйлдлийн дараалал (PEMDAS дүрэм)' },
        { en: 'Variables and algebraic equations', mn: 'Хувьсагч ба алгебрийн тэгшитгэл' },
        { en: 'Geometric shapes, angles, and area', mn: 'Геометрийн дүрс, өнцөг, талбай' },
      ],
    },
    definitions: [
      {
        term: { en: 'Variable', mn: 'Хувьсагч' },
        definition: { en: 'A symbol (like x or y) that represents an unknown value.', mn: 'Тодорхойгүй утгыг тэлсэн тэмдэг (x, y гэх мэт).' },
      },
      {
        term: { en: 'Equation', mn: 'Тэгшитгэл' },
        definition: { en: 'A mathematical statement that two expressions are equal, shown with an = sign.', mn: 'Хоёр илэрхийлэл тэнцүү гэдгийг = тэмдгээр харуулсан математик assertions.' },
      },
      {
        term: { en: 'Integer', mn: 'Бүхэл тоо' },
        definition: { en: 'A whole number that can be positive, negative, or zero.', mn: 'Эерэг, сөрөг, тэг байж болох бүхэл тоо.' },
      },
    ],
    formulas: [
      {
        name: { en: 'Order of Operations', mn: 'Үйлдлийн дараалал' },
        formula: { en: 'P → E → M/D → A/S', mn: 'P → E → M/D → A/S' },
        note: { en: 'Parentheses first, then Exponents, then Multiplication/Division (left to right), then Addition/Subtraction.', mn: 'Эхлээд хаалт, дараа зэрэгт, дараа үржих/хуваах (зүүнээс баруун), дараа нэмэх/хасах.' },
      },
      {
        name: { en: 'Area of a Triangle', mn: 'Гурвалжны талбай' },
        formula: { en: 'A = (base × height) / 2', mn: 'A = (суурь × өндөр) / 2' },
        note: { en: 'Multiply the base by the height, then divide by 2.', mn: 'Суурийг өндөртэй үржүүлээд 2-т хуваана.' },
      },
      {
        name: { en: 'Percentage', mn: 'Хувь' },
        formula: { en: 'Part = (Percent / 100) × Whole', mn: 'Хэсэг = (Хувь / 100) × Бүхэл' },
        note: { en: 'To find a percentage of a number, divide the percent by 100 and multiply by the whole.', mn: 'Тооны хувийг олохын тулд хувийг 100-т хувааж, бүхэл тоогоор үржүүлнэ.' },
      },
    ],
    examples: [
      {
        title: { en: 'Solving a Simple Equation', mn: 'Энгийн тэгшитгэл бодох' },
        explanation: {
          en: 'Solve x + 7 = 12. Subtract 7 from both sides: x = 12 - 7 = 5. The solution is x = 5.',
          mn: 'x + 7 = 12 бод. Хоёр талаас 7 хасана: x = 12 - 7 = 5. Хариулт x = 5.',
        },
      },
      {
        title: { en: 'Calculating 15% of 200', mn: '200-ын 15% бодох' },
        explanation: {
          en: '15% = 0.15. Multiply: 0.15 × 200 = 30. So 15% of 200 is 30.',
          mn: '15% = 0.15. Үржүүлэх: 0.15 × 200 = 30. Тиймээс 200-ын 15% нь 30.',
        },
      },
    ],
    relatedQuizId: 'math-quiz',
    readTime: 6,
  },
  {
    id: 'science-basics',
    icon: 'Atom',
    color: 'accent',
    category: { en: 'Science', mn: 'Шинжлэх ухаан' },
    title: { en: 'How Science Works', mn: 'Шинжлэх ухаан хэрхэн ажилладаг' },
    summary: {
      en: 'The scientific method — observation, hypothesis, experiment, and discovery.',
      mn: 'Шинжлэх ухааны арга — ажиглалт, таамаг, туршилт, нээлт.',
    },
    content: {
      en: 'Science is a systematic way of understanding the natural world through observation and experimentation. The scientific method follows a clear path: make an observation, ask a question, form a hypothesis (a testable prediction), design and conduct an experiment, analyze the data, and draw conclusions. A theory is a well-supported explanation that has survived repeated testing — it is not a guess. Key principles include reproducibility (others should get the same results), peer review (experts check the work), and falsifiability (a claim must be testable enough to be proven wrong). Physics studies matter and energy; chemistry studies substances and reactions; biology studies living things.',
      mn: 'Шинжлэх ухаан бол ажиглалт, туршилтын тусламжтайгаар байгалийн ертөнцийг ойлгох системчилсэн арга юм. Шинжлэх ухааны арга тодорхой зам дагуулна: ажиглалт хийх, асуулт тавих, таамаг буюу туршдаг таамаг гаргах, туршилт зохиох, өгөгдөл шинжлэх, дүгнэлт гаргах. Онол гэдэг нь олон дахин туршлагат давсан баталгаатай тайлбар — таамаг биш. Чухалы зарчмууд: давтан хийх боломж (бусад нь адил үр дүн авах), нэр хүндэт хяналт (мэргэжилтнүүд шалгах), буруутгах боломж (нэхэлт буруутгах боломжтой туршдаг байх). Физик нь матер ба энерги, хим бодис ба урвал, биологи амьд организмыг судалдаг.',
    },
    concepts: {
      heading: { en: 'Main Concepts', mn: 'Үндсэн ойлголт' },
      items: [
        { en: 'The scientific method: observation → hypothesis → experiment → conclusion', mn: 'Шинжлэх ухааны арга: ажиглалт → таамаг → туршилт → дүгнэлт' },
        { en: 'Reproducibility: results must be repeatable by others', mn: 'Давтамж: үр дүн бусдын давтан хийх боломжтой байх' },
        { en: 'Peer review: experts verify findings before publication', mn: 'Шүүмжлэл: мэргэжилтнүүд нийтлэхийн өмнө шалгах' },
        { en: 'Falsifiability: claims must be testable', mn: 'Буруутгах боломж: нэхэлт туршдаг байх' },
        { en: 'Branches: physics, chemistry, biology', mn: 'Салбар: физик, хим, биологи' },
      ],
    },
    definitions: [
      {
        term: { en: 'Hypothesis', mn: 'Таамаг' },
        definition: { en: 'A testable prediction that can be proven right or wrong by experiment.', mn: 'Туршилтаар батлагдах эсвэл буруутгагдах боломжтой таамаг.' },
      },
      {
        term: { en: 'Theory', mn: 'Онол' },
        definition: { en: 'A well-supported explanation that has survived repeated testing.', mn: 'Олон дахин туршлагат давсан баталгаатай тайлбар.' },
      },
      {
        term: { en: 'Experiment', mn: 'Туршилт' },
        definition: { en: 'A controlled procedure to test a hypothesis.', mn: 'Таамаг шалгах хяналттай procedure.' },
      },
    ],
    formulas: [
      {
        name: { en: 'Density', mn: 'Нягт' },
        formula: { en: 'Density = Mass / Volume', mn: 'Нягт = Масс / Эзлэхүүн' },
        note: { en: 'How much matter is packed into a given space, measured in g/cm³.', mn: 'Өгөгдсөн орон зай дахь материйн хэмжээ, g/cm³-ээр хэмжигдэнэ.' },
      },
      {
        name: { en: 'Speed', mn: 'Хурд' },
        formula: { en: 'Speed = Distance / Time', mn: 'Хурд = Зай / Хугацаа' },
        note: { en: 'How fast an object moves, measured in m/s or km/h.', mn: 'Объектын хөдлөх хурд, m/s эсвэл км/цаг-аар.' },
      },
    ],
    examples: [
      {
        title: { en: 'Testing a Hypothesis', mn: 'Таамаг шалгах' },
        explanation: {
          en: 'Hypothesis: "Plants grow taller with more sunlight." Experiment: grow two plants — one in full sun, one in shade — and measure height weekly. If the sunlit plant grows taller, the hypothesis is supported.',
          mn: 'Таамаг: "Ургамал илүү гэрэлтэй өндөр ургана." Туршилт: хоёр ургамал — нэг нь нартай, нэг нь сүүдэрт — ургуулж өндрийг долоо хоног бүр хэмжнэ. Нартай ургамал өндөр ургавал таамаг дэмжигдсэн.',
        },
      },
      {
        title: { en: 'Calculating Density', mn: 'Нягт бодох' },
        explanation: {
          en: 'A rock has mass 60 g and volume 20 cm³. Density = 60 / 20 = 3 g/cm³.',
          mn: 'Чулууны масс 60 г, эзлэхүүн 20 см³. Нягт = 60 / 20 = 3 г/см³.',
        },
      },
    ],
    relatedQuizId: 'science-basics',
    readTime: 7,
  },
  {
    id: 'english-grammar',
    icon: 'BookOpen',
    color: 'warm',
    category: { en: 'Language', mn: 'Хэл' },
    title: { en: 'English Grammar Essentials', mn: 'Англи хэлний дүрмийн үндэс' },
    summary: {
      en: 'Parts of speech, sentence structure, and the rules that make communication clear.',
      mn: 'Хэлний хэсэг, өгүүлбэрийн бүтэц, ойлголцлыг тодорхой болгох дүрэм.',
    },
    content: {
      en: 'English grammar organizes words into meaning. The eight parts of speech are nouns (people, places, things), pronouns (replacements for nouns), verbs (actions or states), adjectives (describe nouns), adverbs (describe verbs), prepositions (show relationships), conjunctions (connect words or clauses), and interjections (emotions). A complete sentence needs a subject and a predicate. The subject is who or what the sentence is about; the predicate tells what the subject does or is. Tenses show time: past, present, and future, each with simple, continuous, and perfect forms. Mastering these basics unlocks clear, effective communication in writing and speech.',
      mn: 'Англи хэлний дүрэм үгийг утгаар зохион байгуулдаг. Хэлний найман хэсэг: нэр үг (хүн, газар, зүйл), төлөөний үг (нэр үгийн оронд), үйл үг (үйлдэл эсвэл байдал), тодорхойлох үг (нэр үгийг тодорхойлно), дайвар үг (үйл үгийг тодорхойлно), угтвар үг (харилцааг харуулна), холбоос үг (үг, гишүүн холбоно), дуулийн үг (сэтгэл хөдлөл). Бүрэн өгүүлбэрэд өгүүлэгдэхүүн ба өгүүлэхүүн хэрэгтэй. Өгүүлэгдэхүүн нь өгүүлбэр юуны тухай болох; өгүүлэхүүн нь өгүүлэгдэхүүн юу хийдэг, юу болохыг хэлнэ. Цаг нь өнгөрсөн, одоо, ирээдүйг харуулна, тус бүр энгийн, үргэлжилсэн, төгс хэлбэртэй. Эдгээр үндсийг эзэмдснээр бичих, ярих ойлголцол тодорхой болно.',
    },
    concepts: {
      heading: { en: 'Main Concepts', mn: 'Үндсэн ойлголт' },
      items: [
        { en: 'Eight parts of speech: noun, pronoun, verb, adjective, adverb, preposition, conjunction, interjection', mn: 'Хэлний найман хэсэг: нэр, төлөөний, үйл, тодорхойлох, дайвар, угтвар, холбоос, дуулийн үг' },
        { en: 'Sentence structure: subject + predicate', mn: 'Өгүүлбэрийн бүтэц: өгүүлэгдэхүүн + өгүүлэхүүн' },
        { en: 'Tenses: past, present, future (simple, continuous, perfect)', mn: 'Цаг: өнгөрсөн, одоо, ирээдүй (энгийн, үргэлжилсэн, төгс)' },
        { en: 'Articles: a, an, the', mn: 'Тодорхойлогч: a, an, the' },
        { en: 'Subject-verb agreement', mn: 'Өгүүлэгдэхүүн-үйл үгийн зохицол' },
      ],
    },
    definitions: [
      {
        term: { en: 'Noun', mn: 'Нэр үг' },
        definition: { en: 'A word that names a person, place, thing, or idea.', mn: 'Хүн, газар, зүйл, ойлголтын нэрийг заасан үг.' },
      },
      {
        term: { en: 'Verb', mn: 'Үйл үг' },
        definition: { en: 'A word that expresses an action or a state of being.', mn: 'Үйлдэл эсвэл байдлыг илэрхийлэх үг.' },
      },
      {
        term: { en: 'Adjective', mn: 'Тодорхойлох үг' },
        definition: { en: 'A word that describes or modifies a noun.', mn: 'Нэр үгийг тодорхойлдог эсвэл өөрчилдөг үг.' },
      },
    ],
    formulas: [
      {
        name: { en: 'Simple Present Tense', mn: 'Одоо цаг' },
        formula: { en: 'Subject + Verb(s) + Object', mn: 'Өгүүлэгдэхүүн + Үйл үг(s) + Тусагдахуун' },
        note: { en: 'Add -s to the verb for he/she/it. Example: "She runs."', mn: 'He/she/it-д үйл үгт -s нэмнэ. Жишээ: "She runs."' },
      },
      {
        name: { en: 'Simple Past Tense', mn: 'Өнгөрсөн цаг' },
        formula: { en: 'Subject + Verb(ed) + Object', mn: 'Өгүүлэгдэхүүн + Үйл үг(ed) + Тусагдахуун' },
        note: { en: 'Regular verbs add -ed. Irregular verbs change form. Example: "He walked." / "She went."', mn: 'Журамтай үйл үг -ed нэмнэ. Журамгүй үйл үг хэлбэрээ өөрчилнө. Жишээ: "He walked." / "She went."' },
      },
    ],
    examples: [
      {
        title: { en: 'Identifying Parts of Speech', mn: 'Хэлний хэсэг ялгах' },
        explanation: {
          en: 'In "The quick fox jumps over the lazy dog": "fox" and "dog" are nouns, "quick" and "lazy" are adjectives, "jumps" is a verb, "over" is a preposition.',
          mn: '"The quick fox jumps over the lazy dog" өгүүлбэрт: "fox", "dog" нь нэр үг, "quick", "lazy" нь тодорхойлох үг, "jumps" нь үйл үг, "over" нь угтвар үг.',
        },
      },
      {
        title: { en: 'Subject-Verb Agreement', mn: 'Өгүүлэгдэхүүн-үйл үгийн зохицол' },
        explanation: {
          en: 'Correct: "She doesn\'t like tea." Wrong: "She don\'t like tea." With he/she/it, use "doesn\'t" + base verb.',
          mn: 'Зөв: "She doesn\'t like tea." Буруу: "She don\'t like tea." He/she/it-тэй "doesn\'t" + үндсэн үйл үг хэрэглэнэ.',
        },
      },
    ],
    relatedQuizId: 'english-grammar',
    readTime: 5,
  },
  {
    id: 'world-history',
    icon: 'Globe2',
    color: 'brand',
    category: { en: 'History', mn: 'Түүх' },
    title: { en: 'Turning Points in World History', mn: 'Дэлхийн түүхийн эргэлтийн цэгүүд' },
    summary: {
      en: 'Key moments that shaped civilizations, from ancient empires to modern nations.',
      mn: 'Эртний эзэнт гүрнээс орчин үеийн үндэсний улс хүртэл иргэншлийг бүрдүүлсэн чухал мөчүүд.',
    },
    content: {
      en: 'History is the story of human civilization. The Agricultural Revolution (around 10,000 BCE) transformed nomadic hunters into settled farmers, enabling cities and complex societies. Writing systems emerged in Mesopotamia (cuneiform) and Egypt (hieroglyphs), allowing knowledge to persist across generations. The Classical Era produced Greek philosophy, Roman law, and great empires. The Renaissance (14th–17th century) revived art and learning in Europe. The Industrial Revolution (18th–19th century) shifted economies from farming to manufacturing, changing how people lived and worked. The 20th century brought two world wars, decolonization, and the digital revolution. Understanding these turning points helps us see how the present was shaped.',
      mn: 'Түүх бол хүний иргэншлийн түүх юм. Хөдөө аж ахуйн хувьсгал (МЭӨ 10,000 орчим) нүүдэлчин анчдыг суурьшсан тариаланчид болгож, хот, нийгэм бий болгох боломж олгосон. Бичгийн систем Месопотами (шумер бичиг), Египет (хананы зураг) -д гарч, мэдлэг үеэрээ уламжлах боломжтой болсон. Соён гэгээрлийн үед Грекийн философи, Ромын хууль, их гүрэн бий болсон. Сэргэн мандалт (14–17-р зуун) Европт урлаг, сургуулийг сэргээв. Аж үйлдвэрийн хувьсгал (18–19-р зуун) эдийн засгийг тариалангаас үйлдвэрлэл рүү шилжүүлж, хүн амьдрах, ажлах хэв маягийг өөрчилсөн. 20-р зуунд хоёр дайн, колоничлолын эсрэг хөдөлгөөн, дижитал хувьсгал ирсэн. Эдгээр эргэлтийн цэгийг ойлгох нь өнөөгийн ертөнц хэрхэн бий болсныг харуулна.',
    },
    concepts: {
      heading: { en: 'Main Concepts', mn: 'Үндсэн ойлголт' },
      items: [
        { en: 'Agricultural Revolution: shift from hunting to farming (~10,000 BCE)', mn: 'Хөдөө аж ахуйн хувьсгал: ан аваас тариалан руу (МЭӨ ~10,000)' },
        { en: 'Invention of writing: cuneiform and hieroglyphs', mn: 'Бичгийн зохион бүтээлт: шумер бичиг, хананы зураг' },
        { en: 'Classical Era: Greek philosophy and Roman law', mn: 'Соён гэгээрлийн үе: Грекийн философи, Ромын хууль' },
        { en: 'Renaissance: revival of art and learning (14th–17th c.)', mn: 'Сэргэн мандалт: урлаг, сургуулийн сэргэлт (14–17-р зуун)' },
        { en: 'Industrial Revolution: farming to manufacturing (18th–19th c.)', mn: 'Аж үйлдвэрийн хувьсгал: тариалангаас үйлдвэрлэл рүү (18–19-р зуун)' },
      ],
    },
    definitions: [
      {
        term: { en: 'Civilization', mn: 'Иргэншил' },
        definition: { en: 'A complex society with cities, government, writing, and culture.', mn: 'Хот, засаглал, бичиг, соёл бүхий нарийн нийгэм.' },
      },
      {
        term: { en: 'Renaissance', mn: 'Сэргэн мандалт' },
        definition: { en: 'A period of cultural rebirth in Europe (14th–17th century).', mn: 'Европт соёл сэргэсэн үе (14–17-р зуун).' },
      },
      {
        term: { en: 'Decolonization', mn: 'Колончлолын төгсгөл' },
        definition: { en: 'The process of colonies gaining independence from empires.', mn: 'Колони улсууд эзэнт гүрнээс тусгаар тогтнол авах үйл явц.' },
      },
    ],
    formulas: [
      {
        name: { en: 'BCE / CE', mn: 'МЭӨ / МЭ' },
        formula: { en: 'BCE = Before Common Era, CE = Common Era', mn: 'МЭӨ = Манай эриний өмнө, МЭ = Манай эрин' },
        note: { en: 'BCE counts down toward year 0; CE counts up from year 1.', mn: 'МЭӨ жил 0 рүү буурдаг; МЭ жил 1-ээс нэмэгддэг.' },
      },
    ],
    examples: [
      {
        title: { en: 'The Agricultural Revolution', mn: 'Хөдөө аж ахуйн хувьсгал' },
        explanation: {
          en: 'Around 10,000 BCE, humans began farming instead of hunting. This allowed permanent settlements, which grew into cities — the foundation of civilization.',
          mn: 'МЭӨ 10,000 орчимд хүмүүс ан авахын оронд тариалан эхэлсэн. Энэ нь байнгын суурьшлыг бий болгож, хот болж өсөв — иргэншлийн үндэс.',
        },
      },
      {
        title: { en: 'The Printing Press', mn: 'Хэвлэх машин' },
        explanation: {
          en: 'In the 1440s, Gutenberg\'s printing press made books cheap and widely available, spreading knowledge and fueling the Renaissance.',
          mn: '1440-өөд онд Гутенбергийн хэвлэх машин номыг хямд, өргөн хүртээмжтэй болгож, мэдлэг тарааж, сэргэн мандалтыг хөөрөгдсөн.',
        },
      },
    ],
    relatedQuizId: 'world-knowledge',
    readTime: 8,
  },
  {
    id: 'digital-skills',
    icon: 'Laptop',
    color: 'accent',
    category: { en: 'Technology', mn: 'Технологи' },
    title: { en: 'Digital Skills for Everyone', mn: 'Бүхний дижитал чадвар' },
    summary: {
      en: 'From basic computer literacy to internet safety and an introduction to coding.',
      mn: 'Үндсэн компьютер мэдлэгээс интернэт аюулгүй байдал, код бичих орцууд хүртэл.',
    },
    content: {
      en: 'Digital skills are essential in the modern world. Computer literacy starts with understanding hardware (the physical parts) and software (the programs). The internet is a global network connecting billions of devices — web browsers access information, email enables communication, and search engines help find reliable sources. Online safety matters: use strong, unique passwords, be cautious of phishing (fake messages trying to steal information), and protect your personal data. Coding is giving computers instructions in a language they understand — Python, JavaScript, and HTML are great starting points. Computational thinking — breaking problems into steps — is valuable even without programming. These skills open doors to education, careers, and creativity.',
      mn: 'Дижитал чадвар орчин үеийн ертөнцөд чухал. Компьютерийн мэдлэг хатуу (физик хэсэг) ба програм хангамжтай эхэлдэг. Интернэт бол тэрбум төхөөрөмж холбосон дэлхийн сүлжээ — вэб хөтөч мэдээлэл хандана, имэйл харилцааг идэвхжүүлнэ, хайлтын систем найдвартай эх сурвалжийг олно. Онлайн аюулгүй байдал чухал: хүчтэй, өвөрмөц нууц үг ашигла, фишинг (мэдээлэл хулгайлах хуурамч мессеж)-ээс болгоомжил, хувийн өгөгдлөө хамгаал. Код бичих нь компьютерт ойлгох хэлээр заавар өгөх — Python, JavaScript, HTML нь эхлэх сайн цэг. Тоонцоолох сэтгэлгээ — асуудлыг алхам болгон хуваах — программчлахгүйгээр ч үнэлэхтэй. Эдгээр чадвар боловсрол, карьер, бүтээлчлэлийн хаалгыг нээнэ.',
    },
    concepts: {
      heading: { en: 'Main Concepts', mn: 'Үндсэн ойлголт' },
      items: [
        { en: 'Hardware vs. Software: physical parts vs. programs', mn: 'Хатуу ба програм хангамж: физик хэсэг ба програм' },
        { en: 'Internet: a global network of connected devices', mn: 'Интернэт: холбогдсон төхөөрөмжийн дэлхийн сүлжээ' },
        { en: 'Online safety: passwords, phishing, data protection', mn: 'Онлайн аюулгүй байдал: нууц үг, фишинг, өгөгдөл хамгаалалт' },
        { en: 'Coding: instructions in languages like Python, JavaScript', mn: 'Код бичих: Python, JavaScript хэлээр заавар өгөх' },
        { en: 'Computational thinking: breaking problems into steps', mn: 'Тоонцоолох сэтгэлгээ: асуудлыг алхам болгох' },
      ],
    },
    definitions: [
      {
        term: { en: 'Hardware', mn: 'Хатуу хангамж' },
        definition: { en: 'The physical parts of a computer — keyboard, screen, processor.', mn: 'Компьютерийн физик хэсэг — гар, дэлгэц, процессор.' },
      },
      {
        term: { en: 'Software', mn: 'Программ хангамж' },
        definition: { en: 'The programs that run on a computer — apps, games, browsers.', mn: 'Компьютер дээр ажиллах програм — апп, тоглоом, хөтөч.' },
      },
      {
        term: { en: 'Phishing', mn: 'Фишинг' },
        definition: { en: 'Fake messages that trick people into revealing personal information.', mn: 'Хувийн мэдээллийг илрүүлэхэд хүн мэхлэх хуурамч мессеж.' },
      },
    ],
    formulas: [
      {
        name: { en: 'Strong Password Rule', mn: 'Хүчтэй нууц үгийн дүрэм' },
        formula: { en: '12+ chars, mix of letters, numbers, symbols', mn: '12+ тэмдэгт, үсэг, тоо, тэмдэг холих' },
        note: { en: 'Use a unique password for each account. Never share passwords.', mn: 'Бүртгэл бүрд өвөрмөц нууц үг ашигла. Нууц үгээ хуваалцахгүй.' },
      },
    ],
    examples: [
      {
        title: { en: 'Spotting a Phishing Email', mn: 'Фишинг имэйлийг таних' },
        explanation: {
          en: 'A phishing email might say "Your account is locked! Click here to verify." Check the sender address, look for urgent language, and never click suspicious links. When in doubt, go directly to the official website.',
          mn: 'Фишинг имэйл нь "Таны бүртгэл түгжээгдсэн! Баталгаажуулахын тулд энд дар." гэж болгоомжил. Илгээгчийн хаягийг шалга, яаралтай үг хайж, сэжигтэй холбоос дараа бүү оч. Эргэлзэхдээ албан ёсны сайт руу шууд оч.',
        },
      },
      {
        title: { en: 'Your First Line of Code', mn: 'Таны эхний код' },
        explanation: {
          en: 'In Python, print("Hello, World!") displays text on screen. This simple line is how most programmers begin learning.',
          mn: 'Python дээр print("Hello, World!") нь дэлгэц дээр текст харуулна. Энэ энгийн мөр нь ихэнх программчлагчдын эхлэл юм.',
        },
      },
    ],
    readTime: 6,
  },
  {
    id: 'critical-thinking',
    icon: 'Brain',
    color: 'warm',
    category: { en: 'Skills', mn: 'Чадвар' },
    title: { en: 'Critical Thinking & Problem Solving', mn: 'Шүүмжлэлт сэтгэлгээ ба асуудал шийдвэрлэх' },
    summary: {
      en: 'Learn to evaluate information, reason logically, and solve problems systematically.',
      mn: 'Мэдээлэл үнэлэх, логик сэтгэх, асуудлыг системтэй шийдвэрлэхийг сур.',
    },
    content: {
      en: 'Critical thinking is the ability to think clearly and rationally, understanding the connection between ideas. It involves questioning assumptions, evaluating evidence, and recognizing bias. Start by identifying the problem clearly — what exactly needs to be solved? Gather information from reliable sources, then analyze it: does the evidence support the conclusion? Watch for logical fallacies — common errors in reasoning like ad hominem (attacking the person instead of the argument) or false cause (assuming one event caused another just because it followed). Problem-solving follows steps: define the problem, brainstorm solutions, evaluate options, choose the best, implement, and reflect. These skills help in every subject and in daily life.',
      mn: 'Шүүмжлэлт сэтгэлгээ бол тодорхой, ухаалгаар сэтгэж, санааны холбоог ойлгох чадвар юм. Үүнд таамгийг асуух, нотлох баримтыг үнэлэх, хандлагыг таних орно. Асуудлыг тодорхой илэрхийлснээр эхэл — яг юу шийдвэрлэх хэрэгтэй вэ? Найвартай эх сурвалжаас мэдээлэл цуглуул, дараа нь шинжил: баримт дүгнэлтийг дэмзиж байна уу? Логик алдааг анзаар — хүнийг буруутгах (аргумент оронд хүнийг довтлох) эсвэл хувь тэмдэг (нэг үйл явдал дараа болсон гэхэд л шалтгаан боллоо гэх) зэрэг нийтлэг алдаа. Асуудал шийдвэрлэх алхам: асуудлыг тодорхойлох, шийдлийг санал болгох, сонголтыг үнэлэх, шилдэг сонгох, хэрэгжүүлэх, тунгаах. Эдгээр чадвар бүх хичээл, өдөр тутамд тустай.',
    },
    concepts: {
      heading: { en: 'Main Concepts', mn: 'Үндсэн ойлголт' },
      items: [
        { en: 'Questioning assumptions and evaluating evidence', mn: 'Таамгийг асуух, нотлох баримтыг үнэлэх' },
        { en: 'Recognizing bias in information sources', mn: 'Мэдээллийн эх сурвалжийн хэлбэлзэл таних' },
        { en: 'Logical fallacies: ad hominem, false cause, hasty generalization', mn: 'Логик алдаа: хүнийг буруутгах, хувь тэмдэг, яаралтай дүгнэлт' },
        { en: 'Problem-solving steps: define, brainstorm, evaluate, choose, implement, reflect', mn: 'Асуудал шийдвэрлэх алхам: тодорхойлох, санал болгох, үнэлэх, сонгох, хэрэгжүүлэх, тунгаах' },
        { en: 'Distinguishing fact from opinion', mn: 'Баримт ба саналаа ялгах' },
      ],
    },
    definitions: [
      {
        term: { en: 'Bias', mn: 'Хэлбэлзэл' },
        definition: { en: 'A tendency to favor one side unfairly, distorting judgment.', mn: 'Нэг талд илүүгээр хандах хандлага, шүүмжийг гажуудуулна.' },
      },
      {
        term: { en: 'Logical Fallacy', mn: 'Логик алдаа' },
        definition: { en: 'A flaw in reasoning that makes an argument invalid.', mn: 'Аргументийг хүчингүй болгох сэтгэлгээний алдаа.' },
      },
      {
        term: { en: 'Evidence', mn: 'Нотлох баримт' },
        definition: { en: 'Facts or data that support or contradict a claim.', mn: 'Нэхэлтийг дэмждэг эсвэл эсэргүүцдэг баримт, өгөгдөл.' },
      },
    ],
    formulas: [
      {
        name: { en: 'Problem-Solving Process', mn: 'Асуудал шийдвэрлэх үйл явц' },
        formula: { en: 'Define → Brainstorm → Evaluate → Choose → Implement → Reflect', mn: 'Тодорхойлох → Санал болгох → Үнэлэх → Сонгох → Хэрэгжүүлэх → Тунгаах' },
        note: { en: 'Follow these six steps for any problem, from homework to real life.', mn: 'Аливаа асуудалд энэ зургаан алхмыг дагах — даалгавраас бодит амьдрал хүртэл.' },
      },
    ],
    examples: [
      {
        title: { en: 'Spotting a Logical Fallacy', mn: 'Логик алдааг таних' },
        explanation: {
          en: 'Argument: "You cannot trust John\'s science project because he failed math." This is ad hominem — attacking the person, not the project. Evaluate the project on its own merits.',
          mn: 'Аргумент: "Жон математикийн дүн муу учра түүний шинжлэх ухааны төсөлд итгэх боломжгүй." Энэ нь хүнийг буруутгах — төсөл биш хүнийг довтолж байна. Төслийг өөрийнх нь үнэлэлтээр үнэл.',
        },
      },
      {
        title: { en: 'Fact vs. Opinion', mn: 'Баримт ба санал' },
        explanation: {
          en: 'Fact: "Water boils at 100°C at sea level" — verifiable by experiment. Opinion: "Math is the hardest subject" — a personal view, not verifiable.',
          mn: 'Баримт: "Далайн түвшинд ус 100°C-д буцална" — туршилтаар шалгаж болно. Санал: "Математик хамгийн хүнд хичээл" — хувийн бодол, шалгах боломжгүй.',
        },
      },
    ],
    readTime: 7,
  },
];
