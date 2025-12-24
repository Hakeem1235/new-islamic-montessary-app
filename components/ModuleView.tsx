
import React, { useState } from 'react';
import { ModuleData, ModuleType, AIResult, Language, TestStatus } from '../types';
import { analyzePronunciation } from '../services/gemini';
import Recorder from './Recorder';

interface ModuleViewProps {
  type: ModuleType;
  item: ModuleData;
  onBack: () => void;
  lang: Language;
  onStatusUpdate: (status: TestStatus, index?: number) => void;
  getAyahStatus: (index: number) => TestStatus;
  currentStatus: TestStatus;
}

const ModuleView: React.FC<ModuleViewProps> = ({ 
  type, 
  item, 
  onBack, 
  lang, 
  onStatusUpdate, 
  getAyahStatus,
  currentStatus 
}) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState<AIResult | null>(null);
  const [activeAyahIndex, setActiveAyahIndex] = useState<number | null>(null);

  const ayahs = item.ayahs || [];
  const hasAyahs = ayahs.length > 0;

  const t = {
    en: {
      practice: "Teacher Recitation Practice",
      desc: "Recording will be analyzed for Tajweed accuracy.",
      result: "Result",
      accuracy: "Accuracy",
      interactiveInfo: "Study the content. AI practice for this module is coming soon.",
      passed: "PASSED",
      tryAgain: "TRY AGAIN",
      statusLabel: "Stored Result",
      backToList: "Back to List",
      practiceAyah: "Practice Ayah",
      selectAyah: "Select Ayah to Practice",
      ayah: "Ayah"
    },
    ur: {
      practice: "استاد کی تلاوت کی مشق",
      desc: "تجوید کی درستگی کے لیے ریکارڈنگ کا جائزہ لیا جائے گا۔",
      result: "نتیجہ",
      accuracy: "درستگی",
      interactiveInfo: "مطالعہ کریں، اس ماڈیول کے لیے مصنوعی ذہانت کی مشق جلد دستیاب ہوگی۔",
      passed: "کامیاب",
      tryAgain: "دوبارہ کوشش کریں",
      statusLabel: "محفوظ شدہ نتیجہ",
      backToList: "فہرست پر واپس",
      practiceAyah: "آیت کی مشق",
      selectAyah: "مشق کے لیے آیت منتخب کریں",
      ayah: "آیت"
    }
  };

  const handleAudioStop = async (blob: Blob) => {
    setIsProcessing(true);
    setResult(null);
    
    const reference = activeAyahIndex !== null 
      ? ayahs[activeAyahIndex].referenceText 
      : (item.referenceText || item.title);

    try {
      const reader = new FileReader();
      reader.readAsDataURL(blob);
      reader.onloadend = async () => {
        const base64data = (reader.result as string).split(',')[1];
        const res = await analyzePronunciation(base64data, reference, 'audio/webm');
        setResult(res);
        
        const status: TestStatus = res.status === 'correct' ? 'pass' : 'fail';
        if (activeAyahIndex !== null) {
          onStatusUpdate(status, activeAyahIndex);
        } else {
          onStatusUpdate(status);
        }
        setIsProcessing(false);
      };
    } catch (err) {
      console.error(err);
      setIsProcessing(false);
    }
  };

  const isInteractive = type === 'Qaida' || type === 'Surah';

  // --- RENDER PRACTICE VIEW ---
  if (!hasAyahs || activeAyahIndex !== null) {
    const currentAyah = activeAyahIndex !== null ? ayahs[activeAyahIndex] : null;
    
    return (
      <div className="min-h-screen bg-gray-50 pb-12 flex flex-col items-center">
        <div className="w-full max-w-md bg-white min-h-screen shadow-2xl flex flex-col">
          <div className="bg-emerald-700 text-white p-4 flex items-center shadow-md sticky top-0 z-20">
            <button 
              onClick={() => activeAyahIndex !== null ? setActiveAyahIndex(null) : onBack()} 
              className="mr-4 p-2 bg-white/10 rounded-full w-10 h-10 flex items-center justify-center"
            >
              <i className="fa-solid fa-chevron-left"></i>
            </button>
            <div className={lang === 'ur' ? 'text-right flex-1' : 'flex-1'} dir={lang === 'ur' ? 'rtl' : 'ltr'}>
              <h2 className="text-lg font-black leading-tight">
                {lang === 'en' ? `${type}: ${item.title}` : `${item.urduTitle || item.title} :${type === 'Qaida' ? 'قاعدہ' : type}`}
              </h2>
              {activeAyahIndex !== null && (
                <p className="text-[10px] font-bold text-emerald-100 uppercase tracking-widest">
                  {t[lang].ayah} {activeAyahIndex + 1}
                </p>
              )}
            </div>
          </div>

          <div className="p-4 flex-1">
            <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-emerald-100 mb-6">
              <div className="bg-emerald-50/50 p-6 text-center">
                <div className="arabic-text text-5xl mb-6 text-emerald-900 leading-relaxed font-bold" dir="rtl">
                  {currentAyah ? currentAyah.arabicText : item.arabicText}
                </div>
                
                <div className="space-y-3">
                  <div className="p-4 bg-white rounded-2xl shadow-sm border border-emerald-50 text-left">
                    <p className="text-[8px] font-black text-emerald-600 uppercase mb-1">English</p>
                    <p className="text-gray-700 text-sm font-medium">{currentAyah ? currentAyah.content : item.content}</p>
                  </div>
                  <div className="p-4 bg-white rounded-2xl shadow-sm border border-emerald-50 text-right" dir="rtl">
                    <p className="text-[8px] font-black text-emerald-600 uppercase mb-1">اردو</p>
                    <p className="text-gray-800 text-lg font-bold leading-relaxed">{currentAyah ? currentAyah.urduContent : item.urduContent}</p>
                  </div>
                </div>
              </div>
            </div>

            {isInteractive ? (
              <div className="bg-emerald-600 rounded-3xl p-6 flex flex-col items-center text-white shadow-lg shadow-emerald-200">
                <h3 className="font-black text-lg mb-1">{t[lang].practice}</h3>
                <p className="text-[10px] opacity-80 text-center mb-4 px-4 font-bold">{t[lang].desc}</p>
                <Recorder onStop={handleAudioStop} isProcessing={isProcessing} lang={lang} />

                {result && (
                  <div className="mt-8 w-full p-5 rounded-2xl border-2 bg-white text-gray-900 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="flex items-center justify-between mb-4 border-b border-gray-100 pb-3">
                      <div className="flex flex-col" dir={lang === 'ur' ? 'rtl' : 'ltr'}>
                         <span className="text-[10px] font-black text-gray-400 uppercase">{t[lang].result}</span>
                         <span className={`font-black text-lg ${result.status === 'correct' ? 'text-green-600' : 'text-red-600'}`}>
                           {result.status === 'correct' ? t[lang].passed : t[lang].tryAgain}
                         </span>
                      </div>
                      <div className="text-right">
                         <span className="text-[10px] font-black text-gray-400 uppercase">{t[lang].accuracy}</span>
                         <div className="font-black text-2xl text-emerald-700">{result.score}%</div>
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <div className="bg-emerald-50/50 p-3 rounded-xl border border-emerald-100 text-left">
                        <p className="text-[9px] font-black text-emerald-800 mb-1">ENGLISH FEEDBACK</p>
                        <p className="text-gray-700 text-xs leading-relaxed italic">{result.feedback_en}</p>
                      </div>
                      <div className="bg-emerald-50/50 p-3 rounded-xl border border-emerald-100 text-right" dir="rtl">
                        <p className="text-[9px] font-black text-emerald-800 mb-1 uppercase">اردو رہنمائی</p>
                        <p className="text-gray-800 text-sm font-bold leading-relaxed">{result.feedback_ur}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="bg-white rounded-3xl p-8 text-center border-2 border-dashed border-gray-100 mt-4">
                <div className="text-gray-200 text-5xl mb-4"><i className="fa-solid fa-book-open-reader"></i></div>
                <p className="text-gray-400 text-xs font-bold px-6 leading-relaxed">{t[lang].interactiveInfo}</p>
              </div>
            )}

            {hasAyahs && (
              <button 
                onClick={() => setActiveAyahIndex(null)}
                className="w-full mt-6 py-4 bg-emerald-100 text-emerald-800 font-black rounded-2xl border border-emerald-200 shadow-sm hover:bg-emerald-200 transition-all flex items-center justify-center gap-2"
              >
                <i className="fa-solid fa-list-ul"></i>
                {t[lang].backToList}
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // --- RENDER SURAH AYAH LIST VIEW ---
  return (
    <div className="min-h-screen bg-gray-50 pb-12 flex flex-col items-center">
      <div className="w-full max-w-md bg-white min-h-screen shadow-2xl flex flex-col">
        <div className="bg-emerald-700 text-white p-4 flex items-center shadow-md sticky top-0 z-20">
          <button onClick={onBack} className="mr-4 p-2 bg-white/10 rounded-full w-10 h-10 flex items-center justify-center">
            <i className="fa-solid fa-chevron-left"></i>
          </button>
          <div className={lang === 'ur' ? 'text-right flex-1' : 'flex-1'} dir={lang === 'ur' ? 'rtl' : 'ltr'}>
            <h2 className="text-lg font-black">{lang === 'en' ? item.title : item.urduTitle}</h2>
            <p className="text-[10px] text-emerald-100 font-bold uppercase tracking-widest">{ayahs.length} {t[lang].ayah}s</p>
          </div>
        </div>

        <div className="p-4 flex-1">
          <div className="mb-6 px-2" dir={lang === 'ur' ? 'rtl' : 'ltr'}>
            <h3 className="text-sm font-black text-gray-400 uppercase tracking-widest mb-1">{t[lang].selectAyah}</h3>
            <div className="h-1 w-12 bg-emerald-500 rounded-full"></div>
          </div>

          <div className="space-y-3">
            {ayahs.map((ayah, index) => {
              const status = getAyahStatus(index);
              return (
                <button
                  key={index}
                  onClick={() => setActiveAyahIndex(index)}
                  className={`w-full group rounded-3xl border transition-all duration-300 p-5 flex flex-col gap-3 text-left relative overflow-hidden ${
                    status === 'pass' ? 'bg-green-50 border-green-200' : 
                    status === 'fail' ? 'bg-red-50 border-red-200' : 
                    'bg-white border-emerald-50 hover:bg-emerald-50 hover:border-emerald-100 shadow-sm'
                  }`}
                >
                  {status === 'pass' && (
                    <div className="absolute -top-1 -right-1 bg-green-500 text-white w-8 h-8 rounded-bl-2xl flex items-center justify-center shadow-sm">
                      <i className="fa-solid fa-check text-xs"></i>
                    </div>
                  )}
                  {status === 'fail' && (
                    <div className="absolute -top-1 -right-1 bg-red-500 text-white w-8 h-8 rounded-bl-2xl flex items-center justify-center shadow-sm">
                      <i className="fa-solid fa-xmark text-xs"></i>
                    </div>
                  )}

                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] font-black bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full uppercase tracking-tighter">
                      {t[lang].ayah} {index + 1}
                    </span>
                  </div>

                  <div className="arabic-text text-3xl text-emerald-950 font-bold text-right leading-loose mb-2" dir="rtl">
                    {ayah.arabicText}
                  </div>

                  <div className="border-t border-emerald-100/50 pt-3 flex items-center justify-between">
                    <p className="text-xs text-gray-500 font-medium line-clamp-1 flex-1 pr-4">
                      {lang === 'en' ? ayah.content : ayah.urduContent}
                    </p>
                    <i className={`fa-solid ${lang === 'ur' ? 'fa-arrow-left' : 'fa-arrow-right'} text-emerald-300 group-hover:translate-x-1 transition-transform`}></i>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModuleView;
