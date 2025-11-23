
"use client";

import React, { useState } from 'react';
import { SetupScreen } from '@/components/SetupScreen';
import { InterviewSession } from '@/components/InterviewSession';
import { FeedbackReport } from '@/components/FeedbackReport';
import { AppState, UserProfile, InterviewFeedback } from '@/types';

export default function Home() {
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
    <div className="w-full flex flex-col items-center justify-center min-h-[600px]">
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
    </div>
  );
}
