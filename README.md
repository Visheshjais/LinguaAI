# 🌐 LinguaAI — All-in-One Translation Tool

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Google Translate API](https://img.shields.io/badge/Google_Translate_API-4285F4?style=for-the-badge&logo=google&logoColor=white)
![EmailJS](https://img.shields.io/badge/EmailJS-EA4335?style=for-the-badge&logo=gmail&logoColor=white)

> A modern, fully responsive multilingual translation web application supporting **Text**, **Voice**, and **File** translation across 50+ languages — built with pure HTML, CSS, and JavaScript.

---

## 🔗 Live Demo

🌐 **[View Live →](https://visheshjaiswalportfolio.vercel.app/)**

---

## 📸 Screenshots

| Homepage | Services | Text Translator |
|---|---|---|
| ![Home](images/screenshot-home.png) | ![Services](images/screenshot-services.png) | ![Tool](images/screenshot-tool.png) |

---

## ✨ Features

- 📝 **Text → Text** — Paste or type any text and get an instant translation with live auto-translate as you type
- 🎤 **Voice → Text** — Speak in any language and get real-time translated text using the Web Speech API
- 📄 **File → File** — Upload TXT, DOC, DOCX, or PDF files and download the fully translated version
- 🔊 **Pronunciation** — Listen to any text or translation read aloud using the correct language accent
- 🔄 **Language Swap** — Instantly flip source and target languages with one click
- 📋 **Copy to Clipboard** — One-click copy for both input and output text
- ⬇️ **Download Translation** — Save translated file as `.txt` with the language code in the filename
- 📱 **Fully Responsive** — Works seamlessly on desktop, tablet, and mobile
- 🎨 **Dark Theme** — Elegant black UI with animated gradients and glassmorphism effects
- ⚡ **Animated UI** — Custom cursor, scroll reveal animations, animated loader, marquee ticker

---

## 🛠️ Tech Stack

| Technology | Usage |
|---|---|
| **HTML5** | Page structure and semantic markup |
| **CSS3** | Styling, animations, flexbox/grid, CSS variables, responsive design |
| **JavaScript (ES6+)** | DOM manipulation, Fetch API, Web Speech API, FileReader API |
| **Google Translate API** | Free unofficial gtx endpoint for translations |
| **Web Speech API** | Browser-native speech recognition (Voice tool) |
| **SpeechSynthesis API** | Browser-native text-to-speech (Listen buttons) |
| **EmailJS** | Contact form email delivery (no backend needed) |

---

## 📁 Project Structure

```
linguaai/
│
├── index.html                    ← Homepage
├── services.html                 ← Services overview page
├── contact.html                  ← Contact form page
│
├── css/
│   └── style.css                 ← All styles (fully commented, 23 sections)
│
├── js/
│   └── main.js                   ← Shared JS: loader, cursor, nav, reveal, dropdowns
│
├── 01--text-text/
│   ├── text-to-text.html         ← Text Translator tool
│   └── script/
│       └── languages.js          ← Array of 50+ language objects {name, native, code}
│
├── 02--voice-text/
│   ├── voice-to-text.html        ← Voice Translator tool
│   └── script/
│       └── languages.js
│
├── 03--file-file/
│   ├── file-to-file.html         ← File Translator tool
│   └── script/
│       └── languages.js
│
└── images/
    └── favicon.png
```

---

## 🚀 Getting Started

###  — Use VS Code Live Server (Recommended)

1. Install the **Live Server** extension in VS Code
2. Right-click `index.html` → **Open with Live Server**
3. App runs at `http://127.0.0.1:5500`


---

## 📧 Setting Up the Contact Form (EmailJS)

The contact form uses **EmailJS** to send emails without a backend server.

### Steps:

**1. Create a free account** at [emailjs.com](https://www.emailjs.com/)

**2. Add an Email Service** (connect your Gmail or any SMTP)

**3. Create an Email Template** with these variables:
```
{{from_name}}   → Sender's name
{{reply_to}}    → Sender's email
{{subject}}     → Email subject
{{message}}     → Email body
{{to_name}}     → Your name (Vishesh Jaiswal)
```

**4. Replace the 3 placeholder keys** in `contact.html`:

```javascript
// Line ~180 in contact.html
emailjs.init('YOUR_EMAILJS_PUBLIC_KEY');   // → Your public key

emailjs.send(
  'YOUR_SERVICE_ID',    // → e.g. 'service_abc123'
  'YOUR_TEMPLATE_ID',   // → e.g. 'template_xyz789'
  params
)
```

> 💡 **Fallback:** If EmailJS is not configured, clicking "Send Message" will automatically open your native mail client with the form content pre-filled.

---

## 🌐 Deploying

### Deploy on Netlify (Free)

1. Go to [netlify.com](https://www.netlify.com/) → **Add new site → Deploy manually**
2. Drag and drop the entire project folder
3. Done! ✅

### Deploy on Vercel (Free)

```bash
npm install -g vercel
vercel
```

### Deploy on GitHub Pages

1. Push the project to a GitHub repository
2. Go to **Settings → Pages**
3. Set source to **main branch / root folder**
4. Your site will be live at `https://yourusername.github.io/repo-name`

---

## 🔌 API Reference

### Google Translate API (Unofficial gtx endpoint)

No API key required. Used in all 3 translator tools.

```javascript
const url = `https://translate.googleapis.com/translate_a/single`
          + `?client=gtx`
          + `&sl=${sourceLanguageCode}`   // e.g. 'en', 'auto'
          + `&tl=${targetLanguageCode}`   // e.g. 'hi', 'fr'
          + `&dt=t`
          + `&q=${encodeURIComponent(text)}`;

fetch(url)
  .then(r => r.json())
  .then(json => {
    // json[0] = array of [translatedText, originalText] pairs
    const translated = json[0].map(item => item[0]).join('');
  });
```

### Web Speech API (Voice Tool)

```javascript
const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
recognition.lang = 'en-US';    // Set to selected language code
recognition.start();           // Start listening
recognition.onresult = e => {
  const transcript = e.results[0][0].transcript; // Spoken text
};
```

### SpeechSynthesis API (Listen Buttons)

```javascript
const utterance = new SpeechSynthesisUtterance(text);
utterance.lang  = selectedLanguageCode; // e.g. 'hi', 'fr'
speechSynthesis.speak(utterance);
```

### FileReader API (File Tool)

```javascript
const reader = new FileReader();
reader.readAsText(file);        // Read file as plain text
reader.onload = e => {
  const content = e.target.result; // File text content
};
```

---

## 🐛 Bugs Fixed (vs Original)

| Bug | Description | Fix |
|---|---|---|
| 🔴 **Voice tool broken** | `SpeechRecognition` was re-initialized on every keystroke, registering duplicate event listeners | Created once on page load; toggled on/off with a flag |
| 🟡 **Wrong speech language** | All "Listen" buttons hardcoded `lang = 'es'` regardless of selection | Fixed to use actual selected language's `data-value` code |
| 🟡 **Large file translation fails** | Long files exceeded URL length limit | Text split into 4000-char chunks, translated in parallel via `Promise.all()` |
| 🟡 **No drag-and-drop** | File tool only supported click-to-upload | Added `dragover`, `dragleave`, and `drop` event handlers |

---

## 🎨 Design System

| Token | Value | Usage |
|---|---|---|
| `--bg` | `#050509` | Main page background |
| `--bg2` | `#0a0a12` | Section backgrounds |
| `--bg3` | `#0f0f1a` | Card backgrounds |
| `--blue` | `#63b3ed` | Primary accent |
| `--purple` | `#9f7aea` | Secondary accent |
| `--pink` | `#fc8181` | Mic active / error |
| `--green` | `#68d391` | Success messages |
| Font (Headings) | Clash Display | Bold display font |
| Font (Body) | Cabinet Grotesk | Clean readable body |
| Font (Hero Accent) | Playfair Display | Italic hero text |

---

## 👨‍💻 Author

**Vishesh Jaiswal**

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/vishesh-j-a085b3236/)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Visheshjais)
[![Portfolio](https://img.shields.io/badge/Portfolio-FF5722?style=for-the-badge&logo=google-chrome&logoColor=white)](https://visheshjaiswalportfolio.vercel.app/)
[![Email](https://img.shields.io/badge/Gmail-D14836?style=for-the-badge&logo=gmail&logoColor=white)](mailto:jaiswalvishesh1214@gmail.com)

---

## 📄 License

This project is licensed under the **MIT License** — feel free to use, modify, and distribute.

---

<p align="center">⭐ Star this repo if you found it helpful!</p>
<p align="center">Built with ❤️ using pure HTML, CSS & JavaScript</p>