"use server";

import { GoogleGenerativeAI } from "@google/generative-ai";
import { GeminiSuggestion } from "./types";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export async function getMovieSuggestions(
    userPrompt: string
): Promise<GeminiSuggestion[]> {
    const MAX_RETRIES = 2;
    let attempt = 0;

    while (attempt <= MAX_RETRIES) {
        try {
            const systemPrompt = `You are a world-class movie recommendation engine. The user will describe their mood or what they feel like watching in Persian (Farsi). Based on their input, suggest exactly 5 movies that perfectly match their mood.

RULES:
- Return ONLY a valid JSON array.
- Each item must have exactly these fields: "title" (English movie title), "year" (release year as string), "reason_fa" (a short, engaging explanation in Persian/Farsi about why this movie matches their mood).
- The "reason_fa" should be conversational, warm, and feel like a friend recommending a movie.
- Choose a diverse mix of genres and eras when appropriate.
- Prioritize well-known, highly-rated movies.

Example output:
[{"title": "Inception", "year": "2010", "reason_fa": "اگه دنبال یه فیلمی هستی که ذهنتو به چالش بکشه، اینسپشن دقیقاً همونیه که می‌خوای."}]`;

            const model = genAI.getGenerativeModel({
                model: "gemini-flash-latest",
                systemInstruction: systemPrompt,
                generationConfig: {
                    responseMimeType: "application/json",
                },
            });

            const result = await model.generateContent(`User mood: ${userPrompt}`);
            const responseText = result.response.text();

            try {
                const suggestions: GeminiSuggestion[] = JSON.parse(responseText);
                return suggestions;
            } catch (parseError) {
                console.error("Failed to parse Gemini JSON response:", responseText);
                // Fallback: try to extract JSON if it's wrapped in markers
                const jsonMatch = responseText.match(/\[[\s\S]*\]/);
                if (jsonMatch) {
                    return JSON.parse(jsonMatch[0]);
                }
                throw parseError;
            }
        } catch (error: any) {
            attempt++;

            // Handle network failures (fetch failed)
            if (error.message && error.message.includes('fetch failed')) {
                console.error(`Attempt ${attempt} - Network error (fetch failed). Cause:`, error.cause || 'Unknown');
                if (attempt <= MAX_RETRIES) {
                    const delay = attempt * 1000;
                    console.log(`Retrying in ${delay}ms...`);
                    await new Promise(resolve => setTimeout(resolve, delay));
                    continue;
                }
            }

            // Log the full error to help debug the "false rate limit" issue
            console.error("Full Error from Gemini API:", JSON.stringify(error, null, 2));

            // Refined 429 check: specifically look for 429 status or "quota" in message
            const isRateLimit = error.status === 429 ||
                (error.message && (error.message.includes('429') || error.message.toLowerCase().includes('quota')));

            if (isRateLimit) {
                console.warn("Actual Rate Limit hit confirmed.");
                throw new Error("سرویس شلوغ است. لطفاً یک دقیقه صبر کنید و دوباره تلاش کنید. (محدودیت تعداد درخواست گوگل)");
            }

            throw error;
        }
    }

    throw new Error("متأسفانه ارتباط با سرور هوش مصنوعی برقرار نشد. لطفاً اینترنت خود را چک کنید.");
}
