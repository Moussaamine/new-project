import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const Home = () => {
  const [username, setUsername] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleStart = (e) => {
    e.preventDefault();
    
    // Validation: Ensure username is provided 
    if (username.trim().length < 3) {
      setError('Username must be at least 3 characters.');
      return;
    }

    // Save to localStorage to simulate a session 
    localStorage.setItem('quiz_username', username.trim());
    
    // Navigate to the Quiz interface [cite: 31]
    navigate('/quiz');
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 px-4">
      {/* Clean, intuitive interface  */}
      <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl w-full max-w-md border border-slate-100">
        <header className="text-center mb-10">
          <h1 className="text-3xl font-bold text-slate-800">Quiz Platform</h1>
          <p className="text-slate-500 text-sm mt-2">University of Setif 1 • Computer Science</p>
        </header>

        <form onSubmit={handleStart} className="space-y-6">
          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 ml-1">
              Enter Username
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => {
                setUsername(e.target.value);
                setError('');
              }}
              placeholder="e.g., Anis"
              className={`w-full px-5 py-4 rounded-2xl bg-slate-50 border transition-all outline-none ${
                error ? 'border-red-400 focus:ring-red-100' : 'focus:ring-4 focus:ring-blue-50 focus:border-blue-500 border-slate-200'
              }`}
            />
            {error && <p className="text-red-500 text-xs mt-2 ml-1">{error}</p>}
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white font-bold py-4 rounded-2xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-100 transform active:scale-95"
          >
            Start Quiz Session
          </button>
        </form>

        <footer className="mt-8 pt-8 border-t border-slate-100 flex justify-center">
          <Link to="/admin/login" className="text-sm text-slate-400 hover:text-blue-600 transition-colors">
            Administrator Access
          </Link>
        </footer>
      </div>
      
      <p className="mt-8 text-slate-400 text-[10px] uppercase tracking-widest">
        3rd Year Engineer (Software Eng. & AI) 2025-2026 [cite: 5]
      </p>
    </div>
  );
};

export default Home;