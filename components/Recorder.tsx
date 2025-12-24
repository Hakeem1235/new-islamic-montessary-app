
import React, { useState, useRef } from 'react';
import { Language } from '../types';

interface RecorderProps {
  onStop: (blob: Blob) => void;
  isProcessing: boolean;
  lang: Language;
}

const Recorder: React.FC<RecorderProps> = ({ onStop, isProcessing, lang }) => {
  const [isRecording, setIsRecording] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  const t = {
    en: {
      start: "Tap to start recording",
      stop: "Recording... tap to stop",
      analyzing: "AI is analyzing..."
    },
    ur: {
      start: "ریکارڈنگ شروع کرنے کے لیے دبائیں",
      stop: "ریکارڈنگ ہو رہی ہے... روکنے کے لیے دبائیں",
      analyzing: "مصنوعی ذہانت جائزہ لے رہی ہے..."
    }
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      chunksRef.current = [];

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
        onStop(blob);
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
    } catch (err) {
      alert(lang === 'ur' ? "مائیکروفون تک رسائی درکار ہے۔" : "Microphone access is required.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  return (
    <div className="flex flex-col items-center gap-4 mt-6">
      <button
        onClick={isRecording ? stopRecording : startRecording}
        disabled={isProcessing}
        className={`w-24 h-24 rounded-full flex items-center justify-center transition-all shadow-xl active:scale-95 ${
          isRecording 
            ? 'bg-red-500 hover:bg-red-600 animate-pulse ring-4 ring-red-100' 
            : isProcessing 
              ? 'bg-gray-200' 
              : 'bg-emerald-600 hover:bg-emerald-700 ring-4 ring-emerald-100'
        }`}
      >
        {isRecording ? (
          <i className="fa-solid fa-stop text-white text-3xl"></i>
        ) : isProcessing ? (
          <i className="fa-solid fa-spinner fa-spin text-gray-400 text-3xl"></i>
        ) : (
          <i className="fa-solid fa-microphone text-white text-3xl"></i>
        )}
      </button>
      <div className={`text-center space-y-1 ${lang === 'ur' ? 'font-urdu' : ''}`} dir={lang === 'ur' ? 'rtl' : 'ltr'}>
        <p className="text-base font-bold text-emerald-900">
          {isRecording ? t[lang].stop : isProcessing ? t[lang].analyzing : t[lang].start}
        </p>
      </div>
    </div>
  );
};

export default Recorder;
