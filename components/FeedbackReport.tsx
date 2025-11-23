import React from 'react';
import { InterviewFeedback } from '@/types';
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';

interface FeedbackReportProps {
  feedback: InterviewFeedback;
  onRestart: () => void;
}

export const FeedbackReport: React.FC<FeedbackReportProps> = ({ feedback, onRestart }) => {
  // Prepare data for Radar Chart
  const radarData = [
    { subject: 'Communication', A: feedback.communicationScore, fullMark: 100 },
    { subject: 'Cultural Fit', A: feedback.culturalFitScore, fullMark: 100 },
    ...feedback.technicalSkills.map(skill => ({
      subject: skill.skill.slice(0, 10), // Truncate for display
      A: skill.score,
      fullMark: 100
    }))
  ];

  // Prepare data for Skill Bar Chart
  // const barData = feedback.technicalSkills.map(s => ({
  //   name: s.skill,
  //   score: s.score
  // }));

  return (
    <div className="w-full max-w-5xl bg-dark-card border border-slate-700 rounded-2xl shadow-2xl p-8 animate-fade-in mb-8">
      <div className="flex justify-between items-start mb-8 border-b border-slate-700 pb-6">
        <div>
          <h2 className="text-3xl font-bold text-white">Interview Scorecard</h2>
          <p className="text-slate-400 mt-1">AI-Generated Assessment</p>
        </div>
        <div className="text-right">
          <div className="text-5xl font-bold bg-linear-to-r from-brand-400 to-brand-600 bg-clip-text text-transparent">
            {feedback.overallScore}
            <span className="text-2xl text-slate-500 font-medium">/100</span>
          </div>
          <p className="text-sm text-brand-400 font-medium mt-1">OVERALL MATCH</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Radar Chart */}
        <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-800">
          <h3 className="text-lg font-semibold text-slate-200 mb-4 text-center">Competency Radar</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                <PolarGrid stroke="#334155" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                <Radar
                  name="Candidate"
                  dataKey="A"
                  stroke="#0ea5e9"
                  fill="#0ea5e9"
                  fillOpacity={0.4}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Text Summary */}
        <div className="space-y-6">
          <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700">
            <h4 className="text-brand-400 font-semibold mb-2 text-sm uppercase tracking-wide">Executive Summary</h4>
            <p className="text-slate-300 leading-relaxed text-sm">{feedback.summary}</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
             <div className="bg-green-900/20 border border-green-900/50 rounded-lg p-4">
               <h4 className="text-green-400 font-semibold mb-2 text-sm uppercase flex items-center gap-2">
                 <i className="fa-solid fa-check"></i> Strengths
               </h4>
               <ul className="text-sm text-slate-300 space-y-1 list-disc list-inside">
                 {feedback.strengths.slice(0, 3).map((s, i) => <li key={i}>{s}</li>)}
               </ul>
             </div>
             <div className="bg-red-900/20 border border-red-900/50 rounded-lg p-4">
               <h4 className="text-red-400 font-semibold mb-2 text-sm uppercase flex items-center gap-2">
                 <i className="fa-solid fa-arrow-trend-up"></i> Growth Areas
               </h4>
               <ul className="text-sm text-slate-300 space-y-1 list-disc list-inside">
                 {feedback.weaknesses.slice(0, 3).map((s, i) => <li key={i}>{s}</li>)}
               </ul>
             </div>
          </div>
        </div>
      </div>

      {/* Skills Detail */}
      <div className="mb-8">
        <h3 className="text-xl font-bold text-white mb-4">Technical Breakdown</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {feedback.technicalSkills.map((skill, index) => (
            <div key={index} className="bg-slate-900 border border-slate-800 rounded-lg p-4">
              <div className="flex justify-between items-center mb-2">
                <span className="font-medium text-white">{skill.skill}</span>
                <span className={`px-2 py-0.5 rounded text-xs font-bold ${
                  skill.score > 75 ? 'bg-green-900 text-green-400' : skill.score > 50 ? 'bg-yellow-900 text-yellow-400' : 'bg-red-900 text-red-400'
                }`}>
                  {skill.score}%
                </span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-1.5 mb-2">
                <div className="bg-brand-500 h-1.5 rounded-full" style={{ width: `${skill.score}%` }}></div>
              </div>
              <p className="text-xs text-slate-400">{skill.description}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="text-center">
        <button
          onClick={onRestart}
          className="bg-slate-800 hover:bg-slate-700 text-white font-medium py-3 px-8 rounded-lg border border-slate-600 transition"
        >
          Start New Interview
        </button>
      </div>
    </div>
  );
};