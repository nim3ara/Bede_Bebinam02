"use server";

import { GoogleGenerativeAI } from "@google/generative-ai";
import { GeminiSuggestion } from "./types";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export async function getMovieSuggestions(
    userPrompt: string
): Promise<GeminiSuggestion[]> {
    try {
        const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

        const systemPrompt = `You are a world-class movie recommendation engine. The user will describe their mood or what they feel like watching in Persian (Farsi). Based on their input, suggest exactly 5 movies that perfectly match their mood.

RULES:
- Return ONLY a valid JSON array, no markdown, no extra text.
- Each item must have exactly these fields: "title" (English movie title), "year" (release year as string), "reason_fa" (a short, engaging explanation in Persian/Farsi about why this movie matches their mood).
- The "reason_fa" should be conversational, warm, and feel like a friend recommending a movie.
- Choose a diverse mix of genres and eras when appropriate.
- Prioritize well-known, highly-rated movies.

Example output format:
[{"title": "Inception", "year": "2010", "reason_fa": "اگه دنبال یه فیلمی هستی که ذهنتو به چالش بکشه، اینسپشن دقیقاً همونیه که می‌خوای."}]`;

        const result = await model.generateContent([
            { text: systemPrompt },
            { text: `User mood: ${userPrompt}` },
        ]);

        const responseText = result.response.text();

        // Extract JSON from response (handle potential markdown code blocks)
        const jsonMatch = responseText.match(/\[[\s\S]*\]/);
        if (!jsonMatch) {
            console.error("Gemini response was not valid JSON:", responseText);
            throw new Error("Failed to parse Gemini response as JSON");
        }

        const suggestions: GeminiSuggestion[] = JSON.parse(jsonMatch[0]);
        return suggestions;
    } catch (error: any) {
        console.error("Error calling Gemini API:", error);

        if (error.status === 429 || (error.message && error.message.includes('429'))) {
            console.warn("Ratellimit hit. The user needs to wait.");
            // We can throw a specific error that the UI can catch and display "Server busy, please wait"
            throw new Error("سرویس شلوغ است. لطفاً یک دقیقه صبر کنید و دوباره تلاش کنید. (محدودیت تعداد درخواست گوگل)");
        }

        throw error;
    }
}
