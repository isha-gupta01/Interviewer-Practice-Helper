import React, { useState, useEffect, useRef } from 'react';
import { UserProfile, Message, InterviewFeedback, SpeechRecognition, SpeechRecognitionEvent } from '../types';
import { InterviewService } from '../services/geminiService';
import { Visualizer } from './Visualizer';

interface InterviewSessionProps {
  profile: UserProfile;
  onEndSession: (feedback: InterviewFeedback) => void;
}

interface WindowWithSpeech extends Window {
  SpeechRecognition?: { new(): SpeechRecognition };
  webkitSpeechRecognition?: { new(): SpeechRecognition };
}

export const InterviewSession: React.FC<InterviewSessionProps> = ({ profile, onEndSession }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [status, setStatus] = useState<'INITIALIZING' | 'IDLE' | 'LISTENING' | 'PROCESSING' | 'SPEAKING'>('INITIALIZING');
  const [service] = useState(() => new InterviewService(profile));
  const [transcript, setTranscript] = useState('');
  const [latency, setLatency] = useState<number | null>(null);
  
  // Use typed ref instead of any
  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const synthRef = useRef<SpeechSynthesis>(window.speechSynthesis);
  const startTimeRef = useRef<number>(0);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  // Ref to prevent double-initialization in React Strict Mode
  const initializedRef = useRef(false);

  // Initialize Interview
  useEffect(() => {
    // Capture the current value of the ref for cleanup to avoid React warning
    const synth = synthRef.current;

    // Only initialize the API session once
    if (!initializedRef.current) {
      initializedRef.current = true;
      const init = async () => {
        const greeting = await service.start();
        addMessage('model', greeting);
        speak(greeting);
        setStatus('IDLE');
      };
      init();
    }

    // Setup Speech Recognition with proper typing
    // We run this every time the effect runs to ensure listeners are correctly bound/unbound during re-renders
    const SpeechRecognitionCtor = (window as unknown as WindowWithSpeech).SpeechRecognition || (window as unknown as WindowWithSpeech).webkitSpeechRecognition;

    if (SpeechRecognitionCtor) {
      recognitionRef.current = new SpeechRecognitionCtor();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.lang = 'en-US';

      recognitionRef.current.onresult = (event: SpeechRecognitionEvent) => {
        let interimTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            handleUserResponse(event.results[i][0].transcript);
          } else {
            interimTranscript += event.results[i][0].transcript;
          }
        }
        setTranscript(interimTranscript);
      };

      recognitionRef.current.onend = () => {
        if (status === 'LISTENING') {
           setStatus('IDLE');
        }
      };
    }

    return () => {
      if (recognitionRef.current) recognitionRef.current.stop();
      // Use the captured variable 'synth' instead of synthRef.current
      synth.cancel();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Auto-scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const addMessage = (role: 'user' | 'model', text: string) => {
    setMessages(prev => [...prev, { id: Date.now().toString(), role, text, timestamp: Date.now() }]);
  };

  const speak = (text: string) => {
    setStatus('SPEAKING');
    const utterance = new SpeechSynthesisUtterance(text);
    // Try to find a good voice
    const voices = synthRef.current.getVoices();
    const preferredVoice = voices.find(v => v.name.includes('Google US English')) || voices.find(v => v.lang === 'en-US');
    if (preferredVoice) utterance.voice = preferredVoice;
    
    utterance.rate = 1.1; // Slightly faster for efficiency
    utterance.onend = () => setStatus('IDLE');
    synthRef.current.speak(utterance);
  };

  const startListening = () => {
    if (status === 'SPEAKING') {
      synthRef.current.cancel();
    }
    setTranscript('');
    setStatus('LISTENING');
    try {
      if (recognitionRef.current) {
        recognitionRef.current.start();
      } else {
        console.warn("Speech recognition not supported or initialized");
      }
    } catch (e) {
      console.warn("Recognition already started",e);
    }
  };

  const stopListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
  };

  const handleUserResponse = async (text: string) => {
    if (!text.trim()) return;
    
    setStatus('PROCESSING');
    addMessage('user', text);
    setTranscript('');
    
    // Latency tracking start
    startTimeRef.current = performance.now();

    const responseText = await service.sendMessage(text);
    
    // Latency tracking end
    const endTime = performance.now();
    setLatency(Math.round(endTime - startTimeRef.current));

    addMessage('model', responseText);
    speak(responseText);
  };

  const handleEndInterview = async () => {
    setStatus('PROCESSING');
    synthRef.current.cancel();
    const history = messages.map(m => `${m.role.toUpperCase()}: ${m.text}`);
    const feedback = await service.generateFeedbackReport(history);
    onEndSession(feedback);
  };

  return (
    <div className="w-full max-w-4xl flex flex-col h-[80vh]">
      {/* Header Info */}
      <div className="flex justify-between items-center mb-4 px-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
          <span className="text-sm text-slate-400 font-mono">LIVE SESSION</span>
        </div>
        {latency !== null && (
          <div className="text-xs font-mono text-brand-400 bg-brand-900/30 px-2 py-1 rounded">
            LATENCY: {latency}ms
          </div>
        )}
        <button 
          onClick={handleEndInterview}
          className="text-sm text-red-400 hover:text-red-300 border border-red-900/50 bg-red-900/10 px-3 py-1 rounded transition"
        >
          End Interview
        </button>
      </div>

      {/* Chat Area */}
      <div className="grow bg-dark-card border border-slate-700 rounded-t-2xl overflow-hidden flex flex-col relative shadow-2xl">
        <div className="grow overflow-y-auto p-6 space-y-6">
          {messages.map((msg) => (
            <div 
              key={msg.id} 
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div 
                className={`max-w-[80%] rounded-2xl px-5 py-3 shadow-md ${
                  msg.role === 'user' 
                    ? 'bg-brand-600 text-white rounded-tr-none' 
                    : 'bg-slate-700 text-slate-200 rounded-tl-none'
                }`}
              >
                <p className="text-sm leading-relaxed">{msg.text}</p>
              </div>
            </div>
          ))}
          {status === 'PROCESSING' && (
             <div className="flex justify-start">
               <div className="bg-slate-700/50 rounded-2xl rounded-tl-none px-5 py-3 flex items-center gap-2">
                 <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></div>
                 <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce delay-75"></div>
                 <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce delay-150"></div>
               </div>
             </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Visualizer Overlay */}
        <div className="absolute bottom-0 left-0 w-full h-32 pointer-events-none bg-linear-to-t from-dark-card to-transparent"></div>
        <div className="absolute bottom-0 left-0 w-full h-24 flex items-end justify-center pb-4 opacity-50">
           {(status === 'SPEAKING' || status === 'LISTENING') && <Visualizer active={true} mode={status} />}
        </div>
      </div>

      {/* Controls */}
      <div className="bg-slate-800 border-x border-b border-slate-700 rounded-b-2xl p-4 flex items-center gap-4">
        <button
          onMouseDown={startListening}
          onMouseUp={stopListening}
          onTouchStart={startListening}
          onTouchEnd={stopListening}
          className={`shrink-0 w-14 h-14 rounded-full flex items-center justify-center transition-all transform shadow-lg ${
            status === 'LISTENING' 
              ? 'bg-red-500 scale-110 ring-4 ring-red-500/30' 
              : 'bg-brand-600 hover:bg-brand-500 hover:scale-105'
          }`}
        >
          <i className={`fa-solid ${status === 'LISTENING' ? 'fa-microphone-lines' : 'fa-microphone'} text-white text-xl`}></i>
        </button>

        <div className="grow">
          {status === 'LISTENING' ? (
             <p className="text-slate-300 animate-pulse">{transcript || "Listening..."}</p>
          ) : (
            <input 
              type="text" 
              placeholder="Hold microphone to speak or type here..."
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:ring-1 focus:ring-brand-500 outline-none"
              onKeyDown={(e) => {
                if(e.key === 'Enter') {
                  handleUserResponse((e.target as HTMLInputElement).value);
                  (e.target as HTMLInputElement).value = '';
                }
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
};