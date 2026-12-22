# Handoff: Mbya Guarani course, 2026-12-22

Read [PLAN.md](PLAN.md) first for sources and decisions. This file says what exists and what is unsure.

## What exists

Thirteen units (`data.js`), a Sounds page (12 cards), a Phrasebook (23 phrases and 4 extra word lists, 43 words), a Glossary (209 words), Flashcards and About. Same app and exercise types as the Nheengatu course. Unit 7 has two readings (a scene from the sheep story in *Arandu Rapyta*; example sentences from the Nhu Porã minidictionary). Units 8 to 13 come from *Arandu Rapyta*: 8 jaguar enchantment (story 7), 9 (two childhood memories, stories 4 and 5), 10 the boy who became a monkey (story 3), 11 the saci and the sieve (story 6), 12 paint and wax of a childhood (story 9, only the adornment and materials), 13 the long walk and the territory (story 1). Every unit has 8 exercises; the readings have 4 or 5 each. Checked by rendering every page in headless Edge (no script errors, all exercises render).

Units: 1 greetings and pronouns, 2 person prefixes, nda-…-i, ma/ta/va'ekue, 3 numbers and colours, 4 family and body, 5 animals and forest, 6 food and garden, 7 home, postpositions, questions.

## Source problems (important)

- **Not Mbya, not used** (user said some downloads were not Mbya): the Kaingang book, the Koronaviru booklet (Guarani and Kaiowá, MS), and the two "Aula gratuita" videos (they teach old Tupi: Itapiranga, Tupanetá). `Biguaçu 2` and `os quatro contos sagrados` are the same file.
- **Minidictionary PDF text is scrambled.** Captions sit next to the lists. Pairs were used only when the printed caption gave the pair, or when the word column and meaning column of a letter had the same length and lined up in order (checked against captions). Letters where the counts did not match were left out.
- **EP 03 / EP 04 transcripts are poor** (Whisper large-v3, Portuguese; Guarani words garbled, long loops of "Música"). Only these points were taken from them and each is backed by a written source: apostrophe, k not c, nh not ñ, r always a tap, plural, ma/va'ekue (past) and ta (future). The unit numbers and greetings come from the books, not the videos. Frames of the videos (slides) were not read. A better pass would read the slides.
- **Whisper setup.** The CUDA DLLs are in the media-tools venv (`...\.venv\Lib\site-packages\nvidia\*\bin`): add them with `os.add_dll_directory` before loading the model, and do not use `vad_filter` (onnxruntime is missing). Scripts were in the session scratchpad and are gone.

## Things to check with a Mbya speaker

- The pronoun **peẽ** (you all) is not printed in any Mbya source used; the pe- verb prefix is (Morro da Palha: "Pejuma pekaru…"). It is flagged in unit 1.
- **ajapo, rejapo, pejapo** are formed by the pattern; ajapota, ndere-japo-i and the workbook sentence support them.
- Translations I made from the words, not from a book, are marked: the three workbook sentences in unit 6 ("Kunha ojapo ma avaxi kui" etc.). The Portuguese of "Mamo tu reo?" in the book reads "what are you doing", while the words say "where are you going"; the course says "where" and notes it.
- **xivi**: jaguar in *Arandu Rapyta*, cat in the minidictionary; shown both ways.
- **huun** (black) and **xiin** (white) are as printed on the minidictionary's colours page; xiin also means "I" there, so the printed form may be wrong.
- The J sound is described only as "varies"; the Y vowel description is my own, not from a source (both marked).
- Mbya spelling is not standardised; each item keeps its source's spelling (see Sounds, "Other spellings"). `variant()` in `app.js` is now the identity function, so nothing is auto-converted.

## Decisions kept from the Nheengatu course

No Christian content (the *Livro Guarani* passage about Tupã Ra'y as Jesus is not used); the people's own cosmology only as word meaning, no ritual detail. Work stays local: no artifacts unless the user asks. Rights: check with the authors and the UFSC, IFSC and UFF teams before making the course public; the minidictionary is CC BY-NC-SA 3.0, the other books carry their own terms. Source videos are linked by YouTube id (EP 03 `d40ndUXd2QU`, EP 04 `mR4ikVFG_2o`, EP 06 `rpz-kreX1-E`), not copied.

## Open items

- Audio: none. The only TTS found (MMS) is Paraguayan Guarani. Native recordings with consent would be the right source.
- Story 8 (a girl's first menstruation, spirit possession and treatment in the prayer house) is deliberately not a unit: it is ritual and health detail that the sources tell for the school, not for outsiders. Story 9's protective plants and wax uses are left out for the same reason (unit 12 tips). The myths in *Nhembiapo Ipara'a Regua* are Portuguese only. Check with a Mbya speaker: raka'e/ra'e as “it is said” (units 8, 9), nainhe'ẽ rendui (unit 10), ro- as “I to you” in roipytyvõ and ipy petei'i va'e (unit 11), -ty “planting of” (unit 10); the unit 8, 11, 12 and 13 readings leave out parts of the stories.
- Read EP 03 / EP 04 slides to check the number and greeting words against the teachers.
- The Phrasebook's `GUIDE_PHRASES` is empty on purpose (the app skips it).
