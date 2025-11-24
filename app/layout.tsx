import React from 'react';
import './globals.css';


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en ">
      <head>
        <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" rel="stylesheet"/>
        {/* <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet"/> */}
      </head>
      <body className="min-h-screen bg-linear-to-br from-brand-600 to-cyan-800 flex flex-col items-center bg-dark-bg text-dark-text font-sans selection:bg-brand-500 selection:text-white overflow-x-hidden">
        
        {/* Fixed Header with backdrop blur */}
        <header className="fixed top-0 left-0 w-full p-6 flex justify-between items-center z-50 bg-dark-bg/80 backdrop-blur-md border-b border-slate-800/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-linear-to-br from-brand-600 to-brand-800
 rounded-xl flex items-center justify-center shadow-lg shadow-brand-500/20 border border-cyan-400">
              <i className="fa-solid fa-brain text-cyan-400 text-xl"></i>
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-white leading-tight">TalentIQ</h1>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
                <p className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold">Agentic Interviewer</p>
              </div>
            </div>
          </div>
          
          
        </header>

        {/* Main Content Area */}
        <main className="w-full max-w-7xl grow flex flex-col items-center justify-center relative pt-28 pb-12 px-4 md:px-8">
          {children}
        </main>

        {/* Footer */}
        <footer className="w-full py-6 text-center border-t border-slate-800/50 mt-auto bg-dark-bg/50">
          <p className="text-slate-500 text-sm flex items-center justify-center gap-2">
            <span>Powered by Isha Gupta</span>
            <span className="text-slate-700">•</span>
            <span>Talent Intelligence Concept</span>
          </p>
        </footer>

      </body>
    </html>
  );
}
