import React, { useState } from 'react';
import { SetupScreen } from './components/SetupScreen';
import { InterviewSession } from './components/InterviewSession';
import { FeedbackReport } from './components/FeedbackReport';
import { AppState, UserProfile, InterviewFeedback } from './types';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>('SETUP');
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [finalFeedback, setFinalFeedback] = useState<InterviewFeedback | null>(null);

  const handleStartInterview = (profile: UserProfile) => {
    setUserProfile(profile);
    setAppState('INTERVIEW');
  };

  const handleEndInterview = (feedback: InterviewFeedback) => {
    setFinalFeedback(feedback);
    setAppState('FEEDBACK');
  };

  const handleRestart = () => {
    setAppState('SETUP');
    setUserProfile(null);
    setFinalFeedback(null);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-dark-bg text-dark-text p-4">
      <header className="absolute top-0 left-0 w-full p-6 flex justify-between items-center z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-brand-600 rounded-lg flex items-center justify-center shadow-lg shadow-brand-500/20">
            <i className="fa-solid fa-brain text-white text-xl"></i>
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight">TalentIQ</h1>
            <p className="text-xs text-slate-400 uppercase tracking-wider">Agentic Interviewer</p>
          </div>
        </div>
      </header>

      <main className="w-full max-w-5xl grow flex flex-col items-center justify-center relative mt-16">
        {appState === 'SETUP' && (
          <SetupScreen onStart={handleStartInterview} />
        )}
        
        {appState === 'INTERVIEW' && userProfile && (
          <InterviewSession 
            profile={userProfile} 
            onEndSession={handleEndInterview} 
          />
        )}

        {appState === 'FEEDBACK' && finalFeedback && (
          <FeedbackReport 
            feedback={finalFeedback} 
            onRestart={handleRestart} 
          />
        )}
      </main>

      <footer className="w-full py-6 text-center text-slate-500 text-sm">
        <p>Powered by Isha Gupta • Eightfold.ai Talent Intelligence Concept</p>
      </footer>
    </div>
  );
};

export default App;