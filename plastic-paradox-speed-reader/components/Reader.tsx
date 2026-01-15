
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { READING_PASSAGE } from '../constants';
import { chunkText } from '../utils';

export const Reader: React.FC = () => {
  const [rpm, setRpm] = useState(60); // Chunks per minute
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const chunks = useRef<string[]>(chunkText(READING_PASSAGE));
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const togglePlay = () => setIsPlaying(!isPlaying);
  
  const reset = () => {
    setIsPlaying(false);
    setCurrentIndex(0);
  };

  useEffect(() => {
    if (isPlaying) {
      const interval = (60 / rpm) * 1000;
      timerRef.current = setInterval(() => {
        setCurrentIndex((prev) => {
          if (prev >= chunks.current.length - 1) {
            setIsPlaying(false);
            return prev;
          }
          return prev + 1;
        });
      }, interval);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, rpm]);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 mb-8 sticky top-4 z-10 transition-all duration-300">
      <div className="flex flex-col items-center gap-6">
        {/* Main Display Window */}
        <div className="w-full h-40 bg-slate-900 rounded-xl flex items-center justify-center p-6 text-center shadow-inner overflow-hidden relative">
          <div className="text-white text-3xl md:text-4xl font-medium leading-tight">
            {chunks.current[currentIndex]}
          </div>
          <div className="absolute bottom-2 right-4 text-slate-500 text-xs font-mono">
            Chunk {currentIndex + 1} / {chunks.current.length}
          </div>
        </div>

        {/* Controls */}
        <div className="w-full grid grid-cols-1 md:grid-cols-3 items-center gap-8">
          {/* Speed Control */}
          <div className="flex flex-col gap-2">
            <div className="flex justify-between items-center text-sm font-semibold text-slate-600">
              <span>Reading Speed (RPM)</span>
              <span className="bg-blue-100 text-blue-700 px-2 py-0.5 rounded font-mono">{rpm}</span>
            </div>
            <input 
              type="range" 
              min="20" 
              max="200" 
              value={rpm} 
              onChange={(e) => setRpm(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
          </div>

          {/* Playback Buttons */}
          <div className="flex justify-center gap-4">
             <button 
              onClick={togglePlay}
              className={`w-14 h-14 rounded-full flex items-center justify-center transition-all transform active:scale-95 ${
                isPlaying ? 'bg-amber-100 text-amber-600' : 'bg-blue-600 text-white shadow-lg shadow-blue-200'
              }`}
            >
              {isPlaying ? (
                <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="currentColor" className="ml-1"><path d="M8 5v14l11-7z"/></svg>
              )}
            </button>
            <button 
              onClick={reset}
              className="w-14 h-14 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center hover:bg-slate-200 transition-colors"
              title="Reset"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>
            </button>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
             <div 
              className="bg-blue-600 h-full transition-all duration-300" 
              style={{ width: `${((currentIndex + 1) / chunks.current.length) * 100}%` }}
             />
          </div>
        </div>
      </div>
    </div>
  );
};
