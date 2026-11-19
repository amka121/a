export type Tip = {
  id: string;
  icon: string;
  color: string;
  title: { en: string; mn: string };
  short: { en: string; mn: string };
  details: { en: string; mn: string };
  example: { en: string; mn: string };
  benefits: { en: string; mn: string }[];
};

export const tips: Tip[] = [
  {
    id: 'time-management',
    icon: 'CalendarClock',
    color: 'brand',
    title: { en: 'Time Management', mn: 'Цагийн менежмент' },
    short: {
      en: 'Plan your day with priorities so you always know what to do next.',
      mn: 'Өдрөө чухал зүйлээр төлөвлөж, дараа хийх зүйлээ мэд.',
    },
    details: {
      en: 'Time management means organizing your day so that the most important tasks get done first. Start each day by listing what needs to be done, then rank tasks by urgency and importance. Use a planner or a simple notebook. Break large tasks into smaller, manageable pieces, and set a realistic time limit for each. Avoid multitasking — it reduces focus and quality. Instead, work on one task at a time until it is done or until its time block ends.',
      mn: 'Цагийн менежмент гэдэг нь хамгийн чухал даалгаврыг эхэнд хийхээр өдрөө зохион байгуулах юм. Өдөр бүрийг хийх зүйл жагсааж, дараа нь яаралтай, чухалын дарааллаар эрэмбэл. Төлөвлөгөх эсвэл энгийн дэвтэр ашигла. Том даалгаврыг жижиг, хийгдэх боломжтой хэсэгт хувааж, тус бүрд реалист хугацаа тооцоол. Нэгэн зэрэг олон зүйл хийхээс зайлс — анхаарал, чанар буурна. Оронд нь нэг даалгаврыг дуустал эсвэл хугацаа дуустал хий.',
    },
    example: {
      en: 'Before studying, write: 1) Math homework (30 min), 2) Read science chapter (20 min), 3) Review vocabulary (10 min). Do them in order, one at a time.',
      mn: 'Суралцахаасаа өмнө бич: 1) Математикийн даалгавар (30 мин), 2) Шинжлэх ухааны бүлэг унших (20 мин), 3) Толь бичиг давтах (10 мин). Дарааллаар, нэг нэгээр хий.',
    },
    benefits: [
      { en: 'Reduces stress and last-minute panic', mn: 'Стресс, яаралтай байдлыг бууруулна' },
      { en: 'Ensures important work gets done', mn: 'Чухал ажил хийгдэхийг баталгаажуулна' },
      { en: 'Frees up time for hobbies and rest', mn: 'Сонирхол, амралтад цаг үлдээнэ' },
    ],
  },
  {
    id: 'pomodoro',
    icon: 'Timer',
    color: 'accent',
    title: { en: 'Pomodoro Technique', mn: 'Помодоро арга' },
    short: {
      en: 'Study in focused 25-minute blocks with short breaks in between.',
      mn: '25 минутын анхааралтай хэсэгт сур, хооронд бага завсарлага ав.',
    },
    details: {
      en: 'Set a timer for 25 minutes and focus on one task without distractions. When the timer rings, take a 5-minute break — stretch, drink water, or walk around. After four rounds, take a longer 15–30 minute break. This technique prevents burnout, keeps your mind fresh, and makes studying feel less overwhelming. It works because the human brain struggles to maintain deep focus for long periods — short sprints are more effective than marathon sessions.',
      mn: '25 минут цаг тавиад нэг ажилд төвлөр. Цаг хангаж цохих үед 5 минутын завсарлага ав — суниа, ус уу, алха. Дөрвөн удаагийн дараа 15–30 минутын урт завсарлага ав. Энэ арга нь турахыг сэргийлж, тархийг сэргээж, суралцахыг хөнгөн мэдрүүлнэ. Хүний тархи удаан цагт гүн анхаарал тогтохад хүндэхтэй — урт хугацааны дайралтаас богино цэнэг илүү үр дүнтэй.',
    },
    example: {
      en: 'Study math for 25 minutes → 5-min break → read science 25 minutes → 5-min break → repeat. After 4 rounds, take a 20-minute rest.',
      mn: 'Математик 25 минут → 5 мин завсарлага → шинжлэх ухаан 25 минут → 5 мин завсарлага → давтах. 4 удаагийн дараа 20 мин амрах.',
    },
    benefits: [
      { en: 'Prevents mental fatigue and burnout', mn: 'Тархины ядаргааг сэргийлнэ' },
      { en: 'Makes long study sessions feel manageable', mn: 'Урт сургалтыг хөнгөн мэдрүүлнэ' },
      { en: 'Trains your brain to focus deeply', mn: 'Тархийг гүн төвлөрөхийг дадлагажуулна' },
    ],
  },
  {
    id: 'active-recall',
    icon: 'Lightbulb',
    color: 'warm',
    title: { en: 'Active Recall', mn: 'Идэвхтэй санах' },
    short: {
      en: 'Close your book and try to remember what you just learned.',
      mn: 'Ном хаагаад сая сурснаа санах гэж оролд.',
    },
    details: {
      en: 'Instead of just re-reading notes, close them and try to write or say everything you remember about the topic. Then check what you missed. This forces your brain to retrieve information, which strengthens memory far more than passive reading. Flashcards are a great tool for this — write a question on one side and the answer on the other. The effort of recalling makes the knowledge stick. Studies show that active recall is one of the most effective study techniques ever tested.',
      mn: 'Тэмдэглэлээ дахин уншихын оронд хаагаад сэдвийн талаар санаж бугаа бичих эсвэл хэлж үз. Дараа нь юу мартсанаа шалга. Энэ нь тархийг мэдээлэл сэргээхийг албадаж, идэвхгүй уншаас хамаагүй илүү санамж бэхжүүлнэ. Флэш карт энэ зорилгод төгс — нэг талд асуулт, нөгөө талд хариулт бич. Сэргээх хүчин чармалт нь мэдлэгийг бэхэлгэхэд тусалдаг.',
    },
    example: {
      en: 'After reading about photosynthesis, close the book and write everything you remember. Then open and check what you missed. Repeat the next day.',
      mn: 'Фотосинтезийн тухай уншсны дараа ном хааж санаж бугаа бич. Дараа нь нээж юу мартсонаа шалга. Дараагийн өдөр давтах.',
    },
    benefits: [
      { en: 'Strengthens long-term memory dramatically', mn: 'Урт хугацааны санамжийг ихээхэн бэхжүүлнэ' },
      { en: 'Reveals gaps in understanding quickly', mn: 'Ойлголтын цоорхойг хурдан илрүүлнэ' },
      { en: 'More effective than passive re-reading', mn: 'Идэвхгүй дахин уншаас илүү үр дүнтэй' },
    ],
  },
  {
    id: 'spaced-repetition',
    icon: 'Repeat',
    color: 'accent',
    title: { en: 'Spaced Repetition', mn: 'Тархалттай давталт' },
    short: {
      en: 'Review material at increasing intervals to lock it into long-term memory.',
      mn: 'Материалыг улам их хугацааны завсарт давтан урт хугацааны санамжид оруул.',
    },
    details: {
      en: 'Review new material after 1 day, then 3 days, then a week, then 2 weeks, then a month. Each time you recall it just as you are about to forget it, the memory gets stronger and lasts longer. This is called spaced repetition, and it works with how the brain naturally forgets and re-encodes information. Apps like Anki automate this scheduling, but you can do it yourself with a calendar. The key is to review before you completely forget — not too early (wasteful) and not too late (starting from scratch).',
      mn: 'Шинэ материалыг 1 хоногийн дараа, 3 хоногийн дараа, 1 долоо хоногийн дараа, 2 долоо хоногийн дараа, 1 сарын дараа давт. Мартаж байхын яг өмнө сэргээх бүрт санамж улам бэхэждэг. Үүнийг тархалттай давталт гэх бөгөөд тархийн байгалийн мартал, дахин кодлох үйлтэй тааруулдаг. Anki зэрэг апп хуваарь автоматаар хийдэг ч цаглаараа өөрсдөө хийж болно. Гол нь бүрэн мартхаас өмнө давтах — хэт эрт (хэрэггүй) биш, хэт орой (эхнээс нь) биш.',
    },
    example: {
      en: 'Learn 20 new words on Monday. Review them on Tuesday, then Thursday, then the following Monday, then two weeks later. Each review takes just minutes.',
      mn: 'Даваа гарагт 20 шинэ үг сур. Мягмар, Пүрэв, дараагийн Даваа, хоёр долоо хоногийн дараа давт. Давталт бүрд хэдхэн минут л орох.',
    },
    benefits: [
      { en: 'Transfers knowledge to long-term memory', mn: 'Мэдлэгийг урт хугацааны санамжид шилжүүлнэ' },
      { en: 'Saves time by avoiding unnecessary reviews', mn: 'Хэрэггүй давталтыг цэвэрлэж цаг хэмнэнэ' },
      { en: 'Works with the brain\'s natural forgetting curve', mn: 'Тархийн байгалийн марталтын музаар ажилладаг' },
    ],
  },
  {
    id: 'note-taking',
    icon: 'PenLine',
    color: 'brand',
    title: { en: 'Note-taking Methods', mn: 'Тэмдэглэл бичих арга' },
    short: {
      en: 'Use structured methods like Cornell or mind mapping to capture key ideas.',
      mn: 'Cornell эсвэл оюуны газрын зураг зэрэг бүтэцтэй арга ашигла.',
    },
    details: {
      en: 'Good notes are the foundation of effective study. The Cornell Method divides your page into three sections: a narrow left column for keywords and questions, a wide right column for main notes, and a bottom section for a summary. During class, write notes on the right. Afterward, add keywords on the left and a summary at the bottom. Mind mapping starts with a central topic in the middle of the page, with branches radiating outward to sub-topics — great for visual learners. The key is to write notes in your own words, not copy verbatim, so your brain processes the information as you write.',
      mn: 'Сайн тэмдэглэл нь үр дүнтэй суралцахын үндэс. Cornell арга нь хуудсыг гуравд хуваана: зүүн багана түлхүүр үг, асуултад, баруун өргөн багана гол тэмдэглэлд, доод хэсэг хураангуйд. Анги дээр баруун талд бичнэ. Дараа нь зүүн талд түлхүүр үг, доод талд хураангуй нэмнэ. Оюуны газрын зураг нь хуудсын төвд гол сэдэв, гадагш салбарласан дэд сэдэвтэй — визуаль суралцагчдад төгс. Гол нь өөрийн үгээр бичих, шууд хуулбарлах бус — тархи өгөгдөл боловсруулж бичнэ.',
    },
    example: {
      en: 'In a science class about plants, write "Photosynthesis" as the central topic. Branch out: "Inputs" (CO2, water, sunlight), "Process" (chlorophyll), "Outputs" (oxygen, glucose).',
      mn: 'Ургамлын шинжлэх ухааны ангид "Фотосинтез" гол сэдэв болго. Салбар: "Оролт" (CO2, ус, нарны гэрэл), "Үйл явц" (хлорофилл), "Гаралт" (хүчилтөрөгч, глюкоз).',
    },
    benefits: [
      { en: 'Organizes information for easy review', mn: 'Мэдээллийг давтахад хялбар зохион байгуулна' },
      { en: 'Improves comprehension during lessons', mn: 'Хичээлийн үед ойлголтыг сайжруулна' },
      { en: 'Creates a personal study resource', mn: 'Хувийн суралцах нөөц бий болгоно' },
    ],
  },
  {
    id: 'exam-prep',
    icon: 'ClipboardCheck',
    color: 'warm',
    title: { en: 'Exam Preparation', mn: 'Шалгалтад бэлдэх' },
    short: {
      en: 'Start early, practice with past papers, and build a realistic study schedule.',
      mn: 'Эрт эхэлж, өмнөх шалгалтын материал дасгал хийж, реалист хуваарь гарга.',
    },
    details: {
      en: 'Cramming the night before rarely works — your brain needs time to absorb and store information. Start preparing at least two weeks before an exam. Break the material into topics and assign each to a study day. Practice with past exam papers or sample questions under timed conditions to simulate the real test. Focus on understanding, not memorization — if you understand why something works, you can figure it out even if you forget the exact wording. Get a good night\'s sleep before the exam; a rested brain performs significantly better than a tired one.',
      mn: 'Шалгалтын өмнөх шөнө шахах нь ховор үр дүнтэй — тархи мэдээлэл шингээх, хадгалах цаг хэрэгтэй. Шалгалтаас дор хаяж хоёр долоо хоногийн өмнө бэлдэж эхэл. Материалыг сэдэвт хувааж, тус бүрд өдөр оноо. Өмнөх шалгалтын материал, жишээ асуултыг цагтай нөхцөлд бодож, бодит тестийг дуурайлгах. Цээжлэх биш ойлгохад анхаар — юу болохыг ойлгож байвал үгийг мартсан ч бодож олно. Шалгалтын өмнө сайн унт; амарсан тархи ядарснаас мэдэгдэхүйц сайн гүйцэтгэнэ.',
    },
    example: {
      en: 'Two weeks before a math exam: Days 1–5 review each chapter. Days 6–10 do practice problems. Days 11–13 take timed mock exams. Day 14: light review and rest.',
      mn: 'Математик шалгалтаас хоёр долоо хоногийн өмнө: 1–5 өдөр бүлэг давтах. 6–10 өдөр дасгал бодох. 11–13 өдөр цагтай mock тест өгөх. 14 өдөр хөнгөн давталт, амрах.',
    },
    benefits: [
      { en: 'Reduces exam anxiety and stress', mn: 'Шалгалтын түгшүүр, стрессыг бууруулна' },
      { en: 'Leads to higher scores through real practice', mn: 'Бодит дасгалаар илүү оноо авна' },
      { en: 'Builds confidence through preparation', mn: 'Бэлтгэлээр итгэл үнэмшил бий болгоно' },
    ],
  },
  {
    id: 'focus-concentration',
    icon: 'Target',
    color: 'accent',
    title: { en: 'Focus & Concentration', mn: 'Анхаарал ба төвлөрөл' },
    short: {
      en: 'Remove distractions and train your attention to stay on one task.',
      mn: 'Сэтгэл сараалахыг арилгаж, нэг ажилд анхаарлаа төвлөрүүл.',
    },
    details: {
      en: 'Focus is like a muscle — it strengthens with practice. Start by removing distractions: put your phone in another room, close unnecessary browser tabs, and find a quiet place. Use the "two-minute rule": if a task takes less than two minutes, do it immediately instead of putting it off. When your mind wanders, gently bring it back to the task — do not get frustrated. Meditation, even just five minutes a day, can significantly improve concentration over time. Deep work — uninterrupted, focused sessions of 60–90 minutes — produces your best results. Protect this time fiercely.',
      mn: 'Анхаарал нь булчин шиг — дасгалгаар хүчтэй болно. Эхлээд сэтгэл сараалахыг арилга: утсаа өөр өрөөнд тавь, хэрэггүй таб хаа, чимээгүй газар ол. "Хоёр минутын дүрэм" ашигла: хоёр минутаас бага хугацаатай ажил үлдээлгүй шууд хий. Сэтгэл тавьсан үед ээлжлэн буцааж аваач — уурлах хэрэггүй. Зөвхөн таван минут медитаци ч анхаарлыг ихээр сайжруулна. Гүн ажил — тасалдалгүй, 60–90 минутын төвлөрсөн хэсэг — хамгийн шилдэг үр дүн өгнө. Энэ цагийг ширүүн хамгаал.',
    },
    example: {
      en: 'Set your phone to "Do Not Disturb," put it in a drawer, and work on one assignment for 45 minutes. If you think of something else to do, write it down and return to the task.',
      mn: 'Утсаа "Бүү саад бол" горимд оруул, шүүгээнд хий, нэг даалгавар 45 минут хий. Өөр хийх зүйл бодогдвол бичээд даалгаварт буц.',
    },
    benefits: [
      { en: 'Completes tasks faster and better', mn: 'Даалгаврыг хурдан, сайн дуусгана' },
      { en: 'Reduces mental fatigue from constant switching', mn: 'Байн шилжихээс үүсэх ядаргааг бууруулна' },
      { en: 'Improves quality of thinking and work', mn: 'Сэтгэлгээ, ажлын чанарыг сайжруулна' },
    ],
  },
  {
    id: 'memory-improvement',
    icon: 'Brain',
    color: 'warm',
    title: { en: 'Memory Improvement', mn: 'Санамж сайжруулах' },
    short: {
      en: 'Use mnemonics, visualization, and association to remember more easily.',
      mn: 'Мнемоник, визуалчлал, холбоо ашиглаж илүү хялбар сан.',
    },
    details: {
      en: 'Memory works by forming connections between pieces of information. Mnemonics use patterns to make information memorable — for example, "PEMDAS" for the order of operations. The method of loci (memory palace) involves imagining placing items in familiar locations, then "walking through" to recall them. Visualization turns abstract ideas into vivid mental images — the stranger the image, the easier it is to remember. Association links new information to something you already know. The more connections you create, the stronger the memory. Teaching someone else is also a powerful memory tool — it forces you to organize and simplify.',
      mn: 'Санамж нь мэдээллийн хооронд холбоо үүсгэх замаар ажилладаг. Мнемоник нь мэдээллийг санамжтай болгох загвар ашиглана — жишээ нь үйлдлийн дараалалд "PEMDAS". Локусын арга (санамжийн ордон) нь зүйлсийг танил газарт тавиад, "алхаж" санахыг хэлнэ. Визуалчлал нь хийсвэр ойлголтыг тод дүрс болгох — дүрс нь хачин байх тусам санахад хялбар. Холбоо нь шинэ мэдээллийг мэддэг зүйлтэй холбоно. Холбоо олон байх тусам санамж хүчтэй. Бусдад заах нь бас хүчтэй санамжийн хэрэгсэл — зохион байгуулах, энгийнчлэхийг албадна.',
    },
    example: {
      en: 'To remember the planets in order, use: "My Very Educated Mother Just Served Us Noodles" — Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune.',
      mn: 'Гарагуудын дарааллыг санахын тулд: "My Very Educated Mother Just Served Us Noodles" — Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune.',
    },
    benefits: [
      { en: 'Makes memorization faster and more fun', mn: 'Цээжлэхийг хурдан, сонирхолтой болгоно' },
      { en: 'Works for lists, sequences, and concepts', mn: 'Жагсаалт, дараалал, ойлголтод ажиллана' },
      { en: 'Builds connections that deepen understanding', mn: 'Ойлголтыг гүнзгийрүүлэх холбоо бий болгоно' },
    ],
  },
];
