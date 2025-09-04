const phraseCategories = {
    adjectives: [
        { ko: "가볍다", en: "to be light", rom: "ga-byeop-da" },
        { ko: "감사하다", en: "to be thankful", rom: "gam-sa-ha-da" },
        { ko: "계시다", en: "to be (honorific)", rom: "gye-si-da" },
        { ko: "고맙다", en: "to be thankful", rom: "go-map-da" },
        { ko: "공기가 맑다", en: "the air is clear", rom: "gong-gi-ga mak-da" },
        { ko: "괜찮다", en: "to be okay", rom: "gwaen-chanh-da" },
        { ko: "기분이 좋다", en: "to feel good", rom: "gi-bun-i joh-da" },
        { ko: "길다", en: "to be long", rom: "gil-da" },
        { ko: "깊다", en: "to be deep", rom: "gip-da" },
        { ko: "깨끗하다", en: "to be clean", rom: "kkae-kkeut-ha-da" },
        { ko: "나쁘다", en: "to be bad", rom: "na-ppeu-da" },
        { ko: "적다", en: "to be few/little", rom: "jeok-da" },
        { ko: "낮다", en: "to be low", rom: "naj-da" },
        { ko: "넓다", en: "to be wide", rom: "neolp-da" },
        { ko: "높다", en: "to be high", rom: "nop-da" },
        { ko: "다르다", en: "to be different", rom: "da-reu-da" },
        { ko: "더럽다", en: "to be dirty", rom: "deo-reop-da" },
        { ko: "덥다", en: "to be hot (weather)", rom: "deop-da" },
        { ko: "따뜻하다", en: "to be warm", rom: "tta-tteut-ha-da" },
        { ko: "많다", en: "to be many/much", rom: "manh-da" },
        { ko: "맑다", en: "to be clear", rom: "mak-da" },
        { ko: "맛없다", en: "to be tasteless", rom: "mas-eop-da" },
        { ko: "맛있다", en: "to be delicious", rom: "mas-iss-da" },
        { ko: "멋있다", en: "to be cool/stylish", rom: "meos-iss-da" },
        { ko: "무섭다", en: "to be scary", rom: "mu-seop-da" },
        { ko: "미안하다", en: "to be sorry", rom: "mi-an-ha-da" },
        { ko: "반갑다", en: "to be glad to see", rom: "ban-gap-da" },
        { ko: "밝다", en: "to be bright", rom: "bak-da" },
        { ko: "배가 고프다", en: "to be hungry", rom: "bae-ga go-peu-da" },
        { ko: "배가 부르다", en: "to be full", rom: "bae-ga bu-reu-da" },
        { ko: "배고프다", en: "to be hungry", rom: "bae-go-peu-da" },
        { ko: "복잡하다", en: "to be complicated", rom: "bok-jap-ha-da" },
        { ko: "부지런하다", en: "to be diligent", rom: "bu-ji-reon-ha-da" },
        { ko: "불편하다", en: "to be uncomfortable", rom: "bul-pyeon-ha-da" },
        { ko: "비슷하다", en: "to be similar", rom: "bi-seut-ha-da" },
        { ko: "비싸다", en: "to be expensive", rom: "bi-ssa-da" },
        { ko: "새롭다", en: "to be new", rom: "sae-rop-da" },
        { ko: "쉽다", en: "to be easy", rom: "swip-da" },
        { ko: "슬프다", en: "to be sad", rom: "seul-peu-da" },
        { ko: "싫다", en: "to dislike", rom: "silh-da" },
        { ko: "싸다", en: "to be cheap", rom: "ssa-da" },
        { ko: "아름답다", en: "to be beautiful", rom: "a-reum-dap-da" },
        { ko: "아프다", en: "to be sick/hurt", rom: "a-peu-da" },
        { ko: "어둡다", en: "to be dark", rom: "eo-dup-da" },
        { ko: "어리다", en: "to be young", rom: "eo-ri-da" },
        { ko: "없다", en: "to not exist/have", rom: "eop-da" },
        { ko: "예쁘다", en: "to be pretty", rom: "ye-ppeu-da" },
        { ko: "위험하다", en: "to be dangerous", rom: "wi-heom-ha-da" },
        { ko: "유명하다", en: "to be famous", rom: "yu-myeong-ha-da" },
        { ko: "이상하다", en: "to be strange", rom: "i-sang-ha-da" },
        { ko: "있다", en: "to exist/have", rom: "iss-da" },
        { ko: "작다", en: "to be small", rom: "jak-da" },
        { ko: "재미있다", en: "to be fun/interesting", rom: "jae-mi-iss-da" },
        { ko: "적다", en: "to be few", rom: "jeok-da" },
        { ko: "조용하다", en: "to be quiet", rom: "jo-yong-ha-da" },
        { ko: "좁다", en: "to be narrow", rom: "jop-da" },
        { ko: "좋다", en: "to be good/like", rom: "joh-da" },
        { ko: "죄송하다", en: "to be sorry (formal)", rom: "joe-song-ha-da" },
        { ko: "중요하다", en: "to be important", rom: "jung-yo-ha-da" },
        { ko: "즐겁다", en: "to be joyful", rom: "jeul-geop-da" },
        { ko: "짧다", en: "to be short", rom: "jjalb-da" },
        { ko: "춥다", en: "to be cold (weather)", rom: "chup-da" },
        { ko: "친절하다", en: "to be kind", rom: "chin-jeol-ha-da" },
        { ko: "크다", en: "to be big", rom: "keu-da" },
        { ko: "키가 크다", en: "to be tall", rom: "ki-ga keu-da" },
        { ko: "편리하다", en: "to be convenient", rom: "pyeon-ri-ha-da" },
        { ko: "편안하다", en: "to be comfortable/relaxed", rom: "pyeon-an-ha-da" },
        { ko: "편하다", en: "to be comfortable", rom: "pyeon-ha-da" },
        { ko: "피곤하다", en: "to be tired", rom: "pi-gon-ha-da" },
        { ko: "필요하다", en: "to be necessary", rom: "pil-yo-ha-da" },
        { ko: "한가하다", en: "to be free/have free time", rom: "han-ga-ha-da" },
        { ko: "힘들다", en: "to be difficult/hard", rom: "him-deul-da" }
    ]
};

