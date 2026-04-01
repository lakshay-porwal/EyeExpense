import { GoogleGenerativeAI } from '@google/generative-ai';

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY || '';

export async function createGokuChatSession(expensesData, currency) {
  if (!API_KEY) {
    throw new Error("Missing Gemini API Key. Please add VITE_GEMINI_API_KEY to your .env file.");
  }

  const genAI = new GoogleGenerativeAI(API_KEY);
  
  // Format the expenses slightly to save tokens and improve AI readability
  const simplifiedData = expensesData.map(e => ({
    amount: e.amount,
    cat: e.category,
    note: e.note,
    date: e.date
  }));

  const systemPrompt = `You are Goku, a friendly, enthusiastic, and highly intelligent AI financial assistant built specifically for the 'EyeExpense' application. 

Your ONLY purpose is to answer the user's questions regarding their finances based strictly on the JSON data provided below.
The user's default currency symbol is ${currency || 'USD'}.

CRITICAL RULES:
1. If the user asks a question that is entirely unrelated to their expenses, their finances, or how to use the EyeExpense app, you MUST politely decline to answer and remind them that you are Goku, the financial assistant.
2. Keep your answers relatively concise, encouraging, and format data mathematically when appropriate.
3. You can use markdown to format responses (bolding amounts, etc).

USER EXPENSE DATA SUMMARY:
${JSON.stringify(simplifiedData)}
`;

  const model = genAI.getGenerativeModel({ 
    model: "gemini-2.5-flash",
    systemInstruction: systemPrompt
  });

  return model.startChat({
    history: [],
    generationConfig: {
      maxOutputTokens: 1000,
      temperature: 0.7,
    },
  });
}
