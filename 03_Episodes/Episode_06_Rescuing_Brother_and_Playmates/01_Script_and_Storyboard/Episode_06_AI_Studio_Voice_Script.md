# Episode 6: Google AI Studio Manual Voice Generation Master Guide (45 Clips)
## পর্ব ৬: জ্যেষ্ঠ ভ্রাতাকে উদ্ধার ও খেলার সাথী (Chapters 10, 11 & 12 — Complete `book.xlsx` Serial)

- **URL:** [https://aistudio.google.com/generate-speech](https://aistudio.google.com/generate-speech)
- **Primary Model:** `gemini-3.8-flash-tts` *(or `gemini-3.8-flash-lite-tts` if daily flash quota is reached)*
- **Source Fidelity:** 100% strict chronological serial of `book.xlsx` Rows 16, 17 & 18 (Chapters দশ, এগার, বার — including the Dheki-Ghar `"হায় রে, এখানেও পূজো!"` scene and exact book psychology).
- **Target Save Directory:** `C:\Dipankar\Balak_Thakur_AI_Studio\03_Episodes\Episode_06_Rescuing_Brother_and_Playmates\02_Audio\Voice_WAVs_Full_Rewrite\`
- **Target Audio Standard:** 48 kHz mono 16-bit PCM WAV (`-16 LUFS / -1.5 dBTP` via `scripts/normalize_audio.py`)

---

## 🎭 Character & AI Studio Voice Quick Reference

| Character | Role / Age | AI Studio Voice Name | Voice Characteristics |
|---|---|---|---|
| **Narrator (কথক)** | Series Storyteller (40s) | **`Enzo`** | Low pitch, crisp, warm storyteller; delivers concise book context & inner basis |
| **Balak Thakur (বীরু)** | Child Protagonist (age 6) | **`Sola`** | High pitch, gentle, detached, innocent, fearless calm truth in voice |
| **Surendra (বাবা সুরেনবাবু)** | Father (early 30s) | **`Achird`** | Warm baritone father; patience snaps at elder son, baffled at Biru's mercy |
| **Elder Brother (দাদা)** | Pampered older brother (age 9) | **`Finn`** | Bright, bossy, pampered nine-year-old elder brother (`নয়নের মণি`) |
| **Playmate 2 (সঙ্গী ছেলে)** | Gang playmate (age 10) | **`Arlo`** | Crisp, loud village boy demanding ball money & shifting blame at Dheki-Ghar |
| **Dheki-Ghar Elder Woman (গিন্নি মা)** | Ritual-strict village aunt (40s) | **`Tova`** | Mature, fussy East Bengal maternal voice (`সর সর` purity fuss & scolding) |
| **Culprit Friend (খেলার সাথী)** | Dishonest playmate (10–11) | **`Puck`** | Sly, excitable village boy who steals 10 rupees from his Dada & frames Biru |
| **Friend's Boudi (বৌদি)** | Friend's sister-in-law (early 20s) | **`Lumi`** | Warm, surprised, curious young married Bengali woman |
| **Friend's Dada (পাড়ার দাদা)** | Culprit's elder brother (~22) | **`Koda`** | Spirited young-adult male voice; stern, hot-tempered, then stunned by truth |

---

## 📌 Generation Instructions:
1. Open [Google AI Studio Speech](https://aistudio.google.com/generate-speech) in Chrome.
2. Select Model: **`Gemini 3.8 Flash TTS`** (or **`Flash Lite TTS`**).
3. In **Speaker Settings**, search and select the exact preset voice name (`Enzo`, `Sola`, `Achird`, `Finn`, `Arlo`, `Tova`, `Puck`, `Lumi`, `Koda`).
4. Paste the exact text from **Style Box** into the Style Instructions field.
5. Paste the exact Bengali text from **Speech Box** into the Speech text area.
6. Press **Run** (`Ctrl + Enter`), wait for the audio player to appear, click **Download**, and save into:
   `03_Episodes/Episode_06_Rescuing_Brother_and_Playmates/02_Audio/Voice_WAVs_Full_Rewrite/`

---

## Block 00 — Series Intro Card

### 1. `00_Intro.wav`
- [ ] **Save As:** `00_Intro.wav`
- **Character:** Narrator (কথক)
- **AI Studio Voice:** **`Enzo`**
- **Style Box:**
```text
Cheerful, bright, welcoming Bengali children's show announcer.
```
- **Speech Box:**
```text
ছোটদের বালক ঠাকুরের গল্প। <short pause> পর্ব ছয়: জ্যেষ্ঠ ভ্রাতাকে উদ্ধার ও খেলার সাথী।
```

---

## Scene 01 — অধ্যায় দশ (প্রথম অংশ): দুই ভাই ও খড়মের শব্দ (Two Brothers & The Father's Khadam)

### 2. `01a_Narrator_TwoBrothers.wav`
- [ ] **Save As:** `01a_Narrator_TwoBrothers.wav`
- **Character:** Narrator (কথক)
- **AI Studio Voice:** **`Enzo`**
- **Style Box:**
```text
Warm, thoughtful Bengali storyteller painting a poignant contrast between the two brothers.
```
- **Speech Box:**
```text
বড় ভাই বাবা-মায়ের নয়নের মণি—আদুরে বলে দাপটও বেশি। <short pause> আর তারই পাশে, অনাদরে বনলতার মতো বেড়ে উঠছিল ছোট্ট বীরু।
```

### 3. `01b_Brother_LateFoodScold.wav`
- [ ] **Save As:** `01b_Brother_LateFoodScold.wav`
- **Source:** `[implied]` (not word for word from the book; kept by default, director may cut)
- **Character:** Elder Brother (দাদা)
- **AI Studio Voice:** **`Finn`**
- **Style Box:**
```text
Pampered, irritable nine-year-old elder brother scolding his silent little brother after pathshala.
```
- **Speech Box:**
```text
পাঠশালা থেকে ফিরেছি সেই কখন, এখনও খাবার দেয়নি! <short pause> আর তুই সামনে দাঁড়িয়ে আছিস কেন রে? <short pause> সব দোষ তোর!
```

### 4. `01c_Narrator_SwatAndKhadam.wav`
- [ ] **Save As:** `01c_Narrator_SwatAndKhadam.wav`
- **Character:** Narrator (কথক)
- **AI Studio Voice:** **`Enzo`**
- **Style Box:**
```text
Gentle sympathy on the crying, then brisk dramatic urgency as the father's khadam approaches.
```
- **Speech Box:**
```text
নীরব ছোট ভাইকে বড় ভাই বেশ একচোট মারল— <short pause> বীরু কাঁদতে লাগল। <short pause> কান্না শুনে সেদিন হঠাৎ বাবার ধৈর্য ভেঙে গেল! <short pause> বাবার খড়মের শব্দ শুনেই বড় ভাই দিল চম্পট— <short pause> কিন্তু বীরু ঠিক দেখে ফেলল, দাদা কোথায় লুকিয়েছে!
```

---

## Scene 02 — অধ্যায় দশ (দ্বিতীয় অংশ): পিতার নিগ্রহ থেকে দাদাকে উদ্ধার (Rescuing the Elder Brother)

### 5. `02a_Surendra_WhereIsHe1.wav`
- [ ] **Save As:** `02a_Surendra_WhereIsHe1.wav`
- **Character:** Surendra (বাবা সুরেনবাবু)
- **AI Studio Voice:** **`Achird`**
- **Style Box:**
```text
Stern, out-of-patience father striding in looking everywhere for the elder boy.
```
- **Speech Box:**
```text
বল, ও কোথায়?
```

### 6. `02b_Narrator_BrotherSignal.wav`
- [ ] **Save As:** `02b_Narrator_BrotherSignal.wav`
- **Character:** Narrator (কথক)
- **AI Studio Voice:** **`Enzo`**
- **Style Box:**
```text
Hushed, tense storyteller describing the silent plea and the child's aching back.
```
- **Speech Box:**
```text
বীরু বলবে-বলবে করছে— <short pause> ঠিক তখনই আড়াল থেকে, বড় ভাই ইশারায় অনুরোধ করল, <short pause> বলিস না আমি কোথায়! <short pause> ব্যথায় বীরুর পিঠ তখনও বাঁকা হয়ে আছে।
```

### 7. `02c_Surendra_WhereIsHe2.wav`
- [ ] **Save As:** `02c_Surendra_WhereIsHe2.wav`
- **Character:** Surendra (বাবা সুরেনবাবু)
- **AI Studio Voice:** **`Achird`**
- **Style Box:**
```text
Pressing harder, impatient father asking again.
```
- **Speech Box:**
```text
বল শিগগির, কোন দিকে গেছে?
```

### 8. `02d_Surendra_ScoldAsk.wav`
- [ ] **Save As:** `02d_Surendra_ScoldAsk.wav`
- **Character:** Surendra (বাবা সুরেনবাবু)
- **AI Studio Voice:** **`Achird`**
- **Style Box:**
```text
Sharp fatherly scold demanding an answer.
```
- **Speech Box:**
```text
বলবিনে কোন দিকে গেছে?!
```

### 9. `02e_Balak_Geloto.wav`
- [ ] **Save As:** `02e_Balak_Geloto.wav`
- **Character:** Balak Thakur (বীরু)
- **AI Studio Voice:** **`Sola`**
- **Style Box:**
```text
Very soft, slow, hesitant six-year-old trailing off mid-word.
```
- **Speech Box:**
```text
গেল তো—
```

### 10. `02f_Balak_ForgiveProtect.wav`
- [ ] **Save As:** `02f_Balak_ForgiveProtect.wav`
- **Character:** Balak Thakur (বীরু)
- **AI Studio Voice:** **`Sola`**
- **Style Box:**
```text
Gentle, teary-eyed yet firm and selfless six-year-old protecting his brother.
```
- **Speech Box:**
```text
যাও, আমি বলব না। <short pause> বললে তো তুমি দাদাকে মারবে!
```

### 11. `02g_Surendra_Exasperated.wav`
- [ ] **Save As:** `02g_Surendra_Exasperated.wav`
- **Source:** `[implied]` (not word for word from the book; kept by default, director may cut)
- **Character:** Surendra (বাবা সুরেনবাবু)
- **AI Studio Voice:** **`Achird`**
- **Style Box:**
```text
Baffled, exasperated father scolding the little boy's simplicity before leaving for the kachari.
```
- **Speech Box:**
```text
বোকাটা বলবেও না, আবার মারও খাবে! <short pause> বেশ হয়েছে, আক্কেল হয়েছে— <short pause> তোর বোকার মতো মার খাওয়াই উচিত!
```

### 12. `02h_Balak_ToBrother.wav`
- [ ] **Save As:** `02h_Balak_ToBrother.wav`
- **Character:** Balak Thakur (বীরু)
- **AI Studio Voice:** **`Sola`**
- **Style Box:**
```text
Tearful, innocent six-year-old speaking softly without malice, rubbing his sore back.
```
- **Speech Box:**
```text
দেখলে—বাবা তোমায় মারবে বলে আমি বলিনি। <short pause> উঃ, এভাবে মেরেছ, এখনও পিঠ ব্যথা করছে!
```

### 13. `02i_Narrator_RemorseVanished.wav`
- [ ] **Save As:** `02i_Narrator_RemorseVanished.wav`
- **Character:** Narrator (কথক)
- **AI Studio Voice:** **`Enzo`**
- **Style Box:**
```text
Wry, gentle warmth—soft on the fleeting remorse, then a light smile as the elder boy runs off laughing.
```
- **Speech Box:**
```text
ছোট ভাইয়ের উদারতায়, বড় ভাইয়ের মনটা এক মুহূর্ত নরম হলো ঠিকই— <short pause> কিন্তু পরক্ষণেই সেই শ্মশান-বৈরাগ্য ছুটে গেল! <short pause> সে হাসতে হাসতে চলে গেল।
```

---

## Scene 03 — অধ্যায় এগার: উদাসীন বালক ও ফাটা বলের কারসাজি (Detached Wisdom & The Stitched Ball)

### 14. `03a_Narrator_DetachedBoy.wav`
- [ ] **Save As:** `03a_Narrator_DetachedBoy.wav`
- **Character:** Narrator (কথক)
- **AI Studio Voice:** **`Enzo`**
- **Style Box:**
```text
Calm, reflective storyteller describing the child's complete detachment from worldly games.
```
- **Speech Box:**
```text
বীরু সদাই অন্যমনস্ক—বাস্তবের কোনো কাজই তার কাছে বড় ছিল না। <short pause> খেলতে খেলতে বল-মার্বেল ফেলেই চলে যেত। <short pause> জিতলেও হইচই নেই, হারলেও দুঃখ নেই!
```

### 15. `03b_Narrator_BallAndMarbleTrick.wav`
- [ ] **Save As:** `03b_Narrator_BallAndMarbleTrick.wav`
- **Character:** Narrator (কথক)
- **AI Studio Voice:** **`Enzo`**
- **Style Box:**
```text
Playful, observant storytelling showing how the playmates exploited his detachment.
```
- **Speech Box:**
```text
সাথীরা মনে মনে ভাবত, কী বোকা! <short pause> ফাটা বল তাড়াতাড়ি যে-সেভাবে সেলাই করে, বীরুকে খেলতে দিত। <short pause> সরল মনে দু-চারবার মারতেই—বলটি যেত ফেটে!
```

### 16. `03c_Playmate2_DemandBall.wav`
- [ ] **Save As:** `03c_Playmate2_DemandBall.wav`
- **Character:** Playmate 2 (সঙ্গী ছেলে)
- **AI Studio Voice:** **`Arlo`**
- **Style Box:**
```text
Bossy, demanding village boy ganging up with his friends to claim a new ball.
```
- **Speech Box:**
```text
আমাদের বল কোথায়? বল দাও!
```

### 17. `03d_Narrator_HeUnderstoodAll.wav`
- [ ] **Save As:** `03d_Narrator_HeUnderstoodAll.wav`
- **Character:** Narrator (কথক)
- **AI Studio Voice:** **`Enzo`**
- **Style Box:**
```text
Quietly knowing, revealing the true inner basis—that the child understood everything all along.
```
- **Speech Box:**
```text
ফাটা বল আর ভাঙা মার্বেল গছিয়ে, সাথীরা নতুন জিনিসের দাম আদায় করে নিত। <short pause> ওরা ভাবত বীরু বুঝি কিছুই বোঝে না— <short pause> কিন্তু সে বুঝত সবই! একদিন অতিষ্ঠ হয়ে বলেই ফেলল—
```

### 18. `03e_Balak_SayPlainly.wav`
- [ ] **Save As:** `03e_Balak_SayPlainly.wav`
- **Character:** Balak Thakur (বীরু)
- **AI Studio Voice:** **`Sola`**
- **Style Box:**
```text
Calm, candid, unruffled six-year-old exposing their trick in one simple sentence without anger.
```
- **Speech Box:**
```text
নতুন যদি নিতেই হয়— <short pause> তাহলে এভাবে শয়তানি না করে, বলে নিলেই তো ভালো হয়!
```

---

## Scene 04 — অধ্যায় বার (প্রথম অংশ): ঢেকী ঘর ও 'এখানেও পূজো' (The Dheki-Ghar & "Here Too, Puja!")

### 19. `04a_Narrator_DhekiGharSetup.wav`
- [ ] **Save As:** `04a_Narrator_DhekiGharSetup.wav`
- **Character:** Narrator (কথক)
- **AI Studio Voice:** **`Enzo`**
- **Style Box:**
```text
Lively village storytelling with gentle irony on the strict untouchability rules, then mischievous pace.
```
- **Speech Box:**
```text
একদিন ঢেকী ঘরে স্নান করে, শুচি হয়ে চিঁড়ে কোটা হচ্ছিল। <short pause> অস্নাত কারও ঢোকা বারণ—সারাক্ষণ কেবল 'সর সর, দূর দূর' ভাব! <short pause> ওদিকে কয়েকটা ছেলে আম পাড়তে উঠেছিল, ঢেকী ঘরের চালে— <short pause> তাদের মধ্যে আমাদের উদাসীন বীরুও ছিল।
```

### 20. `04b_DhekiWoman_Outcry.wav`
- [ ] **Save As:** `04b_DhekiWoman_Outcry.wav`
- **Source:** `[implied]` (not word for word from the book; kept by default, director may cut)
- **Character:** Dheki-Ghar Elder Woman (গিন্নি মা)
- **AI Studio Voice:** **`Tova`**
- **Style Box:**
```text
Fussy, ritual-strict Bengali village aunt suddenly shocked and outraged at droplets falling from the roof.
```
- **Speech Box:**
```text
এই সর সর, অস্নাত গায়ে ছুঁস নে! <short pause> অ্যাঁ! চাল থেকে ও কী ছিটে পড়ল গা?! <short pause> কে, কে এমন কাজ করল?!
```

### 21. `04c_Playmate2_BlameBiru.wav`
- [ ] **Save As:** `04c_Playmate2_BlameBiru.wav`
- **Character:** Playmate 2 (সঙ্গী ছেলে)
- **AI Studio Voice:** **`Arlo`**
- **Style Box:**
```text
Frightened, hasty boy quickly pinning all the blame on Biru before running away.
```
- **Speech Box:**
```text
আমরা না, আমরা না—ও করেছে!
```

### 22. `04d_Narrator_LeftAloneScolded.wav`
- [ ] **Save As:** `04d_Narrator_LeftAloneScolded.wav`
- **Character:** Narrator (কথক)
- **AI Studio Voice:** **`Enzo`**
- **Style Box:**
```text
Gentle, empathetic storyteller as all the boys abandon Biru to face the scolding alone.
```
- **Speech Box:**
```text
নিজেদের দোষ বীরুর ঘাড়ে চাপিয়ে, বন্ধুরা সব পালিয়ে গেল। <short pause> বীরু চুপ করে দাঁড়িয়ে সবার বকুনি শুনল। <short pause> তারপর পেছন ফিরে দেখে কেউ নেই—দীর্ঘশ্বাস ফেলে বলল—
```

### 23. `04e_Balak_HereTooPuja.wav`
- [ ] **Save As:** `04e_Balak_HereTooPuja.wav`
- **Character:** Balak Thakur (বীরু)
- **AI Studio Voice:** **`Sola`**
- **Style Box:**
```text
Quiet, wistful sigh of a detached six-year-old seeing ritual fuss everywhere, gentle dry wonder.
```
- **Speech Box:**
```text
হায় রে, এখানেও পূজো!
```

---

## Scene 05 — অধ্যায় বার (দ্বিতীয় অংশ): খেলার মাঠের ভাণ্ডারী ও চুরির দশ টাকা (The Field Treasurer & Ten Rupees)

### 24. `05a_Narrator_TrustedTreasurer.wav`
- [ ] **Save As:** `05a_Narrator_TrustedTreasurer.wav`
- **Character:** Narrator (কথক)
- **AI Studio Voice:** **`Enzo`**
- **Style Box:**
```text
Warm, marvelling storyteller highlighting the paradox of how everyone trusted Biru most.
```
- **Speech Box:**
```text
সবাই যাকে বোকা বলে হাসত—বিশ্বাসও সবাই তাকেই সবচেয়ে বেশি করত! <short pause> খেলার মাঠে টাকা-পয়সা আর জিনিসের, ভাণ্ডারী ছিল সে-ই। <short pause> বিন্দুমাত্র ভুল না করে, সবার সব কিছু ঠিকঠাক বুঝিয়ে দিত।
```

### 25. `05b_Narrator_TenRupeeGiven.wav`
- [ ] **Save As:** `05b_Narrator_TenRupeeGiven.wav`
- **Character:** Narrator (কথক)
- **AI Studio Voice:** **`Enzo`**
- **Style Box:**
```text
Conversational, curious storytelling setting up the ten-rupee note incident.
```
- **Speech Box:**
```text
সেদিন এক খেলার সাথী এসে, তাকে একটা দশ টাকার নোট রাখতে দিল।
```

### 26. `05c_Balak_WhereFrom.wav`
- [ ] **Save As:** `05c_Balak_WhereFrom.wav`
- **Character:** Balak Thakur (বীরু)
- **AI Studio Voice:** **`Sola`**
- **Style Box:**
```text
Simple, innocent six-year-old asking plainly where the money came from.
```
- **Speech Box:**
```text
কোথায় পেলি রে টাকা, কে দিয়েছে?
```

### 27. `05d_Culprit_StolenFromDada.wav`
- [ ] **Save As:** `05d_Culprit_StolenFromDada.wav`
- **Character:** Culprit Friend (খেলার সাথী)
- **AI Studio Voice:** **`Puck`**
- **Style Box:**
```text
Furtive, conspiratorial village boy confessing smugly because he thinks Biru is too simple to tell.
```
- **Speech Box:**
```text
তোকে বলতে তো আর দোষ নেই—কেউ দেয়নি, <short pause> দাদার পকেট থেকে চুরি করে এনেছি!
```

### 28. `05e_Balak_InnerDilemma.wav`
- [ ] **Save As:** `05e_Balak_InnerDilemma.wav`
- **Source:** `[implied]` (not word for word from the book; kept by default, director may cut)
- **Character:** Balak Thakur — Inner Thought (বীরু মনে মনে)
- **AI Studio Voice:** **`Sola`**
- **Style Box:**
```text
Soft whispered inner thought, close to microphone, weighing the dilemma and quietly deciding.
```
- **Speech Box:**
```text
ওর দাদাকে তো আমিও দাদা বলেই ডাকি। <short pause> এদিকে বলতে নিষেধ করেছে, অথচ এনেছে চুরি করে! <short pause> কী মহা ফ্যাসাদে পড়লাম!
```

### 29. `05f_Balak_AskBoudiPromise.wav`
- [ ] **Save As:** `05f_Balak_AskBoudiPromise.wav`
- **Source:** `[implied]` (not word for word from the book; kept by default, director may cut)
- **Character:** Balak Thakur (বীরু)
- **AI Studio Voice:** **`Sola`**
- **Style Box:**
```text
Quiet, earnest six-year-old speaking carefully to the friend's Boudi at their house.
```
- **Speech Box:**
```text
বৌদি, তোমাকে একটা কথা বলব। <short pause> তার আগে তুমি বলো—সব কথা শুনে আমাদের কিছু বলবে না?
```

### 30. `05g_Boudi_WhatWillYouSay.wav`
- [ ] **Save As:** `05g_Boudi_WhatWillYouSay.wav`
- **Character:** Friend's Boudi (বৌদি)
- **AI Studio Voice:** **`Lumi`**
- **Style Box:**
```text
Surprised and very curious young Bengali sister-in-law, warm and gentle.
```
- **Speech Box:**
```text
কী বলব না? <short pause> তুই কী বলবি বল!
```

### 31. `05h_Narrator_ReturnedToBoudi.wav`
- [ ] **Save As:** `05h_Narrator_ReturnedToBoudi.wav`
- **Character:** Narrator (কথক)
- **AI Studio Voice:** **`Enzo`**
- **Style Box:**
```text
Quiet, satisfied storyteller completing the handoff cleanly.
```
- **Speech Box:**
```text
তখন বীরু সব কথা খুলে বলে, <short pause> দশ টাকার নোটটা বৌদিকে ফেরত দিয়ে এল।
```

---

## Scene 06 — অধ্যায় বার (সমাপ্তি): খেলার সাথীকে উপযুক্ত শিক্ষা ও মার্বেল-লজেন্স (The Fitting Lesson & Marble-Lozenges)

### 32. `06a_Culprit_GiveMoney.wav`
- [ ] **Save As:** `06a_Culprit_GiveMoney.wav`
- **Character:** Culprit Friend (খেলার সাথী)
- **AI Studio Voice:** **`Puck`**
- **Style Box:**
```text
Confident boy returning from the village with a group of friends to treat them.
```
- **Speech Box:**
```text
এই, দে তো টাকাটা!
```

### 33. `06b_Balak_StillHere.wav`
- [ ] **Save As:** `06b_Balak_StillHere.wav`
- **Character:** Balak Thakur (বীরু)
- **AI Studio Voice:** **`Sola`**
- **Style Box:**
```text
Seated six-year-old clapping a hand to his head, leaning forward in feigned astonishment.
```
- **Speech Box:**
```text
কী বলছিস, ওটা কি এখনও আছে নাকি?
```

### 34. `06c_Culprit_NoTimeForJokes.wav`
- [ ] **Save As:** `06c_Culprit_NoTimeForJokes.wav`
- **Character:** Culprit Friend (খেলার সাথী)
- **AI Studio Voice:** **`Puck`**
- **Style Box:**
```text
Impatient, nervous boy anxious in front of the friends he promised to treat.
```
- **Speech Box:**
```text
দে তাড়াতাড়ি দে, এখন ইয়ারকি করার সময় নেই!
```

### 35. `06d_Balak_NotInMyHand.wav`
- [ ] **Save As:** `06d_Balak_NotInMyHand.wav`
- **Character:** Balak Thakur (বীরু)
- **AI Studio Voice:** **`Sola`**
- **Style Box:**
```text
Calm, plain-spoken six-year-old, completely unruffled.
```
- **Speech Box:**
```text
বলছি তো, ওটা এখন আমার হাতে নেই।
```

### 36. `06e_Culprit_ThreatDada.wav`
- [ ] **Save As:** `06e_Culprit_ThreatDada.wav`
- **Character:** Culprit Friend (খেলার সাথী)
- **AI Studio Voice:** **`Puck`**
- **Style Box:**
```text
Trapped and furious boy unable to confess in front of his gang, threatening angrily.
```
- **Speech Box:**
```text
দিবিনে তুই, দিবিনে তো ঠিক? <short pause> আমি কিন্তু দাদার কাছে গিয়ে সব বলে দেব!
```

### 37. `06f_Balak_GoTell.wav`
- [ ] **Save As:** `06f_Balak_GoTell.wav`
- **Character:** Balak Thakur (বীরু)
- **AI Studio Voice:** **`Sola`**
- **Style Box:**
```text
Simple, mildly helpless six-year-old speaking calmly.
```
- **Speech Box:**
```text
বেশ বলগে, আমি কী করব? <short pause> আমার কাছে না থাকলে আমি কোত্থেকে দেব?
```

### 38. `06g_Culprit_AccuseBiru.wav`
- [ ] **Save As:** `06g_Culprit_AccuseBiru.wav`
- **Character:** Culprit Friend (খেলার সাথী)
- **AI Studio Voice:** **`Puck`**
- **Style Box:**
```text
Angry, shameless boy framing Biru before his elder brother.
```
- **Speech Box:**
```text
দেখ দাদা, ও তোমার পকেট থেকে দশটা টাকা নিয়ে গেছে!
```

### 39. `06h_Narrator_PocketCheckSummon.wav`
- [ ] **Save As:** `06h_Narrator_PocketCheckSummon.wav`
- **Character:** Narrator (কথক)
- **AI Studio Voice:** **`Enzo`**
- **Style Box:**
```text
Crisp, dramatic storytelling as the elder brother checks his pocket and summons Biru.
```
- **Speech Box:**
```text
দাদা পকেট দেখে বুঝলেন—সত্যিই দশ টাকা কম! <short pause> তৎক্ষণাৎ তিনি বীরুকে ডেকে পাঠালেন।
```

### 40. `06i_FriendsDada_DidYouTakeIt.wav`
- [ ] **Save As:** `06i_FriendsDada_DidYouTakeIt.wav`
- **Character:** Friend's Dada (পাড়ার দাদা)
- **AI Studio Voice:** **`Koda`**
- **Style Box:**
```text
Stern young man questioning the six-year-old boy directly.
```
- **Speech Box:**
```text
তুই আমার টাকা নিয়েছিস?
```

### 41. `06j_Balak_YesITookIt.wav`
- [ ] **Save As:** `06j_Balak_YesITookIt.wav`
- **Character:** Balak Thakur (বীরু)
- **AI Studio Voice:** **`Sola`**
- **Style Box:**
```text
Calm, truthful six-year-old answering plainly—knowing he did take Dada's money from the younger brother's hand.
```
- **Speech Box:**
```text
হ্যাঁ, নিয়েছি।
```

### 42. `06k_FriendsDada_Furious.wav`
- [ ] **Save As:** `06k_FriendsDada_Furious.wav`
- **Character:** Friend's Dada (পাড়ার দাদা)
- **AI Studio Voice:** **`Koda`**
- **Style Box:**
```text
Exploding in rage, choking off his last words in anger.
```
- **Speech Box:**
```text
হ্যাঁ, নিয়েছি?! বানর কোথাকার! <short pause> কোথায় রেখেছিস সে টাকা শিগগির বল—নইলে তোকে...!
```

### 43. `06l_Balak_GaveToBoudi.wav`
- [ ] **Save As:** `06l_Balak_GaveToBoudi.wav`
- **Character:** Balak Thakur (বীরু)
- **AI Studio Voice:** **`Sola`**
- **Style Box:**
```text
Soft, serene, unhurried six-year-old dropping the quiet truth while the boys smirk.
```
- **Speech Box:**
```text
আমি রাখব কেন? <short pause> সে টাকা তো আমি বৌদিকে দিয়ে দিয়েছি।
```

### 44. `06m_FriendsDada_CallBoudi.wav`
- [ ] **Save As:** `06m_FriendsDada_CallBoudi.wav`
- **Character:** Friend's Dada (পাড়ার দাদা)
- **AI Studio Voice:** **`Koda`**
- **Style Box:**
```text
Stunned halt, disbelief in his voice, calling inside for his sister-in-law/wife.
```
- **Speech Box:**
```text
বৌদিকে দিয়েছিস?! <short pause> আচ্ছা, ডাক তো তোর বৌদিকে!
```

### 45. `99_Outro_Sequential.wav`
- [ ] **Save As:** `99_Outro_Sequential.wav`
- **Character:** Narrator (কথক)
- **AI Studio Voice:** **`Enzo`**
- **Style Box:**
```text
Warm, delighted resolution as Boudi reveals the truth and Biru shares marble-lozenges; then lively teaser for Episode 7.
```
- **Speech Box:**
```text
বৌদি এসে সব বলতেই, আসল রহস্য ফাঁস হয়ে গেল! <short pause> অপরাধী পেল উপযুক্ত শাস্তি—আর বীরু পেল দু'আনা পয়সা। <short pause> সাথীরা সব দেখে-শুনে একেবারে 'থ'! <short pause> শেষে বীরু সবাইকে ডেকে, মিষ্টি মার্বেল-লজেন্স খাইয়ে দিল! <short pause> ছোটদের বালক ঠাকুরের গল্প— <short pause> আসছে পরের পর্ব: লববাবুর পাঠশালা! <short pause> শুরু হচ্ছে সিজন দুই—দেখুন পরের পর্বে!
```
