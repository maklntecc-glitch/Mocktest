# Google Sites में UP TGT 2026 — 20-Set CBT Mock Test कैसे लगाएं (Complete Guide)

अब आपके पास **UP TGT 2026 (Advt. No. 07/2026) — GS & GK** के **4 डिफिकल्टी लेवल × 5 सेट = कुल 20 मॉक टेस्ट (600 प्रश्न)** तैयार हैं। आप इन्हें दो तरीकों से चला सकते हैं:

---

## तरीका 0: अपने कंप्यूटर / मोबाइल पर बिना इंटरनेट चलाएं (100% Offline Portal)

* सीधे [index.html](file:///C:/Users/pc/.gemini/antigravity/scratch/up-tgt-2026-cbt-mock/index.html) को किसी भी ब्राउज़र (Chrome/Edge) में खोलें।
* एक ही पोर्टल में चारों लेवल (**Easy, Medium, Hard, Very Hard**) और उनके **5-5 सेट्स (कुल 600 प्रश्न)** तुरंत चलेंगे।

---

## तरीका A: 100% Native Google Sites में सभी 20 सेट लगाना (Recommended)

Google Sites के एक **Embed code** बॉक्स में शब्द/कैरेक्टर सीमा होती है, इसलिए सभी 600 प्रश्नों का कोड एक साथ पेस्ट करने के बजाय हर सेट के लिए `google_sites_embeds/` फ़ोल्डर में अलग-अलग कॉम्पैक्ट HTML फ़ाइलें बना दी गई हैं।

1. **Google Sites खोलें:**  
   ब्राउज़र में [sites.google.com](https://sites.google.com) खोलकर अपने Google अकाउंट से लॉग-इन करें और एक नई साइट बनाएं (जैसे: `UP TGT 2026 GS Mock Test`)।
2. **4 मुख्य मेन्यू और 20 सब-पेज बनाएं:**  
   दाईं तरफ **Pages** टैब पर जाकर 4 मुख्य पेज और प्रत्येक के नीचे 5 सब-पेज बनाएं:
   * **Easy Level** → `Set 1`, `Set 2`, `Set 3`, `Set 4`, `Set 5`
   * **Medium Level** → `Set 1`, `Set 2`, `Set 3`, `Set 4`, `Set 5`
   * **Hard Level** → `Set 1`, `Set 2`, `Set 3`, `Set 4`, `Set 5`
   * **Very Hard Level** → `Set 1`, `Set 2`, `Set 3`, `Set 4`, `Set 5`
3. **हर पेज पर संबंधित Embed फ़ाइल पेस्ट करें:**  
   * उस पेज को खोलें → दाईं ओर **Insert → Embed → Embed code** चुनें।
   * `google_sites_embeds/` फ़ोल्डर से मैचिंग फ़ाइल खोलें (`Ctrl + A` → `Ctrl + C`), पेस्ट करें और **Next → Insert** करें:
     * Easy: `easy_set_1.html` से `easy_set_5.html`
     * Medium: `medium_set_1.html` से `medium_set_5.html`
     * Hard: `hard_set_1.html` से `hard_set_5.html`
     * Very Hard: `very_hard_set_1.html` से `very_hard_set_5.html`
4. **साइज सेट करें:**  
   Embed बॉक्स को खींचकर **Full Width** और ऊंचाई लगभग **850px–1000px** कर दें।
5. **Publish करें:**  
   ऊपर **Publish** पर क्लिक करके अपनी साइट पब्लिश करें। आप चाहें तो Home पेज पर चारों लेवल के बटन/लिंक भी लगा सकते हैं।

---

## तरीका B: एक ही Google Sites पेज पर सभी 20 सेट (GitHub Pages / Netlify Drop द्वारा)

यदि आप चाहते हैं कि Google Sites के **एक ही पेज** के अंदर पूरा 20-सेट पोर्टल (`index.html`) खुले:

1. पूरे प्रोजेक्ट फ़ोल्डर (`index.html` और `data/` फ़ोल्डर सहित) को **Netlify Drop** (`app.netlify.com/drop`) या **GitHub Pages** पर फ्री अपलोड करें।
2. वहां से मिला लाइव URL (जैसे `https://your-mock-portal.netlify.app/`) कॉपी करें।
3. Google Sites में **Insert → Embed → By URL** (या `<iframe src="..." width="100%" height="950" style="border:none;"></iframe>`) के जरिए जोड़कर **Publish** कर दें।

---

## बाद में प्रश्न बदलने या नए सेट बनाने का तरीका

1. `data/` फ़ोल्डर में किसी भी JSON फ़ाइल (जैसे `data/hard_set2.json`) को एडिट करें।
2. टर्मिनल में `node build.js` चलाएं। यह स्क्रिप्ट सभी 600 प्रश्नों की जांच करेगी, डुप्लीकेट पकड़ेगी और `data/*_sets.js` तथा `google_sites_embeds/*.html` को स्वतः अपडेट कर देगी।