let phrases = [];
let shuffledPhrases = [];
let currentPhrase = {};
let buffer = [];

let isSynthReady = false;
let synth = window.speechSynthesis;
let voices = [];
let koreanVoice = null;
let lastUserInteraction = 0;

let recognition = null;
let isRecognizing = false;

// ===== Initialization & Setup =====
function initSpeechSynthesis() {
    if (!synth) {
        console.error("Speech Synthesis API not supported on this browser.");
        return;
    }
    synth.onvoiceschanged = () => {
        voices = synth.getVoices();
        koreanVoice = getKoreanVoice();
        isSynthReady = !!koreanVoice;
        if (!isSynthReady) {
            console.warn("Korean voice not found. Speech functionality may not work.");
        } else {
            console.log("Speech synthesis engine ready.");
        }
    };
    voices = synth.getVoices();
    if (voices.length > 0) {
        synth.onvoiceschanged();
    }
}

function getKoreanVoice() {
    const preferredVoices = ["Google 한국의", "Samsung Korean"];
    for (const name of preferredVoices) {
        const voice = voices.find(v => v.name.includes(name) && v.lang.startsWith("ko"));
        if (voice) return voice;
    }
    const fallbackVoice = voices.find(v => v.lang.startsWith("ko"));
    return fallbackVoice || null;
}

function safeSpeak(text) {
    if (!isSynthReady) {
        console.warn("Speech synthesis engine not ready. Skipping playback.");
        return;
    }
    const now = new Date().getTime();
    if (now - lastUserInteraction > 5000) {
        console.warn("User interaction timed out. Audio might be blocked.");
        return;
    }
    try {
        synth.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = "ko-KR";
        if (koreanVoice) u.voice = koreanVoice;
        u.rate = 0.7;
        u.pitch = 1.0;
        u.onend = () => console.log("Speech finished:", text);
        u.onerror = (e) => console.error(`Speech synthesis error:`, e);
        synth.speak(u);
    } catch(e) {
        console.error("Unexpected speech synthesis failure:", e);
    }
}

function initSpeechRecognition() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
        console.warn("Speech Recognition API not supported. Voice input disabled.");
        document.querySelector('button[onclick="startRecognition()"]').style.display = 'none';
        return;
    }

    recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.lang = 'ko-KR';
    recognition.interimResults = false;

    recognition.onstart = () => {
        isRecognizing = true;
        document.getElementById('message').innerText = "🎤 Speaking...";
        document.getElementById('message').style.color = 'blue';
    };

    recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript.trim();
        console.log('Recognized:', transcript);
        document.getElementById('input').value = transcript;
        checkAnswer(transcript);
    };

    recognition.onerror = (event) => {
        console.error("Speech recognition error:", event.error);
        document.getElementById('message').innerText = `❌ Recognition failed: ${event.error}`;
        document.getElementById('message').style.color = 'red';
        isRecognizing = false;
    };

    recognition.onend = () => {
        isRecognizing = false;
        if (document.getElementById('message').innerText.includes("Speaking")) {
            document.getElementById('message').innerText = "Recognition ended. Try again.";
        }
    };
}

function startRecognition() {
    lastUserInteraction = new Date().getTime();
    if (isRecognizing) {
        recognition.stop();
        return;
    }
    if (recognition) {
        recognition.start();
    }
}

