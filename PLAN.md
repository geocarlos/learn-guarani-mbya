# Mbya Guarani first steps — course plan

A beginner (A1) self-study course in Mbya Guarani (Guarani Mbya, the variety of the Atlantic-coast Mbya in Brazil), built from `../reference-material`. It follows the structure of the Nheengatu course in `C:\Users\geocarlos\workspace\nheengatu\course`: a static site (`index.html`, `style.css`, `data.js`, `app.js`, `audio.js`, `config.js`), plus `PLAN.md`, `HANDOFF.md`, `README.md`. Open `index.html` in a browser.

## What carries over from the Nheengatu course

- Same app: units (dialogue → word list → grammar → readings → exercises), Sounds page, Phrasebook, Glossary, Flashcards (Leitner), About. Same exercise types: `mc`, `type` (accent-tolerant), `build`. Scores saved in the browser.
- Same `data.js` shape (`SOUNDS`, `UNITS`, `PHRASES`, `GUIDE_WORDS`, `SOURCES`), so `app.js` changes stay small: branding, the "also spelled" variant rule, the source labels and the hero scene.
- Same conventions: content stays local (no artifacts unless asked); sources are credited on the About page; no source video or recording is clipped or published.

## Sources and how each is used

| Source | Role |
|---|---|
| Minidicionário Ilustrado Mbya Guarani, Aldeia Nhu Porã, Torres/RS (IFSC/UFSC, 2022, CC BY-NC-SA) | **Backbone for vocabulary.** Alphabet, ~400 words by letter, body parts, numbers 1–10, colours, one example sentence per letter. The PDF text is scrambled (picture captions run into the lists), so only word/meaning pairs that line up are used. |
| Aula gratuita de linguagem Guarani Mbya, aulas 1–2; EP 03 Alfabeto e Gramática; EP 04 Vocabulário e Matemática (videos) | **Backbone for sounds, grammar and counting.** Transcribed with Whisper (machine transcripts in Portuguese; Guarani words often misheard, so each word is checked against the written sources before use). |
| *Arandu Rapyta* (UFF/UERJ, Tekoa Ka'aguy Hovy Porã, 2025) | **Readings.** Stories printed in Guarani with a Portuguese version beside each paragraph. First choice: "Ovexa'i oirurã oekava'e" (the sheep looking for friends), short and made of everyday words. |
| *Mbya Ma'e Tỹ Regua*, *Nhembiapo Ipara'a Regua*, *Os Quatro Cantos Sagrados* (Biguaçu 1 and 2 are the same file), cartilhas Marangatu / Morro da Palha / Morro Alto / Materiais Avulsos, *História Ilustrada*, *Koronavirus* | Cross-check of words and spellings, extra readings and phrase material where Guarani and Portuguese sit side by side. Used only for lines whose meaning is clear from the Portuguese. |
| *Tape Mbaraete Anhetengua / Fortalecendo o caminho verdadeiro* (UFSC, 2018) | Mostly Portuguese. Used for the greeting section (*xarura*: aguyjevéte, javyju, nhandekaruju, nhandepytuunju), seasons (ara yma, ara pyau) and a few words. |
| *Livro Kaingang*, *Koronaviru* (Guarani/Kaiowá, MS), "Aula gratuita" aulas 1–2 (teach old Tupi) | **Not used.** Not Mbya. The user said some downloads were not Mbya and to ignore them. Words found only in these (e.g. the pronoun *peẽ*) are flagged, not asserted. |
| Videos EP 01, 02, 05–10, music and choir | Linked or described only; not transcribed (music and interviews, little teachable text). |

## Decisions (draft; tell me what to change)

- **Spelling.** The Mbya books do not agree (ĩ/ỹ/y, ' for the glottal stop, ñ vs nh, g vs gu, `ẽ` vs `ē`). The course follows the Nhu Porã minidictionary and Arandu Rapyta (nh, ', y, ĩ, ỹ, ũ); other spellings are shown as "also …". No invented standard.
- **No Christian content.** Passages that name Tupã Ra'y as Jesus Christ are left out. The people's own cosmology (Nhanderu, Nhamandu, the sun, Ara Yma / Ara Pyau seasons) may appear as culture and word meaning. Details of rituals in the opy (casa de reza) stay at the level the books themselves publish for schools; nothing esoteric.
- **Respect.** The Mbya teachers' own texts are quoted as printed, credited to their authors, with the licence stated. Before making the course public, check rights with the authors and the UFSC / IFSC / UFF teams. The course is for the user's own use for now.
- **Pronunciation notes** come from the videos and the books. Where the sources disagree, say so; do not guess.
- **Audio.** No audio in the first version. The only TTS available (MMS) is Paraguayan Guarani, not Mbya, and the Nheengatu rounds showed ear-testing is needed. `audio.js` is kept as an empty manifest so audio can be added later; recorded Mbya speakers would be the right source.

## Sequence (draft)

| Unit | Title | Source | Goal | Grammar |
|---|---|---|---|---|
| 0 | Sounds and alphabet | Minidicionário, EP 03 | Read words aloud | letters (mb, nd, ng, nh, x, j, v, y), nasal vowels, glottal stop ', stress |
| 1 | Aguyjevéte! | Tape Mbaraete (xarura), videos | Greet, thank, say who you are | xee / nde / ha'e; aguyjevete; kuery plural |
| 2 | Xerera… | Aula 1–2 | Names, who and what | person prefixes; ha'e |
| 3 | Numbers and colours | Minidicionário, EP 04 | Count 1–10, name colours | numbers, hovy, pyta, hũ… |
| 4 | Body and family | Minidicionário | Body parts, kin words | possessive xe-, nde-, i- |
| 5 | Animals and the forest | Minidicionário, Arandu Rapyta | Name animals, tell a simple story | kuery, past (-kue, raka'e) |
| 6 | Food and the garden | Minidicionário, Tape Mbaraete | avaxi, mandi'o, jety, kaguyjy | nda…i negation |
| 7 | Home and village | several | oga, tekoa, opy, yvy | postposition py; questions mba'epa? |
| Readings | "Ovexa'i oirurã oekava'e" and others | Arandu Rapyta | Read a story with the Portuguese beside it | — |

Units after 7 depend on what the transcripts and texts support; the list can shrink if a source cannot back a point.

## Work steps

1. Transcribe the four language videos (Whisper large-v3; fix the cuBLAS DLL path or fall back to CPU).
2. Build word, phrase and grammar tables per unit from the transcripts, checked against the written sources.
3. Copy the Nheengatu app into `course/`, rebrand, and write `data.js` for the Mbya content.
4. Check in a browser (headless Edge screenshots), fix, then write `HANDOFF.md` and `README.md`.
5. Leave out anything that cannot be traced to a source; note gaps in `HANDOFF.md`.
