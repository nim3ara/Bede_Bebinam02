const https = require('https');

/**
 * Diagnostic script to check the public IP address and connectivity.
 * This helps identify if the server is running behind a VPN, 
 * or if it's in a region restricted by Google Gemini.
 */
function checkConnectivity() {
    console.log("--- Diagnostic Check ---");
    console.log("Checking connectivity to api.ipify.org...");

    https.get('https://api.ipify.org?format=json', (resp) => {
        let data = '';

        // A chunk of data has been received.
        resp.on('data', (chunk) => {
            data += chunk;
        });

        // The whole response has been received.
        resp.on('end', () => {
            try {
                const ip = JSON.parse(data).ip;
                console.log("\n✅ Success!");
                console.log("IP دیده شده توسط اپلیکیشن: " + ip);
                console.log("\nمی‌توانید این آی‌پی را در سایت‌هایی مثل ipinfo.io چک کنید تا ببینید از چه کشوری دیده می‌شوید.");
            } catch (e) {
                console.error("خطا در تحلیل پاسخ:", e.message);
            }
        });

    }).on("error", (err) => {
        console.error("\n❌ خطا در برقراری ارتباط:");
        console.error("پیام خطا: " + err.message);
        if (err.message.includes('ENOTFOUND')) {
            console.log("احتمالاً مشکل DNS یا عدم اتصال به اینترنت وجود دارد.");
        }
    });
}

checkConnectivity();
