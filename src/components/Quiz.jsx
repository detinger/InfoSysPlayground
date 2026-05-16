import { useState } from 'react';
import { motion } from 'framer-motion';

const Quiz = ({ questions }) => {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedOpt, setSelectedOpt] = useState(null);

  if (!questions || questions.length === 0) return null;

  const handleSelect = (idx) => {
    if (selectedOpt !== null) return; // Prevent multiple clicks
    setSelectedOpt(idx);
    const correct = idx === questions[current].a;
    if (correct) setScore(score + 1);

    setTimeout(() => {
      if (current + 1 < questions.length) {
        setCurrent(current + 1);
        setSelectedOpt(null);
      } else {
        setShowResult(true);
      }
    }, 1500);
  };

  return (
    <div className="bg-slate-800/50 backdrop-blur-md rounded-2xl p-6 border border-slate-700/50">
      <h3 className="text-xl font-semibold mb-4 text-slate-100 flex items-center">
        <svg className="w-4 h-4 mr-2 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        Kviz za samoprocjenu
      </h3>
      
      {!showResult ? (
        <motion.div
          key={current}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
        >
          <div className="mb-4 flex justify-between items-center text-sm text-slate-400">
            <span>Pitanje {current + 1} od {questions.length}</span>
          </div>
          <p className="text-lg font-medium mb-4">{questions[current].q}</p>
          <div className="space-y-3">
            {questions[current].options.map((opt, idx) => {
              let btnClass = "w-full text-left p-4 rounded-xl border transition-all duration-200 ";
              if (selectedOpt === null) {
                btnClass += "border-slate-600 bg-slate-700/30 hover:bg-slate-700 hover:border-slate-500 cursor-pointer";
              } else if (idx === questions[current].a) {
                btnClass += "border-green-500 bg-green-500/20 text-green-100";
              } else if (idx === selectedOpt) {
                btnClass += "border-red-500 bg-red-500/20 text-red-100";
              } else {
                btnClass += "border-slate-700/50 bg-slate-800/30 opacity-50";
              }

              return (
                <button
                  key={idx}
                  onClick={() => handleSelect(idx)}
                  className={btnClass}
                  disabled={selectedOpt !== null}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-8"
        >
          <div className="w-20 h-20 mx-auto bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center mb-4 shadow-lg">
            <span className="text-3xl font-bold text-white">{score}/{questions.length}</span>
          </div>
          <h4 className="text-2xl font-bold mb-2">Završen kviz!</h4>
          <p className="text-slate-400">Vaš rezultat za ovaj modul.</p>
          <button 
            onClick={() => { setCurrent(0); setScore(0); setShowResult(false); setSelectedOpt(null); }}
            className="mt-6 px-6 py-2 bg-slate-700 hover:bg-slate-600 rounded-full transition-colors text-sm font-medium"
          >
            Pokušaj ponovno
          </button>
        </motion.div>
      )}
    </div>
  );
};

export default Quiz;
