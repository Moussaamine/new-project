import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { QUESTION_BANK } from '../../data/questions';

const AdminDashboard = () => {
  const [attempts, setAttempts] = useState([]);
  const [questions, setQuestions] = useState([]);
  const [newQ, setNewQ] = useState({ question: '', options: '', correctAnswer: '', type: 'SCQ', category: 'General' });
  const navigate = useNavigate();

  useEffect(() => {
    if (localStorage.getItem('is_admin') !== 'true') navigate('/admin/login');
    
    // Load attempts
    setAttempts(JSON.parse(localStorage.getItem('quiz_attempts') || '[]').reverse());
    
    // Load or Initialize Questions in LocalStorage
    const savedQs = localStorage.getItem('persistent_questions');
    if (savedQs) {
      setQuestions(JSON.parse(savedQs));
    } else {
      localStorage.setItem('persistent_questions', JSON.stringify(QUESTION_BANK));
      setQuestions(QUESTION_BANK);
    }
  }, [navigate]);

  // --- CRUD FUNCTIONS ---
  const addQuestion = (e) => {
    e.preventDefault();
    const formattedQ = {
      ...newQ,
      id: Date.now(),
      options: newQ.options.split(',').map(o => o.trim()),
      // If MCQ, split correct answers by comma too
      correctAnswer: newQ.type === 'MCQ' ? newQ.correctAnswer.split(',').map(o => o.trim()) : newQ.correctAnswer
    };
    const updated = [...questions, formattedQ];
    saveAndRefresh(updated);
    setNewQ({ question: '', options: '', correctAnswer: '', type: 'SCQ', category: 'General' });
  };

  const deleteQuestion = (id) => {
    const updated = questions.filter(q => q.id !== id);
    saveAndRefresh(updated);
  };

  const saveAndRefresh = (newList) => {
    localStorage.setItem('persistent_questions', JSON.stringify(newList));
    setQuestions(newList);
  };

  return (
    <div className="min-h-screen bg-[#fbfbfd] p-4 md:p-8">
      <div className="max-w-6xl mx-auto space-y-10">
        
        <header className="flex justify-between items-center">
          <h1 className="text-3xl font-bold tracking-tight">Admin Panel</h1>
          <button onClick={() => { localStorage.removeItem('is_admin'); navigate('/'); }} className="text-sm font-bold text-red-500">Logout</button>
        </header>

        {/* 1. ADD QUESTION FORM */}
        <section className="bg-white p-8 rounded-[2rem] shadow-apple border border-slate-100">
          <h2 className="text-xl font-bold mb-6">Create New Question</h2>
          <form onSubmit={addQuestion} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input type="text" placeholder="Question Text" className="p-4 bg-slate-50 rounded-xl outline-none" value={newQ.question} onChange={e => setNewQ({...newQ, question: e.target.value})} required />
            <input type="text" placeholder="Options (comma separated)" className="p-4 bg-slate-50 rounded-xl outline-none" value={newQ.options} onChange={e => setNewQ({...newQ, options: e.target.value})} required />
            <input type="text" placeholder="Correct Answer (for MCQ, separate with comma)" className="p-4 bg-slate-50 rounded-xl outline-none" value={newQ.correctAnswer} onChange={e => setNewQ({...newQ, correctAnswer: e.target.value})} required />
            <select className="p-4 bg-slate-50 rounded-xl outline-none" value={newQ.type} onChange={e => setNewQ({...newQ, type: e.target.value})}>
              <option value="SCQ">Single Choice (SCQ)</option>
              <option value="MCQ">Multiple Choice (MCQ)</option>
            </select>
            <button className="md:col-span-2 bg-blue-600 text-white font-bold py-4 rounded-xl hover:bg-blue-700 transition-all">Add to Bank</button>
          </form>
        </section>

        {/* 2. QUESTION LIST (EDIT/DELETE) */}
        <section className="bg-white p-8 rounded-[2rem] shadow-apple border border-slate-100">
          <h2 className="text-xl font-bold mb-6">Question Bank ({questions.length})</h2>
          <div className="max-h-80 overflow-y-auto space-y-3 pr-2">
            {questions.map(q => (
              <div key={q.id} className="flex justify-between items-center p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <div>
                  <p className="font-bold text-sm text-slate-800">{q.question}</p>
                  <p className="text-[10px] text-blue-500 uppercase font-bold">{q.type} • {q.category}</p>
                </div>
                <button onClick={() => deleteQuestion(q.id)} className="p-2 text-red-400 hover:text-red-600 transition-colors">
                   Delete
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* 3. USER ATTEMPTS */}
        <section className="bg-white rounded-[2rem] shadow-apple border border-slate-100 overflow-hidden">
          <div className="p-8 border-b border-slate-50">
            <h2 className="text-xl font-bold">User Attempts</h2>
          </div>
          <table className="w-full text-left">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-8 py-4 text-[10px] font-bold text-slate-400 uppercase">User</th>
                <th className="px-8 py-4 text-[10px] font-bold text-slate-400 uppercase">Score</th>
                <th className="px-8 py-4 text-[10px] font-bold text-slate-400 uppercase">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {attempts.map((a, i) => (
                <tr key={i} className="text-sm">
                  <td className="px-8 py-4 font-bold">{a.username}</td>
                  <td className="px-8 py-4 text-blue-600 font-bold">{a.score}%</td>
                  <td className="px-8 py-4 text-slate-500">{a.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

      </div>
    </div>
  );
};

export default AdminDashboard;