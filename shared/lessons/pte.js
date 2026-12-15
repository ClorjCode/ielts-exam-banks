// PTE Academic Speaking lessons (authored). Machine-scored, record once, no replay.
// Traits scored: Content · Oral Fluency · Pronunciation. CRITICAL: memorised or
// irrelevant content scores Content 0, which zeroes fluency + pronunciation too.
// Task lessons are pte_-prefixed; shared language lessons resolve from _shared.
// See specs/lesson-coverage.md.
const lessons = {
  "pte_read_aloud": {
    "id": "pte_read_aloud",
    "title": "Read Aloud: prep, chunk, pace",
    "tag": "Use the 30–40s prep, then start clean on the tone",
    "icon": "FileText",
    "matchLabels": [
      "Content",
      "Oral Fluency",
      "Pronunciation",
      "Read Aloud"
    ],
    "goal": "Read a short text aloud smoothly and accurately, grouping words into natural phrases and pausing only at punctuation.",
    "whatExaminersWant": [
      "Every word spoken, in the right order — missed or added words cost Content directly.",
      "Even, unhurried pace with pauses at commas and full stops, not mid-phrase.",
      "Sentence stress on the content words (nouns, verbs) and a falling tone at the end."
    ],
    "teach": [
      {
        "h": "The prep time is for scanning, not panicking",
        "body": "You get roughly 30–40 seconds before the microphone opens. Read the whole text silently once, mark where the commas and full stops are, and spot any long or unfamiliar word so it does not trip you live. Decide your breathing points before you speak.",
        "examples": {
          "bad": "Stare at the first line, then start reading cold and discover a hard word halfway through.",
          "good": "Scan the full text, note the two tricky terms ‘phenomenon’ and ‘hypothesis’, and plan to pause after each comma."
        }
      },
      {
        "h": "Chunk into phrases",
        "body": "Fluent reading is not word-by-word — it groups words into meaning units and runs them together. Break each sentence into chunks and keep each chunk smooth, pausing briefly only at the boundaries.",
        "examples": {
          "bad": "The. researchers. found. that. the. results. were. significant.",
          "good": "The researchers found / that the results / were significant."
        }
      },
      {
        "h": "Pause at punctuation only",
        "body": "A comma is a short pause, a full stop is a slightly longer one. Do not pause in the middle of a noun phrase or before a verb — that sounds like hesitation and lowers Oral Fluency.",
        "examples": {
          "bad": "The study, of urban … transport … found that …",
          "good": "The study of urban transport / found that costs had risen sharply."
        }
      },
      {
        "h": "Start clean on the tone",
        "body": "The recording begins the moment the tone sounds. Take one breath, then start the first word confidently. A false start or a long silence at the beginning eats into fluency and can clip your opening words."
      }
    ],
    "exercises": [
      {
        "type": "choose",
        "q": "Where should you pause when reading: ‘Despite the cost, the committee approved the plan.’?",
        "options": [
          "After ‘cost,’ only (at the comma)",
          "Before the verb ‘approved’ and before ‘the plan’",
          "After ‘Despite’, and again after ‘committee’"
        ],
        "answer": 0,
        "explain": "Pause at the punctuation. The comma after ‘cost’ is the one natural break; pausing elsewhere chops the phrases and sounds hesitant."
      },
      {
        "type": "choose",
        "q": "You misread a word halfway through. What scores best?",
        "options": [
          "Stop and restart the whole sentence from the beginning",
          "Keep going smoothly to the end without correcting",
          "Go back and fix just the word"
        ],
        "answer": 1,
        "explain": "Restarting and self-correcting both break fluency and can run you out of time. One wrong word costs little; a stalled, repaired delivery costs far more."
      },
      {
        "type": "choose",
        "q": "What is the prep time best used for?",
        "options": [
          "Memorising the opening sentence so you start strongly",
          "Reading the text aloud to rehearse",
          "Silently scanning, marking pauses and spotting hard words"
        ],
        "answer": 2,
        "explain": "You cannot record during prep, so rehearsing aloud wastes it. Silent scanning + planning pauses is what makes the live read smooth."
      },
      {
        "type": "rewrite",
        "prompt": "This reader pauses in the wrong places. Describe the better phrasing:",
        "weak": "Reads: ‘The new / policy will / reduce emissions / by twenty / percent.’ (pausing mid-phrase)",
        "model": "‘The new policy / will reduce emissions / by twenty percent.’ — pauses fall at phrase boundaries, keeping ‘new policy’ and ‘twenty percent’ intact as single units.",
        "why": "Numbers and their units, and adjective + noun, are single meaning chunks; splitting them sounds like the reader is guessing the next word."
      },
      {
        "type": "bank",
        "intro": "Mental checklist to run during the 35-second prep:",
        "items": [
          {
            "phrase": "Mark the stops",
            "use": "find every comma and full stop — these are your only pause points"
          },
          {
            "phrase": "Flag hard words",
            "use": "underline long or unfamiliar words so they do not surprise you"
          },
          {
            "phrase": "Breathe before the tone",
            "use": "one calm breath so the first word is steady, not rushed"
          },
          {
            "phrase": "Stress the content words",
            "use": "lean on nouns and verbs; de-stress ‘the, of, and’"
          },
          {
            "phrase": "Finish with a fall",
            "use": "let your pitch drop on the last word so it sounds complete"
          }
        ]
      },
      {
        "type": "drill",
        "kind": "read",
        "prompt": "Read this aloud as if the tone has just sounded, in about 30–40 seconds: ‘Although renewable energy has grown rapidly over the past decade, critics argue that storage technology has not kept pace, leaving some national grids vulnerable during periods of low wind and limited sunlight.’ Chunk it into phrases, pause only at the comma, and finish on a falling tone.",
        "examiner": "This is a PTE Read Aloud drill. The text is on the candidate's screen. Say only: 'Please read the text on your screen aloud.' Do NOT read the text yourself. Wait for them to finish, then close the drill.",
        "tip": "Say it once at a calm, even pace. Resist the urge to speed up in the second half — examiners reward steadiness, not speed."
      }
    ]
  },
  "pte_repeat_sentence": {
    "id": "pte_repeat_sentence",
    "title": "Repeat Sentence: hold and echo",
    "tag": "Chunk, shadow the rhythm, say what you caught",
    "icon": "Repeat",
    "matchLabels": [
      "Content",
      "Oral Fluency",
      "Pronunciation",
      "Repeat Sentence"
    ],
    "goal": "Hear a sentence of 8–10 words once and repeat it back, matching the words and the intonation as closely as you can.",
    "whatExaminersWant": [
      "As many of the original words, in order, as possible — Content is scored word-by-word.",
      "The speaker's rhythm and intonation echoed, not a flat robotic read-back.",
      "A prompt start within the short response window, even if you only have part of it."
    ],
    "teach": [
      {
        "h": "Listen for meaning, not letters",
        "body": "You cannot hold ten separate words in memory, but you can hold one idea. Listen to the whole sentence as a single picture, then replay it. Trying to memorise word-by-word makes you lose the end of the sentence.",
        "examples": {
          "bad": "Focus hard on ‘The … committee … will …’ and miss everything after word four.",
          "good": "Hear the whole idea — ‘the committee will meet on Thursday to review the budget’ — then say it back as a unit."
        }
      },
      {
        "h": "Chunk into two or three groups",
        "body": "Break the sentence into meaning chunks as you hear it: a subject group, a verb group, an ending. Chunks are far easier to recall than a flat string of words.",
        "examples": {
          "bad": "the / lecture / on / marine / biology / starts / at / nine",
          "good": "[the lecture on marine biology] [starts at nine]"
        }
      },
      {
        "h": "Shadow the intonation",
        "body": "Copy the music of the sentence — where the voice rose, where it fell, which word was stressed. Matching the rhythm helps your memory and lifts both Oral Fluency and Pronunciation."
      },
      {
        "h": "Partial is better than nothing",
        "body": "If you miss words, say the parts you are sure of, fluently, rather than freezing. Each correct word in the right place earns credit; silence earns none. Never leave the response empty.",
        "examples": {
          "bad": "You missed the middle, so you say nothing and wait.",
          "good": "You caught the start and end: ‘The results … were published last year.’ — say that smoothly."
        }
      }
    ],
    "exercises": [
      {
        "type": "choose",
        "q": "You only caught about half the sentence. Best move?",
        "options": [
          "Fluently say the words you did catch, in order",
          "Guess the missing words with plausible made-up content",
          "Say nothing, because a wrong attempt looks bad to the examiner"
        ],
        "answer": 0,
        "explain": "Content is scored per correct word, so the half you caught earns marks; silence earns zero. Invented words add nothing and can disrupt your fluency."
      },
      {
        "type": "choose",
        "q": "What helps you hold a 9-word sentence in memory?",
        "options": [
          "Repeating each word silently as you hear it",
          "Grasping the whole meaning, then chunking it into 2–3 groups",
          "Focusing hard on the first few words"
        ],
        "answer": 1,
        "explain": "Meaning + chunking beats word-by-word rehearsal or fixating on the opening — both make you lose the tail of the sentence."
      },
      {
        "type": "choose",
        "q": "Why match the original intonation, not read it flat?",
        "options": [
          "It shows the examiner you understood it",
          "It makes each individual word clearer and easier to pronounce",
          "It aids recall and lifts Oral Fluency and Pronunciation"
        ],
        "answer": 2,
        "explain": "Echoing the rhythm both jogs your memory and is exactly what the fluency and pronunciation traits reward."
      },
      {
        "type": "rewrite",
        "prompt": "Improve this repeat-back of ‘The museum reopens to the public next spring.’:",
        "weak": "Said slowly, word by word with gaps: ‘The … museum … reopens … to … the … public … next … spring.’",
        "model": "‘The museum reopens / to the public / next spring.’ — delivered in three smooth chunks at a natural pace with the original falling tone.",
        "why": "Same words, but grouped and fluent instead of stilted — that is what turns a correct-content answer into a high-scoring one."
      },
      {
        "type": "bank",
        "intro": "Micro-habits for the listen-and-repeat moment:",
        "items": [
          {
            "phrase": "Hear it whole",
            "use": "take in the full idea before trying to reproduce words"
          },
          {
            "phrase": "Two or three chunks",
            "use": "group the sentence so memory has fewer items to hold"
          },
          {
            "phrase": "Echo the tune",
            "use": "copy the rises and falls, not just the words"
          },
          {
            "phrase": "Start now",
            "use": "begin within the response window even with a partial answer"
          },
          {
            "phrase": "Never blank",
            "use": "say your best fragment smoothly rather than staying silent"
          }
        ]
      },
      {
        "type": "drill",
        "kind": "repeat",
        "prompt": "The examiner will say three short sentences, one at a time. Listen, then repeat each one back straight away, in chunks and with the same rhythm. Each sentence appears below once the examiner has said it.",
        "examiner": "This is a PTE Repeat Sentence drill. Say these three sentences ONE AT A TIME, word for word, with nothing added before or after (no 'Here is the next one'): (1) 'The seminar has been moved to the main lecture hall.' (2) 'Most of the data was collected during the summer months.' (3) 'Students must submit their applications before the end of March.' After each sentence, wait for the candidate to repeat it, then say the next sentence. Do not comment on, correct or repeat their attempt. After the candidate repeats the third sentence, close the drill.",
        "tip": "Do not wait for perfect recall — start speaking the instant the audio stops. Hesitating past the first second usually means you lose the end of the sentence."
      }
    ]
  },
  "pte_describe_image": {
    "id": "pte_describe_image",
    "title": "Describe Image: the adaptable template",
    "tag": "Stay fluent for the full 40 seconds",
    "icon": "Image",
    "matchLabels": [
      "Content",
      "Oral Fluency",
      "Pronunciation",
      "Describe Image"
    ],
    "goal": "Describe a graph, chart, map or diagram fluently for the whole response, covering the main feature and two or three specific data points.",
    "whatExaminersWant": [
      "You actually describe THIS image — its real values and trend — not a generic memorised script.",
      "Continuous, confident speech that fills the time without long pauses or restarts.",
      "A clear structure: what it is → the main trend or the highest/lowest → specific numbers → a closing inference."
    ],
    "teach": [
      {
        "h": "A skeleton you fill live, not a script you recite",
        "body": "Hold a loose four-part shape in your head — intro, main feature, two or three details, closing line — and fill it with THIS image's real content. The structure is reusable; the words must be fresh each time.",
        "examples": {
          "bad": "Opening with a rehearsed block: ‘This picture gives us valuable information about various aspects of life…’ regardless of what the image shows.",
          "good": "‘This is a bar chart comparing energy use across four countries in 2020.’ — specific to the image in front of you."
        }
      },
      {
        "h": "Lead with the main feature",
        "body": "After naming the image type, say the single most important thing: the overall trend, or the highest and lowest values. This is the core Content point, so say it early in case you run out of time.",
        "examples": {
          "bad": "Listing every bar from left to right with no sense of what matters.",
          "good": "‘The most striking feature is that China consumed by far the most, while Brazil used the least.’"
        }
      },
      {
        "h": "Pin down two or three data points",
        "body": "Quote a few concrete figures with their labels. Specific numbers prove you are reading the real image and push your Content score up. Two or three well-chosen points beat a vague sweep.",
        "examples": {
          "bad": "‘Some went up and some went down.’",
          "good": "‘Sales rose from about 20 million in 2015 to roughly 50 million in 2020, then plateaued.’"
        }
      },
      {
        "h": "Close with a one-line inference",
        "body": "Finish with a short takeaway — what the data suggests overall. This gives the response a complete feel and keeps you talking to the end instead of trailing off.",
        "examples": {
          "bad": "Stopping mid-sentence when the timer runs down.",
          "good": "‘Overall, the chart suggests demand grew steadily before levelling off in recent years.’"
        }
      }
    ],
    "exercises": [
      {
        "type": "choose",
        "q": "Why is a memorised opening line (‘This picture gives us valuable information…’) risky in PTE?",
        "options": [
          "Memorised, image-irrelevant content can score Content 0, which then zeroes fluency and pronunciation too",
          "It eats into the forty seconds you need for real detail",
          "Examiners spot the memorised template and dock a few style marks"
        ],
        "answer": 0,
        "explain": "The detection of templated, non-specific content is the single biggest trap in Describe Image — a Content 0 drags the whole response to zero regardless of how fluent you sounded."
      },
      {
        "type": "choose",
        "q": "You have 40 seconds and freeze after describing the main trend. What next?",
        "options": [
          "Stop there — you have already made the single most important point",
          "Keep going: quote two figures, then add a closing inference",
          "Fill the rest of the time by restating the main trend in different words"
        ],
        "answer": 1,
        "explain": "Fluency is scored on continuous speech to the end; add real data points and a takeaway. Repeating yourself verbatim reads as padding and adds no Content."
      },
      {
        "type": "choose",
        "q": "Which sentence shows you are reading THIS image rather than reciting?",
        "options": [
          "‘There are several interesting trends we can clearly observe in this.’",
          "‘This graph shows an important topic.’",
          "‘Unemployment peaked at 9% in 2012 before falling to 4% by 2019.’"
        ],
        "answer": 2,
        "explain": "Specific labelled figures can only come from the actual image — exactly the content that earns marks and proves you are not reciting."
      },
      {
        "type": "rewrite",
        "prompt": "Make this opening specific instead of templated:",
        "weak": "‘The given image provides us with a lot of useful information about different things in the world today.’",
        "model": "‘This line graph shows how average house prices changed in three cities between 2000 and 2020.’",
        "why": "The weak version is a one-size-fits-all script that risks a Content 0; the model names the chart type, variables and time frame drawn from the real image."
      },
      {
        "type": "bank",
        "intro": "Graph-and-trend language to describe what you actually see:",
        "items": [
          {
            "phrase": "This bar chart / line graph / map / process diagram shows…",
            "use": "name the image type in the intro"
          },
          {
            "phrase": "The most striking feature is…",
            "use": "lead with the main point"
          },
          {
            "phrase": "rose sharply / fell steadily / fluctuated / plateaued",
            "use": "describe movement precisely"
          },
          {
            "phrase": "at around / just under / roughly [figure]",
            "use": "quote data without claiming false precision"
          },
          {
            "phrase": "Overall, the data suggests…",
            "use": "close with an inference"
          }
        ]
      },
      {
        "type": "drill",
        "prompt": "Picture a bar chart titled ‘Daily coffee consumption by age group’ with these bars: 18–25 = 1.2 cups, 26–40 = 2.8 cups, 41–60 = 3.1 cups, 60+ = 1.9 cups. Describe it aloud for a full 40 seconds using the four-part shape: name the chart, give the main feature, quote two or three figures, and finish with one inference.",
        "tip": "Start within the first second and keep moving. If you run dry before 40s, add a comparison (‘that is nearly three times the youngest group’) rather than falling silent."
      }
    ]
  },
  "pte_retell_lecture": {
    "id": "pte_retell_lecture",
    "title": "Re-tell Lecture: note, structure, paraphrase",
    "tag": "Capture the thesis plus 2–3 points, then rebuild it",
    "icon": "Presentation",
    "matchLabels": [
      "Content",
      "Oral Fluency",
      "Pronunciation",
      "Re-tell Lecture"
    ],
    "goal": "Listen to a short lecture, take fast notes, and re-tell the main idea and supporting points in your own words.",
    "whatExaminersWant": [
      "The lecture's main idea plus two or three supporting points, in a logical order.",
      "Your own paraphrasing — lifting the speaker's exact phrases risks the ‘unoriginal content’ penalty.",
      "A fluent, structured retell that uses most of the response time."
    ],
    "teach": [
      {
        "h": "Note the skeleton, not every word",
        "body": "You cannot transcribe a lecture. Capture its skeleton: one line for the thesis, a keyword for each supporting point, and a word for the conclusion. Abbreviations and arrows beat full sentences.",
        "examples": {
          "bad": "Trying to write every sentence and falling three points behind.",
          "good": "Thesis: coral bleaching ↑. Points: (1) warm water, (2) loses algae, (3) starves. Concl: reefs dying faster."
        }
      },
      {
        "h": "Use a retell template",
        "body": "Open with the topic, then walk through your noted points with linkers, then close. A simple frame keeps you fluent: ‘The lecturer discussed… First… In addition… Finally… Overall…’.",
        "examples": {
          "bad": "Launching into a random point with no framing.",
          "good": "‘The lecturer discussed why coral reefs are dying. First, rising sea temperatures… In addition… Finally… Overall, the reefs are declining faster than before.’"
        }
      },
      {
        "h": "Paraphrase to avoid the ‘unoriginal’ penalty",
        "body": "Re-telling in the speaker's exact words can be flagged as unoriginal and cost Content. Swap their key terms for your own synonyms and restructure the sentences.",
        "examples": {
          "bad": "Repeating verbatim: ‘The phenomenon is primarily attributable to anthropogenic warming.’",
          "good": "‘The main cause is warming driven by human activity.’"
        }
      },
      {
        "h": "Keep talking to the end",
        "body": "Even if you missed a point, keep the structure moving and fill the time with what you did catch, phrased fluently. Trailing off early hurts Oral Fluency more than a thin third point does."
      }
    ],
    "exercises": [
      {
        "type": "choose",
        "q": "Best note-taking strategy during the lecture?",
        "options": [
          "Capture thesis + a keyword per point + conclusion, using abbreviations",
          "Write each point out in full sentences so you can read them straight back aloud",
          "Just listen carefully and take no notes at all, so you can fully concentrate"
        ],
        "answer": 0,
        "explain": "A keyword skeleton keeps up with the audio and gives you a structure to rebuild from; full sentences fall behind and pure listening leaves nothing to re-tell."
      },
      {
        "type": "choose",
        "q": "Why paraphrase instead of repeating the lecturer's phrasing?",
        "options": [
          "Repeating the exact words is hard to say quickly and clips your fluency badly",
          "Verbatim repetition can trigger an ‘unoriginal content’ penalty on Content",
          "It shows off your paraphrasing skill"
        ],
        "answer": 1,
        "explain": "The scoring rewards your own reformulation; lifting the speaker's exact wording can be penalised as unoriginal."
      },
      {
        "type": "choose",
        "q": "You only caught two of the three points. What scores best?",
        "options": [
          "Confidently invent a plausible third point",
          "Stop after your two solid points",
          "Re-tell the two clearly with the template and fill the time, adding a closing line"
        ],
        "answer": 2,
        "explain": "Two accurate, fluent points plus a complete structure beat either an early stop or a fabricated point that could be wrong."
      },
      {
        "type": "rewrite",
        "prompt": "Paraphrase this verbatim-lifted retell line into your own words:",
        "weak": "‘The lecturer said the decline is primarily attributable to anthropogenic climate change and oceanic acidification.’",
        "model": "‘The lecturer explained that the fall is mainly caused by human-driven warming and by the oceans becoming more acidic.’",
        "why": "Same meaning, your own vocabulary and structure — this earns Content while dodging the unoriginal-content flag."
      },
      {
        "type": "bank",
        "intro": "A ready retell frame to drop your notes into:",
        "items": [
          {
            "phrase": "The lecturer discussed / explained…",
            "use": "open with the main topic"
          },
          {
            "phrase": "To begin with, … / The first point was…",
            "use": "introduce point one"
          },
          {
            "phrase": "In addition / Furthermore…",
            "use": "add the next point"
          },
          {
            "phrase": "Finally, the lecturer noted…",
            "use": "the last point"
          },
          {
            "phrase": "Overall, the key message was…",
            "use": "close and fill remaining time"
          }
        ]
      },
      {
        "type": "drill",
        "kind": "retell",
        "prompt": "The examiner will give a short lecture on why bees are declining. Take keyword notes while you listen, then re-tell it aloud for about 40 seconds using the frame: topic → first cause → additional causes → overall message. Paraphrase; do not repeat the exact wording.",
        "examiner": "This is a PTE Re-tell Lecture drill. First, give this short lecture in a calm lecturing voice, exactly as written: 'Today I want to look at why bee populations are falling. The first cause is pesticides. Some widely used chemicals affect the bees' nervous system, so they struggle to find their way back to the hive. A second cause is habitat loss. As farms grow larger and hedgerows disappear, bees lose the wild flowers they feed on. Finally, disease plays a part, especially a parasitic mite that spreads viruses through colonies. Taken together, these pressures mean bees need protecting if we want to keep our crops pollinated.' Then say: 'Now please re-tell the lecture in your own words.' Wait for their re-tell, then close the drill. Do not comment on it.",
        "tip": "Jot only one or two words per cause. During the retell, lean on your linkers (‘first’, ‘in addition’, ‘overall’) to stay fluent even while you recall the next point."
      }
    ]
  },
  "pte_answer_short_question": {
    "id": "pte_answer_short_question",
    "title": "Answer Short Question: fast and precise",
    "tag": "One or two words, within three seconds",
    "icon": "HelpCircle",
    "matchLabels": [
      "Content",
      "Oral Fluency",
      "Pronunciation",
      "Answer Short Question"
    ],
    "goal": "Hear a short general-knowledge question and answer it in one or two words, correctly and immediately.",
    "whatExaminersWant": [
      "The single correct word or short phrase — this task is scored right/wrong on content.",
      "An answer that begins within the first few seconds; a pause longer than about three seconds can end the recording.",
      "No padding, no full sentence — just the precise word."
    ],
    "teach": [
      {
        "h": "Answer the word, not a sentence",
        "body": "This is not a discussion task. The question wants a noun or a number, not an explanation. Give the exact word and stop. Extra talk wastes the short window and adds nothing.",
        "examples": {
          "bad": "Q: ‘What do we call a doctor who treats teeth?’ — ‘Well, that would be the kind of doctor who specialises in teeth, which is…’",
          "good": "‘A dentist.’"
        }
      },
      {
        "h": "Start within about three seconds",
        "body": "The response window is short and a long opening silence can close the recording before you speak. The moment you know the answer, say it — do not wait to phrase it neatly.",
        "examples": {
          "bad": "Four seconds of ‘ummm…’ while you decide, then the mic has stopped.",
          "good": "A beat to process, then straight out with the word."
        }
      },
      {
        "h": "Train rapid lexical retrieval",
        "body": "Speed comes from having everyday categories ready: body parts, weather, jobs, places, times, academic basics. The question is usually simple; the challenge is pulling the word up fast under pressure."
      },
      {
        "h": "If unsure, give your best single guess",
        "body": "A wrong word and silence both score zero on content, but a confident single word keeps your fluency intact and sometimes lands the mark. Guess cleanly rather than trailing off."
      }
    ],
    "exercises": [
      {
        "type": "choose",
        "q": "Q: ‘What instrument is used to measure temperature?’ — best answer?",
        "options": [
          "‘A thermometer.’",
          "‘That would be a thermometer, which measures how hot something is.’",
          "‘Um, something you measure heat with, I think.’"
        ],
        "answer": 0,
        "explain": "Short questions want the precise word only. The full sentence wastes the tiny window and the vague version misses the Content point."
      },
      {
        "type": "choose",
        "q": "Why must you begin speaking almost immediately?",
        "options": [
          "It creates a confident impression",
          "A pause beyond roughly three seconds can end the recording before you answer",
          "A quick reply leaves time to add detail"
        ],
        "answer": 1,
        "explain": "The recording can stop after a few seconds of silence, so a long think-pause can cost you the whole item."
      },
      {
        "type": "choose",
        "q": "You cannot recall the exact word. Best response?",
        "options": [
          "Describe what it is in a short full sentence instead",
          "Stay silent and wait",
          "Say your best single-word guess promptly"
        ],
        "answer": 2,
        "explain": "A prompt best-guess keeps fluency intact and may hit the mark; silence guarantees zero and a sentence is the wrong format for this task."
      },
      {
        "type": "rewrite",
        "prompt": "Trim this over-long answer to what the task wants. Q: ‘What is the opposite of ‘ancient’?’",
        "weak": "‘The opposite of ancient, if we think about it, would be something like modern or new, I suppose.’",
        "model": "‘Modern.’",
        "why": "One precise word, delivered at once — exactly the format and speed this task rewards; the extra words only risk running past the window."
      },
      {
        "type": "bank",
        "intro": "Have these everyday categories primed for instant recall:",
        "items": [
          {
            "phrase": "Jobs / specialists",
            "use": "dentist, pilot, librarian, surgeon, electrician"
          },
          {
            "phrase": "Measuring instruments",
            "use": "thermometer, ruler, scales, clock, barometer"
          },
          {
            "phrase": "Places",
            "use": "library, pharmacy, airport, museum, stadium"
          },
          {
            "phrase": "Time & number words",
            "use": "decade, dozen, century, quarter, triangle"
          },
          {
            "phrase": "Opposites",
            "use": "ancient/modern, expand/shrink, accept/reject"
          }
        ]
      },
      {
        "type": "drill",
        "kind": "short",
        "prompt": "The examiner will ask four short questions, one at a time. Answer each in one or two words, starting within two seconds. Each question appears below once the examiner has asked it.",
        "examiner": "This is a PTE Answer Short Question drill. Ask these four questions ONE AT A TIME, word for word, exactly as written, with nothing added before or after: (1) 'What do we call the person who flies a plane?' (2) 'How many sides does a triangle have?' (3) 'What do you call the place where books are borrowed?' (4) 'What is the frozen form of water called?' After each question, wait for the candidate's answer, then ask the next. Do not say whether they were right. After the fourth answer, close the drill.",
        "tip": "Say the word the instant it arrives — do not polish it into a sentence. Practise with a second's processing beat, then straight to the answer."
      }
    ]
  },
  "pte_respond_situation": {
    "id": "pte_respond_situation",
    "title": "Respond to a Situation: register & function",
    "tag": "Read the intent, match the tone, fill 40 seconds",
    "icon": "MessageCircle",
    "matchLabels": [
      "Content",
      "Oral Fluency",
      "Pronunciation",
      "Respond to a Situation"
    ],
    "goal": "Hear or read a short everyday situation and give an appropriate spoken response — apologising, requesting, declining, explaining — in the right register.",
    "whatExaminersWant": [
      "A response that fits the situation's intent and relationship (formal with a professor, casual with a friend).",
      "The right functional language for the task — apology, request, suggestion, polite refusal.",
      "Enough content, fluently delivered, to use the full response time."
    ],
    "teach": [
      {
        "h": "Read the situation's intent first",
        "body": "Before you speak, pin down what is being asked of you: do you need to apologise, make a request, decline, reassure, or explain? Answering the wrong function — thanking when you should apologise — misses the Content target.",
        "examples": {
          "bad": "Situation: you'll be late to a meeting. You respond by just describing traffic, with no apology or plan.",
          "good": "You apologise, explain briefly, and propose a fix: ‘I'm so sorry — I'm stuck in traffic and will be about ten minutes late. Please start without me.’"
        }
      },
      {
        "h": "Match the register to the relationship",
        "body": "Who are you speaking to? A tutor, manager or stranger needs formal, polite phrasing; a classmate or friend can be casual. Mismatched register (slang to a professor, or stiff formality to a mate) reads as inappropriate content.",
        "examples": {
          "bad": "To a professor: ‘Hey, can't make class, catch you later.’",
          "good": "To a professor: ‘I'm very sorry, but I won't be able to attend today's seminar. Could I arrange to catch up on what I miss?’"
        }
      },
      {
        "h": "Use the right functional phrases",
        "body": "Each function has go-to phrasing. Apologies soften (‘I'm really sorry, but…’); requests hedge (‘Would it be possible to…?’); refusals cushion (‘I'd love to, but unfortunately…’). Reaching for the right frame keeps you fluent and on-task."
      },
      {
        "h": "Give a complete response that fills the time",
        "body": "A single line is usually too thin. Acknowledge the situation, respond with the right function, and add a reason or a next step. That gives you enough to speak fluently for the full window.",
        "examples": {
          "bad": "‘No thanks.’ then silence for 30 seconds.",
          "good": "‘That's really kind of you to ask, but I'm afraid I can't make it on Saturday — I've already committed to helping my sister move. Could we do the following weekend instead?’"
        }
      }
    ],
    "exercises": [
      {
        "type": "choose",
        "q": "Situation: a classmate lent you notes and you want to thank them and offer something back. Which response fits best?",
        "options": [
          "‘Thank you so much for the notes — they really helped. Let me buy you a coffee to say thanks, or lend you mine next time.’",
          "‘I am writing to formally express my sincere gratitude for the provision of your materials.’",
          "‘Cheers for those. Didn't really need them, but thanks anyway — see you around.’"
        ],
        "answer": 0,
        "explain": "The register is friendly-casual (a classmate) and it both thanks and offers something back — right function, right tone, enough content. The ‘writing to formally express my sincere gratitude’ version mismatches the relationship; the ‘cheers for those, didn't really need them’ reply is casual but dismissive and offers nothing in return."
      },
      {
        "type": "choose",
        "q": "You need to decline a dinner invitation politely. Which does the function best?",
        "options": [
          "‘No, that evening doesn't work for me.’",
          "‘I'd really love to come, but unfortunately I already have plans that evening — maybe another time?’",
          "‘Oh, I really don't know, I might be busy that evening, it's hard to say right now, but maybe, we'll see how the week goes.’"
        ],
        "answer": 1,
        "explain": "A good refusal cushions the ‘no’, gives a brief reason, and leaves the door open — that is the functional language this task tests."
      },
      {
        "type": "choose",
        "q": "What is the first thing to work out when the situation appears?",
        "options": [
          "Which impressive, high-level vocabulary and idioms you could try to work in to lift your score",
          "How exactly you are going to fill up the entire forty-second response window with enough to say",
          "What function is required (apologise, request, decline, explain) and who you are speaking to"
        ],
        "answer": 2,
        "explain": "Identifying the function and the register is what keeps your content appropriate; the right words and timing follow from that."
      },
      {
        "type": "rewrite",
        "prompt": "Fix the register. Situation: emailing a professor to ask for a deadline extension.",
        "weak": "‘Hey, I need more time on the essay, can you push the deadline? Cheers.’",
        "model": "‘I'm sorry to ask, but I've been unwell this week and I'm concerned about finishing the essay on time. Would it be possible to have a short extension? I'd really appreciate it.’",
        "why": "The task is a formal request to someone senior: it hedges politely (‘Would it be possible…’), gives a reason, and keeps a respectful tone — matching register is part of the Content score."
      },
      {
        "type": "bank",
        "intro": "Functional phrases, sorted by what the situation needs:",
        "items": [
          {
            "phrase": "I'm really sorry, but… / I do apologise for…",
            "use": "apologising"
          },
          {
            "phrase": "Would it be possible to…? / I was wondering if you could…",
            "use": "making a polite request"
          },
          {
            "phrase": "I'd love to, but unfortunately… / I'm afraid I can't…",
            "use": "declining gracefully"
          },
          {
            "phrase": "Don't worry, we can… / One option would be to…",
            "use": "reassuring or suggesting a fix"
          },
          {
            "phrase": "Thanks so much for… / That's really kind of you.",
            "use": "thanking warmly"
          }
        ]
      },
      {
        "type": "drill",
        "prompt": "Respond aloud for about 40 seconds to this situation: ‘You ordered a meal at a restaurant but it arrived cold. The waiter comes over to check on your table. Speak to the waiter.’ Decide the function (polite complaint + request to fix), match the register (polite but firm with a stranger), and give a complete response with a reason and what you'd like done.",
        "tip": "Open by naming the issue calmly, give one sentence of detail, then state what you want (a reheat or a replacement). Staying polite but specific fills the time naturally."
      }
    ]
  },
  "pte_summarize_discussion": {
    "id": "pte_summarize_discussion",
    "title": "Summarize Group Discussion: cover all speakers",
    "tag": "Label who said what, report each view",
    "icon": "Users",
    "matchLabels": [
      "Content",
      "Oral Fluency",
      "Pronunciation",
      "Summarize Group Discussion"
    ],
    "goal": "Listen to a discussion among three speakers and summarise what each one said, using reporting verbs and keeping their views distinct.",
    "whatExaminersWant": [
      "All three speakers' positions covered — missing a speaker loses a chunk of Content.",
      "Clear attribution (‘the first speaker argued…, the second disagreed…’) rather than a blurred mix.",
      "A fluent summary that reports the views accurately using varied reporting verbs."
    ],
    "teach": [
      {
        "h": "Take speaker-labelled notes",
        "body": "Set up three lines before the audio starts — Speaker 1, 2, 3 — and drop each view under the right one. Keeping the speakers separate on paper is the only way to keep them separate when you speak.",
        "examples": {
          "bad": "One long blur of notes with no idea who said what.",
          "good": "S1: online learning = flexible. S2: disagreed, misses social side. S3: hybrid is best of both."
        }
      },
      {
        "h": "Report, don't just list topics",
        "body": "Say what each speaker thought, not merely what the topic was. Use reporting verbs that show their stance — argued, suggested, disagreed, pointed out, conceded — so the examiner hears three distinct positions.",
        "examples": {
          "bad": "‘They talked about online learning, the social side, and hybrid models.’",
          "good": "‘The first speaker argued online learning is more flexible, the second disagreed because it loses the social side, and the third suggested a hybrid approach.’"
        }
      },
      {
        "h": "Show the relationships between views",
        "body": "A good summary captures who agreed, who pushed back and who found a middle ground. Linking the views (‘in contrast’, ‘building on that’, ‘however’) shows you understood the discussion, not just three separate comments."
      },
      {
        "h": "Cover everyone, even briefly",
        "body": "If one speaker said less or you caught less, still attribute something to them — a short, accurate line beats leaving them out. Completeness across all three is a core Content requirement."
      }
    ],
    "exercises": [
      {
        "type": "choose",
        "q": "Which summary scores best?",
        "options": [
          "‘The first speaker argued remote work boosts productivity; the second disagreed, citing isolation; the third proposed a hybrid model.’",
          "‘They raised productivity, isolation and hybrid working as the main themes.’",
          "‘The discussion was about remote work and people disagreed.’"
        ],
        "answer": 0,
        "explain": "It attributes a distinct view to each of the three speakers with reporting verbs — that is exactly the Content this task scores. The others name topics without saying who held which view."
      },
      {
        "type": "choose",
        "q": "Why set up speaker-labelled notes before the audio plays?",
        "options": [
          "It shows the examiner a clear method",
          "It keeps the three views separate so you can attribute them correctly",
          "It lets you capture far more of the detail of what each speaker actually says"
        ],
        "answer": 1,
        "explain": "The main difficulty is keeping three speakers distinct; pre-labelled notes are what make accurate attribution possible when you speak."
      },
      {
        "type": "choose",
        "q": "You caught little from the third speaker. Best move?",
        "options": [
          "Leave the third out and cover the two you heard clearly",
          "Confidently guess a detailed position for the third speaker",
          "Attribute a short, accurate line to all three"
        ],
        "answer": 2,
        "explain": "Covering all three is a core requirement, so include a brief accurate line for the third; omitting them loses Content and inventing a detailed view risks being wrong."
      },
      {
        "type": "rewrite",
        "prompt": "Turn this topic-list into a proper attributed summary (three speakers discussing city cycling):",
        "weak": "‘They discussed bike lanes, safety, and cost.’",
        "model": "‘The first speaker argued that more bike lanes would cut congestion; the second was concerned about cyclist safety on busy roads; and the third questioned whether the city could afford the investment.’",
        "why": "Each speaker now has a clear position reported with a stance verb, and the views are distinct — that is what Summarize Group Discussion rewards, not a list of topics."
      },
      {
        "type": "bank",
        "intro": "Reporting verbs and linkers to attribute and connect views:",
        "items": [
          {
            "phrase": "The first speaker argued / claimed that…",
            "use": "state a position"
          },
          {
            "phrase": "In contrast, the second disagreed, pointing out…",
            "use": "mark opposition"
          },
          {
            "phrase": "Building on that, the third suggested…",
            "use": "show a view developing"
          },
          {
            "phrase": "conceded / acknowledged that…",
            "use": "report a partial agreement"
          },
          {
            "phrase": "Overall, the group was divided on / agreed that…",
            "use": "close with the group's shape"
          }
        ]
      },
      {
        "type": "drill",
        "prompt": "Imagine three speakers discussing whether universities should drop exams in favour of coursework. Speaker 1: exams test memory, not skill — drop them. Speaker 2: coursework can be plagiarised, so exams are fairer. Speaker 3: a mix of both is best. Summarise aloud for about 40 seconds, attributing each view with a reporting verb and linking the three positions.",
        "tip": "Name each speaker explicitly (‘the first… the second… the third…’) and use a contrast linker between the opposing views. Finish with one line on where the group stood overall."
      }
    ]
  },
  "pte_fluency_pressure": {
    "id": "pte_fluency_pressure",
    "title": "Fluency Under Pressure: freeze recovery",
    "tag": "Bridge a blank with a phrase, not dead air",
    "icon": "Activity",
    "matchLabels": [
      "Oral Fluency",
      "Content",
      "Pronunciation",
      "Fluency"
    ],
    "goal": "Keep speaking smoothly when you freeze or lose your thread, avoiding restarts, fillers and dead silence that drag Oral Fluency down.",
    "whatExaminersWant": [
      "Continuous speech at an even pace, with no long silent gaps or stop-start restarts.",
      "Hesitation managed with a short bridging phrase, not ‘um… er…’ or a full re-start of the sentence.",
      "A confident recovery that keeps content flowing to the end of the response."
    ],
    "teach": [
      {
        "h": "Restarts cost more than imperfections",
        "body": "PTE's Oral Fluency trait measures smooth, continuous speech. Going back to fix a word or re-begin a sentence breaks that flow badly. Push forward through a small error rather than repairing it — the machine rewards momentum.",
        "examples": {
          "bad": "‘The main reason is— no wait— the key factor— sorry— the main reason is…’",
          "good": "‘The main reason is flexibility — and that flexibility really matters because…’ (keep moving past the slip)."
        }
      },
      {
        "h": "Bridge a blank, don't fall silent",
        "body": "When the next idea stalls, a short bridging phrase buys thinking time while keeping sound going. A one-second bridge sounds far more fluent than two seconds of silence or a string of ‘um’s.",
        "examples": {
          "bad": "‘…and so the result is… [3 seconds of silence] …um…’",
          "good": "‘…and so the result is — and this is the important part — that costs fall over time.’"
        }
      },
      {
        "h": "Cut the fillers",
        "body": "‘Um’, ‘like’, ‘you know’ are scored as disfluencies. Replace the reflex to fill with a reflex to pause briefly and silently, or to use a clean bridging phrase. Train yourself to notice and drop the filler."
      },
      {
        "h": "Have a recovery line ready",
        "body": "Keep one or two neutral phrases memorised to deploy the instant you blank. They are not content, but they keep the audio continuous while your next point loads — the opposite of a damaging silence.",
        "examples": {
          "bad": "Freezing and waiting for the idea to return in silence.",
          "good": "‘To put it another way…’ then continue with the point rephrased."
        }
      }
    ],
    "exercises": [
      {
        "type": "choose",
        "q": "You pick the wrong word mid-sentence. What protects your fluency score most?",
        "options": [
          "Keep going smoothly; do not go back to fix it",
          "Pause briefly, then go back and repeat the word correctly",
          "Stop and carefully restart the whole sentence correctly"
        ],
        "answer": 0,
        "explain": "Oral Fluency rewards continuous speech. A small wrong word barely dents content, but a restart or repair is a clear disfluency the machine detects."
      },
      {
        "type": "choose",
        "q": "Your next idea stalls for a moment. Best bridge?",
        "options": [
          "A few seconds of silence while you think",
          "A short phrase like ‘and this is the key point…’ while the idea loads",
          "A quick run of ‘um, like, you know’"
        ],
        "answer": 1,
        "explain": "A clean bridging phrase keeps the audio flowing and sounds fluent; silence and filler clusters are both scored as disfluency."
      },
      {
        "type": "choose",
        "q": "Why eliminate ‘um’ and ‘like’ specifically?",
        "options": [
          "They sound too informal for an exam",
          "They clutter your answer and quickly eat into your limited speaking time",
          "They are detected as disfluencies and lower Oral Fluency"
        ],
        "answer": 2,
        "explain": "The automated scoring treats repeated fillers as hesitation markers that pull down the fluency trait."
      },
      {
        "type": "rewrite",
        "prompt": "Smooth out this stop-start answer without losing the point:",
        "weak": "‘The, um, the biggest— no— the main advantage is, like, you know, that it, er, saves money.’",
        "model": "‘The main advantage is that it saves money — and over a year those savings really add up.’",
        "why": "The fillers and the restart are removed, the point is stated once and cleanly, then extended — continuous speech is exactly what the fluency trait rewards."
      },
      {
        "type": "bank",
        "intro": "Bridging and recovery phrases to keep sound flowing (not content):",
        "items": [
          {
            "phrase": "To put it another way…",
            "use": "rephrase when you lose the exact word"
          },
          {
            "phrase": "and this is the key point…",
            "use": "buy a beat before the next idea"
          },
          {
            "phrase": "What I mean is…",
            "use": "recover and re-aim the sentence"
          },
          {
            "phrase": "That said, …",
            "use": "pivot smoothly into the next thought"
          },
          {
            "phrase": "In other words, …",
            "use": "restate instead of restarting"
          }
        ]
      },
      {
        "type": "drill",
        "prompt": "Speak for 45 seconds on ‘the advantages of working from home.’ Partway through, deliberately pretend to lose your thread — and practise recovering with a bridging phrase instead of stopping. The goal is zero restarts, zero ‘um’s, and no silent gap longer than a beat.",
        "tip": "If you feel a filler or a restart coming, pause silently for one beat, then use a bridge phrase and continue. Record yourself and count the ‘um’s — aim to halve them each attempt."
      }
    ]
  },
  "pte_memorisation_trap": {
    "id": "pte_memorisation_trap",
    "title": "The Memorisation Trap: adapt, don't recite",
    "tag": "Templates are scaffolds — fill them with real content",
    "icon": "Lightbulb",
    "matchLabels": [
      "Content",
      "Oral Fluency",
      "Pronunciation",
      "Templates"
    ],
    "goal": "Understand why reciting memorised scripts backfires in PTE, and learn to use templates as adaptable scaffolds that you fill with the actual task content.",
    "whatExaminersWant": [
      "Content that genuinely responds to THIS prompt — the scoring detects and penalises generic, off-topic scripts.",
      "A structure you adapt on the fly, not a block of words you say regardless of the task.",
      "Real, specific detail drawn from the image, lecture or situation in front of you."
    ],
    "teach": [
      {
        "h": "Why the trap is so dangerous",
        "body": "PTE scores Content first. If your words do not relate to the actual prompt — because you recited a one-size-fits-all script — Content can be marked 0. And a Content 0 drags Oral Fluency and Pronunciation to 0 as well, even if you sounded perfect. One memorised block can sink a whole response.",
        "examples": {
          "bad": "Opening every Describe Image with ‘This graph gives us a lot of valuable information about our daily life…’ no matter what the image shows.",
          "good": "‘This pie chart breaks down household spending into five categories, the largest being housing at 35%.’"
        }
      },
      {
        "h": "Template ≠ script",
        "body": "A template is a shape — intro slot, main-point slot, detail slots, closing slot. A script is fixed words. Keep the shape, throw away the fixed words. The structure speeds you up; the content must change every single time.",
        "examples": {
          "bad": "Memorising a full 40-second paragraph and inserting the same adjectives everywhere.",
          "good": "Memorising only the frame ‘[type] shows [main feature]; specifically [data]; overall [inference]’ and filling it live."
        }
      },
      {
        "h": "Anchor every answer in task-specific detail",
        "body": "The fastest proof you are not reciting is concrete detail that could only come from this prompt — a figure, a label, a speaker's exact stance, the specific situation. Load at least two such specifics into every response."
      },
      {
        "h": "Practise adapting the same frame to different prompts",
        "body": "Train by taking one frame and filling it with several different images or lectures. This builds the habit of keeping the scaffold while swapping the content — which is exactly what the exam rewards and memorisers never learn."
      }
    ],
    "exercises": [
      {
        "type": "choose",
        "q": "A perfectly fluent response scores Oral Fluency 0 and Pronunciation 0. What most likely happened?",
        "options": [
          "The content was memorised/irrelevant, so Content hit 0 and zeroed the other traits",
          "The delivery was so slow and halting that all three of the trait scores collapsed together",
          "The response was recorded far too quietly"
        ],
        "answer": 0,
        "explain": "A Content 0 — typically from reciting a generic script that doesn't match the prompt — zeroes the whole item, including fluency and pronunciation."
      },
      {
        "type": "choose",
        "q": "What is the safe way to use a template?",
        "options": [
          "Avoid using any structure at all and simply improvise the entire thing on the spot",
          "Keep only the structure and fill each slot with this prompt's real content",
          "Memorise the full wording in advance and then reuse it word-for-word every time"
        ],
        "answer": 1,
        "explain": "The structure is fine and even helpful; the fixed wording is the danger. Keep the scaffold, change the content every time."
      },
      {
        "type": "choose",
        "q": "Which best proves your answer is not a recited script?",
        "options": [
          "Using long, impressive adjectives",
          "Speaking fluently for the full time",
          "Including two specific details only this prompt could provide (a figure, a label, a stance)"
        ],
        "answer": 2,
        "explain": "Prompt-specific detail is the clearest signal of genuine, on-topic content — exactly what distinguishes adaptation from recitation."
      },
      {
        "type": "rewrite",
        "prompt": "Rescue this memorised opener so it responds to an actual line graph of rainfall:",
        "weak": "‘The given image provides us with valuable information regarding various important aspects of our modern society today.’",
        "model": "‘This line graph shows monthly rainfall in two cities over one year, with a clear peak for both in the winter months.’",
        "why": "The weak version is a generic script that risks a Content 0; the model names the chart type, the variables and a real feature, proving the answer is about THIS image."
      },
      {
        "type": "bank",
        "intro": "Turn scripts into adaptable scaffolds — keep the slot, change the fill:",
        "items": [
          {
            "phrase": "[image type] shows [main feature]…",
            "use": "Describe Image frame — fill with the real chart and trend"
          },
          {
            "phrase": "The lecturer discussed [topic]; the key points were [X, Y]…",
            "use": "Re-tell frame — fill with the actual lecture"
          },
          {
            "phrase": "The first speaker argued […]; the second […]",
            "use": "Discussion frame — fill with each real stance"
          },
          {
            "phrase": "Load two specifics",
            "use": "a figure, a label or a stance that only this prompt gives"
          },
          {
            "phrase": "Never a fixed paragraph",
            "use": "if you could say it about any prompt, cut it"
          }
        ]
      },
      {
        "type": "drill",
        "prompt": "Take this single frame — ‘This [chart type] shows [main feature]; specifically, [two data points]; overall, [inference].’ — and speak it aloud THREE times for three different imagined charts: (1) a bar chart of favourite sports, (2) a line graph of website traffic over a year, (3) a pie chart of a country's energy sources. Keep the frame identical; make every filled-in detail different and specific.",
        "tip": "After each attempt, ask yourself: ‘Could I have said this exact sentence about a different chart?’ If yes, it's too generic — add a real figure or label until the answer could only fit the chart in front of you."
      }
    ]
  }
};
const order = ["pte_read_aloud","pte_repeat_sentence","pte_describe_image","pte_retell_lecture","pte_answer_short_question","pte_respond_situation","pte_summarize_discussion","pte_fluency_pressure","pte_memorisation_trap","pronunciation","vocabulary","grammar","fluency"];
export default { lessons, order };
