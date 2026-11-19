export type FactCategory = 'science' | 'history' | 'nature' | 'technology' | 'space' | 'humanBody';

export type Fact = {
  id: string;
  icon: string;
  color: string;
  category: FactCategory;
  text: { en: string; mn: string };
  source: { en: string; mn: string };
};

export const facts: Fact[] = [
  {
    id: 'octopus-hearts',
    icon: 'Heart',
    color: 'warm',
    category: 'humanBody',
    text: {
      en: 'An octopus has three hearts — two pump blood through the gills, and one pumps it through the rest of the body.',
      mn: 'Наймалж нь гурван зүрхтэй — хоёр нь зураамаар цусыг шахаж, нэг нь биеэр тарладаг.',
    },
    source: {
      en: 'National Geographic',
      mn: 'National Geographic',
    },
  },
  {
    id: 'honey-spoilage',
    icon: 'Sparkles',
    color: 'warm',
    category: 'science',
    text: {
      en: 'Honey never spoils. Archaeologists have found pots of honey in ancient Egyptian tombs that are over 3,000 years old and still perfectly edible.',
      mn: 'Зөгийн бал хэзээ ч мууддаггүй. Эртний Египетийн булшнаас 3,000 гаруй жилийн настай, одоо ч идэж болох зөгийн бал олдсон.',
    },
    source: {
      en: 'Smithsonian Magazine',
      mn: 'Smithsonian Magazine',
    },
  },
  {
    id: 'lightning-temp',
    icon: 'Zap',
    color: 'warm',
    category: 'science',
    text: {
      en: 'A bolt of lightning is about 5 times hotter than the surface of the Sun — reaching 30,000°C.',
      mn: 'Цахилгаан нь нарны гадаргуугаас 5 дахин халуун — 30,000°C хүрдэг.',
    },
    source: {
      en: 'National Weather Service',
      mn: 'National Weather Service',
    },
  },
  {
    id: 'bananas-berries',
    icon: 'Cherry',
    color: 'accent',
    category: 'nature',
    text: {
      en: 'Bananas are technically berries, but strawberries are not — by the botanical definition.',
      mn: 'Банан нь ургамал судлалын тодорхойлолтоор жимс боловч гүзээлзгэнэ жимс биш.',
    },
    source: {
      en: 'Kew Royal Botanic Gardens',
      mn: 'Kew Royal Botanic Gardens',
    },
  },
  {
    id: 'space-silent',
    icon: 'Rocket',
    color: 'brand',
    category: 'space',
    text: {
      en: 'Space is completely silent because there is no air for sound waves to travel through.',
      mn: 'Сансар огцом дуугүй — дууны долгион тарах агаар байхгүй учраас.',
    },
    source: {
      en: 'NASA',
      mn: 'NASA',
    },
  },
  {
    id: 'human-bones',
    icon: 'Bone',
    color: 'accent',
    category: 'humanBody',
    text: {
      en: 'The human body has 206 bones. Babies are born with about 300, but many fuse together as we grow.',
      mn: 'Хүний бие 206 ясны бүрдэлтэй. Хүүхэд 300 орчим ястай төрдөг боловч өсөх тусам нийлэгддэг.',
    },
    source: {
      en: 'National Institutes of Health',
      mn: 'National Institutes of Health',
    },
  },
  {
    id: 'mount-everest',
    icon: 'Mountain',
    color: 'brand',
    category: 'nature',
    text: {
      en: 'Mount Everest grows about 4 millimeters taller every year due to tectonic plate movement.',
      mn: 'Эверест уул жил бүр тектоник хөдөлгөөний улмаас 4 мм-ээр өндөрсдөг.',
    },
    source: {
      en: 'National Geographic',
      mn: 'National Geographic',
    },
  },
  {
    id: 'brain-water',
    icon: 'Brain',
    color: 'accent',
    category: 'humanBody',
    text: {
      en: 'Your brain is about 75% water. Even mild dehydration can affect your concentration and memory.',
      mn: 'Тархи нь 75% усаас бүрдсэн. Бага зэргийн шингэний дутагдал ч анхаарал, ой тогтоолд нөлөөлнө.',
    },
    source: {
      en: 'National Institutes of Health',
      mn: 'National Institutes of Health',
    },
  },
  {
    id: 'speed-light',
    icon: 'Zap',
    color: 'warm',
    category: 'space',
    text: {
      en: 'Light travels at 299,792 kilometers per second — fast enough to circle the Earth 7.5 times in one second.',
      mn: 'Гэрэл секундэд 299,792 км хурдтай — дэлхийг 1 секундэд 7.5 удаа тойрох хурд.',
    },
    source: {
      en: 'NASA',
      mn: 'NASA',
    },
  },
  {
    id: 'ant-strength',
    icon: 'Bug',
    color: 'warm',
    category: 'nature',
    text: {
      en: 'An ant can lift up to 50 times its own body weight — that is like a human lifting a car.',
      mn: 'Шорвог шавж биеийн жингээ 50 дахин өргөх чадалтай — хүн машин өргөсөнтэй адил.',
    },
    source: {
      en: 'Journal of Biomechanics',
      mn: 'Journal of Biomechanics',
    },
  },
  {
    id: 'deepest-ocean',
    icon: 'Waves',
    color: 'brand',
    category: 'nature',
    text: {
      en: 'The deepest point in the ocean, the Mariana Trench, is about 11,000 meters deep — deeper than Mount Everest is tall.',
      mn: 'Далайн хамгийн гүн цэг Марианы нүх 11,000 метр — Эверест уулын өндөрөөс ч гүн.',
    },
    source: {
      en: 'NOAA Ocean Explorer',
      mn: 'NOAA Ocean Explorer',
    },
  },
  {
    id: 'writing-history',
    icon: 'PenLine',
    color: 'accent',
    category: 'history',
    text: {
      en: 'The oldest known written story, the Epic of Gilgamesh, is over 4,000 years old and was carved on clay tablets.',
      mn: 'Хамгийн эртний бичигдсэн түүх, Гилгамешын туульс 4,000 гаруй жилийн настай, шавар хавтан дээр сийлсэн.',
    },
    source: {
      en: 'British Museum',
      mn: 'British Museum',
    },
  },
  {
    id: 'internet-size',
    icon: 'Globe2',
    color: 'accent',
    category: 'technology',
    text: {
      en: 'The internet contains over 5 billion web pages — more pages than there are people on Earth.',
      mn: 'Интернэт 5 тэрбум гаруй вэб хуудастай — дэлхий дээрх хүнээс ч олон.',
    },
    source: {
      en: 'World Wide Web Foundation',
      mn: 'World Wide Web Foundation',
    },
  },
  {
    id: 'first-computer',
    icon: 'Cpu',
    color: 'brand',
    category: 'technology',
    text: {
      en: 'The first electronic computer, ENIAC, weighed 27 tons and filled an entire room. Today, your phone is millions of times more powerful.',
      mn: 'Анхны электрон компьютер ENIAC 27 тонн жинтэй, бүхэл байр өргөн. Өнөөдөр таны утас сая дахин хүчтэй.',
    },
    source: {
      en: 'Computer History Museum',
      mn: 'Computer History Museum',
    },
  },
  {
    id: 'sahara-size',
    icon: 'Sun',
    color: 'warm',
    category: 'nature',
    text: {
      en: 'The Sahara is the largest hot desert in the world, covering 9 million square kilometers — about the size of the United States.',
      mn: 'Сахар бол дэлхийн хамгийн том халуун цөл, 9 сая км² — АНУ-ын хэмжээтэй.',
    },
    source: {
      en: 'Encyclopedia Britannica',
      mn: 'Encyclopedia Britannica',
    },
  },
  {
    id: 'venus-rotation',
    icon: 'RotateCw',
    color: 'brand',
    category: 'space',
    text: {
      en: 'A day on Venus is longer than a year on Venus. It rotates so slowly that one rotation takes 243 Earth days, while its orbit takes 225.',
      mn: 'Сугар гараг дээр өдөр жилээсээ урт. Эргэлт нь удаан — нэг эргэлт 243 хоног, тойролт 225 хоног.',
    },
    source: {
      en: 'NASA',
      mn: 'NASA',
    },
  },
];
