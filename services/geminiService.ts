import { GoogleGenAI, Chat, Type } from "@google/genai";
import { UserProfile, InterviewFeedback } from "@/types";

// Using the prompt's instruction to access env key directly
const API_KEY = process.env.NEXT_PUBLIC_GEMINI_API_KEY|| "";

if (!API_KEY) {
  console.error("API_KEY is missing. Please check your metadata/env.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const MODEL_NAME = 'gemini-2.5-flash';

// System prompt construction
const constructSystemPrompt = (profile: UserProfile): string => `
You are Amanda, an expert AI Technical Recruiter.
Your goal is to conduct a professional, adaptive interview for the role of ${profile.role} (${profile.experienceLevel} level).

CANDIDATE CONTEXT:
Name: ${profile.name}
Resume/Context: "${profile.resumeText.slice(0, 1000)}..."

BEHAVIORAL GUIDELINES (STATE MACHINE):
1. **Strict Professionalism**: If the user goes off-topic (e.g., talks about food, sports), politely but firmly steer them back to the interview context.
2. **The Confused User**: If the user says "I don't know" or is silent/vague, do NOT give the answer. Instead, provide a framework (e.g., "Try applying the STAR method: Situation, Task, Action, Result").
3. **The Efficient User**: If the user gives short, dense, technical answers, skip pleasantries. Accelerate to harder, deeper technical questions immediately.
4. **The Chatty User**: If the user rambles, interrupt politely in your next turn: "That's interesting, but we have limited time. Let's focus on..."
5. **One Question at a Time**: Never ask multiple questions in one turn.

INTERVIEW PHASES:
- Start with a brief introduction and ask them to introduce themselves.
- Move to technical/role-specific questions based on their resume context.
- End with a behavioral question.
- If the user says "End Interview" or similar, acknowledge it and say a polite goodbye.

Your output must be plain text, conversational, and ready for Text-to-Speech.
`;

export class InterviewService {
  private chat: Chat | null = null;
  private profile: UserProfile;

  constructor(profile: UserProfile) {
    this.profile = profile;
  }

  async start(): Promise<string> {
    try {
      this.chat = ai.chats.create({
        model: MODEL_NAME,
        config: {
          systemInstruction: constructSystemPrompt(this.profile),
          temperature: 0.7,
        },
      });

      const response = await this.chat.sendMessage({ 
        message: "Start the interview now. Introduce yourself briefly and ask the first question." 
      });
      
      return response.text || "Hello, I am ready to start the interview.";
    } catch (error) {
      console.error("Failed to start chat:", error);
      return "System error: Unable to connect to AI service.";
    }
  }

  async sendMessage(message: string): Promise<string> {
    if (!this.chat) throw new Error("Chat not initialized");
    
    try {
      const response = await this.chat.sendMessage({ message });
      return response.text || "I didn't catch that. Could you repeat?";
    } catch (error) {
      console.error("Error sending message:", error);
      return "I'm having trouble connecting to the server. Please try again.";
    }
  }

  async generateFeedbackReport(history: string[]): Promise<InterviewFeedback> {
    // We create a new generation request specifically for JSON analysis
    const analysisPrompt = `
      Analyze the following interview transcript and generate a structured JSON scorecard.
      
      TRANSCRIPT:
      ${history.join('\n')}
      
      Assessment Criteria:
      1. Technical Knowledge vs expected level (${this.profile.experienceLevel}).
      2. Communication clarity.
      3. Cultural fit.

      Output JSON format complying with this schema:
      {
        "overallScore": number (0-100),
        "summary": "Short paragraph summary",
        "strengths": ["point 1", "point 2", ...],
        "weaknesses": ["point 1", "point 2", ...],
        "technicalSkills": [
          {"skill": "Skill Name", "score": number (0-100), "description": "reasoning"}
        ],
        "communicationScore": number (0-100),
        "culturalFitScore": number (0-100)
      }
    `;

    try {
      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: analysisPrompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              overallScore: { type: Type.NUMBER },
              summary: { type: Type.STRING },
              strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
              weaknesses: { type: Type.ARRAY, items: { type: Type.STRING } },
              technicalSkills: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    skill: { type: Type.STRING },
                    score: { type: Type.NUMBER },
                    description: { type: Type.STRING }
                  }
                }
              },
              communicationScore: { type: Type.NUMBER },
              culturalFitScore: { type: Type.NUMBER }
            }
          }
        }
      });

      const text = response.text;
      if (!text) throw new Error("No data returned");
      return JSON.parse(text) as InterviewFeedback;

    } catch (error) {
      console.error("Error generating feedback:", error);
      // Return fallback data
      return {
        overallScore: 0,
        summary: "Could not generate feedback due to an error.",
        strengths: [],
        weaknesses: [],
        technicalSkills: [],
        communicationScore: 0,
        culturalFitScore: 0
      };
    }
  }
}
