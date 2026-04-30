import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { QUESTION_BANK, QUIZ_SETTINGS } from '../../data/questions';
import { getShuffledQuestions } from '../../utils/quizHelpers';

const Quiz = () => {
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState({});
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const user = localStorage.getItem('quiz_username');
    if (!user) {
      navigate('/');
      return;
    }

    const savedQs = localStorage.getItem('persistent_questions');
    const sourceBank = savedQs ? JSON.parse(savedQs) : QUESTION_BANK;
    const randomSet = getShuffledQuestions(sourceBank, QUIZ_SETTINGS.questionsPerSession);
    
    setQuestions(randomSet);
    setLoading(false);
  }, [navigate]);

  const handleAnswerSelect = (option) => {
    const currentQuestion = questions[currentIndex];
    
    if (currentQuestion.type === 'SCQ') {
      setUserAnswers({ ...userAnswers, [currentQuestion.id]: option });
    } else {
      const currentSelected = userAnswers[currentQuestion.id] || [];
      const newSelected = currentSelected.includes(option)
        ? currentSelected.filter((item) => item !== option)
        : [...currentSelected, option];
      setUserAnswers({ ...userAnswers, [currentQuestion.id]: newSelected });
    }
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      submitQuiz();
    }
  };

  const submitQuiz = () => {
    localStorage.setItem('quiz_results', JSON.stringify({
      questions: questions,
      answers: userAnswers
    }));
    navigate('/results');
  };

  if (loading) return (
    <div className="h-screen flex items-center justify-center bg-[#fbfbfd]">
      <div className="w-10 h-10 border-4 border-blue-500/10 border-t-blue-500 rounded-full animate-spin"></div>
    </div>
  );

  const currentQ = questions[currentIndex];
  const progress = ((currentIndex + 1) / questions.length) * 100;
  const hasAnswered = userAnswers[currentQ.id] && (
    Array.isArray(userAnswers[currentQ.id]) 
      ? userAnswers[currentQ.id].length > 0 
      : true
  );

  return (
    <div className="h-screen w-full bg-[#fbfbfd] flex flex-col items-center justify-center p-4 md:p-6 overflow-hidden">
      
      {/* Progress Section */}
      <div className="w-full max-w-3xl mb-4 shrink-0">
        <div className="flex justify-between items-end px-2 mb-2">
          <span className="text-[10px] font-black uppercase tracking-widest text-blue-600 bg-blue-50/50 px-3 py-1 rounded-full">
            {currentIndex + 1} / {questions.length}
          </span>
          <span className="text-[10px] font-bold text-slate-400 tabular-nums">{Math.round(progress)}%</span>
        </div>
        <div className="h-1 w-full bg-slate-100 rounded-full overflow-hidden">
          <div 
            className="h-full bg-blue-500 transition-all duration-700 ease-out" 
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Main Question Card */}
      <div 
        key={currentIndex} 
        className="w-full max-w-3xl glass-card flex flex-col max-h-[80vh] animate-slide-up overflow-hidden"
      >
        {/* Header */}
        <header className="p-6 md:p-10 pb-4 shrink-0">
          <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1">
            {currentQ.type} • {currentQ.category || "Development"}
          </p>
          <h2 className="text-xl md:text-2xl font-bold text-slate-900 leading-tight">
            {currentQ.question}
          </h2>
        </header>

        {/* 2x2 Grid Options Area */}
        <div className="flex-1 overflow-y-auto px-6 md:px-10 py-2 custom-scrollbar">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pb-4">
            {currentQ.options.map((option, idx) => {
              const isSelected = currentQ.type === 'SCQ' 
                ? userAnswers[currentQ.id] === option 
                : userAnswers[currentQ.id]?.includes(option);

              return (
                <button
                  key={idx}
                  onClick={() => handleAnswerSelect(option)}
                  className={`group relative flex items-center justify-between p-4 min-h-[70px] rounded-2xl border-2 transition-all duration-300 ${
                    isSelected 
                      ? 'border-blue-500 bg-white shadow-soft ring-4 ring-blue-500/5' 
                      : 'border-transparent bg-[#f5f5f7] text-slate-600 hover:bg-[#ececef]'
                  }`}
                >
                  <span className={`text-sm md:text-base font-medium leading-tight pr-4 ${isSelected ? 'text-blue-600' : ''}`}>
                    {option}
                  </span>
                  
                  {/* Selection Indicator */}
                  <div className={`w-5 h-5 shrink-0 rounded-full border-2 flex items-center justify-center transition-all ${
                    isSelected ? 'border-blue-500 bg-blue-500' : 'border-slate-300'
                  }`}>
                    {isSelected && <div className="w-1.5 h-1.5 bg-white rounded-full" />}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Footer Action */}
        <footer className="p-6 md:p-10 pt-4 shrink-0 bg-white/50 backdrop-blur-sm border-t border-slate-50">
          <button
            onClick={handleNext}
            disabled={!hasAnswered}
            className="w-full bg-apple-dark text-white font-bold py-4 rounded-xl hover:bg-black disabled:opacity-10 disabled:grayscale transition-all active:scale-[0.98] shadow-lg"
          >
            {currentIndex === questions.length - 1 ? 'Complete Assessment' : 'Continue'}
          </button>
        </footer>
      </div>

      <p className="mt-6 text-slate-300 text-[9px] font-bold uppercase tracking-[0.4em] shrink-0">
        Quiz Platform • University of Setif 1
      </p>
    </div>
  );
};

export default Quiz;