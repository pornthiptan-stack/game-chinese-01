export type OptionLetter = 'A' | 'B' | 'C' | 'D';

export type OptionIconType =
  | 'walk'
  | 'sleep'
  | 'write'
  | 'bath'
  | 'backpack'
  | 'milk'
  | 'apple'
  | 'chair'
  | 'cooking'
  | 'swim'
  | 'sing'
  | 'soccer'
  | 'hospital'
  | 'shop'
  | 'school'
  | 'zoo'
  | 'dog'
  | 'fish'
  | 'cat'
  | 'bird'
  | 'grass'
  | 'bamboo'
  | 'carrot'
  | 'fly'
  | 'run'
  | 'book'
  | 'bread'
  | 'watermelon'
  | 'egg'
  | 'rice'
  | 'tea'
  | 'pencil'
  | 'eat'
  | 'market'
  | 'flower'
  | 'shirt'
  | 'sun'
  | 'water'
  | 'stars'
  | 'sunbathe'
  | 'breakfast';

export interface QuestionOption {
  letter: OptionLetter;
  hanzi: string;
  pinyin: string;
  thaiMeaning: string;
  icon: OptionIconType;
  isCorrect: boolean;
  wrongReason?: string;
}

export interface QuestionItem {
  id: number;
  levelCode: string;
  stageTitle: string;
  category: string;
  beforeBlank: string;
  afterBlank: string;
  sentencePinyin: string;
  blankedPinyin: string;
  thaiMeaning: string;
  hintThai: string;
  options: QuestionOption[];
}

