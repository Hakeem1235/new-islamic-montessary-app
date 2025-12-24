
import React from 'react';
import { Level, ModuleType, ModuleData } from './types';

export const MODULE_ICONS: Record<ModuleType, React.ReactNode> = {
  Qaida: <i className="fa-solid fa-book-quran"></i>,
  Surah: <i className="fa-solid fa-microphone-lines"></i>,
  Hadith: <i className="fa-solid fa-scroll"></i>,
  Dua: <i className="fa-solid fa-hands-praying"></i>,
  Seerah: <i className="fa-solid fa-mosque"></i>
};

const letters = [
  { a: 'أ', n: 'Alif', u: 'الف' }, { a: 'ب', n: 'Ba', u: 'با' }, { a: 'ت', n: 'Ta', u: 'تا' }, 
  { a: 'ث', n: 'Tha', u: 'ثا' }, { a: 'ج', n: 'Jim', u: 'جیم' }, { a: 'ح', n: 'Ha', u: 'حا' }, 
  { a: 'خ', n: 'Kha', u: 'خا' }, { a: 'د', n: 'Dal', u: 'دال' }, { a: 'ذ', n: 'Dhal', u: 'ذال' }, 
  { a: 'ر', n: 'Ra', u: 'را' }, { a: 'ز', n: 'Zay', u: 'زا' }, { a: 'س', n: 'Sin', u: 'سین' }, 
  { a: 'ش', n: 'Shin', u: 'شین' }, { a: 'ص', n: 'Sad', u: 'صاد' }, { a: 'ض', n: 'Dad', u: 'ضاد' }, 
  { a: 'ط', n: 'Ta', u: 'طا' }, { a: 'ظ', n: 'Za', u: 'ظا' }, { a: 'ع', n: 'Ain', u: 'عین' }, 
  { a: 'غ', n: 'Ghain', u: 'غین' }, { a: 'ف', n: 'Fa', u: 'فا' }, { a: 'ق', n: 'Qaf', u: 'قاف' }, 
  { a: 'ك', n: 'Kaf', u: 'کاف' }, { a: 'ل', n: 'Lam', u: 'لام' }, { a: 'م', n: 'Mim', u: 'میم' }, 
  { a: 'ن', n: 'Nun', u: 'نون' }, { a: 'هـ', n: 'Ha', u: 'ہا' }, { a: 'و', n: 'Waw', u: 'واو' }, 
  { a: 'ي', n: 'Ya', u: 'یا' }
];

