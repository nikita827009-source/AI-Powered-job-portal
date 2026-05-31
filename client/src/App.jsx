import { Routes, Route } from 'react-router-dom';
import { Briefcase, Sparkles } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-slate-900 text-white">
      {/* Navbar */}
      <nav className="flex items-center justify-between p-6 border-b border-slate-800 bg-slate-900/50 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-2 text-xl font-bold bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent">
          <Sparkles className="text-indigo-400" />
          AI Job Portal
        </div>
        <div className="flex gap-4">
          <button className="px-4 py-2 text-sm font-medium hover:text-indigo-400 transition-colors">Login</button>
          <button className="px-4 py-2 text-sm font-medium bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow-lg shadow-indigo-500/20 transition-all">Sign Up</button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-6 py-12">
        <Routes>
          <Route path="/" element={
            <div className="text-center py-20 space-y-8">
              <h1 className="text-5xl font-extrabold tracking-tight sm:text-6xl text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400">
                Find your next job with <span className="text-indigo-400">AI precision</span>
              </h1>
              <p className="max-w-2xl mx-auto text-lg text-slate-400">
                Upload your resume and let our advanced AI match you with the perfect role. 
                Recruiters get instant, accurate match scores.
              </p>
              
              <div className="flex justify-center gap-4 pt-8">
                <button className="px-8 py-3 text-lg font-semibold bg-indigo-600 hover:bg-indigo-700 rounded-full shadow-xl shadow-indigo-500/30 transition-all flex items-center gap-2">
                  <Briefcase size={20} />
                  Browse Jobs
                </button>
              </div>
            </div>
          } />
        </Routes>
      </main>
    </div>
  );
}

export default App;