export const QUESTION_BANK: QuestionItem[] = [
  {
    id: 1,
    levelCode: 'Level 1-1',
    stageTitle: 'สวนดอกไม้ยามเช้า',
    category: 'ชีวิตประจำวัน',
    beforeBlank: '今天天气真好，我和妈妈去公园',
    afterBlank: '。',
    sentencePinyin: 'Jīntiān tiānqì zhēn hǎo, wǒ hé māma qù gōngyuán sànbù.',
    blankedPinyin: 'Jīntiān tiānqì zhēn hǎo, wǒ hé māma qù gōngyuán ( ? ).',
    thaiMeaning: 'วันนี้อากาศดีมาก ฉันกับแม่ไปเดินเล่นที่สวนสาธารณะ',
    hintThai: 'คำใบ้: กิจกรรมเบา ๆ ที่ทำในสวนสาธารณะ',
    options: [
      {
        letter: 'A',
        hanzi: '散步',
        pinyin: 'sànbù',
        thaiMeaning: 'เดินเล่น',
        icon: 'walk',
        isCorrect: true,
      },
      {
        letter: 'B',
        hanzi: '睡觉',
        pinyin: 'shuìjiào',
        thaiMeaning: 'นอนหลับ',
        icon: 'sleep',
        isCorrect: false,
        wrongReason: '睡觉 (shuìjiào) แปลว่า นอนหลับ ปกติเราจะนอนหลับบนเตียง ไม่ได้ไปนอนที่สวนสาธารณะนะ',
      },
      {
        letter: 'C',
        hanzi: '写字',
        pinyin: 'xiězì',
        thaiMeaning: 'เขียนหนังสือ',
        icon: 'write',
        isCorrect: false,
        wrongReason: '写字 (xiězì) แปลว่า เขียนหนังสือ มักทำที่โต๊ะเรียนมากกว่าไปเดินเล่นในสวนจ้า',
      },
      {
        letter: 'D',
        hanzi: '洗澡',
        pinyin: 'xǐzǎo',
        thaiMeaning: 'อาบน้ำ',
        icon: 'bath',
        isCorrect: false,
        wrongReason: '洗澡 (xǐzǎo) แปลว่า อาบน้ำ ต้องทำในห้องน้ำที่บ้านนะจ๊ะ',
      },
    ],
  },
  {
    id: 2,
    levelCode: 'Level 1-1',
    stageTitle: 'สวนดอกไม้ยามเช้า',
    category: 'อาหารและเครื่องดื่ม',
    beforeBlank: '早上起床后，我喜欢喝一杯热',
    afterBlank: '。',
    sentencePinyin: 'Zǎoshang qǐchuáng hòu, wǒ xǐhuan hē yì bēi rè niúnǎi.',
    blankedPinyin: 'Zǎoshang qǐchuáng hòu, wǒ xǐhuan hē yì bēi rè ( ? ).',
    thaiMeaning: 'หลังตื่นนอนตอนเช้า ฉันชอบดื่มนมอุ่น ๆ หนึ่งแก้ว',
    hintThai: 'คำใบ้: เครื่องดื่มสีขาวมีประโยชน์ที่ดื่มตอนเช้า (มีคำว่า 喝 = ดื่ม)',
    options: [
      {
        letter: 'A',
        hanzi: '书包',
        pinyin: 'shūbāo',
        thaiMeaning: 'กระเป๋านักเรียน',
        icon: 'backpack',
        isCorrect: false,
        wrongReason: '书包 (shūbāo) แปลว่า กระเป๋านักเรียน เอาไว้ใส่หนังสือ ไม่สามารถนำมาดื่ม (喝) ได้นะ',
      },
      {
        letter: 'B',
        hanzi: '牛奶',
        pinyin: 'niúnǎi',
        thaiMeaning: 'นมสด',
        icon: 'milk',
        isCorrect: true,
      },
      {
        letter: 'C',
        hanzi: '苹果',
        pinyin: 'píngguǒ',
        thaiMeaning: 'แอปเปิล',
        icon: 'apple',
        isCorrect: false,
        wrongReason: '苹果 (píngguǒ) แปลว่า แอปเปิล เป็นผลไม้ต้องใช้คำว่า กิน (吃) ไม่ใช่ ดื่ม (喝) จ้า',
      },
      {
        letter: 'D',
        hanzi: '椅子',
        pinyin: 'yǐzi',
        thaiMeaning: 'เก้าอี้',
        icon: 'chair',
        isCorrect: false,
        wrongReason: '椅子 (yǐzi) แปลว่า เก้าอี้ เอาไว้นั่ง ไม่ใช่เครื่องดื่มตอนเช้านะ',
      },
    ],
  },
  {
    id: 3,
    levelCode: 'Level 1-1',
    stageTitle: 'สวนดอกไม้ยามเช้า',
    category: 'ครอบครัว',
    beforeBlank: '爸爸在厨房里',
    afterBlank: '，香味飘出来了。',
    sentencePinyin: 'Bàba zài chúfáng lǐ zuòfàn, xiāngwèi piāo chūlái le.',
    blankedPinyin: 'Bàba zài chúfáng lǐ ( ? ), xiāngwèi piāo chūlái le.',
    thaiMeaning: 'คุณพ่อกำลังทำอาหารอยู่ในห้องครัว กลิ่นหอมลอยออกมาแล้ว',
    hintThai: 'คำใบ้: คุณพ่ออยู่ในห้องครัว (厨房) และมีกลิ่นหอมลอยออกมา',
    options: [
      {
        letter: 'A',
        hanzi: '做饭',
        pinyin: 'zuòfàn',
        thaiMeaning: 'ทำอาหาร',
        icon: 'cooking',
        isCorrect: true,
      },
      {
        letter: 'B',
        hanzi: '游泳',
        pinyin: 'yóuyǒng',
        thaiMeaning: 'ว่ายน้ำ',
        icon: 'swim',
        isCorrect: false,
        wrongReason: '游泳 (yóuyǒng) แปลว่า ว่ายน้ำ เราต้องไปว่ายในสระว่ายน้ำ ไม่ใช่ในห้องครัว (厨房) นะ',
      },
      {
        letter: 'C',
        hanzi: '唱歌',
        pinyin: 'chànggē',
        thaiMeaning: 'ร้องเพลง',
        icon: 'sing',
        isCorrect: false,
        wrongReason: '唱歌 (chànggē) แปลว่า ร้องเพลง แม้จะร้องในครัวได้แต่ไม่มีกลิ่นหอม (香味) ลอยออกมานะจ๊ะ',
      },
      {
        letter: 'D',
        hanzi: '踢球',
        pinyin: 'tīqiú',
        thaiMeaning: 'เตะบอล',
        icon: 'soccer',
        isCorrect: false,
        wrongReason: '踢球 (tīqiú) แปลว่า เตะบอล ต้องออกไปเล่นที่สนามหญ้าจ้า',
      },
    ],
  },
  {
    id: 4,
    levelCode: 'Level 1-1',
    stageTitle: 'สวนดอกไม้ยามเช้า',
    category: 'สถานที่',
    beforeBlank: '每天早上七点半，我背着书包去',
    afterBlank: '。',
    sentencePinyin: 'Měitiān zǎoshang qī diǎn bàn, wǒ bēizhe shūbāo qù xuéxiào.',
    blankedPinyin: 'Měitiān zǎoshang qī diǎn bàn, wǒ bēizhe shūbāo qù ( ? ).',
    thaiMeaning: 'ทุกเช้าเจ็ดโมงครึ่ง ฉันสะพายกระเป๋านักเรียนไปโรงเรียน',
    hintThai: 'คำใบ้: สะพายกระเป๋านักเรียน (书包) ตอนเช้าเพื่อไปเรียน',
    options: [
      {
        letter: 'A',
        hanzi: '医院',
        pinyin: 'yīyuàn',
        thaiMeaning: 'โรงพยาบาล',
        icon: 'hospital',
        isCorrect: false,
        wrongReason: '医院 (yīyuàn) แปลว่า โรงพยาบาล เราจะไปเมื่อไม่สบาย ไม่ได้สะพายกระเป๋าไปทุกเช้านะ',
      },
      {
        letter: 'B',
        hanzi: '商店',
        pinyin: 'shāngdiàn',
        thaiMeaning: 'ร้านค้า',
        icon: 'shop',
        isCorrect: false,
        wrongReason: '商店 (shāngdiàn) แปลว่า ร้านค้า เอาไว้ซื้อของ ไม่ใช่สถานที่ไปเรียนหนังสือตอนเช้านะ',
      },
      {
        letter: 'C',
        hanzi: '学校',
        pinyin: 'xuéxiào',
        thaiMeaning: 'โรงเรียน',
        icon: 'school',
        isCorrect: true,
      },
      {
        letter: 'D',
        hanzi: '动物园',
        pinyin: 'dòngwùyuán',
        thaiMeaning: 'สวนสัตว์',
        icon: 'zoo',
        isCorrect: false,
        wrongReason: '动物园 (dòngwùyuán) แปลว่า สวนสัตว์ เอาไว้ไปเที่ยวชมสัตว์วันหยุด ไม่ได้ไปทุกเช้าเจ็ดโมงครึ่งจ้า',
      },
    ],
  },
  {
    id: 5,
    levelCode: 'Level 1-2',
    stageTitle: 'บ่อปลาและสัตว์น่ารัก',
    category: 'สัตว์น่ารัก',
    beforeBlank: '树上有一只可爱的',
    afterBlank: '在唱歌。',
    sentencePinyin: "Shù shàng yǒu yì zhī kě'ài de xiǎoniǎo zài chànggē.",
    blankedPinyin: "Shù shàng yǒu yì zhī kě'ài de ( ? ) zài chànggē.",
    thaiMeaning: 'บนต้นไม้มีนกน้อยน่ารักตัวหนึ่งกำลังร้องเพลงอยู่',
    hintThai: 'คำใบ้: สัตว์ตัวเล็กที่อยู่บนต้นไม้ (树上) และร้องเพลงได้',
    options: [
      {
        letter: 'A',
        hanzi: '小狗',
        pinyin: 'xiǎogǒu',
        thaiMeaning: 'ลูกสุนัข',
        icon: 'dog',
        isCorrect: false,
        wrongReason: '小狗 (xiǎogǒu) แปลว่า ลูกสุนัข วิ่งเล่นบนพื้นและเห่าโฮ่ง ๆ ไม่ได้ขึ้นไปร้องเพลงบนต้นไม้จ้า',
      },
      {
        letter: 'B',
        hanzi: '小鱼',
        pinyin: 'xiǎoyú',
        thaiMeaning: 'ปลาตัวน้อย',
        icon: 'fish',
        isCorrect: false,
        wrongReason: '小鱼 (xiǎoyú) แปลว่า ปลาตัวน้อย อาศัยอยู่ในน้ำ ไม่ได้อยู่บนต้นไม้ (树上) นะ',
      },
      {
        letter: 'C',
        hanzi: '小猫',
        pinyin: 'xiǎomāo',
        thaiMeaning: 'ลูกแมว',
        icon: 'cat',
        isCorrect: false,
        wrongReason: '小猫 (xiǎomāo) แปลว่า ลูกแมว ร้องเหมียว ๆ ไม่ใช่สัตว์ที่ร้องเพลงเจื้อยแจ้วบนกิ่งไม้จ้า',
      },
      {
        letter: 'D',
        hanzi: '小鸟',
        pinyin: 'xiǎoniǎo',
        thaiMeaning: 'นกน้อย',
        icon: 'bird',
        isCorrect: true,
      },
    ],
  },
  {
    id: 6,
    levelCode: 'Level 1-2',
    stageTitle: 'บ่อปลาและสัตว์น่ารัก',
    category: 'สัตว์และอาหาร',
    beforeBlank: '小猫最喜欢吃香喷喷的',
    afterBlank: '。',
    sentencePinyin: 'Xiǎomāo zuì xǐhuan chī xiāngpēnpēn de yú.',
    blankedPinyin: 'Xiǎomāo zuì xǐhuan chī xiāngpēnpēn de ( ? ).',
    thaiMeaning: 'ลูกแมวชอบกินปลาแสนอร่อยหอมกรุ่นที่สุด',
    hintThai: 'คำใบ้: อาหารจานโปรดของเจ้าลูกแมว (小猫)',
    options: [
      {
        letter: 'A',
        hanzi: '鱼',
        pinyin: 'yú',
        thaiMeaning: 'ปลา',
        icon: 'fish',
        isCorrect: true,
      },
      {
        letter: 'B',
        hanzi: '草',
        pinyin: 'cǎo',
        thaiMeaning: 'หญ้า',
        icon: 'grass',
        isCorrect: false,
        wrongReason: '草 (cǎo) แปลว่า หญ้า เป็นอาหารของวัวหรือแกะ ไม่ใช่ของโปรดของลูกแมวนะ',
      },
      {
        letter: 'C',
        hanzi: '竹子',
        pinyin: 'zhúzi',
        thaiMeaning: 'ต้นไผ่',
        icon: 'bamboo',
        isCorrect: false,
        wrongReason: '竹子 (zhúzi) แปลว่า ต้นไผ่ นั่นเป็นอาหารโปรดของแพนด้าอย่างเราต่างหาก ไม่ใช่แมวจ้า!',
      },
      {
        letter: 'D',
        hanzi: '萝卜',
        pinyin: 'luóbo',
        thaiMeaning: 'หัวไชเท้า/แคร์รอต',
        icon: 'carrot',
        isCorrect: false,
        wrongReason: '萝卜 (luóbo) เป็นของโปรดกระต่ายน้อย เจ้าเหมียวชอบกินปลามากกว่านะ',
      },
    ],
  },
  {
    id: 7,
    levelCode: 'Level 1-2',
    stageTitle: 'บ่อปลาและสัตว์น่ารัก',
    category: 'คำกริยา',
    beforeBlank: '池塘里有很多红色的金鱼在',
    afterBlank: '。',
    sentencePinyin: 'Chítáng lǐ yǒu hěnduō hóngsè de jīnyú zài yóuyǒng.',
    blankedPinyin: 'Chítáng lǐ yǒu hěnduō hóngsè de jīnyú zài ( ? ).',
    thaiMeaning: 'ในสระน้ำมีปลาทองสีแดงหลายตัวกำลังว่ายน้ำอยู่',
    hintThai: 'คำใบ้: ปลาทอง (金鱼) ในสระน้ำกำลังทำท่าทางอะไร?',
    options: [
      {
        letter: 'A',
        hanzi: '飞',
        pinyin: 'fēi',
        thaiMeaning: 'บิน',
        icon: 'fly',
        isCorrect: false,
        wrongReason: '飞 (fēi) แปลว่า บิน นกบินบนท้องฟ้า แต่ปลาทองอยู่ในน้ำจ้า',
      },
      {
        letter: 'B',
        hanzi: '游泳',
        pinyin: 'yóuyǒng',
        thaiMeaning: 'ว่ายน้ำ',
        icon: 'swim',
        isCorrect: true,
      },
      {
        letter: 'C',
        hanzi: '跑步',
        pinyin: 'pǎobù',
        thaiMeaning: 'วิ่ง',
        icon: 'run',
        isCorrect: false,
        wrongReason: '跑步 (pǎobù) แปลว่า วิ่ง ปลาไม่มีขาจึงวิ่งไม่ได้ ต้องว่ายน้ำในสระนะ',
      },
      {
        letter: 'D',
        hanzi: '看书',
        pinyin: 'kànshū',
        thaiMeaning: 'อ่านหนังสือ',
        icon: 'book',
        isCorrect: false,
        wrongReason: '看书 (kànshū) แปลว่า อ่านหนังสือ ปลาทองในบ่ออ่านหนังสือไม่ได้นะจ๊ะ',
      },
    ],
  },
  {
    id: 8,
    levelCode: 'Level 1-2',
    stageTitle: 'บ่อปลาและสัตว์น่ารัก',
    category: 'ธรรมชาติ',
    beforeBlank: '大熊猫黑白相间，最喜欢吃绿色的',
    afterBlank: '。',
    sentencePinyin: 'Dà xióngmāo hēibái xiāngjiān, zuì xǐhuan chī lǜsè de zhúzi.',
    blankedPinyin: 'Dà xióngmāo hēibái xiāngjiān, zuì xǐhuan chī lǜsè de ( ? ).',
    thaiMeaning: 'หมีแพนด้าตัวสีขาวสลับดำ ชอบกินต้นไผ่สีเขียวที่สุด',
    hintThai: 'คำใบ้: พืชสีเขียว (绿色) ที่แพนด้าชอบกินที่สุด',
    options: [
      {
        letter: 'A',
        hanzi: '面包',
        pinyin: 'miànbāo',
        thaiMeaning: 'ขนมปัง',
        icon: 'bread',
        isCorrect: false,
        wrongReason: '面包 (miànbāo) แปลว่า ขนมปัง เป็นสีน้ำตาลอ่อนและเป็นอาหารของคน ไม่ใช่อาหารหลักของแพนด้านะ',
      },
      {
        letter: 'B',
        hanzi: '西瓜',
        pinyin: 'xīguā',
        thaiMeaning: 'แตงโม',
        icon: 'watermelon',
        isCorrect: false,
        wrongReason: '西瓜 (xīguā) แปลว่า แตงโม เนื้อข้างในสีแดง ไม่ใช่อาหารสีเขียวประจำตัวแพนด้าจ้า',
      },
      {
        letter: 'C',
        hanzi: '竹子',
        pinyin: 'zhúzi',
        thaiMeaning: 'ต้นไผ่',
        icon: 'bamboo',
        isCorrect: true,
      },
      {
        letter: 'D',
        hanzi: '鸡蛋',
        pinyin: 'jīdàn',
        thaiMeaning: 'ไข่ไก่',
        icon: 'egg',
        isCorrect: false,
        wrongReason: '鸡蛋 (jīdàn) แปลว่า ไข่ไก่ ไม่ใช่พืชสีเขียว (绿色) ที่แพนด้าชอบกินนะจ๊ะ',
      },
    ],
  },
  {
    id: 9,
    levelCode: 'Level 1-3',
    stageTitle: 'ปิกนิกแสนสนุก',
    category: 'อาหารและผลไม้',
    beforeBlank: '天气很热，我想吃一块冰凉甜甜的',
    afterBlank: '。',
    sentencePinyin: 'Tiānqì hěn rè, wǒ xiǎng chī yí kuài bīngliáng tiántián de xīguā.',
    blankedPinyin: 'Tiānqì hěn rè, wǒ xiǎng chī yí kuài bīngliáng tiántián de ( ? ).',
    thaiMeaning: 'อากาศร้อนมาก ฉันอยากกินแตงโมเย็นฉ่ำหวานอร่อยสักชิ้น',
    hintThai: 'คำใบ้: ผลไม้หวานฉ่ำเป็นชิ้น (一块) กินแก้ร้อน',
    options: [
      {
        letter: 'A',
        hanzi: '西瓜',
        pinyin: 'xīguā',
        thaiMeaning: 'แตงโม',
        icon: 'watermelon',
        isCorrect: true,
      },
      {
        letter: 'B',
        hanzi: '米饭',
        pinyin: 'mǐfàn',
        thaiMeaning: 'ข้าวสวย',
        icon: 'rice',
        isCorrect: false,
        wrongReason: '米饭 (mǐfàn) แปลว่า ข้าวสวย ปกติเรากินข้าวสวยร้อน ๆ ไม่ได้กินแบบเย็นเจี๊ยบหวานฉ่ำนะ',
      },
      {
        letter: 'C',
        hanzi: '茶',
        pinyin: 'chá',
        thaiMeaning: 'น้ำชา',
        icon: 'tea',
        isCorrect: false,
        wrongReason: '茶 (chá) แปลว่า น้ำชา เป็นเครื่องดื่ม ไม่ได้ใช้คำว่า กิน (吃) และไม่ได้เป็นชิ้น (块) จ้า',
      },
      {
        letter: 'D',
        hanzi: '铅笔',
        pinyin: 'qiānbǐ',
        thaiMeaning: 'ดินสอ',
        icon: 'pencil',
        isCorrect: false,
        wrongReason: '铅笔 (qiānbǐ) แปลว่า ดินสอ เอาไว้เขียนหนังสือ กินไม่ได้นะจ๊ะ',
      },
    ],
  },
  {
    id: 10,
    levelCode: 'Level 1-3',
    stageTitle: 'ปิกนิกแสนสนุก',
    category: 'สถานที่และกิจกรรม',
    beforeBlank: '周末我和好朋友一起去图书馆',
    afterBlank: '。',
    sentencePinyin: 'Zhōumò wǒ hé hǎo péngyou yìqǐ qù túshūguǎn kànshū.',
    blankedPinyin: 'Zhōumò wǒ hé hǎo péngyou yìqǐ qù túshūguǎn ( ? ).',
    thaiMeaning: 'สุดสัปดาห์ฉันกับเพื่อนสนิทไปอ่านหนังสือด้วยกันที่ห้องสมุด',
    hintThai: 'คำใบ้: กิจกรรมที่ทำในห้องสมุด (图书馆)',
    options: [
      {
        letter: 'A',
        hanzi: '吃饭',
        pinyin: 'chīfàn',
        thaiMeaning: 'กินข้าว',
        icon: 'eat',
        isCorrect: false,
        wrongReason: '吃饭 (chīfàn) แปลว่า กินข้าว ในห้องสมุดห้ามนำอาหารเข้าไปรับประทานนะจ๊ะ',
      },
      {
        letter: 'B',
        hanzi: '买菜',
        pinyin: 'mǎicài',
        thaiMeaning: 'ซื้อผัก',
        icon: 'market',
        isCorrect: false,
        wrongReason: '买菜 (mǎicài) แปลว่า ซื้อผัก ต้องไปที่ตลาดหรือซูเปอร์มาร์เก็ต ไม่ใช่ห้องสมุดจ้า',
      },
      {
        letter: 'C',
        hanzi: '看书',
        pinyin: 'kànshū',
        thaiMeaning: 'อ่านหนังสือ',
        icon: 'book',
        isCorrect: true,
      },
      {
        letter: 'D',
        hanzi: '踢足球',
        pinyin: 'tī zúqiú',
        thaiMeaning: 'เตะฟุตบอล',
        icon: 'soccer',
        isCorrect: false,
        wrongReason: '踢足球 (tī zúqiú) แปลว่า เตะฟุตบอล ต้องเล่นที่สนามกีฬา ห้ามเตะบอลในห้องสมุดนะ',
      },
    ],
  },
  {
    id: 11,
    levelCode: 'Level 1-3',
    stageTitle: 'ปิกนิกแสนสนุก',
    category: 'ชีวิตประจำวัน',
    beforeBlank: '口渴了，请给我一杯',
    afterBlank: '。',
    sentencePinyin: 'Kǒukě le, qǐng gěi wǒ yì bēi shuǐ.',
    blankedPinyin: 'Kǒukě le, qǐng gěi wǒ yì bēi ( ? ).',
    thaiMeaning: 'หิวน้ำแล้ว ขอน้ำเปล่าให้ฉันหนึ่งแก้วหน่อยนะ',
    hintThai: 'คำใบ้: เมื่อกระหายน้ำ (口渴) เราขอดื่มอะไรหนึ่งแก้ว (一杯)?',
    options: [
      {
        letter: 'A',
        hanzi: '花朵',
        pinyin: 'huāduǒ',
        thaiMeaning: 'ดอกไม้',
        icon: 'flower',
        isCorrect: false,
        wrongReason: '花朵 (huāduǒ) แปลว่า ดอกไม้ เอาไว้ชมความสวยงาม ไม่ใช่สิ่งที่ดื่มแก้กระหายได้จ้า',
      },
      {
        letter: 'B',
        hanzi: '衣服',
        pinyin: 'yīfu',
        thaiMeaning: 'เสื้อผ้า',
        icon: 'shirt',
        isCorrect: false,
        wrongReason: '衣服 (yīfu) แปลว่า เสื้อผ้า เอาไว้สวมใส่ ไม่สามารถใส่แก้วดื่มได้นะ',
      },
      {
        letter: 'C',
        hanzi: '太阳',
        pinyin: 'tàiyáng',
        thaiMeaning: 'ดวงอาทิตย์',
        icon: 'sun',
        isCorrect: false,
        wrongReason: '太阳 (tàiyáng) แปลว่า ดวงอาทิตย์ อยู่บนท้องฟ้า ใส่แก้วมาดื่มไม่ได้นะจ๊ะ',
      },
      {
        letter: 'D',
        hanzi: '水',
        pinyin: 'shuǐ',
        thaiMeaning: 'น้ำเปล่า',
        icon: 'water',
        isCorrect: true,
      },
    ],
  },
  {
    id: 12,
    levelCode: 'Level 1-3',
    stageTitle: 'ปิกนิกแสนสนุก',
    category: 'ครอบครัวและธรรมชาติ',
    beforeBlank: '晚上月亮出来了，我和妹妹在院子里',
    afterBlank: '。',
    sentencePinyin: 'Wǎnshang yuèliang chūlái le, wǒ hé mèimei zài yuànzi lǐ kàn xīngxing.',
    blankedPinyin: 'Wǎnshang yuèliang chūlái le, wǒ hé mèimei zài yuànzi lǐ ( ? ).',
    thaiMeaning: 'ตอนกลางคืนพระจันทร์ออกมาแล้ว ฉันกับน้องสาวดูดาวกันอยู่ในสวนหน้าบ้าน',
    hintThai: 'คำใบ้: ตอนกลางคืน (晚上) มีพระจันทร์แล้ว เรามองขึ้นไปบนฟ้าทำอะไรดี?',
    options: [
      {
        letter: 'A',
        hanzi: '看星星',
        pinyin: 'kàn xīngxing',
        thaiMeaning: 'ดูดาว',
        icon: 'stars',
        isCorrect: true,
      },
      {
        letter: 'B',
        hanzi: '晒太阳',
        pinyin: 'shài tàiyáng',
        thaiMeaning: 'อาบแดด',
        icon: 'sunbathe',
        isCorrect: false,
        wrongReason: '晒太阳 (shài tàiyáng) แปลว่า อาบแดด ตอนกลางคืนพระอาทิตย์ตกดินแล้ว ไม่มีแดดนะจ๊ะ',
      },
      {
        letter: 'C',
        hanzi: '去上学',
        pinyin: 'qù shàngxué',
        thaiMeaning: 'ไปโรงเรียน',
        icon: 'school',
        isCorrect: false,
        wrongReason: '去上学 (qù shàngxué) แปลว่า ไปโรงเรียน เราไปโรงเรียนตอนเช้า ไม่ใช่ตอนกลางคืนจ้า',
      },
      {
        letter: 'D',
        hanzi: '买早饭',
        pinyin: 'mǎi zǎofàn',
        thaiMeaning: 'ซื้ออาหารเช้า',
        icon: 'breakfast',
        isCorrect: false,
        wrongReason: '买早饭 (mǎi zǎofàn) แปลว่า ซื้ออาหารเช้า ตอนค่ำไม่มีขายอาหารเช้าแล้วนะ',
      },
    ],
  },
];
