import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Results = () => {
  const [score, setScore] = useState(0);
  const [details, setDetails] = useState([]);
  const [username, setUsername] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const storedData = JSON.parse(localStorage.getItem('quiz_results'));
    const user = localStorage.getItem('quiz_username');
    
    if (!storedData) {
      navigate('/');
      return;
    }

    setUsername(user);
    calculateScore(storedData.questions, storedData.answers);
  }, [navigate]);

  const calculateScore = (questions, answers) => {
    let totalCorrect = 0;
    const evaluation = questions.map((q) => {
      // Use fallback to empty array or string to prevent 'undefined' errors
      const userAnswer = answers[q.id];
      let isCorrect = false;

      if (q.type === 'SCQ') {
        isCorrect = userAnswer === q.correctAnswer;
      } else {
        // MCQ logic: Added safety check Array.isArray and optional chaining
        isCorrect = 
          Array.isArray(userAnswer) &&
          Array.isArray(q.correctAnswer) &&
          userAnswer.length === q.correctAnswer.length &&
          userAnswer.every(val => q.correctAnswer.includes(val));
      }

      if (isCorrect) totalCorrect++;
      return { ...q, userAnswer: userAnswer || (q.type === 'MCQ' ? [] : ''), isCorrect };
    });

    const finalScore = Math.round((totalCorrect / questions.length) * 100);
    setScore(finalScore);
    setDetails(evaluation);

    // Save to attempts for Admin Dashboard [cite: 18, 34]
    const attempts = JSON.parse(localStorage.getItem('quiz_attempts') || '[]');
    attempts.push({
      username: localStorage.getItem('quiz_username') || 'Anonymous',
      score: finalScore,
      date: new Date().toLocaleString()
    });
    localStorage.setItem('quiz_attempts', JSON.stringify(attempts));
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 flex flex-col items-center">
      <div className="w-full max-w-3xl bg-white rounded-3xl shadow-xl p-8 md:p-12 text-center border border-slate-100">
        <h1 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Quiz Completed</h1>
        <h2 className="text-3xl font-bold text-slate-800 mb-8">Great Job, {username}!</h2>
        
        {/* Score Circle */}
        <div className="inline-flex items-center justify-center w-40 h-40 rounded-full border-8 border-blue-50 bg-blue-50 mb-8">
          <div className="text-center">
            <span className="text-5xl font-black text-blue-600">{score}</span>
            <span className="block text-xs font-bold text-blue-400 uppercase tracking-tighter">%</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-10">
          <div className="bg-slate-50 p-4 rounded-2xl">
            <p className="text-xs text-slate-400 uppercase font-bold tracking-wider">Correct</p>
            <p className="text-xl font-bold text-green-500">{details.filter(d => d.isCorrect).length}</p>
          </div>
          <div className="bg-slate-50 p-4 rounded-2xl">
            <p className="text-xs text-slate-400 uppercase font-bold tracking-wider">Wrong</p>
            <p className="text-xl font-bold text-red-400">{details.length - details.filter(d => d.isCorrect).length}</p>
          </div>
        </div>

        <button 
          onClick={() => navigate('/')}
          className="w-full bg-slate-900 text-white font-bold py-4 rounded-2xl hover:bg-slate-800 transition-all shadow-lg shadow-slate-200"
        >
          Try Another Session
        </button>
      </div>

      {/* Review Section */}
      <div className="w-full max-w-3xl mt-10 space-y-4">
        <h3 className="text-lg font-bold text-slate-800 ml-2 mb-4">Review Your Answers</h3>
        {details.map((q, idx) => (
          <div key={idx} className={`p-6 rounded-2xl bg-white border-l-4 shadow-sm ${q.isCorrect ? 'border-green-400' : 'border-red-400'}`}>
            <p className="text-sm font-bold text-slate-800 mb-2">{q.question}</p>
            <p className="text-xs text-slate-500">
              Your Answer: <span className={q.isCorrect ? 'text-green-600' : 'text-red-500'}>
                {Array.isArray(q.userAnswer) ? q.userAnswer.join(', ') : (q.userAnswer || 'No answer')}
              </span>
            </p>
            {!q.isCorrect && (
              <p className="text-xs text-slate-400 mt-1">
                Correct: {Array.isArray(q.correctAnswer) ? q.correctAnswer.join(', ') : q.correctAnswer}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Results;