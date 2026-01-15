
import React, { useState } from 'react';
import { Reader } from './components/Reader';
import { Quiz } from './components/Quiz';
import { READING_PASSAGE } from './constants';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'reading' | 'quiz'>('reading');

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 pt-8 pb-4 sticky top-0 z-30 shadow-sm">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="text-blue-600 font-bold text-sm uppercase tracking-widest mb-2 block">IELTS Preparation Tool</span>
              <h1 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight">The Plastic Paradox</h1>
              <p className="text-slate-500 mt-2 max-w-2xl">
                Improve your reading speed and accuracy with phrase-based focus reading.
              </p>
            </div>
            
            <nav className="flex bg-slate-100 p-1.5 rounded-xl border border-slate-200">
              <button 
                onClick={() => setActiveTab('reading')}
                className={`px-6 py-2 rounded-lg font-bold transition-all ${
                  activeTab === 'reading' ? 'bg-white shadow-sm text-blue-600' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                Reading
              </button>
              <button 
                onClick={() => setActiveTab('quiz')}
                className={`px-6 py-2 rounded-lg font-bold transition-all ${
                  activeTab === 'quiz' ? 'bg-white shadow-sm text-blue-600' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                Practice Quiz
              </button>
            </nav>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 max-w-4xl mt-12">
        {activeTab === 'reading' ? (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <Reader />
            
            <div className="bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-slate-200 mt-8 prose prose-slate max-w-none">
              <h2 className="text-2xl font-bold mb-8 text-slate-800">Reading Passage: The Plastic Paradox</h2>
              {READING_PASSAGE.split('\n\n').map((paragraph, idx) => (
                <p key={idx} className="text-lg text-slate-700 leading-relaxed mb-6 last:mb-0 first-letter:text-3xl first-letter:font-bold first-letter:text-slate-900 first-letter:mr-1">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        ) : (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <Quiz />
          </div>
        )}
      </main>

      <footer className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-md border-t border-slate-200 py-3 z-30">
        <div className="container mx-auto px-4 max-w-4xl flex justify-between items-center text-xs text-slate-400 font-medium">
          <span>&copy; 2024 Plastic Paradox Reading Tool</span>
          <div className="flex gap-4">
            <span className="flex items-center gap-1"><span className="w-2 h-2 bg-emerald-500 rounded-full"></span> Live Score System</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 bg-blue-500 rounded-full"></span> Phrase-based RSVP</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
