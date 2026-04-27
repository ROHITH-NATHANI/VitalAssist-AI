import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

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
    const response = await ai.models.generateContent({
      model: "gemini-3.1-pro-preview",
      contents: [
        ...history.map(msg => ({
          role: msg.role === 'user' ? 'user' : 'model',
          parts: [{ text: msg.text }]
        })),
        { role: 'user', parts: [{ text: currentMessage }] }
      ],
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.2, // Lower temperature for higher accuracy/predictability
      },
    });

    return response.text || "I'm sorry, I couldn't generate a response at this time.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "An error occurred while communicated with the health agent. Please try again later.";
  }
}
