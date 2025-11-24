export type AppState = 'SETUP' | 'INTERVIEW' | 'FEEDBACK';

export type RoleType = 'Software Engineer' | 'Product Manager' | 'Sales Representative' | 'Data Scientist' | 'Frontend Developer' | 'Backend Developer' | 'Full Stack Developer' | 'DevOps Engineer';

export interface UserProfile {
  name: string;
  role: RoleType;
  experienceLevel: 'Junior' | 'Mid' | 'Senior';
  resumeText: string;
}

export interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export interface SkillScore {
  skill: string;
  score: number; // 0-100
  description: string;
}

export interface InterviewFeedback {
  overallScore: number;
  summary: string;
  strengths: string[];
  weaknesses: string[];
  technicalSkills: SkillScore[];
  communicationScore: number;
  culturalFitScore: number;
}

// Speech Recognition Type Definitions to avoid 'any'
export interface SpeechRecognitionEvent {
  resultIndex: number;
  results: {
    length: number;
    [index: number]: {
      isFinal: boolean;
      [index: number]: {
        transcript: string;
      };
    };
  };
}

export interface SpeechRecognitionErrorEvent {
  error: string;
  message: string;
}

export interface SpeechRecognition extends EventTarget {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onresult: ((event: SpeechRecognitionEvent) => void) | null;
  onend: (() => void) | null;
  onerror: ((event: SpeechRecognitionErrorEvent) => void) | null;
}