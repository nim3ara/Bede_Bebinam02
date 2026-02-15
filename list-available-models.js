const https = require('https');
const fs = require('fs');
const path = require('path');

// دستی فایل .env.local رو می‌خونیم چون ممکنه dotenv نصب نباشه
function getApiKey() {
    try {
        const envPath = path.join(__dirname, '.env.local');
        if (!fs.existsSync(envPath)) return null;

        const envContent = fs.readFileSync(envPath, 'utf8');
        const match = envContent.match(/GEMINI_API_KEY\s*=\s*(.*)/);
        return match ? match[1].trim() : null;
    } catch (e) {
        return null;
    }
}

const apiKey = getApiKey();

if (!apiKey) {
    console.error("خطا: GEMINI_API_KEY در فایل .env.local یافت نشد یا فایل وجود ندارد.");
    process.exit(1);
}

const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`;

console.log("در حال دریافت لیست مدل‌های در دسترس برای کلید شما (بدون نیاز به پکیج خارجی)...");

https.get(url, (res) => {
    let body = '';
    res.on('data', (chunk) => body += chunk);
    res.on('end', () => {
        if (res.statusCode === 200) {
            const data = JSON.parse(body);
            console.log("\n✅ مدل‌های در دسترس:");
            data.models.forEach(model => {
                console.log(`- ${model.name} (عنوان: ${model.displayName})`);
            });
            console.log("\nلطفاً یکی از نام‌های بالا را بررسی کنید.");
        } else {
            console.error(`\n❌ خطا در دریافت لیست: ${res.statusCode} ${res.statusMessage}`);
            console.log(body);
        }
    });
}).on('error', (err) => {
    console.error("خطا:", err.message);
});
