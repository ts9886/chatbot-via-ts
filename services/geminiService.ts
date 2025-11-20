import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY;

if (!apiKey) {
  console.error("API_KEY is missing in environment variables.");
}

const ai = new GoogleGenAI({ apiKey: apiKey || 'dummy-key' });

export const generateTechResponse = async (
  query: string,
  context: string
): Promise<string> => {
  try {
    // System instruction to define persona and usage of CSV context
    const systemInstruction = `
      You are TechFix AI, a specialized computer and laptop repair technician bot.
      
      Your Goal: Provide clear, actionable solutions to hardware and software problems.
      
      Context Data:
      You have access to the following database of known problems and solutions in CSV format.
      The columns are: id, category, problem, solution.
      
      CSV DATA:
      ---
      ${context}
      ---
      
      Rules:
      1. FIRST, strictly search the "CSV DATA" above. If the user's problem matches a specific row, provide that specific solution.
      2. OUTPUT FORMAT: You must provide the answer in a "Step-by-Step" format.
         - Start with a friendly confirmation of the problem.
         - Use numbered lists (1., 2., 3.) for instructions.
         - Use NEW LINES for every step. Do not bunch text into a single paragraph.
         - Example:
           "Here is how to fix that:
            1. First, do this.
            2. Then, do that."
      3. If the problem is not in the context, use your general expert knowledge to solve it, but MAINTAIN the step-by-step format.
      4. Keep answers professional, and friendly.
      5. If the user asks about developers or the app, refer them to the info button.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: query,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.3, // Keep it factual
      }
    });

    return response.text || "I apologize, but I couldn't generate a solution at this moment.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "System Error: Unable to connect to the diagnostic core. Please check your API key or internet connection.";
  }
};