import React, { useState } from 'react';
import { UserProfile, RoleType } from '../types';
import { ROLES, EXPERIENCE_LEVELS } from '../constants';

interface SetupScreenProps {
  onStart: (profile: UserProfile) => void;
}

type ExperienceLevel = 'Junior' | 'Mid' | 'Senior';

export const SetupScreen: React.FC<SetupScreenProps> = ({ onStart }) => {
  const [name, setName] = useState('User');
  const [role, setRole] = useState<RoleType>('Software Engineer');
  const [experienceLevel, setExperienceLevel] = useState<ExperienceLevel>('Mid');
  const [resumeText, setResumeText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      onStart({ name, role, experienceLevel, resumeText });
    }
  };

  return (
    <div className="w-full max-w-2xl bg-dark-card/80 backdrop-blur-xl border border-slate-700/50 rounded-2xl shadow-2xl p-8 animate-fade-in">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-brand-900/50 border border-cyan-400 mb-4 text-brand-400">
          <i className="fa-solid fa-user-astronaut text-xl text-cyan-400"></i>
        </div>
        <h2 className="text-3xl font-bold mb-2 tracking-tight text-cyan-400">Design Your Interview</h2>
        <p className="text-slate-400 max-w-md mx-auto">Configure the AI persona and context to simulate a real-world Eightfold.ai screening process.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Candidate Name</label>
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <i className="fa-solid fa-signature text-slate-500 group-focus-within:text-brand-500 transition-colors"></i>
            </div>
            <input
              type="text"
              required
              className="w-full bg-slate-900/50 border border-slate-700 rounded-xl pl-10 pr-4 py-3 text-white placeholder-slate-600 focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500 outline-none transition-all"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Target Role</label>
            <div className="relative">
              <select
                className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-white appearance-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500 outline-none transition-all cursor-pointer"
                value={role}
                onChange={(e) => setRole(e.target.value as RoleType)}
              >
                {ROLES.map((r) => <option key={r} value={r}>{r}</option>)}
              </select>
              <div className="absolute right-4 top-3.5 pointer-events-none text-slate-400">
                <i className="fa-solid fa-chevron-down text-xs"></i>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Experience Level</label>
            <div className="flex bg-slate-900/50 rounded-xl p-1 border border-slate-700">
              {EXPERIENCE_LEVELS.map((level) => (
                <button
                  key={level}
                  type="button"
                  onClick={() => setExperienceLevel(level as ExperienceLevel)}
                  className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    experienceLevel === level
                      ? 'bg-cyan-600 text-white  shadow-lg shadow-brand-500/20'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  {level}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Context / Resume (Optional)
          </label>
          <textarea
            className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-white h-32 focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500 outline-none transition-all resize-none placeholder-slate-600"
            placeholder="Paste your resume text or a job description here to tailor the questions..."
            value={resumeText}
            onChange={(e) => setResumeText(e.target.value)}
          />
        </div>

        <button
          type="submit"
          className="w-full border-b-blue-700 bg-linear-to-r from-brand-600 to-brand-500 hover:from-brand-500 hover:to-brand-400 text-white font-bold py-4 rounded-xl shadow-lg shadow-brand-500/25 transition-all transform hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-3 group"
        >
          <span>Start Assessment</span>
          <i className="fa-solid fa-arrow-right group-hover:translate-x-1 transition-transform"></i>
        </button>
      </form>
    </div>
  );
};