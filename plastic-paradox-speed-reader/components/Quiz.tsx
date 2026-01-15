
import React, { useState } from 'react';
import { QUESTIONS, MATCHING_HEADINGS } from '../constants';
import { calculateScale10 } from '../utils';

export const Quiz: React.FC = () => {
  const [userAnswers, setUserAnswers] = useState<Record<number, string>>({});
  const [results, setResults] = useState<Record<number, boolean | null>>({});
  const [finalScore, setFinalScore] = useState<number | null>(null);

  const handleAnswerChange = (id: number, val: string) => {
    setUserAnswers(prev => ({ ...prev, [id]: val }));
    // Reset individual result if they change the answer
    if (results[id] !== undefined) {
      setResults(prev => ({ ...prev, [id]: null }));
    }
  };

  const checkAnswer = (id: number) => {
    const question = QUESTIONS.find(q => q.id === id);
    if (!question) return;

    const isCorrect = userAnswers[id]?.trim().toLowerCase() === question.correctAnswer.toLowerCase();
    setResults(prev => ({ ...prev, [id]: isCorrect }));
  };

  const calculateTotal = () => {
    let correctCount = 0;
    const newResults: Record<number, boolean> = {};

    QUESTIONS.forEach(q => {
      const isCorrect = userAnswers[q.id]?.trim().toLowerCase() === q.correctAnswer.toLowerCase();
      newResults[q.id] = isCorrect;
      if (isCorrect) correctCount++;
    });

    setResults(newResults);
    setFinalScore(calculateScale10(correctCount, QUESTIONS.length));
  };

  return (
    <div className="space-y-12 pb-24">
      {/* Scoring Banner */}
      {finalScore !== null && (
        <div className="bg-indigo-600 text-white p-6 rounded-2xl shadow-lg flex items-center justify-between sticky top-4 z-20 mt-4 border-4 border-indigo-400">
          <div>
            <h3 className="text-xl font-bold">Your Reading Comprehension Score</h3>
            <p className="opacity-90">Keep practicing to improve your speed and retention!</p>
          </div>
          <div className="text-5xl font-black font-mono">
            {finalScore}/10
          </div>
        </div>
      )}

      {/* Part 1: Matching */}
      <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="bg-slate-50 border-b border-slate-200 p-6">
          <h2 className="text-xl font-bold text-slate-800">Part 1: Matching Information</h2>
          <p className="text-slate-500 mt-1">Match headings (i-viii) with the correct paragraph.</p>
        </div>
        <div className="p-6">
          <div className="mb-6 grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200 text-sm">
            {MATCHING_HEADINGS.map(h => (
              <div key={h.key} className="flex gap-2">
                <span className="font-bold text-blue-600 min-w-[20px]">{h.key}.</span>
                <span>{h.val}</span>
              </div>
            ))}
          </div>
          <div className="space-y-6">
            {QUESTIONS.filter(q => q.type === 'matching').map(q => (
              <div key={q.id} className="flex flex-col sm:flex-row sm:items-center gap-4 border-b border-slate-100 pb-4 last:border-0">
                <div className="flex-1 font-medium">{q.question}:</div>
                <div className="flex items-center gap-3">
                  <select 
                    value={userAnswers[q.id] || ''}
                    onChange={(e) => handleAnswerChange(q.id, e.target.value)}
                    className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500 min-w-[140px]"
                  >
                    <option value="">Select Heading</option>
                    {MATCHING_HEADINGS.map(h => (
                      <option key={h.key} value={h.key}>{h.key}</option>
                    ))}
                  </select>
                  <QuestionFeedback result={results[q.id]} onCheck={() => checkAnswer(q.id)} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Part 2: Multiple Choice */}
      <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="bg-slate-50 border-b border-slate-200 p-6">
          <h2 className="text-xl font-bold text-slate-800">Part 2: Multiple Choice</h2>
        </div>
        <div className="p-6 space-y-8">
          {QUESTIONS.filter(q => q.type === 'choice').map(q => (
            <div key={q.id} className="space-y-4">
              <div className="flex items-start gap-4">
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-600">{q.id}</span>
                <p className="font-semibold text-slate-800 pt-1">{q.question}</p>
              </div>
              <div className="pl-12 space-y-3">
                {q.options?.map((opt, idx) => {
                  const letter = String.fromCharCode(65 + idx);
                  return (
                    <label key={idx} className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
                      userAnswers[q.id] === letter 
                        ? 'border-blue-500 bg-blue-50' 
                        : 'border-slate-100 hover:border-slate-300'
                    }`}>
                      <input 
                        type="radio" 
                        name={`q-${q.id}`} 
                        checked={userAnswers[q.id] === letter}
                        onChange={() => handleAnswerChange(q.id, letter)}
                        className="w-4 h-4 text-blue-600"
                      />
                      <span className="font-bold text-slate-400">{letter}.</span>
                      <span className="text-slate-700">{opt}</span>
                    </label>
                  );
                })}
              </div>
              <div className="pl-12 flex items-center gap-4">
                <QuestionFeedback result={results[q.id]} onCheck={() => checkAnswer(q.id)} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Part 3: True False */}
      <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="bg-slate-50 border-b border-slate-200 p-6">
          <h2 className="text-xl font-bold text-slate-800">Part 3: True, False, Not Given</h2>
        </div>
        <div className="p-6 space-y-8">
          {QUESTIONS.filter(q => q.type === 'true-false').map(q => (
            <div key={q.id} className="space-y-4">
              <p className="font-semibold text-slate-800"><span className="text-slate-400 mr-2">{q.id}.</span>{q.question}</p>
              <div className="flex flex-wrap gap-4">
                {q.options?.map((opt) => (
                  <label key={opt} className={`flex-1 min-w-[120px] flex items-center justify-center gap-2 p-3 rounded-xl border cursor-pointer transition-all ${
                    userAnswers[q.id] === opt 
                      ? 'border-blue-500 bg-blue-50 text-blue-700 font-bold' 
                      : 'border-slate-100 hover:border-slate-300'
                  }`}>
                    <input 
                      type="radio" 
                      name={`q-${q.id}`} 
                      checked={userAnswers[q.id] === opt}
                      onChange={() => handleAnswerChange(q.id, opt)}
                      className="hidden"
                    />
                    {opt}
                  </label>
                ))}
              </div>
              <QuestionFeedback result={results[q.id]} onCheck={() => checkAnswer(q.id)} />
            </div>
          ))}
        </div>
      </section>

      {/* Part 4: Gap Filling */}
      <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="bg-slate-50 border-b border-slate-200 p-6">
          <h2 className="text-xl font-bold text-slate-800">Part 4: Gap Filling</h2>
          <p className="text-slate-500 mt-1">NO MORE THAN TWO WORDS from the passage.</p>
        </div>
        <div className="p-6 space-y-8">
          {QUESTIONS.filter(q => q.type === 'gap-fill').map(q => (
            <div key={q.id} className="space-y-3">
               <div className="text-slate-700 leading-loose">
                 {q.question.split('__________').map((part, i, arr) => (
                   <React.Fragment key={i}>
                     {part}
                     {i < arr.length - 1 && (
                       <input 
                         type="text"
                         value={userAnswers[q.id] || ''}
                         onChange={(e) => handleAnswerChange(q.id, e.target.value)}
                         placeholder="..."
                         className="mx-2 px-3 py-1 bg-slate-100 border-b-2 border-slate-300 focus:border-blue-500 outline-none w-48 text-center font-bold text-blue-700 rounded-t-md transition-all"
                       />
                     )}
                   </React.Fragment>
                 ))}
               </div>
               <QuestionFeedback result={results[q.id]} onCheck={() => checkAnswer(q.id)} />
            </div>
          ))}
        </div>
      </section>

      <div className="flex justify-center pt-8">
        <button 
          onClick={calculateTotal}
          className="bg-indigo-600 text-white px-10 py-4 rounded-full font-bold text-lg shadow-xl shadow-indigo-200 hover:bg-indigo-700 transition-all transform active:scale-95"
        >
          Submit All Answers & Get Score
        </button>
      </div>
    </div>
  );
};

const QuestionFeedback: React.FC<{ result: boolean | null | undefined, onCheck: () => void }> = ({ result, onCheck }) => {
  if (result === undefined || result === null) {
    return (
      <button 
        onClick={onCheck}
        className="text-xs font-bold text-slate-400 hover:text-blue-600 transition-colors uppercase tracking-wider"
      >
        Check this answer
      </button>
    );
  }

  return (
    <div className={`flex items-center gap-1 text-sm font-bold uppercase tracking-tight ${result ? 'text-emerald-600' : 'text-rose-600'}`}>
      {result ? (
        <>
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
          Correct
        </>
      ) : (
        <>
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          Incorrect
        </>
      )}
    </div>
  );
};
