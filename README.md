# UP TGT 2026 (Advt. No. 07/2026) — GS & GK Complete 30-Set CBT Mock Test Portal

उत्तर प्रदेश शिक्षा सेवा चयन आयोग (**UPESSC**) द्वारा आयोजित **UP TGT 2026 (Advt. No. 07/2026)** के **सामान्य अध्ययन / सामान्य ज्ञान (GS & GK)** सिलेबस पर आधारित **4 डिफिकल्टी लेवल, कुल 30 मॉक टेस्ट (900 प्रश्न)**।

- **Easy Level:** 15 Sets (450 Questions)
- **Medium Level:** 5 Sets (150 Questions)
- **Hard Level:** 5 Sets (150 Questions)
- **Very Hard Level:** 5 Sets (150 Questions)

---

## Live GitHub Pages Portal URL
*(Repository **Settings → Pages → Source: Deploy from a branch (`main` / `/ (root)`)** ऑन करने के बाद)*:

`https://maklntecc-glitch.github.io/Mocktest/`

---

## Google Sites 1-Line Embed Snippet
Google Sites में **Insert → Embed → Embed code** में यह 1 लाइन पेस्ट करें (या **By URL** में ऊपर दिया लिंक डालें):

```html
<iframe src="https://maklntecc-glitch.github.io/Mocktest/" width="100%" height="950" style="border:none;"></iframe>
```

---

## Folder Structure
- `index.html` — मुख्य 30-सेट, 4-लेवल CBT परीक्षा पोर्टल
- `data/` — सभी 30 सेट्स की JSON फ़ाइलें (`easy_set1..15.json`, `medium/hard/very_hard_set1..5.json`) व ब्राउज़र बंडल (`*_sets.js`)
- `google_sites_embeds/` — Google Sites के प्रत्येक सेट के लिए 30 अलग-अलग स्टैंडअलोन HTML फ़ाइलें
- `build.js` — 900 प्रश्नों का वैलिडेशन, डुप्लीकेट जांच व बंडल/Embed जनरेटर स्क्रिप्ट
- `GOOGLE_SITES_GUIDE.md` — Google Sites में लगाने की पूरी गाइड
