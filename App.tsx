
import React, { useState, useEffect } from 'react';
import { Level, ModuleType, ModuleData, Language, TestStatus } from './types';
import { MODULE_ICONS, MODULE_DATA } from './constants';
import ModuleView from './components/ModuleView';

const App: React.FC = () => {
  const [activeLevel, setActiveLevel] = useState<Level>('MON-1');
  const [selectedModule, setSelectedModule] = useState<{type: ModuleType, data: ModuleData} | null>(null);
  const [lang, setLang] = useState<Language>('en');
  const [testStatuses, setTestStatuses] = useState<Record<string, TestStatus>>({});

  // Load status from localStorage on initial render
  useEffect(() => {
    const saved = localStorage.getItem('islamic_montessori_status_v2');
    if (saved) {
      try {
        setTestStatuses(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse stored status", e);
      }
    }
  }, []);

  const updateStatus = (id: string, status: TestStatus, index?: number) => {
    const key = index !== undefined ? `${id}_ayah_${index}` : id;
    const nextStatuses = { ...testStatuses, [key]: status };
    
    // If all ayahs in a surah are passed, mark the whole surah as passed
    if (index !== undefined && status === 'pass') {
      const module = selectedModule?.data;
      if (module && module.ayahs) {
        const allPassed = module.ayahs.every((_, i) => {
          if (i === index) return true;
          return testStatuses[`${id}_ayah_${i}`] === 'pass';
        });
        if (allPassed) {
          nextStatuses[id] = 'pass';
        }
      }
    }

    setTestStatuses(nextStatuses);
    localStorage.setItem('islamic_montessori_status_v2', JSON.stringify(nextStatuses));
  };

  const getAyahStatus = (id: string, index: number): TestStatus => {
    return testStatuses[`${id}_ayah_${index}`] || null;
  };

  const levels: Level[] = ['MON-1', 'MON-2', 'MON-3'];
  const moduleTypes: ModuleType[] = ['Qaida', 'Surah', 'Hadith', 'Dua', 'Seerah'];

  const t = {
    en: {
      title: "Islamic Montessori",
      subTitle: "Teacher Training Curriculum",
      units: "Units",
      study: "Study",
      exams: "Exams",
      settings: "Settings",
      lesson: "Lesson"
    },
    ur: {
      title: "اسلامک مونٹیسوری",
      subTitle: "ٹیچر ٹریننگ نصاب",
      units: "یونٹ",
      study: "مطالعہ",
      exams: "امتحانات",
      settings: "ترتیبات",
      lesson: "سبق"
    }
  };

  const moduleNamesUrdu: Record<string, string> = {
    'Qaida': 'قاعدہ',
    'Surah': 'سورت',
    'Hadith': 'حدیث',
    'Dua': 'دعا',
    'Seerah': 'سیرت'
  };

  if (selectedModule) {
    return (
      <ModuleView 
        type={selectedModule.type} 
        item={selectedModule.data} 
        onBack={() => setSelectedModule(null)} 
        lang={lang}
        onStatusUpdate={(status, index) => updateStatus(selectedModule.data.id, status, index)}
        getAyahStatus={(index) => getAyahStatus(selectedModule.data.id, index)}
        currentStatus={testStatuses[selectedModule.data.id] || null}
      />
    );
  }

  return (
    <div className="flex flex-col h-screen max-w-md mx-auto bg-gray-50 overflow-hidden shadow-2xl">
      {/* Header */}
      <header className="bg-emerald-600 text-white pt-10 pb-8 px-6 shadow-lg rounded-b-[2.5rem] relative overflow-hidden">
        <div className="absolute -top-4 -right-4 p-4 opacity-5 text-[12rem]">
          <i className="fa-solid fa-mosque"></i>
        </div>
        
        <div className="flex justify-between items-start relative z-10">
           <div dir={lang === 'ur' ? 'rtl' : 'ltr'}>
             <h1 className={`text-2xl font-black flex items-center gap-3 ${lang === 'ur' ? 'font-urdu' : ''}`}>
               <i className="fa-solid fa-star-and-crescent text-yellow-300"></i>
               {t[lang].title}
             </h1>
             <p className="text-emerald-100 text-[10px] mt-1 font-black uppercase tracking-widest">{t[lang].subTitle}</p>
           </div>
           
           <button 
             onClick={() => setLang(lang === 'en' ? 'ur' : 'en')}
             className="bg-white/20 hover:bg-white/30 px-3 py-1 rounded-full text-[10px] font-black border border-white/20 transition-all uppercase tracking-tighter"
           >
             {lang === 'en' ? 'اردو' : 'English'}
           </button>
        </div>
      </header>

      {/* Level Tabs */}
      <div className="flex p-4 gap-2 bg-gray-50 z-20 sticky top-0">
        {levels.map(level => (
          <button
            key={level}
            onClick={() => setActiveLevel(level)}
            className={`flex-1 py-3 rounded-2xl font-black transition-all duration-300 text-sm ${
              activeLevel === level 
                ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-200 -translate-y-1' 
                : 'bg-white text-emerald-700 border border-emerald-100'
            }`}
          >
            {level}
          </button>
        ))}
      </div>

      {/* Modules List */}
      <main className="flex-1 overflow-y-auto px-4 pb-28">
        <div className="flex flex-col gap-6 mt-2">
          {moduleTypes.map(type => {
            const items = MODULE_DATA[activeLevel][type];
            if (items.length === 0) return null;

            return (
              <div key={type} className="bg-white rounded-[2rem] shadow-sm border border-emerald-50 overflow-hidden">
                <div className={`bg-gradient-to-r from-emerald-600 to-emerald-500 px-6 py-4 flex items-center justify-between ${lang === 'ur' ? 'flex-row-reverse' : ''}`}>
                  <div className={`flex items-center gap-3 text-white font-black uppercase tracking-widest text-[10px] ${lang === 'ur' ? 'flex-row-reverse' : ''}`}>
                    <span className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-sm">
                      {MODULE_ICONS[type]}
                    </span>
                    {lang === 'en' ? type : moduleNamesUrdu[type]}
                  </div>
                  <span className="text-[10px] bg-white/20 text-white px-3 py-1 rounded-full font-black uppercase">
                    {items.length} {t[lang].units}
                  </span>
                </div>
                
                <div className="p-3">
                  {type === 'Qaida' ? (
                    <div className="grid grid-cols-4 gap-2">
                      {items.map(item => {
                        const status = testStatuses[item.id];
                        return (
                          <button
                            key={item.id}
                            onClick={() => setSelectedModule({ type, data: item })}
                            className={`flex flex-col items-center justify-center p-3 rounded-2xl border transition-all active:scale-90 group relative ${
                              status === 'pass' ? 'bg-green-50 border-green-200' : 
                              status === 'fail' ? 'bg-red-50 border-red-200' : 
                              'border-emerald-50 hover:bg-emerald-50'
                            }`}
                          >
                            {status && (
                              <div className={`absolute top-1 right-1 text-[8px] ${status === 'pass' ? 'text-green-600' : 'text-red-600'}`}>
                                <i className={`fa-solid ${status === 'pass' ? 'fa-circle-check' : 'fa-circle-xmark'}`}></i>
                              </div>
                            )}
                            <span className="arabic-text text-3xl text-emerald-900 group-hover:scale-110 transition-transform" dir="rtl">
                              {item.arabicText}
                            </span>
                            <span className="text-[8px] text-gray-400 mt-1 font-black uppercase">{lang === 'en' ? item.title : item.urduTitle}</span>
                          </button>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {items.map(item => {
                        const status = testStatuses[item.id];
                        return (
                          <button
                            key={item.id}
                            onClick={() => setSelectedModule({ type, data: item })}
                            className={`w-full text-left p-4 rounded-2xl transition-all flex items-center justify-between group border ${
                              status === 'pass' ? 'bg-green-50 border-green-100 hover:border-green-200' : 
                              status === 'fail' ? 'bg-red-50 border-red-100 hover:border-red-200' : 
                              'border-transparent hover:bg-emerald-50 hover:border-emerald-100'
                            } ${lang === 'ur' ? 'flex-row-reverse' : ''}`}
                          >
                            <div className={`flex-1 ${lang === 'ur' ? 'text-right' : ''}`}>
                              <div className={`flex items-center justify-between ${lang === 'ur' ? 'flex-row-reverse' : ''}`}>
                                <div className="flex items-center gap-2">
                                  {status && (
                                    <i className={`fa-solid ${status === 'pass' ? 'fa-circle-check text-green-500' : 'fa-circle-xmark text-red-500'} text-xs`}></i>
                                  )}
                                  <div className="flex flex-col">
                                    <span className="font-bold text-gray-800 group-hover:text-emerald-700 transition-colors text-sm">
                                      {lang === 'en' ? item.title : item.urduTitle}
                                    </span>
                                    {lang === 'en' && item.urduTitle && (
                                      <span className="text-[10px] text-gray-400 font-urdu">{item.urduTitle}</span>
                                    )}
                                  </div>
                                </div>
                                {item.arabicText && (
                                  <span className="arabic-text text-lg text-emerald-800" dir="rtl">
                                    {item.arabicText}
                                  </span>
                                )}
                              </div>
                              <div className="text-[10px] text-emerald-600/70 font-black mt-0.5 uppercase">
                                {t[lang].lesson}
                              </div>
                            </div>
                            <i className={`fa-solid ${lang === 'ur' ? 'fa-chevron-left mr-4' : 'fa-chevron-right ml-4'} text-gray-200 group-hover:text-emerald-400`}></i>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </main>

      {/* Bottom Nav */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-md border-t border-emerald-50 p-4 px-10 flex justify-around items-center md:max-w-md md:mx-auto shadow-2xl z-30 rounded-t-3xl">
        <button className="flex flex-col items-center gap-1 text-emerald-600 group">
          <i className="fa-solid fa-house-chimney text-xl group-active:scale-125 transition-transform"></i>
          <span className="text-[10px] font-black uppercase tracking-tighter">{t[lang].study}</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-gray-300 hover:text-emerald-300">
          <i className="fa-solid fa-trophy text-xl"></i>
          <span className="text-[10px] font-black uppercase tracking-tighter">{t[lang].exams}</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-gray-300 hover:text-emerald-300">
          <i className="fa-solid fa-user-gear text-xl"></i>
          <span className="text-[10px] font-black uppercase tracking-tighter">{t[lang].settings}</span>
        </button>
      </nav>
    </div>
  );
};

export default App;
