const { GoogleGenerativeAI } = require("@google/generative-ai");
const dotenv = require("dotenv");
dotenv.config({ path: ".env.local" });

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

async function listModels() {
    try {
        // Note: The experimental listModels might not be in all SDK versions, 
        // but we can try to find the correct naming convention or error details.
        console.log("Checking API Key availability...");
        if (!process.env.GEMINI_API_KEY) {
            console.error("GEMINI_API_KEY is missing in .env.local");
            return;
        }

        // We'll try to get gemini-1.5-flash explicitly or see if we get a better 404 message
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
        console.log("Attempting to probe gemini-1.5-flash...");
        const result = await model.generateContent("test");
        console.log("Success! gemini-1.5-flash is available.");
    } catch (error) {
        console.error("Model Probe Failed:");
        console.error(error);
    }
}

listModels();
