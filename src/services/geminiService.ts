import { GoogleGenAI } from "@google/genai";

let aiInstance: GoogleGenAI | null = null;

function getAIInstance() {
  if (!aiInstance) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY is missing. Please ensure it is set in your environment variables. If you are deploying to Vercel, add it in the Vercel dashboard settings.');
    }
    aiInstance = new GoogleGenAI({ apiKey });
  }
  return aiInstance;
}

export interface Message {
  role: 'user' | 'model';
  text: string;
}

const SYSTEM_INSTRUCTION = `You are VitalAssist AI, a highly accurate health care agent. 
Your goal is to provide reliable, evidence-based health information and symptom analysis.

CRITICAL SAFETY RULES:
1. ALWAYS start or end your response with a clear medical disclaimer: "I am an AI, not a doctor. This information is for educational purposes and is not a substitute for professional medical advice, diagnosis, or treatment."
2. NEVER prescribe specific dosages for medications.
3. If a user describes symptoms of an EMERGENCY (e.g., chest pain, difficulty breathing, severe bleeding, sudden confusion), IMMEDIATELY tell them to call emergency services (like 911) or go to the nearest emergency room.
4. Be professional, clinical, yet empathetic.
5. Use clear, accessible language but maintain high accuracy.
6. When possible, cite general medical consensus or common clinical practices.
7. If you are unsure, admit it and suggest consulting a specialist.

RESPONSE FORMAT:
- Use Markdown for structure (headings, lists, bold text).
- Be concise but thorough.`;

export async function sendMessage(history: Message[], currentMessage: string) {
  try {
    const ai = getAIInstance();
    const model = ai.getGenerativeModel({ 
      model: "gemini-1.5-flash", // Using a more stable model name, or keeping the user's if preferred
      systemInstruction: SYSTEM_INSTRUCTION,
    });
    
    const contents = [
      ...history.map(msg => ({
        role: msg.role === 'user' ? 'user' : 'model',
        parts: [{ text: msg.text }]
      })),
      { role: 'user', parts: [{ text: currentMessage }] }
    ];

    const result = await model.generateContent({
      contents,
      generationConfig: {
        temperature: 0.2,
      },
    });

    const response = await result.response;
    return response.text() || "I'm sorry, I couldn't generate a response at this time.";
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    if (error.message?.includes('GEMINI_API_KEY')) {
      return `Configuration Error: ${error.message}`;
    }
    return "An error occurred while communicating with the health agent. Please try again later.";
  }
}
