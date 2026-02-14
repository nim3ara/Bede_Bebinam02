const { GoogleGenerativeAI } = require("@google/generative-ai");
const fs = require('fs');
const path = require('path');

// 1. Load Environment Variables
const envPath = path.join(__dirname, '.env.local');
let apiKey = process.env.GEMINI_API_KEY;

if (!apiKey && fs.existsSync(envPath)) {
    const envContent = fs.readFileSync(envPath, 'utf8');
    const match = envContent.match(/GEMINI_API_KEY=(.*)/);
    if (match) {
        apiKey = match[1].trim();
    }
}

console.log("--- DIAGNOSTIC START ---");
if (!apiKey) {
    console.error("❌ CRTICAL ERROR: GEMINI_API_KEY not found in environment or .env.local");
    process.exit(1);
}

console.log(`🔑 API Key detected: ${apiKey.substring(0, 4)}...${apiKey.slice(-4)}`);

const genAI = new GoogleGenerativeAI(apiKey);

// 2. Check IP Location
async function checkLocation() {
    try {
        console.log("🌍 Checking Network Location...");
        const response = await fetch("http://ip-api.com/json/");
        const data = await response.json();
        console.log(`   ➤ IP: ${data.query}`);
        console.log(`   ➤ Location: ${data.country} (${data.countryCode})`);
        if (data.countryCode === "IR") {
            console.error("   ❌ WARNING: You are connecting from Iran. Google Gemini API is blocked. Please enable a VPN.");
        }
    } catch (error) {
        console.log("   ❌ Could not determine location:", error.message);
    }
}

// 3. Test Models sequentially
const modelsToTest = [
    "gemini-2.0-flash",
    "gemini-1.5-flash",
    "gemini-1.5-pro",
    "gemini-pro"
];

async function runTests() {
    await checkLocation();
    console.log("\n🧪 Testing Models Connectivity & Availability:");

    for (const modelName of modelsToTest) {
        process.stdout.write(`   ➤ Testing [${modelName}] ... `);
        try {
            const model = genAI.getGenerativeModel({ model: modelName });
            const result = await model.generateContent("Hello, are you there? Reply with YES.");
            const response = result.response.text();
            console.log(`✅ SUCCESS! Response: "${response.trim()}"`);
        } catch (error) {
            console.log(`❌ FAILED`);
            console.log(`      Error: ${error.message}`);
            if (error.status) console.log(`      Status: ${error.status}`);
            if (error.errorDetails) console.log(`      Details: ${JSON.stringify(error.errorDetails)}`);
        }
    }
    console.log("\n--- DIAGNOSTIC END ---");
}

runTests();