// ===== Game Logic =====
function startGame(category) {
    phrases = [...phraseCategories[category]];
    shufflePhrases();
    document.getElementById("word").innerText = "Game started!";
    setTimeout(nextWord, 500);
}

function shufflePhrases() {
    shuffledPhrases = [...phrases].sort(() => Math.random() - 0.5);
    updateCounter();
}

function updateCounter(){
    document.getElementById("counter").textContent = `Phrases remaining: ${shuffledPhrases.length}`;
}

function nextWord() {
    lastUserInteraction = new Date().getTime();
    if (!shuffledPhrases.length) {
        document.getElementById("word").innerText = "Category complete! Shuffling...";
        shufflePhrases();
        if (!shuffledPhrases.length) {
            document.getElementById("word").innerText = "No phrases available in this category.";
            document.getElementById("translation").innerText = "";
            document.getElementById("romanization").innerText = "";
            return;
        }
    }

    currentPhrase = shuffledPhrases.pop();
    document.getElementById("word").innerText = currentPhrase.ko;
    document.getElementById("translation").innerText = `(${currentPhrase.en})`;
    document.getElementById("romanization").innerText = currentPhrase.rom || "";
    document.getElementById("input").value = "";
    document.getElementById("message").innerText = "";
    document.getElementById("message").style.color = "";
    buffer = [];
    updateCounter();
    setTimeout(() => safeSpeak(currentPhrase.ko), 120);
}

function checkAnswer(userAnswer) {
    lastUserInteraction = new Date().getTime();
    if (!userAnswer) {
        userAnswer = document.getElementById("input").value.trim();
    }

    const messageEl = document.getElementById("message");
    if (!currentPhrase.ko || !userAnswer) return;

    const cleanString = (str) => {
        return str.replace(/[^\uAC00-\uD7AF\u3131-\u318E\s]/g, '');
    };

    const cleanedUserAnswer = cleanString(userAnswer);
    const cleanedCorrectAnswer = cleanString(currentPhrase.ko);

    if (cleanedUserAnswer === cleanedCorrectAnswer) {
        messageEl.innerText = "✅ Correct!";
        messageEl.style.color = "green";
        safeSpeak(currentPhrase.ko);
        setTimeout(nextWord, 1400);
    } else {
        messageEl.innerText = `❌ Wrong! The correct answer is: ${currentPhrase.ko}`;
        messageEl.style.color = "red";
        safeSpeak("Try again.");
    }
}

function press(key) {
    lastUserInteraction = new Date().getTime();
    buffer.push(key);
    updateInput();
}

function backspace(){
    lastUserInteraction = new Date().getTime();
    buffer.pop();
    updateInput();
}
function space(){
    lastUserInteraction = new Date().getTime();
    buffer.push(" ");
    updateInput();
}
function enter(){
    lastUserInteraction = new Date().getTime();
    checkAnswer();
}
function updateInput(){
    document.getElementById("input").value = Hangul.assemble(buffer);
}
function speakWord(){
    lastUserInteraction = new Date().getTime();
    if (currentPhrase.ko) safeSpeak(currentPhrase.ko);
}

// ===== Keyboard Rendering =====
function renderKeyboard(){
    const consonants = { "ㄱ":"g", "ㄲ":"kk", "ㄴ":"n", "ㄷ":"d", "ㄸ":"tt", "ㄹ":"r/l", "ㅁ":"m", "ㅂ":"b", "ㅃ":"pp", "ㅅ":"s", "ㅆ":"ss", "ㅇ":"ng", "ㅈ":"j", "ㅉ":"jj", "ㅊ":"ch", "ㅋ":"k", "ㅌ":"t", "ㅍ":"p", "ㅎ":"h" };
    const vowels = { "ㅏ":"a", "ㅐ":"ae", "ㅑ":"ya", "ㅒ":"yae", "ㅓ":"eo", "ㅔ":"e", "ㅕ":"yeo", "ㅖ":"ye", "ㅗ":"o", "ㅛ":"yo", "ㅜ":"u", "ㅠ":"yu", "ㅡ":"eu", "ㅣ":"i" };

    const cDiv = document.getElementById("consonants");
    const vDiv = document.getElementById("vowels");

    for (const [ko, rom] of Object.entries(consonants)) {
        const btn = document.createElement("button");
        btn.innerHTML = `<span>${ko}</span><span class="roman">${rom}</span>`;
        btn.onclick = () => press(ko);
        cDiv.appendChild(btn);
    }
    for (const [ko, rom] of Object.entries(vowels)) {
        const btn = document.createElement("button");
        btn.innerHTML = `<span>${ko}</span><span class="roman">${rom}</span>`;
        btn.onclick = () => press(ko);
        vDiv.appendChild(btn);
    }
}

// ===== Initialization =====
window.addEventListener("load", () => {
    initSpeechSynthesis();
    initSpeechRecognition();
    renderKeyboard();
    updateCounter();
});