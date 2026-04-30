import React, { useState } from 'react';
import { QUESTION_BANK } from '../../data/questions';

const QuestionManager = () => {
  const [questions, setQuestions] = useState(QUESTION_BANK);

  const deleteQuestion = (id) => {
    setQuestions(questions.filter(q => q.id !== id));
  };

  return (
    <div className="bg-white p-8 rounded-3xl shadow-apple border border-slate-100">
      <h2 className="text-xl font-bold mb-6">Manage Questions</h2>
      <div className="space-y-4">
        {questions.map((q) => (
          <div key={q.id} className="flex justify-between items-center p-4 bg-slate-50 rounded-2xl">
            <p className="font-medium text-sm">{q.question}</p>
            <button 
              onClick={() => deleteQuestion(q.id)}
              className="text-red-500 text-xs font-bold hover:bg-red-50 px-3 py-1 rounded-full"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default QuestionManager;