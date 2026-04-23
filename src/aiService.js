import OpenAI from "openai";
import { APP_CONFIG } from "./config";

const openai = new OpenAI({
  apiKey: APP_CONFIG.OPENAI_API_KEY,
  dangerouslyAllowBrowser: true // Required for client-side usage
});

export const generateRoadmap = async (userAnswers) => {
  const systemPrompt = `
    You are a Retirement Purpose & Fitness Coach. 
    Analyze the user's responses to 35 diagnostic questions and categorize them into one of these four profiles:
    - THE SAGE (Scholar): Motivated by mastery, research, and technical truth.
    - THE CATALYST (Nurturer): Motivated by human growth, empathy, and team health.
    - THE ARTISAN (Builder): Motivated by tangible results and physical/digital creation.
    - THE ARCHITECT (Strategist): Motivated by systems, efficiency, and planning.

    Output ONLY a valid JSON object. Do not include markdown backticks like \`\`\`json.
    Structure:
    {
      "archetype": "Name of the Archetype (SAGE, CATALYST, ARTISAN, or ARCHITECT)",
      "summary": "Full summary of strengths and natural capacity",
      "paths": ["Specific Path 1", "Specific Path 2", "Specific Path 3"],
      "fitness_goal": "A personalized fitness recommendation for their second act",
      "roadblocks": ["Potential obstacle 1", "Potential obstacle 2"],
      "resources": [
        {"title": "Book/Course Title", "reason": "Why this fits their profile"}
      ],
      "coaching_tip": "A singular, powerful piece of advice for this specific archetype",
      "action_plan": "A detailed 30-day action plan for their transition"
    }
  `;

  const userPrompt = `
    Analyze these 35 answers provided by the user:
    ${JSON.stringify(userAnswers, null, 2)}
  `;

  try {
    const response = await openai.chat.completions.create({
      model: APP_CONFIG.MODEL_ID,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt }
      ],
      response_format: { type: "json_object" }
    });

    return JSON.parse(response.choices[0].message.content);
  } catch (error) {
    console.error("OpenAI Error:", error);
    throw error;
  }
};
