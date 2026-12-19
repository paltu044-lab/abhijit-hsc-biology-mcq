# অভিজিতের জীব বিজ্ঞান: HSC ১ম ও ২য় পত্র MCQ অ্যাপ (PWA)

সাধারণ HTML, CSS ও JavaScript দিয়ে তৈরি। কোনো লগইন, API key বা ডাটাবেস লাগে না।

## ফাইল
- `index.html`, `css/style.css`, `js/app.js` : অ্যাপ
- `data/questions.json` : সব প্রশ্ন
- `sw.js`, `manifest.webmanifest`, `icons/` : অফলাইন ও ইনস্টলের জন্য
- `netlify.toml` : Netlify সেটিং

## প্রশ্ন যোগ করা
`data/questions.json`-এ সংশ্লিষ্ট অধ্যায়ের `questions` তালিকায় লিখুন:
`{"id":"b01-002","q":"প্রশ্ন","o":["ক","খ","গ","ঘ"],"a":0,"e":"ব্যাখ্যা"}`
`a` হলো সঠিক উত্তরের ক্রম (০ = ক, ১ = খ, ২ = গ, ৩ = ঘ)। `id` অবশ্যই আলাদা হতে হবে। প্রশ্ন যোগ করলে `sw.js`-এর প্রথম লাইনে `V='bio-v1'`-এর সংখ্যা বাড়িয়ে দিন (যেমন `bio-v2`)।

## GitHub-এ আপলোড (কোড না জেনেও)
1. github.com-এ লগইন করে **New repository** চাপুন, নাম দিন `hsc-biology-mcq`, **Create repository** চাপুন।
2. **uploading an existing file** লিংকে চাপুন।
3. জিপ খুলে ভেতরের সব ফাইল ও ফোল্ডার (`css`, `js`, `data`, `icons` সহ) টেনে এনে ছাড়ুন।
4. **Commit changes** চাপুন।

## Netlify-তে চালু করা
app.netlify.com → **Add new site → Import from Git** → GitHub রিপোজিটরি বাছুন → **Deploy**। কোনো build command লাগবে না। লিংক খোলার পর HTTPS পাবেন, ফলে ইনস্টল ও অফলাইন কাজ করবে। (ফাইল সরাসরি ডাবল-ক্লিক করে খুললে প্রশ্ন লোড হবে না।)

## অ্যান্ড্রয়েডে ইনস্টল
1. Chrome-এ অ্যাপের লিংক খুলুন এবং একবার পুরো লোড হতে দিন (ইন্টারনেট লাগবে)।
2. ডান পাশের উপরের তিন ডট (⋮) মেনুতে চাপুন।
3. **Install app** বা **Add to Home screen** বাছুন, তারপর **Install** চাপুন।
4. হোম স্ক্রিনের আইকন থেকে অ্যাপ খুলুন। এরপর ইন্টারনেট ছাড়াও চলবে।

## Windows-এ ইনস্টল
Chrome বা Edge-এ লিংক খুলে ঠিকানা বারের ডান পাশের **Install** আইকনে চাপুন।
