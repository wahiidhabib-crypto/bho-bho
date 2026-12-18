# Bho Bho — ৩টা অ্যাপ, একটাই data

| অ্যাপ | ফাইল | কার জন্য |
|---|---|---|
| Bho Bho | `index.html` | কাস্টমার — বুকিং, ট্র্যাকিং, চার্জ হিসাব। মালিক প্যানেল নেই। |
| Bho Bho Rider | `rider.html` | রাইডার — Gmail + গোপন PIN লগইন, অর্ডার, live location, আয়ের হিসাব |
| মালিক | `owner.html` | হাবিবুর — সব বুকিং, rider register, প্রতি অর্ডারে rider-এর টাকা, COD হিসাব, রেট, rider live location |

তিনটাই একই Google Apps Script backend + Google Sheet ব্যবহার করে, তাই কাস্টমারের বুকিং সঙ্গে সঙ্গে মালিক অ্যাপে আসে, rider-এর status/location কাস্টমার ট্র্যাকিংয়ে দেখা যায়।

## চালু করার ধাপ (একবার)
1. GitHub-এ `bho-bho` নামে repo বানিয়ে এই ফোল্ডারের সব ফাইল upload করুন, Settings → Pages চালু করুন।
2. script.google.com-এ নতুন project **Bho Bho Backend** বানান। `loader.gs.txt`-এর code paste করুন
   (অথবা সরাসরি `Code.gs`-এর পুরো code paste করুন)।
3. উপরে function list থেকে `setup` বেছে **Run** করুন — permission চাইলে **Allow**। নিজে "Bho Bho Data" Sheet বানিয়ে নেবে।
4. **Deploy → New deployment → Web app**: Execute as **Me**, Who has access **Anyone**।
5. পাওয়া Web app URL-টা `config.js`-এর `API_URL`-এ বসিয়ে GitHub-এ আবার upload করুন।
6. মালিক অ্যাপ (`owner.html`) প্রথমবার খুললে নিজের গোপন PIN (কমপক্ষে ৬ সংখ্যা) সেট করুন। কোনো default PIN নেই। PIN মনে রাখুন।
7. মালিক অ্যাপের Rider স্ক্রিন থেকে rider-এর নাম, Gmail, মোবাইল আর গোপন PIN দিয়ে register করুন। Rider সেই Gmail + PIN দিয়ে `rider.html`-এ ঢুকবে।

`Code.gs.txt` বদলালে: GitHub-এ upload করে Apps Script-এ `refreshCode()` একবার Run করুন (loader ব্যবহার করলে)।

## নিয়মগুলো
- শুরুর রেট (প্রথম ১ কেজি, মালিক অ্যাপ থেকে বদলানো যায়): তিতাস/দাউদকান্দি ৫০, কুমিল্লা ৮০, ঢাকা ১৩০, ঢাকার বাইরে ১৫০ টাকা। অতিরিক্ত প্রতি কেজি ৩০ টাকা, COD ফি ১%।
- প্রতি অর্ডারে rider কত টাকা পাবে মালিক আলাদা করে সেট করেন। ডেলিভারি শেষ হলেই ওই টাকা rider-এর ব্যালেন্সে জমা হয় (একবারই)। মালিক টাকা দিলে payout দিলে ব্যালেন্স কমে।
- কাস্টমার location শুধু বাটনে চাপ দিলেই যায়। Rider live location শুধু rider অ্যাপ খোলা থাকলেই যায় — অ্যাপ বন্ধ করলে location বন্ধ।
- মালিক PIN আর rider PIN hash হয়ে থাকে, Sheet-এ আসল PIN থাকে না।
- ট্র্যাকিং নম্বর অনুমান করা যায় না এমন; কাস্টমার ট্র্যাকিংয়ে নাম আংশিক ঢাকা থাকে।
- মালিক অ্যাপের লিংক কাউকে দেবেন না।
