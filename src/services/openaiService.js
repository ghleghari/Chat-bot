import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI("AIzaSyARreYnNLI_Pdxy0siExoqe1Xk_o7CQS6c");

export async function generatePitch(idea, tone = "formal") {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const prompt = `Write a startup pitch in a ${tone} tone for this idea: ${idea}.
Return sections like: 
Name, Tagline, Problem, Solution, Target Audience, Revenue Model.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "❌ Failed to generate pitch. Please check API key or try again.";
  }
}
