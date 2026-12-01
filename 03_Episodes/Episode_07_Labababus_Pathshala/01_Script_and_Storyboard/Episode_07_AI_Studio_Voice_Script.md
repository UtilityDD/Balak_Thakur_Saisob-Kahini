# Episode 7: Google AI Studio Manual Voice Generation Master Guide (43 Clips)
## পর্ব ৭: লববাবুর পাঠশালা (Season 2 Opening — Chapter 13 Complete `book.xlsx` Serial)

- **URL:** [https://aistudio.google.com/generate-speech](https://aistudio.google.com/generate-speech)
- **Primary Model:** `gemini-3.8-flash-tts` *(or `gemini-3.8-flash-lite-tts` if daily flash quota is reached)*
- **Source Fidelity:** 100% faithful chronological adaptation of `book.xlsx` Row 19 (Chapter তেরো — *লববাবুর পাঠশালা—বালক ঠাকুরের স্বচ্ছ ভাষণ—জন্ম তারিখ*), matching Episodes 4–6 Ghibli standard (`STO-22`, `STO-23`, `TTL-14`).
- **Target Save Directory:** `C:\Dipankar\Balak_Thakur_AI_Studio\03_Episodes\Episode_07_Labababus_Pathshala\02_Audio\Voice_WAVs_Full_Rewrite\`
- **Target Audio Standard:** 48 kHz mono 16-bit PCM WAV (`-16 LUFS / -1.5 dBTP` via `scripts/normalize_audio.py`)

---

## 🎭 Character & AI Studio Voice Quick Reference

| Character | Role / Age | AI Studio Voice Name | Voice Characteristics |
|---|---|---|---|
| **Narrator (কথক)** | Series Storyteller (40s) | **`Enzo`** | Low pitch, crisp, warm storyteller; delivers concise book context |
| **Balak Thakur (বীরু)** | Child Protagonist (age ~7) | **`Sola`** | High pitch, gentle, innocent, completely candid & fearless |
| **Labababu (লববাবু / পোন মশায়)** | Head Pandit (50s) | **`Orus`** | Deep, dignified, booming pathshala disciplinarian yet tender-hearted sadhak |
| **Inspector Babu (ইন্সপেক্টর সাহেব)** | School Inspector (40s–50s) | **`Charon`** | Measured, crisp, educated elder officer; warm amazement at Biru |
| **Student 1 / Jailor Boy (`পড়ুয়া ১`)** | Pathshala student (~9–10) | **`Arlo`** | Crisp, lively boy for math chorus lead, `"জেল রক্ষক তো আর কয়েদী নয়!"` & reports |
| **Student 2 (`পড়ুয়া ২`)** | Motherless / stammering boy | **`Puck`** | Upbeat/nervous village boy for `"ঠাকুমা ছুঁতে পারেন না!"` & inspector stammer |
| **Student 3 (`পড়ুয়া ৩`)** | Cheeky classmate (~9) | **`Finn`** | Youthful boy for `"হাড়টা একটু জুড়াত"` & `"ঈশ্বর হরেকৃষ্ণ ভূমিদাস"` |

---

## 📌 Generation Instructions:
1. Open [Google AI Studio Speech](https://aistudio.google.com/generate-speech) in Chrome.
2. Select Model: **`Gemini 3.8 Flash TTS`** (or **`Flash Lite TTS`**).
3. In **Speaker Settings**, search and select the exact preset voice name (`Enzo`, `Sola`, `Orus`, `Charon`, `Arlo`, `Puck`, `Finn`).
4. Paste the exact text from **Style Box** into the Style Instructions field.
5. Paste the exact Bengali text from **Speech Box** into the Speech text area.
6. Press **Run** (`Ctrl + Enter`), wait for the audio player to appear, click **Download**, and save into:
   `03_Episodes/Episode_07_Labababus_Pathshala/02_Audio/Voice_WAVs_Full_Rewrite/`

---

## Block 00 — Season 2 Intro Card

### 1. `00_Intro.wav`
- [ ] **Save As:** `00_Intro.wav`
- **Character:** Narrator (কথক)
- **AI Studio Voice:** **`Enzo`**
- **Style Box:**
```text
Cheerful, bright, welcoming Bengali children's show announcer launching Season 2.
```
- **Speech Box:**
```text
ছোটদের বালক ঠাকুরের গল্প—সিজন দুই! <short pause> পর্ব সাত: লববাবুর পাঠশালা।
```

---

## Scene 01 — লববাবুর পাঠশালা, কড়া নিয়ম ও কয়েদ-পাহারা (Labababu's Pathshala & Rules)

### 2. `01a_Student1_MathChant.wav`
- [ ] **Save As:** `01a_Student1_MathChant.wav`
- **Character:** Student 1 (পড়ুয়া ১)
- **AI Studio Voice:** **`Arlo`**
- **Style Box:**
```text
Rhythmic, loud sing-song village schoolboy chanting traditional Bengali arithmetic tables.
```
- **Speech Box:**
```text
এক কড়া পোয়া গণ্ডা! <short pause> দুই কড়া আধা গণ্ডা! <short pause> তিন কড়া পৌনে এক গণ্ডা! <short pause> চার কড়া এক গণ্ডা!
```

### 3. `01b_Narrator_LabababuNature.wav`
- [ ] **Save As:** `01b_Narrator_LabababuNature.wav`
- **Character:** Narrator (কথক)
- **AI Studio Voice:** **`Enzo`**
- **Style Box:**
```text
Warm, admiring storyteller explaining Labababu's noble social service, then a playful contrast with his strict schoolroom manner.
```
- **Speech Box:**
```text
উজানচরে লববাবুর পাঠশালা ছিল বেশ প্রসিদ্ধ। <short pause> আর্তের সেবায় আর পরোপকারে, লববাবু ছিলেন দেবতুল্য— <short pause> কারও ঘরে অন্ন না থাকলে চাল-ডাল, বস্ত্রহীনের ঘরে কাপড়। <short pause> অথচ পাঠশালায় তাঁর চেহারা ছিল একদম উল্টো! <short pause> চাটাই থেকে বাঁশের মাচা—সব ছাত্র ভয়ে কাঁপত!
```

### 4. `01c_Student1_JailorJoke.wav`
- [ ] **Save As:** `01c_Student1_JailorJoke.wav`
- **Character:** Student 1 / Jailor Boy (পড়ুয়া ১)
- **AI Studio Voice:** **`Arlo`**
- **Style Box:**
```text
Cheeky, self-important nine-year-old boy guarding his detained friend after school, proud of his title.
```
- **Speech Box:**
```text
আমাকে আবার কয়েদী বলিস কেন? <short pause> জেল-রক্ষক তো আর কয়েদী নয়!
```

### 5. `01d_Labababu_NoHolidayRule.wav`
- [ ] **Save As:** `01d_Labababu_NoHolidayRule.wav`
- **Character:** Labababu (লববাবু)
- **AI Studio Voice:** **`Orus`**
- **Style Box:**
```text
Deep, booming, stern Bengal pandit announcing his strict attendance law.
```
- **Speech Box:**
```text
আমার পাঠশালায়—বাড়িতে অশৌচ না হলে কোনো অনধ্যায় নেই!
```

### 6. `01e_Narrator_BiruFirstDay.wav`
- [ ] **Save As:** `01e_Narrator_BiruFirstDay.wav`
- **Character:** Narrator (কথক)
- **AI Studio Voice:** **`Enzo`**
- **Style Box:**
```text
Observant at first, then soft and deeply tender as young Biru weeps for another boy's pain.
```
- **Speech Box:**
```text
নতুন টিনের চৌচালা পাঠশালায়, সুরেনবাবু বীরুকে ভর্তি করে দিলেন। <short pause> প্রথম দিনই গাছতলায় চাড়া-দেওয়া শাস্তি দেখে, ওর চক্ষু চড়কগাছ! <short pause> আর একটি ছেলের পিঠে কঞ্চি ভাঙা দেখে— <short pause> ব্যথিত বীরুর চোখ বেয়ে, টসটস করে জল গড়িয়ে পড়ল।
```

---

## Scene 02 — 'মা ছুঁতে পারেন না' ও 'ঠাকুমা ছুঁতে পারেন না!' (Cooking for Mother & Grandma Comedy)

### 7. `02a_Labababu_SendBoys.wav`
- [ ] **Save As:** `02a_Labababu_SendBoys.wav`
- **Character:** Labababu (লববাবু)
- **AI Studio Voice:** **`Orus`**
- **Style Box:**
```text
Stern, authoritative headmaster noticing Biru's empty mat and dispatching boys to fetch him.
```
- **Speech Box:**
```text
সুরেনবাবুর ছেলে আজ আসেনি কেন? <short pause> যা, দেখে আয় কী ব্যাপার—বাড়িতে কারও কিছু হয়নি তো! <short pause> আর কিছু না হয়ে থাকলে, সবাই মিলে ওকে ধরে নিয়ে আসবি!
```

### 8. `02b_Student1_AskCooking.wav`
- [ ] **Save As:** `02b_Student1_AskCooking.wav`
- **Character:** Student 1 (পড়ুয়া ১)
- **AI Studio Voice:** **`Arlo`**
- **Style Box:**
```text
Surprised village boy peeking into Biru's kitchen and seeing him busy with cooking pots.
```
- **Speech Box:**
```text
কী হয়েছে রে তোর? <short pause> পাঠশালায় যাসনি কেন?
```

### 9. `02c_Balak_MaChhuteParenNa.wav`
- [ ] **Save As:** `Balak Thakur (বীরু)` (`Sola`)
- **AI Studio Voice:** **`Sola`**
- **Style Box:**
```text
Earnest, matter-of-fact seven-year-old stirring the pot seriously in the kitchen.
```
- **Speech Box:**
```text
ভাই, ভীষণ ব্যাপার! <short pause> রান্নাবান্না করতে হচ্ছে—মা ছুঁতে পারেন না কিনা, তাই।
```

### 10. `02d_Student1_ReportLabababu.wav`
- [ ] **Save As:** `02d_Student1_ReportLabababu.wav`
- **Character:** Student 1 (পড়ুয়া ১)
- **AI Studio Voice:** **`Arlo`**
- **Style Box:**
```text
Respectful, slightly mystified student reporting back to the head pandit.
```
- **Speech Box:**
```text
পোন মশায়, ওদের বাড়িতে ওর মার যেন কী হয়েছে— <short pause> তাই ওকে রান্না করতে দেখে এলাম।
```

### 11. `02e_Labababu_AskReturn.wav`
- [ ] **Save As:** `02e_Labababu_AskReturn.wav`
- **Character:** Labababu (লববাবু)
- **AI Studio Voice:** **`Orus`**
- **Style Box:**
```text
Gruff but curious headmaster questioning Biru when he returns three days later.
```
- **Speech Box:**
```text
কী হয়েছিল রে তোর এতদিন?
```

### 12. `02f_Balak_CookedThreeDays.wav`
- [ ] **Save As:** `02f_Balak_CookedThreeDays.wav`
- **Character:** Balak Thakur (বীরু)
- **AI Studio Voice:** **`Sola`**
- **Style Box:**
```text
Calm, respectful, transparent seven-year-old answering simply.
```
- **Speech Box:**
```text
পোন মশায়, মা ছুঁতে পারেননি—তাই রান্না করতে হয়েছে।
```

### 13. `02g_Narrator_NewTrick.wav`
- [ ] **Save As:** `02g_Narrator_NewTrick.wav`
- **Character:** Narrator (কথক)
- **AI Studio Voice:** **`Enzo`**
- **Style Box:**
```text
Amused, playful storyteller setting up the boys' hilarious copycat excuse.
```
- **Speech Box:**
```text
পড়ুয়ার দল শিখল এক নতুন ফন্দি! <short pause> যেই পাঠশালায় আসে না, সেই 'মা ছুঁতে পারেন না' বলে পার পায়! <short pause> কিন্তু একদিন এক মাতৃহীন ছেলে এসে বলল—
```

### 14. `02h_Student2_Thakuma.wav`
- [ ] **Save As:** `02h_Student2_Thakuma.wav`
- **Character:** Student 2 (মাতৃহীন ছেলে)
- **AI Studio Voice:** **`Puck`**
- **Style Box:**
```text
Nervous, trembling boy blurting out the memorized excuse with the wrong relative.
```
- **Speech Box:**
```text
পোন মশায়, ঠাকুমা ছুঁতে পারেন না!
```

### 15. `02i_Labababu_WhoRepeat.wav`
- [ ] **Save As:** `02i_Labababu_WhoRepeat.wav`
- **Character:** Labababu (লববাবু)
- **AI Studio Voice:** **`Orus`**
- **Style Box:**
```text
Stunned, eyes-wide-open disbelief, leaning forward over his desk.
```
- **Speech Box:**
```text
অ্যাঁ! কী বললি—কে ছুঁতে পারেন না?!
```

### 16. `02j_Student2_ThakumaAgain.wav`
- [ ] **Save As:** `02j_Student2_ThakumaAgain.wav`
- **Character:** Student 2 (মাতৃহীন ছেলে)
- **AI Studio Voice:** **`Puck`**
- **Style Box:**
```text
Small, frightened voice repeating meekly.
```
- **Speech Box:**
```text
পোন মশায়... ঠাকুমা!
```

### 17. `02k_Labababu_Explode.wav`
- [ ] **Save As:** `02k_Labababu_Explode.wav`
- **Character:** Labababu (লববাবু)
- **AI Studio Voice:** **`Orus`**
- **Style Box:**
```text
Exploding in thunderous comic exasperation, calling the boys forward one by one.
```
- **Speech Box:**
```text
আরে তোর ঠাকুমা তো খুনখুনে বুড়ি— <short pause> ওরে, এই বুঝি তোদের 'ছুঁতে পারে না'?! <short pause> হারামজাদারা—আমার সাথে চালাকি! <short pause> আয়, এদিকে আয়!
```

### 18. `02l_Labababu_AskBiruToo.wav`
- [ ] **Save As:** `02l_Labababu_AskBiruToo.wav`
- **Character:** Labababu (লববাবু)
- **AI Studio Voice:** **`Orus`**
- **Style Box:**
```text
Suspicious, squinting down at Biru when his turn comes.
```
- **Speech Box:**
```text
কীরে, তোর মা-ও এরকম ছুঁতে পারতেন না নাকি?
```

### 19. `02m_Balak_InnocentReply.wav`
- [ ] **Save As:** `02m_Balak_InnocentReply.wav`
- **Character:** Balak Thakur (বীরু)
- **AI Studio Voice:** **`Sola`**
- **Style Box:**
```text
Completely pure, puzzled, innocent seven-year-old with zero guile.
```
- **Speech Box:**
```text
পোন মশায়, ছুঁতে পারার আবার এরকম-ওরকম আছে নাকি?
```

---

## Scene 03 — ইন্সপেক্টর সাহেবের আগমন, স্বচ্ছ ভাষণ ও জন্মতারিখ (Inspector's Visit & Birth Date)

### 20. `03a_Narrator_InspectorPanic.wav`
- [ ] **Save As:** `03a_Narrator_InspectorPanic.wav`
- **Character:** Narrator (কথক)
- **AI Studio Voice:** **`Enzo`**
- **Style Box:**
```text
Warm, gently comic storyteller describing Labababu's pre-inspection nerves and sudden gentleness.
```
- **Speech Box:**
```text
লববাবু মুচকি হেসে বীরুকে ছেড়ে দিলেন। <short pause> ক'দিন পর খবর এল—পাঠশালা দেখতে ইন্সপেক্টর সাহেব আসবেন! <short pause> শুনেই লববাবুর রাতের ঘুম উড়ল— <short pause> এক কুড়ি মাছের জায়গায় মাত্র এক গণ্ডা, দুধও পড়ে থাকে বাটিতে! <short pause> এ ক'দিন বেত ছোঁয়া তো দূর—আন্তরিক ভাবে বুদ্ধদেবের কথা শেখাচ্ছেন!
```

### 21. `03b_Student3_WishInspector.wav`
- [ ] **Save As:** `03b_Student3_WishInspector.wav`
- **Character:** Student 3 (পড়ুয়া ৩)
- **AI Studio Voice:** **`Finn`**
- **Style Box:**
```text
Hushed, cheeky whisper behind his slate to the boy sitting next to him.
```
- **Speech Box:**
```text
হ্যাঁ রে, ইন্সপেক্টার সাহেব মাঝে মাঝেই আসে না কেন? <short pause> তাহলে তো হাড়টা একটু জুড়াত!
```

### 22. `03c_Narrator_InspectorArrives.wav`
- [ ] **Save As:** `03c_Narrator_InspectorArrives.wav`
- **Character:** Narrator (কথক)
- **AI Studio Voice:** **`Enzo`**
- **Style Box:**
```text
Bright, expectant storytelling as the decorated school welcomes the Inspector.
```
- **Speech Box:**
```text
দেবদারু পাতায় সাজানো পাঠশালায়, ইন্সপেক্টর বাবু এলেন। <short pause> লববাবু তখন সদ্য শেখানো, বুদ্ধদেবের পাঠ পড়াচ্ছেন। <short pause> ইন্সপেক্টর বাবু হঠাৎ বীরুকে জিজ্ঞেস করলেন—
```

### 23. `03d_Inspector_BuddhaQ.wav`
- [ ] **Save As:** `03d_Inspector_BuddhaQ.wav`
- **Character:** Inspector Babu (ইন্সপেক্টর সাহেব)
- **AI Studio Voice:** **`Charon`**
- **Style Box:**
```text
Polite, crisp, educated gentleman smiling slightly while testing a young village boy.
```
- **Speech Box:**
```text
আচ্ছা খোকা, বুদ্ধদেব তো খৃষ্টের জন্মের, সাড়ে পাঁচশত বছর পূর্বে— <short pause> তুমি জন্মেছ কোন বছর?
```

### 24. `03e_Balak_MeSir.wav`
- [ ] **Save As:** `03e_Balak_MeSir.wav`
- **Character:** Balak Thakur (বীরু)
- **AI Studio Voice:** **`Sola`**
- **Style Box:**
```text
Calm, polite seven-year-old pointing softly at himself to confirm.
```
- **Speech Box:**
```text
আমি? আমি স্যার?
```

### 25. `03f_Inspector_AskName.wav`
- [ ] **Save As:** `03f_Inspector_AskName.wav`
- **Character:** Inspector Babu (ইন্সপেক্টর সাহেব)
- **AI Studio Voice:** **`Charon`**
- **Style Box:**
```text
Warm, encouraging elder gentleman nodding gently.
```
- **Speech Box:**
```text
হ্যাঁ খোকা—তোমার নাম কী?
```

### 26. `03g_Balak_MyName.wav`
- [ ] **Save As:** `03g_Balak_MyName.wav`
- **Character:** Balak Thakur (বীরু)
- **AI Studio Voice:** **`Sola`**
- **Style Box:**
```text
Clear, poised, respectful seven-year-old enunciating his full name cleanly.
```
- **Speech Box:**
```text
শ্রীবীরেন্দ্রচন্দ্র চক্রবর্তী।
```

### 27. `03h_Inspector_AskFather.wav`
- [ ] **Save As:** `03h_Inspector_AskFather.wav`
- **Character:** Inspector Babu (ইন্সপেক্টর সাহেব)
- **AI Studio Voice:** **`Charon`**
- **Style Box:**
```text
Interested, brisk gentleman asking the next question.
```
- **Speech Box:**
```text
তোমার বাবার নাম কী?
```

### 28. `03i_Balak_FatherName.wav`
- [ ] **Save As:** `03i_Balak_FatherName.wav`
- **Character:** Balak Thakur (বীরু)
- **AI Studio Voice:** **`Sola`**
- **Style Box:**
```text
Clear, steady, respectful seven-year-old boy.
```
- **Speech Box:**
```text
শ্রী সুরেন্দ্রচন্দ্র চক্রবর্তী।
```

### 29. `03j_Inspector_AskBirthDate.wav`
- [ ] **Save As:** `03j_Inspector_AskBirthDate.wav`
- **Character:** Inspector Babu (ইন্সপেক্টর সাহেব)
- **AI Studio Voice:** **`Charon`**
- **Style Box:**
```text
Curiously testing the boy's memory with a gentle smile.
```
- **Speech Box:**
```text
কোন সালে, কোন তারিখে তোমার জন্ম হয়েছিল—বলতে পার?
```

### 30. `03k_Balak_ExactBirthDate.wav`
- [ ] **Save As:** `03k_Balak_ExactBirthDate.wav`
- **Character:** Balak Thakur (বীরু)
- **AI Studio Voice:** **`Sola`**
- **Style Box:**
```text
Serene, crystal-clear, unhesitating seven-year-old reciting the exact Bengali date with quiet grace.
```
- **Speech Box:**
```text
হ্যাঁ স্যার! <short pause> বাংলা ১৩২৭ সালের ২৩শে কার্তিক— <short pause> মঙ্গলবার কালীপুজোর দিন আমার জন্ম হয়েছে।
```

### 31. `03l_Inspector_AskGrandfather.wav`
- [ ] **Save As:** `03l_Inspector_AskGrandfather.wav`
- **Character:** Inspector Babu (ইন্সপেক্টর সাহেব)
- **AI Studio Voice:** **`Charon`**
- **Style Box:**
```text
Impressed and pleased, turning to test the next student beside Biru.
```
- **Speech Box:**
```text
বেশ বেশ, তুমি বসো! <short pause> আচ্ছা, তুমি বলো তো—তোমার পিতামহের নাম কী?
```

### 32. `03m_Student2_Stammer.wav`
- [ ] **Save As:** `03m_Student2_Stammer.wav`
- **Character:** Student 2 (পড়ুয়া ২)
- **AI Studio Voice:** **`Puck`**
- **Style Box:**
```text
Sweating, tongue-tied nervous schoolboy stammering blankly on stage.
```
- **Speech Box:**
```text
পিতামহ স্যার... পিতামহ স্যার... পিতামহ...
```

### 33. `03n_Inspector_AskMaternal.wav`
- [ ] **Save As:** `03n_Inspector_AskMaternal.wav`
- **Character:** Inspector Babu (ইন্সপেক্টর সাহেব)
- **AI Studio Voice:** **`Charon`**
- **Style Box:**
```text
Gently amused, letting the stammering boy sit down and asking a third boy.
```
- **Speech Box:**
```text
আচ্ছা বুঝেছি, তুমি বসো। <short pause> তুমি তোমার মাতামহের নাম বলো তো?
```

### 34. `03o_Student3_Bhumidash.wav`
- [ ] **Save As:** `03o_Student3_Bhumidash.wav`
- **Character:** Student 3 (পড়ুয়া ৩)
- **AI Studio Voice:** **`Finn`**
- **Style Box:**
```text
Loud, stiffly memorized schoolboy recitation blurted out in one proud breath.
```
- **Speech Box:**
```text
ঈশ্বর হরেকৃষ্ণ ভূমিদাস!
```

### 35. `03p_Inspector_PraiseBiru.wav`
- [ ] **Save As:** `03p_Inspector_PraiseBiru.wav`
- **Character:** Inspector Babu (ইন্সপেক্টর সাহেব)
- **AI Studio Voice:** **`Charon`**
- **Style Box:**
```text
Warm, deeply impressed parting prophecy spoken earnestly to Labababu.
```
- **Speech Box:**
```text
বেশ বেশ! <short pause> ঐ ছোট ছেলেটি, যার বীরেন নাম—ওকে আমার ভালো লেগেছে। <short pause> ওর ভেতর আমি এক প্রতিভার স্ফূরণ দেখতে পাচ্ছি! <short pause> দেখবেন, ভবিষ্যতে ও দেশে নাম রেখে যাবে।
```

---

## Block 99 — Closing & Episode 8 Teaser

### 36. `99_Outro_Sequential.wav`
- [ ] **Save As:** `99_Outro_Sequential.wav`
- **Character:** Narrator (কথক)
- **AI Studio Voice:** **`Enzo`**
- **Style Box:**
```text
Warm, affectionate closing as Labababu praises Biru; then gentle wonder for Episode 8 teaser.
```
- **Speech Box:**
```text
ইন্সপেক্টর বাবু চলে যেতেই, লববাবু খুশি হয়ে বীরুকে আদর করলেন। <short pause> সরল সত্য আর সহজ প্রাণের, প্রকাশই তো আসল প্রতিভা! <short pause> ছোটদের বালক ঠাকুরের গল্প— <short pause> আসছে পরের পর্ব: আনন্দ মাস্টার ও মাতৃপ্রীতি! <short pause> গভীর তন্ময়তায় ডুবে থাকা বালক— <short pause> কীভাবে দূর থেকেই মায়ের মন বুঝে নিতেন? <short pause> দেখুন পরের পর্বে!
```