export const MODULE_DATA: Record<Level, Record<ModuleType, ModuleData[]>> = {
  'MON-1': {
    Qaida: letters.map((l, idx) => ({
      id: `q1-${idx}`,
      title: l.n,
      urduTitle: l.u,
      arabicText: l.a,
      content: `The letter ${l.n}`,
      urduContent: `حرف ${l.u}`,
      referenceText: l.n
    })),
    Surah: [
      { 
        id: 's1-1', 
        title: 'Al-Fatiha', 
        urduTitle: 'سورۃ الفاتحہ', 
        content: 'The Opening',
        urduContent: 'شروع کرنے والی سورت',
        ayahs: [
          { arabicText: 'بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ', content: 'In the name of Allah, the Entirely Merciful, the Especially Merciful.', urduContent: 'اللہ کے نام سے شروع جو بڑا مہربان نہایت رحم والا ہے۔', referenceText: 'Bismillahi-r-Rahmani-r-Rahim' },
          { arabicText: 'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ', content: '[All] praise is [due] to Allah, Lord of the worlds -', urduContent: 'سب تعریفیں اللہ کے لیے ہیں جو تمام جہانوں کا رب ہے۔', referenceText: 'Alhamdu lillahi Rabbil-Alamin' },
          { arabicText: 'الرَّحْمَنِ الرَّحِيمِ', content: 'The Entirely Merciful, the Especially Merciful,', urduContent: 'بڑا مہربان نہایت رحم والا۔', referenceText: 'Ar-Rahmanir-Rahim' },
          { arabicText: 'مَالِكِ يَوْمِ الدِّينِ', content: 'Sovereign of the Day of Recompense.', urduContent: 'روزِ جزا کا مالک۔', referenceText: 'Maliki Yawmi-d-Din' },
          { arabicText: 'إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ', content: 'It is You we worship and You we ask for help.', urduContent: 'ہم تیری ہی عبادت کرتے ہیں اور تجھ ہی سے مدد مانگتے ہیں۔', referenceText: 'Iyyaka Nabudu wa Iyyaka Nastain' },
          { arabicText: 'اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ', content: 'Guide us to the straight path -', urduContent: 'ہمیں سیدھے راستے کی ہدایت فرما۔', referenceText: 'Ihdinas-Siratal-Mustaqim' },
          { arabicText: 'صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ', content: 'The path of those upon whom You have bestowed favor, not of those who have evoked [Your] anger or of those who are astray.', urduContent: 'ان لوگوں کے راستے کی جن پر تو نے انعام کیا، نہ کہ ان کے جن پر تیرا غضب ہوا اور نہ گمراہوں کے۔', referenceText: 'Siratal-ladhina anamta alayhim ghayril-maghdubi alayhim wala-d-Dallin' }
        ]
      },
      { 
        id: 's1-2', 
        title: 'Al-Ikhlas', 
        urduTitle: 'سورۃ الاخلاص', 
        content: 'The Sincerity',
        urduContent: 'خلوص',
        ayahs: [
          { arabicText: 'قُلْ هُوَ اللَّهُ أَحَدٌ', content: 'Say, "He is Allah, [who is] One,', urduContent: 'کہہ دیجئے: وہ اللہ ایک ہے۔', referenceText: 'Qul Huwallahu Ahad' },
          { arabicText: 'اللَّهُ الصَّمَدُ', content: 'Allah, the Eternal Refuge.', urduContent: 'اللہ بے نیاز ہے۔', referenceText: 'Allahus-Samad' },
          { arabicText: 'لَم| يَلِدْ وَلَمْ يُولَدْ', content: 'He neither begets nor is born,', urduContent: 'نہ اس کی کوئی اولاد ہے اور نہ وہ کسی کی اولاد ہے۔', referenceText: 'Lam yalid wa lam yulad' },
          { arabicText: 'وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ', content: 'Nor is there to Him any equivalent."', urduContent: 'اور اس کے برابر کا کوئی نہیں ہے۔', referenceText: 'Walam yakun lahu kufuwan ahad' }
        ]
      },
      { 
        id: 's1-6', 
        title: 'Al-Falaq', 
        urduTitle: 'سورۃ الفلق', 
        content: 'The Daybreak',
        urduContent: 'صبح کا وقت',
        ayahs: [
          { arabicText: 'قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ', content: 'Say, "I seek refuge in the Lord of daybreak', urduContent: 'کہہ دیجئے: میں صبح کے رب کی پناہ مانگتا ہوں۔', referenceText: 'Qul Audhu bi Rabbil Falaq' },
          { arabicText: 'مِن شَرِّ مَا خَلَقَ', content: 'From the evil of whatever He created', urduContent: 'ہر اس چیز کے شر سے جو اس نے پیدا کی۔', referenceText: 'Min sharri ma khalaq' },
          { arabicText: 'وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ', content: 'And from the evil of darkness when it settles', urduContent: 'اور اندھیری رات کے شر سے جب وہ چھا جائے۔', referenceText: 'Wa min sharri ghasiqin idha waqab' },
          { arabicText: 'وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ', content: 'And from the evil of the blowers in knots', urduContent: 'اور گرہوں میں پھونکنے والیوں کے شر سے۔', referenceText: 'Wa min sharrin naffathati fil uqad' },
          { arabicText: 'وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ', content: 'And from the evil of an envier when he envies."', urduContent: 'اور حسد کرنے والے کے شر سے جب وہ حسد کرے۔', referenceText: 'Wa min sharri hasidin idha hasad' }
        ]
      },
      { 
        id: 's1-5', 
        title: 'An-Nas', 
        urduTitle: 'سورۃ الناس', 
        content: 'Mankind',
        urduContent: 'لوگ',
        ayahs: [
          { arabicText: 'قُلْ أَعُوذُ بِرَبِّ النَّاسِ', content: 'Say, "I seek refuge in the Lord of mankind,', urduContent: 'کہہ دیجئے: میں پناہ مانگتا ہوں لوگوں کے رب کی۔', referenceText: 'Qul Audhu bi Rabbin-Nas' },
          { arabicText: 'مَلِكِ النَّاسِ', content: 'The Sovereign of mankind.', urduContent: 'لوگوں کے بادشاہ کی۔', referenceText: 'Malikin-Nas' },
          { arabicText: 'إِلَهِ النَّاسِ', content: 'The God of mankind,', urduContent: 'لوگوں کے معبود کی۔', referenceText: 'Ilahin-Nas' },
          { arabicText: 'مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ', content: 'From the evil of the retreating whisperer -', urduContent: 'وسوسہ ڈالنے والے، پیچھے ہٹ جانے والے کے شر سے۔', referenceText: 'Min sharril waswasil khannas' },
          { arabicText: 'الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ', content: 'Who whispers [evil] into the breasts of mankind -', urduContent: 'جو لوگوں کے سینوں میں وسوسے ڈالتا ہے۔', referenceText: 'Alladhi yuwaswisu fi sudurin-Nas' },
          { arabicText: 'مِنَ الْجِنَّةِ وَالنَّاسِ', content: 'From among the jinn and mankind."', urduContent: 'خواہ وہ جنوں میں سے ہو یا انسانوں میں سے۔', referenceText: 'Minal jinnati wan-Nas' }
        ]
      },
      { 
        id: 's1-3', 
        title: 'Al-Kawthar', 
        urduTitle: 'سورۃ الکوثر', 
        content: 'The Abundance',
        urduContent: 'خیر کثیر',
        ayahs: [
          { arabicText: 'إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ', content: 'Indeed, We have granted you, [O Muhammad], al-Kawthar.', urduContent: 'بیشک ہم نے آپ کو کوثر عطا فرمائی۔', referenceText: 'Inna Atainakal Kawthar' },
          { arabicText: 'فَصَلِّ لِرَبِّكَ وَانْحَرْ', content: 'So pray to your Lord and sacrifice [to Him alone].', urduContent: 'پس اپنے رب کے لیے نماز پڑھئے اور قربانی کیجئے۔', referenceText: 'Fasalli li-Rabbika wan-har' },
          { arabicText: 'إِنَّ شَانِئَكَ هُوَ الْأَبْتَرُ', content: 'Indeed, your enemy is the one cut off.', urduContent: 'بیشک آپ کا دشمن ہی جڑ کٹا ہے۔', referenceText: 'Inna shaniaka huwal-abtar' }
        ]
      },
      { 
        id: 's1-4', 
        title: 'Al-Asr', 
        urduTitle: 'سورۃ العصر', 
        content: 'The Declining Day',
        urduContent: 'زمانہ',
        ayahs: [
          { arabicText: 'وَالْعَصْرِ', content: 'By time,', urduContent: 'زمانے کی قسم۔', referenceText: 'Wal-Asr' },
          { arabicText: 'إِنَّ الْإِنسَانَ لَفِي خُسْرٍ', content: 'Indeed, mankind is in loss,', urduContent: 'بیشک انسان خسارے میں ہے۔', referenceText: 'Innal insana lafi khusr' },
          { arabicText: 'إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ وَتَوَاصَوْا بِالْحَقِّ وَتَوَاصَوْا بِالصَّبْرِ', content: 'Except for those who have believed and done righteous deeds and advised each other to truth and advised each other to patience.', urduContent: 'سوائے ان لوگوں کے جو ایمان لائے اور نیک عمل کیے اور ایک دوسرے کو حق کی وصیت کی اور ایک دوسرے کو صبر کی وصیت کی۔', referenceText: 'Illal ladhina amanu wa amilus-salihati wa tawasaw bil-haqqi wa tawasaw bis-sabr' }
        ]
      }
    ],
    Hadith: [
      { id: 'h1-1', title: 'Intention', urduTitle: 'نیت', arabicText: 'إنَّمَا الأَعْمَالُ بِالنِّيَّاتِ', content: 'Actions are judged by intentions.', urduContent: 'اعمال کا دارومدار نیتوں پر ہے۔' },
      { id: 'h1-2', title: 'Cleanliness', urduTitle: 'صفائی', arabicText: 'الطُّهُورُ شَطْرُ الإِيمَانِ', content: 'Cleanliness is half of faith.', urduContent: 'صفائی نصف ایمان ہے۔' },
      { id: 'h1-3', title: 'Kindness', urduTitle: 'نرمی', arabicText: 'مَنْ لَا يَرْحَمْ لَا يُرْحَمْ', content: 'He who is not merciful will not be shown mercy.', urduContent: 'جو رحم نہیں کرتا اس پر رحم نہیں کیا جاتا۔' },
      { id: 'h1-4', title: 'Truthfulness', urduTitle: 'سچائی', arabicText: 'عَلَيْكُمْ بِالصِّدْقِ', content: 'Adhere to truthfulness.', urduContent: 'سچائی کو لازم پکڑو۔' },
      { id: 'h1-5', title: 'Best Person', urduTitle: 'بہترین شخص', arabicText: 'خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ', content: 'The best among you is the one who learns the Quran and teaches it.', urduContent: 'تم میں سے بہترین وہ ہے جو قرآن سیکھے اور سکھائے۔' }
    ],
    Dua: [
      { id: 'd1-1', title: 'Before Eating', urduTitle: 'کھانے سے پہلے', arabicText: 'بِسْمِ اللَّهِ وَعَلَى بَرَكَةِ اللَّهِ', content: 'In the name of Allah and upon the blessings of Allah.', urduContent: 'اللہ کے نام سے اور اللہ کی برکت پر۔' },
      { id: 'd1-2', title: 'After Eating', urduTitle: 'کھانے کے بعد', arabicText: 'الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنَا وَسَقَانَا', content: 'Praise be to Allah who has fed us and given us drink.', urduContent: 'تمام تعریفیں اللہ کے لیے ہیں جس نے ہمیں کھلایا اور پلایا۔' },
      { id: 'd1-3', title: 'Before Sleeping', urduTitle: 'سونے سے پہلے', arabicText: 'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا', content: 'In Your name, O Allah, I die and I live.', urduContent: 'اے اللہ! میں تیرے ہی نام کے ساتھ مرتا ہوں اور جیتا ہوں۔' },
      { id: 'd1-4', title: 'Waking Up', urduTitle: 'جاگنے کے بعد', arabicText: 'الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا', content: 'Praise be to Allah who gave us life after death.', urduContent: 'شکر ہے اس اللہ کا جس نے ہمیں مارنے کے بعد زندہ کیا۔' },
      { id: 'd1-5', title: 'Knowledge', urduTitle: 'علم میں اضافہ', arabicText: 'رَبِّ زِدْنِي عِلْمًا', content: 'O my Lord, increase me in knowledge.', urduContent: 'اے میرے رب! میرے علم میں اضافہ فرما۔' }
    ],
    Seerah: [
      { id: 'sr1-1', title: 'Birth', urduTitle: 'ولادت', content: 'The Prophet Muhammad (SAW) was born in Mecca in the Year of the Elephant.', urduContent: 'نبی کریم ﷺ کی ولادت مکہ مکرمہ میں عام الفیل کے سال ہوئی۔' },
      { id: 'sr1-2', title: 'Family', urduTitle: 'خاندان', content: 'His father was Abdullah and his mother was Aminah.', urduContent: 'آپ ﷺ کے والد کا نام عبداللہ اور والدہ کا نام آمنہ تھا۔' },
      { id: 'sr1-3', title: 'Nursing', urduTitle: 'رضاعت', content: 'He was cared for by Halimah Sa\'diyyah in the desert.', urduContent: 'آپ ﷺ کی پرورش ریگستان میں حضرت حلیمہ سعدیہ نے کی۔' },
      { id: 'sr1-4', title: 'Grandfather', urduTitle: 'دادا', content: 'After his mother passed away, his grandfather Abdul Muttalib took care of him.', urduContent: 'والدہ کے انتقال کے بعد آپ ﷺ کے دادا عبدالمطلب نے آپ کی کفالت کی۔' },
      { id: 'sr1-5', title: 'Character', urduTitle: 'کردار', content: 'He was known as Al-Amin (the Trustworthy) and As-Sadiq (the Truthful).', urduContent: 'آپ ﷺ الصادق اور الامین کے لقب سے مشہور تھے۔' }
    ]
  },
  'MON-2': { Qaida: [], Surah: [], Hadith: [], Dua: [], Seerah: [] },
  'MON-3': { Qaida: [], Surah: [], Hadith: [], Dua: [], Seerah: [] }
};
