# Pavan Computer Silwani (Pavan Computer and Online Work)

**Pavan Computer, Singhai Market, Silwani** के लिए तेज़, मोबाइल-फ़र्स्ट, स्टैटिक हिंदी वेबसाइट (Astro + Tailwind CSS + Sveltia CMS)।

- **वेबसाइट मोड:** 100% Walk-in Only (कोई ऑनलाइन ऑर्डर या डॉक्यूमेंट अपलोड फ़ॉर्म नहीं)
- **प्राइवेसी:** वेबसाइट पर कहीं भी मोबाइल/फ़ोन नंबर प्रदर्शित नहीं किया गया है
- **समय:** प्रतिदिन सुबह 9:00 से रात 8:00 बजे तक (लाइव IST Open/Closed बैज के साथ)
- **होस्टिंग:** GitHub Pages (`.github/workflows/deploy.yml` पहले से तैयार है)
- **एडमिन पैनल:** `/admin/` पर Sveltia CMS (मोबाइल से 2 मिनट में नई पोस्ट डालें)

---

## 1. अपने कंप्यूटर पर लोकल चलाएँ (Local Development)

```bash
npm install
npm run dev
```

ब्राउज़र में खोलें: `http://localhost:4321/pavan-computer/`

प्रोडक्शन बिल्ड जाँचने के लिए:

```bash
npm run build
npm run preview
```

---

## 2. GitHub Pages के लिए `site` और `base` सेट करें

[`astro.config.mjs`](./astro.config.mjs) खोलें और अपनी GitHub जानकारी के अनुसार बदलें:

```js
export default defineConfig({
  site: 'https://YOUR-USERNAME.github.io', // YOUR-USERNAME को अपने GitHub यूज़रनेम से बदलें
  base: '/pavan-computer',                 // यदि repo का नाम अलग हो तो यहाँ वही नाम लिखें
  // ...
});
```

GitHub रिपॉज़िटरी में **Settings → Pages → Build and deployment → Source** में **GitHub Actions** चुनें। `main` ब्रांच पर पुश करते ही वेबसाइट अपने आप बिल्ड और लाइव हो जाएगी।

---

## 3. मोबाइल CMS (`/admin/`) सेटअप और लॉगिन

1. [`public/admin/config.yml`](./public/admin/config.yml) खोलें और `repo:` वाली लाइन में अपना GitHub यूज़रनेम/रिपॉज़िटरी नाम लिखें:
   ```yaml
   backend:
     name: github
     repo: YOUR-USERNAME/pavan-computer
     branch: main
   ```
2. **GitHub Personal Access Token (PAT) बनाएँ:**
   - GitHub में जाएँ: **Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token**
   - **Repository access** में **Only select repositories** चुनकर `pavan-computer` चुनें
   - **Repository permissions → Contents** को **Read and write** पर सेट करें (`Metadata` अपने आप Read-only रहता है)
   - Token जनरेट करके सुरक्षित कॉपी करें
3. अपनी लाइव वेबसाइट पर `https://YOUR-USERNAME.github.io/pavan-computer/admin/` खोलें।
4. **Sign In with GitHub** पर टैप करें और अपना Token पेस्ट करें — यह आपके फ़ोन के ब्राउज़र में सेव रहेगा।
5. *(भविष्य में OAuth पर अपग्रेड करने के लिए `config.yml` में `backend:` के नीचे केवल `base_url:` जोड़ें।)*

---

## 4. फ़ोटो / पोस्टर ऑप्टिमाइज़ेशन (4G मोबाइल के लिए)

- `/admin/` से अपलोड की गई फ़ोटो/पोस्टर `src/assets/uploads/` में सेव होते हैं।
- GitHub Actions बिल्ड के दौरान Astro अपने आप बड़ी (3–5 MB) फ़ोटो को छोटे **WebP** और responsive साइज़ में बदल देता है।
- ध्यान दें: CMS से नई पोस्ट Save/Publish करने पर GitHub Pages को साइट अपडेट करने में लगभग 1–2 मिनट लगते हैं।

---

## 5. मुख्य फ़ीचर्स

- **लाइव Open/Closed बैज:** IST (`Asia/Kolkata`) समय के अनुसार सुबह 9:00 से रात 8:00 बजे तक हरा `खुला है`, बाकी समय `बंद है`।
- **ऑटो-एक्सपायरी और अर्जेंसी बैज:** बिना रीबिल्ड किए क्लाइंट-साइड JS से `lastDate` जाँचता है — अंतिम तिथि निकलने पर `समय समाप्त` और कार्ड हल्का हो जाता है; 3 दिन या कम रहने पर `जल्द अंतिम तिथि` दिखता है।
- **ब्रांडेड WhatsApp Share और One-Tap Copy:** तय फ़ॉर्मेट में संदेश शेयर या कॉपी होता है और `कॉपी हो गया!` टोस्ट दिखता है।
- **SEO और Open Graph:** हिंदी `<title>`, `<meta name="description">`, OG टैग्स और `LocalBusiness` JSON-LD (बिना फ़ोन नंबर के)।
