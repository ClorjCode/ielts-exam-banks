// US Citizenship (naturalization interview) speaking + civics lessons (authored).
// The naturalization interview on Form N-400 assesses English speaking (judged
// informally as you answer questions about your application), English reading
// (read 1 of 3 sentences aloud), English writing (write 1 sentence), and an ORAL
// civics test. The civics VERSION depends on the N-400 filing date:
//   • Filed on/after Oct 20, 2025 → 2025 civics test: 20 questions from a bank of
//     128; you must answer 12 correctly.
//   • Filed before Oct 20, 2025 → 2008 civics test: up to 10 from a bank of 100;
//     you must answer 6 correctly.
// Accent is NOT a basis for failing — comprehensibility is the standard.
// Every civics fact below verified against uscis.gov. See specs/lesson-coverage.md.
const lessons = {
  "cit_civics_qa": {
    "id": "cit_civics_qa",
    "title": "Civics test — spoken answers",
    "tag": "Say the answer clearly, not perfectly",
    "icon": "Landmark",
    "matchLabels": [
      "Civics test",
      "Civics Q&A",
      "Oral civics",
      "Spoken English"
    ],
    "goal": "Answer the officer’s civics questions out loud with short, correct answers — the civics test is oral, so what matters is saying a right answer clearly, not reciting a long one.",
    "whatExaminersWant": [
      "A correct answer spoken aloud — the officer scores your spoken reply, not a written one.",
      "Short and exact beats long and vague: give one acceptable answer and stop.",
      "Enough spoken English that the officer understands you — your accent is fine.",
      "You stop as soon as you’ve met the pass mark; the officer may not ask all the questions."
    ],
    "teach": [
      {
        "h": "Which test you take depends on your filing date",
        "body": "The civics version is set by the date you filed Form N-400. If you filed on or after October 20, 2025, you take the 2025 test: the officer asks up to 20 questions from a bank of 128, and you need 12 correct. If you filed before that date, you take the 2008 test: up to 10 questions from a bank of 100, and you need 6 correct. Study the bank that matches YOUR filing date.",
        "examples": {
          "bad": "Studying 100 questions when you filed in November 2025 (your test draws from 128).",
          "good": "Check your N-400 filing date first, then study the matching official bank from uscis.gov."
        }
      },
      {
        "h": "It is spoken, so the officer stops early",
        "body": "The officer reads questions aloud and you answer aloud, one at a time. As soon as you reach the pass mark — 12 on the 2025 test, 6 on the 2008 test — the officer stops. You do not have to answer every question. That means the first answers matter most: answer each one clearly the first time."
      },
      {
        "h": "Short and exact wins",
        "body": "Many questions accept any ONE correct answer. Give one and stop — a long, rambling answer risks adding something wrong. ‘How many U.S. Senators are there?’ → ‘One hundred.’ Done. You don’t need to explain two per state.",
        "examples": {
          "bad": "Q: How long is a President’s term? — Well, four years, but they can run again, and sometimes…",
          "good": "Q: How long is a President’s term? — Four years."
        }
      },
      {
        "h": "Learn the facts, then say them",
        "body": "Recognising the answer on paper is not enough — you must produce it out loud. Verified facts you’ll be tested on: the supreme law of the land is the Constitution; the first ten amendments are the Bill of Rights; the President serves a four-year term; there are one hundred U.S. Senators; a U.S. Senator serves six years; there are 435 voting members in the House of Representatives; we celebrate Independence Day on July 4; there are nine justices on the Supreme Court."
      }
    ],
    "exercises": [
      {
        "type": "choose",
        "q": "You filed your N-400 on November 3, 2025. Which civics test do you take, and what’s the pass mark?",
        "options": [
          "2008 test — 6 of up to 10 correct",
          "Either test — you choose on the day",
          "2025 test — 12 of 20 correct"
        ],
        "answer": 2,
        "explain": "Filing on or after Oct 20, 2025 puts you on the 2025 test: the officer asks 20 from a bank of 128 and you need 12 correct. The 2008 test (6 of 10) is for filings before that date."
      },
      {
        "type": "choose",
        "q": "What is the supreme law of the land?",
        "options": [
          "The Constitution",
          "The Declaration of Independence",
          "The Bill of Rights"
        ],
        "answer": 0,
        "explain": "The Constitution is the supreme law of the land. The Bill of Rights is its first ten amendments; the Declaration of Independence is a separate 1776 document."
      },
      {
        "type": "choose",
        "q": "How many U.S. Senators are there?",
        "options": [
          "Fifty",
          "One hundred",
          "Four hundred thirty-five"
        ],
        "answer": 1,
        "explain": "There are one hundred Senators — two from each state. 435 is the number of voting members in the House of Representatives."
      },
      {
        "type": "rewrite",
        "prompt": "This spoken answer is correct but risks trouble. Tighten it:",
        "weak": "Q: How long is a term for President? — Four years, and I think they can do two terms, maybe eight years total, something like that.",
        "model": "Four years.",
        "why": "The question asks only the length of one term. ‘Four years’ is the exact answer; adding uncertain extra facts (‘I think…’, ‘something like that’) gives the officer a chance to hear a mistake. Answer, then stop."
      },
      {
        "type": "bank",
        "intro": "Verified civics facts to say aloud (each is the exact answer the officer wants):",
        "items": [
          {
            "phrase": "The Constitution",
            "use": "the supreme law of the land"
          },
          {
            "phrase": "The Bill of Rights",
            "use": "the first ten amendments to the Constitution"
          },
          {
            "phrase": "Four years",
            "use": "how long the President is elected for"
          },
          {
            "phrase": "One hundred",
            "use": "the number of U.S. Senators"
          },
          {
            "phrase": "Six years",
            "use": "how long a U.S. Senator is elected for"
          },
          {
            "phrase": "July 4",
            "use": "when we celebrate Independence Day"
          },
          {
            "phrase": "Nine",
            "use": "the number of Supreme Court justices"
          }
        ]
      },
      {
        "type": "drill",
        "kind": "short",
        "prompt": "The officer will ask you five civics questions, one at a time. Give the short answer aloud to each. Each question appears below once the officer has asked it.",
        "examiner": "This is a US citizenship civics drill. As the officer, ask these questions ONE AT A TIME, word for word: (1) 'What is the supreme law of the land?' (2) 'How many U.S. Senators are there?' (3) 'How long is a term for President?' (4) 'What are the first ten amendments called?' (5) 'When do we celebrate Independence Day?' After each answer, ask the next with no comment on whether it was right. After the fifth answer, close the drill.",
        "tip": "Answer in one short phrase and stop talking. If you’re unsure of a date, say the one you know plainly — ‘July 4’ — rather than trailing off; a clear wrong guess is still clearer than mumbling."
      }
    ]
  },
  "cit_understand_officer": {
    "id": "cit_understand_officer",
    "title": "Understanding the officer",
    "tag": "Listen, then answer — don’t guess",
    "icon": "Ear",
    "matchLabels": [
      "Spoken English",
      "Comprehension",
      "Understanding the officer"
    ],
    "goal": "Follow the officer’s spoken questions even when the wording or accent is unfamiliar, and ask politely for a repeat instead of guessing.",
    "whatExaminersWant": [
      "You understand ordinary spoken English well enough to answer the question that was actually asked.",
      "You answer the real question — not the one you expected or half-heard.",
      "You ask for a repeat or rephrase politely when you don’t catch something.",
      "You don’t bluff: a clear ‘Could you repeat that, please?’ is better than a wrong guess."
    ],
    "teach": [
      {
        "h": "The same question comes in many shapes",
        "body": "Officers rephrase and chat naturally; they don’t always use the textbook wording. ‘How long have you been a permanent resident?’, ‘When did you get your green card?’ and ‘How many years have you had your green card?’ all ask the same thing. Listen for the meaning, not the exact words you memorised.",
        "examples": {
          "bad": "Answering ‘Yes’ because you heard ‘married’ — when the officer asked ‘Have you ever been married before this marriage?’",
          "good": "Catching the key words ‘ever been married before’ and answering the actual question."
        }
      },
      {
        "h": "Ask politely — it’s allowed and normal",
        "body": "If you don’t catch a question, it is completely acceptable to ask the officer to repeat or rephrase it. This does not count against you. Use a polite set phrase so you never freeze: ‘Could you repeat that, please?’ or ‘I’m sorry, could you say that again more slowly?’",
        "examples": {
          "bad": "[silence, then a guess]",
          "good": "Could you repeat that, please?"
        }
      },
      {
        "h": "Don’t guess — clarify",
        "body": "Guessing at a question you didn’t understand is how honest applicants give wrong answers. If you’re unsure what a word means, say so: ‘I’m not sure I understand that word — what does ___ mean?’ It’s far safer than answering the wrong question."
      }
    ],
    "exercises": [
      {
        "type": "choose",
        "q": "The officer asks, ‘When did you become a lawful permanent resident?’ You don’t catch it. What’s the best response?",
        "options": [
          "Just answer ‘Yes’ to be safe",
          "Stay silent and wait",
          "Say ‘Could you repeat that, please?’"
        ],
        "answer": 2,
        "explain": "Asking for a repeat is normal and doesn’t count against you. Guessing ‘Yes’ to a ‘when’ question gives a nonsense answer; silence leaves it unanswered."
      },
      {
        "type": "choose",
        "q": "Which three questions are asking the SAME thing?",
        "options": [
          "‘How long have you been a resident?’ / ‘When did you get your green card?’ / ‘How many years have you had permanent residence?’",
          "‘Where exactly do you work right now?’ / ‘How long have you worked at your current job?’ / ‘What is your official job title there?’",
          "‘Are you currently legally married?’ / ‘How many children do you have?’ / ‘In which country were you originally born?’"
        ],
        "answer": 0,
        "explain": "The set about your green card — ‘how long have you been a resident’, ‘when did you get your green card’, ‘how many years have you had permanent residence’ — asks about the length or start of your permanent residence three different ways. Listen for the meaning behind the wording."
      },
      {
        "type": "rewrite",
        "prompt": "You didn’t understand a word in the officer’s question. Replace this unsafe reaction with a polite clarification:",
        "weak": "[guess ‘Yes’ and hope it’s right]",
        "model": "I’m sorry — I’m not sure I understood. Could you say that again, please?",
        "why": "It admits you didn’t catch it and politely invites a repeat. Officers expect this; it protects you from answering the wrong question."
      },
      {
        "type": "bank",
        "intro": "Polite clarification phrases to have ready:",
        "items": [
          {
            "phrase": "Could you repeat that, please?",
            "use": "you didn’t hear the question"
          },
          {
            "phrase": "Could you say that again more slowly, please?",
            "use": "it was spoken too fast"
          },
          {
            "phrase": "I’m sorry, could you rephrase that?",
            "use": "you didn’t understand the wording"
          },
          {
            "phrase": "What does ___ mean?",
            "use": "one word was unfamiliar"
          },
          {
            "phrase": "Just to be sure — you’re asking about ___?",
            "use": "to confirm before you answer"
          }
        ]
      },
      {
        "type": "drill",
        "kind": "free",
        "prompt": "The officer will ask you a real N-400 question at normal speed, then another one faster. If you don't catch it, use a polite phrase to ask for a repeat, listen again, then answer.",
        "examiner": "This is a US citizenship listening drill. As the officer, ask: 'Have you ever claimed to be a U.S. citizen?' at a normal pace. After their answer, ask, more quickly: 'Since becoming a permanent resident, have you ever failed to file a required federal tax return?' If they ask you to repeat, repeat it once more slowly and clearly. After they answer, close the drill.",
        "tip": "Decide on ONE go-to phrase (‘Could you repeat that, please?’) and over-rehearse it, so under nerves it comes out smoothly instead of a panicked silence."
      }
    ]
  },
  "cit_n400_sim": {
    "id": "cit_n400_sim",
    "title": "N-400 interview — your answers",
    "tag": "Speak your application, calmly and honestly",
    "icon": "ListChecks",
    "matchLabels": [
      "Spoken English",
      "N-400 interview",
      "Application questions"
    ],
    "goal": "Answer spoken questions about your own Form N-400 — your background, travel, work and the eligibility questions — clearly, calmly and truthfully.",
    "whatExaminersWant": [
      "Answers that match what you wrote on your N-400 — this is also where your spoken English is judged.",
      "Honest answers to the yes/no good-moral-character and eligibility questions, every time.",
      "Short, direct replies to factual questions (name, address, dates, trips, employer).",
      "Calm composure — the officer is confirming your application, not trying to trick you."
    ],
    "teach": [
      {
        "h": "Your spoken English is judged HERE",
        "body": "There is no separate spoken-English test. The officer judges your English simply by how you answer these questions about your application. So treat every answer as both the fact AND your English sample: speak in a full, clear phrase, not one mumbled word.",
        "examples": {
          "bad": "Q: Where do you live? — [points, mumbles] …here.",
          "good": "I live at 42 Oak Street, in Dayton, Ohio."
        }
      },
      {
        "h": "Know your own N-400 cold",
        "body": "The officer reads from your application and asks you to confirm or explain: your full name, address, how long you’ve been a permanent resident, your trips outside the United States, your employment, and your marital history. Re-read your N-400 before the interview so your spoken answers match what you filed.",
        "examples": {
          "bad": "Q: How many trips have you taken outside the U.S.? — Um, a few? Maybe five or six?",
          "good": "I’ve taken three trips outside the United States since I became a resident."
        }
      },
      {
        "h": "The yes/no eligibility questions: answer honestly",
        "body": "The officer asks a series of ‘Have you ever…’ good-moral-character and eligibility questions (for example, about crimes, taxes, or claiming to be a U.S. citizen). Answer every one honestly — even when the honest answer feels uncomfortable. A truthful ‘yes’ with an explanation is far safer than a false ‘no’, which is a serious problem on its own.",
        "examples": {
          "bad": "Giving the answer you think ‘sounds better’ instead of the true one.",
          "good": "Answering truthfully, and briefly explaining if asked."
        }
      },
      {
        "h": "Slow down and confirm, don’t rush",
        "body": "These questions come quickly. It’s fine to pause a moment to think, and to confirm the question before you answer a date or number. A calm, measured answer reads as confident and clear — exactly what the officer wants to hear."
      }
    ],
    "exercises": [
      {
        "type": "choose",
        "q": "The officer asks, ‘Where do you currently live?’ Which is the best spoken answer?",
        "options": [
          "Right here, where I live.",
          "I live at 42 Oak Street in Dayton, Ohio.",
          "The same as on my application."
        ],
        "answer": 1,
        "explain": "A full, clear address both answers the question and shows your spoken English. A vague ‘right here, where I live’ or ‘the same as on my application’ gives the officer nothing to assess and may read as evasive."
      },
      {
        "type": "choose",
        "q": "An honest answer to a ‘Have you ever…’ eligibility question is uncomfortable. What should you do?",
        "options": [
          "Say ‘no’ because the honest answer sounds much worse",
          "Politely decline to answer it",
          "Answer truthfully, and explain briefly if asked"
        ],
        "answer": 2,
        "explain": "Always answer these honestly. A false answer to the officer is itself a serious problem; a truthful answer with a short explanation is the safe path."
      },
      {
        "type": "rewrite",
        "prompt": "Make this vague answer clear and specific:",
        "weak": "Q: How long have you been a permanent resident? — A long time, I think.",
        "model": "I’ve been a permanent resident for five years — since 2020.",
        "why": "It gives a specific length and start, which matches the N-400 and demonstrates clear spoken English. ‘A long time, I think’ answers nothing and sounds unsure."
      },
      {
        "type": "bank",
        "intro": "Sentence starters for common N-400 questions (fill in your own facts):",
        "items": [
          {
            "phrase": "My full name is ___.",
            "use": "confirming your name"
          },
          {
            "phrase": "I live at ___.",
            "use": "your current address"
          },
          {
            "phrase": "I’ve been a permanent resident for ___ years, since ___.",
            "use": "time as a resident"
          },
          {
            "phrase": "I’ve taken ___ trips outside the United States since then.",
            "use": "travel history"
          },
          {
            "phrase": "I work as a ___ at ___.",
            "use": "employment"
          },
          {
            "phrase": "I have been married ___ time(s).",
            "use": "marital history"
          }
        ]
      },
      {
        "type": "drill",
        "prompt": "Out loud, answer this run of real interview questions as if the officer just asked them: ‘What is your full name?’ ‘What is your current address?’ ‘How long have you been a permanent resident?’ ‘How many trips have you taken outside the United States?’ ‘What do you do for work?’ ‘Have you ever claimed to be a U.S. citizen?’",
        "tip": "Say each answer in a full sentence, not one word. For the last question and any ‘Have you ever…’, answer truthfully and simply — practise saying the honest answer out loud so it comes naturally on the day."
      }
    ]
  },
  "cit_read_aloud": {
    "id": "cit_read_aloud",
    "title": "Reading a sentence aloud",
    "tag": "Read one sentence clearly",
    "icon": "FileText",
    "matchLabels": [
      "Reading",
      "Read aloud",
      "English reading"
    ],
    "goal": "Read one of three sentences aloud clearly enough that the officer knows you understand it — you pass by reading one of the three correctly.",
    "whatExaminersWant": [
      "You read one sentence aloud showing you can read English — you get up to three sentences and need only one right.",
      "Clear enough to understand; you don’t have to read every word perfectly or without any accent.",
      "You convey the meaning — long pauses, skipped words or wrong substitutes that change the meaning can fail a sentence.",
      "Confident pacing: read steadily, don’t race or freeze."
    ],
    "teach": [
      {
        "h": "Three tries, one success",
        "body": "For the reading test you’re shown up to three sentences and must read ONE of them correctly. If the first is hard, you get another. So don’t panic on a tricky word — stay calm; a later sentence may be easier.",
        "examples": {
          "bad": "Freezing and giving up after stumbling on the first sentence.",
          "good": "Reading steadily; if one sentence trips you, the officer offers the next."
        }
      },
      {
        "h": "The vocabulary is civics and history",
        "body": "The sentences use common civics and history words you can prepare for: ‘Congress’, ‘President’, ‘citizens’, ‘vote’, ‘government’, ‘country’, ‘freedom’, ‘Washington’, ‘American flag’. Practise saying these words so they don’t surprise you — enunciate the stressed syllable: ‘CON-gress’, ‘PRES-i-dent’, ‘gov-ern-ment’.",
        "examples": {
          "bad": "“The citizens can … [stuck on ‘government’]”",
          "good": "“The citizens can vote for the gov-ern-ment.” (said steadily)"
        }
      },
      {
        "h": "Meaning over perfection",
        "body": "You don’t have to sound native or read flawlessly. You can pass with an accent and a small stumble, as long as the officer can tell you understand the sentence. What fails a sentence is leaving out a key word, adding a wrong one, or long silences that break the meaning."
      }
    ],
    "exercises": [
      {
        "type": "choose",
        "q": "How many sentences are you given to read, and how many must you read correctly?",
        "options": [
          "Up to three sentences; you must read one correctly",
          "Just one sentence, read correctly",
          "Five sentences; read three"
        ],
        "answer": 0,
        "explain": "The reading test gives you up to three sentences and you need to read only ONE of them correctly — so a stumble on the first isn’t the end."
      },
      {
        "type": "choose",
        "q": "What can cause you to fail a reading sentence?",
        "options": [
          "Having an accent so strong the officer keeps asking you to repeat yourself",
          "Omitting a key word or substituting a word that changes the meaning",
          "Reading a little slowly"
        ],
        "answer": 1,
        "explain": "Accent and a slightly slow pace are fine. Leaving out or wrongly replacing a word, or long breaks that lose the meaning, are what fail a sentence."
      },
      {
        "type": "rewrite",
        "prompt": "Turn this panicked reading habit into a calm one (describe the better approach):",
        "weak": "Stumble on ‘government’, stop completely, and give up on the sentence.",
        "model": "Pause briefly, sound the word out syllable by syllable — ‘gov-ern-ment’ — finish the sentence, and if it’s still hard, calmly read the next sentence the officer offers.",
        "why": "You have up to three sentences; staying calm and sounding out a hard word lets you finish, and a second sentence is there if you need it."
      },
      {
        "type": "bank",
        "intro": "Civics/history reading words to rehearse aloud (stress the capitals):",
        "items": [
          {
            "phrase": "CON-gress",
            "use": "common in reading sentences"
          },
          {
            "phrase": "PRES-i-dent",
            "use": "three syllables, stress the first"
          },
          {
            "phrase": "cit-i-zens",
            "use": "say all three syllables clearly"
          },
          {
            "phrase": "gov-ern-ment",
            "use": "don’t drop the middle syllable"
          },
          {
            "phrase": "free-dom",
            "use": "clear ‘ee’ then ‘dom’"
          },
          {
            "phrase": "A-mer-i-can flag",
            "use": "stress ‘MER’"
          }
        ]
      },
      {
        "type": "drill",
        "kind": "read",
        "prompt": "Read these practice sentences aloud, steadily and clearly: ‘Who can vote in the United States?’ ‘Citizens have the right to vote.’ ‘The President lives in Washington.’ ‘Congress meets in Washington, D.C.’ Say every word; don’t skip or swap any.",
        "examiner": "This is a US citizenship reading drill. The sentences are on the candidate's screen. Say only: 'Please read the sentences on your screen aloud.' Do NOT read them yourself. Wait for them to finish, then close the drill.",
        "tip": "Read at a calm, even pace and let your pitch fall at the end of a statement (rise at the end of a question). If a word is long, sound out the syllables rather than rushing or guessing."
      }
    ]
  },
  "cit_composure": {
    "id": "cit_composure",
    "title": "Interview composure & nerves",
    "tag": "Calm, slow, clear — accent is fine",
    "icon": "HeartHandshake",
    "matchLabels": [
      "Composure",
      "Nerves",
      "Spoken English",
      "Delivery"
    ],
    "goal": "Stay calm and speak slowly and clearly through the interview, handle moments you don’t understand without panicking, and trust that your accent will not fail you.",
    "whatExaminersWant": [
      "Clear, understandable English — the standard is comprehensibility, not a native accent.",
      "A steady, slightly slow pace; nerves usually show up as rushing and mumbling.",
      "A calm way to handle not understanding: ask for a repeat rather than freezing or guessing.",
      "Honest, composed answers — the officer is confirming your application, not interrogating you."
    ],
    "teach": [
      {
        "h": "Accent is not failure",
        "body": "You will not fail for having an accent. The officer’s job is to decide whether you can be understood in ordinary English — that is the whole standard. Say this to yourself before you go in: ‘I don’t need to sound American; I need to be clear.’ That single reframe lowers the pressure that causes mumbling.",
        "examples": {
          "bad": "Rushing and swallowing words while trying to ‘sound American’.",
          "good": "Speaking in your own accent, slowly and clearly, so every word lands."
        }
      },
      {
        "h": "Nerves show up as speed — so slow down",
        "body": "Under pressure almost everyone speeds up, and fast speech is the number-one reason officers can’t follow an applicant. Deliberately slow down about ten percent, leave a small breath before you answer, and finish each sentence. Slow and clear always beats fast and blurred.",
        "examples": {
          "bad": "answeringallinonebreathwithoutstopping",
          "good": "A short pause … then a steady, finished sentence."
        }
      },
      {
        "h": "When you don’t understand, say so",
        "body": "The worst nerve response is to freeze or guess. You have a simple, allowed move: ask for a repeat. ‘Could you repeat that, please?’ buys you time, costs you nothing, and is completely normal. Rehearse it so it’s automatic when your mind goes blank."
      },
      {
        "h": "The officer is on your side",
        "body": "This is a confirmation of your application, not a trap. Officers interview nervous people all day and expect some nerves. A calm breath, an honest answer, and a polite request to repeat when needed are exactly what a smooth interview looks like."
      }
    ],
    "exercises": [
      {
        "type": "choose",
        "q": "Can a strong accent cause you to fail the English part of the interview?",
        "options": [
          "Yes — you must sound like a native",
          "Only if the officer minds it",
          "No — the standard is being understood, not your accent"
        ],
        "answer": 2,
        "explain": "The standard is comprehensibility. A clear, understandable answer in your own accent passes; nativeness is never required."
      },
      {
        "type": "choose",
        "q": "You feel nerves rising. What’s the most useful thing to do with your delivery?",
        "options": [
          "Slow down about 10% and finish each sentence",
          "Speak faster so the whole thing is over sooner",
          "Lower your voice so any slips are harder to notice"
        ],
        "answer": 0,
        "explain": "Nerves make people rush, and rushing is the main cause of being hard to understand. Slowing down and finishing sentences keeps you clear."
      },
      {
        "type": "rewrite",
        "prompt": "Replace this panic reaction to a question you didn’t catch with a composed one:",
        "weak": "[freeze, go red, and whisper a random ‘yes’]",
        "model": "Take a breath, then say: ‘I’m sorry — could you repeat that, please?’",
        "why": "A breath plus a rehearsed polite phrase keeps you composed and gets the question again, instead of a panicked guess that may be wrong."
      },
      {
        "type": "bank",
        "intro": "Calm-and-clear habits to use throughout:",
        "items": [
          {
            "phrase": "[one slow breath before answering]",
            "use": "steadies your pace and your nerves"
          },
          {
            "phrase": "Could you repeat that, please?",
            "use": "when your mind goes blank"
          },
          {
            "phrase": "Let me think for a moment.",
            "use": "buys a beat without an awkward silence"
          },
          {
            "phrase": "[finish the sentence, pitch falling]",
            "use": "sounds confident and clear"
          },
          {
            "phrase": "“I need to be clear, not native.”",
            "use": "pre-interview reframe to lower pressure"
          }
        ]
      },
      {
        "type": "drill",
        "kind": "free",
        "prompt": "The officer will ask you five mixed questions: a civics fact, your address, a trip abroad, a sentence to read, and one spoken unclearly. For each, take one breath and answer slowly and clearly. On the unclear one, ask for a repeat before answering.",
        "examiner": "This is a US citizenship composure drill. As the officer, ask ONE AT A TIME: (1) 'Who is the Commander in Chief of the military?' (2) 'What is your current home address?' (3) 'Have you taken any trips outside the United States in the last five years?' (4) 'Please read this sentence aloud: Citizens can vote for the President.' (5) Say quickly and quietly: 'Do you support the Constitution and form of government of the United States?' If they ask you to repeat, say it again clearly. After the fifth answer, close the drill.",
        "tip": "Record it and listen back for just two things: did you slow down, and did you finish each sentence? Don’t judge your accent — only your clarity."
      }
    ]
  }
};
const order = ["cit_civics_qa","cit_understand_officer","cit_n400_sim","cit_read_aloud","cit_composure","pronunciation"];
export default { lessons, order };
