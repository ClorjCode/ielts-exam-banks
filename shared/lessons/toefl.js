// TOEFL iBT Speaking lessons (authored). See specs/lesson-coverage.md.
// TOEFL iBT Speaking: 4 tasks, ~16–17 min, machine + human scored, holistic 0–4.
// Task 1 Independent (15s prep / 45s speak); Tasks 2–3 Integrated read+listen+speak
// (30s prep / 60s speak); Task 4 Integrated listen+speak (20s prep / 60s speak).
// Criteria: Delivery · Language Use · Topic Development; integrated tasks also
// penalise missing/misstated key ideas from the stimulus (content accuracy).
const lessons = {
  "toefl_independent": {
    "id": "toefl_independent",
    "title": "Independent Task 1",
    "tag": "Opinion in 45 seconds, no fumbling",
    "icon": "Target",
    "matchLabels": [
      "Topic Development",
      "Delivery",
      "Language Use",
      "Independent task"
    ],
    "goal": "State your opinion in the first sentence and defend it with two developed reasons or examples inside the 45-second window.",
    "whatExaminersWant": [
      "A clear position stated in sentence one — no throat-clearing.",
      "Two reasons, each developed with a specific example, not just listed.",
      "Steady delivery that fills most of the 45 seconds without over-running.",
      "Varied sentence openers so you don’t repeat “I think that…” four times."
    ],
    "teach": [
      {
        "h": "Commit in the first sentence",
        "body": "Task 1 rewards a position you can hear immediately. Open by answering the exact question with a full sentence, then signal that reasons are coming. Graders listen for topic development, and development is impossible if they’re still waiting to learn what you believe.",
        "examples": {
          "bad": "Well, there are many points of view, and it depends on the person, and I think maybe both sides have something…",
          "good": "I firmly believe students learn more from group projects than from working alone, for two main reasons."
        }
      },
      {
        "h": "Two reasons, each with an example",
        "body": "The strongest Task 1 answers name two reasons and ground each in one concrete, specific example — a person, a time, a number. A reason without an example sounds like filler; an example makes it developed. Aim for Reason 1 + example, then Reason 2 + example.",
        "examples": {
          "bad": "It’s good for communication, and it’s also good for other skills too.",
          "good": "First, it builds communication: last term my group had to divide a biology report, so I learned to explain my section clearly to people who hadn’t read it."
        }
      },
      {
        "h": "Vary your openers",
        "body": "Repeating one stem drags down Language Use. Rotate through a small set of openers so each new idea sounds fresh: “The main reason is…”, “On top of that…”, “A good example of this is…”, “What really convinces me is…”.",
        "examples": {
          "bad": "I think it helps. I think it’s cheaper. I think people like it.",
          "good": "The main reason is cost. On top of that, most people genuinely prefer it."
        }
      },
      {
        "h": "Fill the time, don’t over-run",
        "body": "A 25-second answer caps your score; an answer still mid-sentence when the mic cuts also hurts. Plan two reasons so you land around 42–44 seconds and finish a clean sentence. If you’re running long, drop the second example, not the conclusion."
      }
    ],
    "exercises": [
      {
        "type": "choose",
        "q": "The prompt asks whether you prefer studying at home or at a library. Which opening is strongest for Task 1?",
        "options": [
          "I much prefer studying at a library, mainly for two reasons.",
          "Hmm, that’s a hard one — let me think about it for a sec.",
          "There are advantages to both places, and it really depends."
        ],
        "answer": 0,
        "explain": "Task 1 is scored on a clear, developed position. Opening with your choice plus a signal that two reasons follow gives the grader structure from word one; stalling to think it over, or saying both places have advantages so it depends, each delays or dodges the opinion."
      },
      {
        "type": "choose",
        "q": "You have 15 seconds of prep. What is the best use of it?",
        "options": [
          "Write two full sentences in advance and read them aloud word-for-word.",
          "Pick your side and jot two reason-words plus one example each.",
          "List every single idea you can possibly brainstorm so you never run dry."
        ],
        "answer": 1,
        "explain": "Fifteen seconds is too short to script and reading aloud sounds flat (hurting Delivery). Choosing a side and noting two reasons with one example each gives you a speakable skeleton without a wall of ideas you can’t get through."
      },
      {
        "type": "choose",
        "q": "Which sentence shows the most developed reason?",
        "options": [
          "Group work builds a whole range of valuable skills that will genuinely help you succeed later in your studies and your career.",
          "Group work builds teamwork, which is an essential ability that employers everywhere look for and that matters throughout life.",
          "Group work builds teamwork — last year I had to coordinate four people’s schedules for a presentation, and I learned to compromise fast."
        ],
        "answer": 2,
        "explain": "Topic Development rewards specifics. The answer that ties teamwork to coordinating four people’s schedules for a presentation names the reason and proves it with a concrete, personal example; the ones that praise a ‘whole range of valuable skills’ or teamwork ‘employers everywhere look for’ sound fluent and confident but keep the reason abstract — no specific moment, number or person."
      },
      {
        "type": "rewrite",
        "prompt": "Develop this thin Task 1 answer so each reason has an example:",
        "weak": "I prefer online classes. They are convenient and also cheaper.",
        "model": "I strongly prefer online classes for two reasons. First, they’re convenient: I can watch a recorded lecture at 6 a.m. before my part-time job, which a fixed campus timetable would never allow. Second, they’re cheaper — last semester I saved nearly forty dollars a week just on bus fares.",
        "why": "The model keeps the position but turns two bare adjectives into developed reasons, each anchored by a concrete example (a time, a number). That’s the difference between a 2 and a 3+ on Topic Development."
      },
      {
        "type": "bank",
        "intro": "Rotate these openers so you never repeat one stem:",
        "items": [
          {
            "phrase": "I firmly believe that… for two main reasons.",
            "use": "state the position + preview structure"
          },
          {
            "phrase": "The main reason is…",
            "use": "launch reason 1"
          },
          {
            "phrase": "On top of that…",
            "use": "launch reason 2 without repeating 'also'"
          },
          {
            "phrase": "A good example of this is…",
            "use": "introduce a concrete example"
          },
          {
            "phrase": "What really convinces me is…",
            "use": "add emphasis to your strongest point"
          }
        ]
      },
      {
        "type": "drill",
        "prompt": "Speak for 45 seconds: ‘Some people prefer to plan their free time carefully; others prefer to be spontaneous. Which do you prefer and why?’ State your choice in sentence one, then give two reasons, each with a specific example. Watch the clock — finish a clean sentence near 44 seconds.",
        "tip": "Take 15 seconds first: choose your side and whisper two reason-words plus one example each. Don’t script full sentences — you’ll never read them in time and it kills your delivery."
      }
    ]
  },
  "toefl_notetaking": {
    "id": "toefl_notetaking",
    "title": "Integrated note-taking",
    "tag": "Two-column notes under pressure",
    "icon": "PenLine",
    "matchLabels": [
      "Topic Development",
      "Note-taking",
      "Integrated task"
    ],
    "goal": "Capture the reading and the listening in two parallel columns, using symbols and abbreviations, so your 60-second answer has every key idea in front of you.",
    "whatExaminersWant": [
      "Notes that record ideas, not full sentences — you can’t write and listen at once.",
      "A layout that visibly pairs the reading point with the listening response to it.",
      "Fast symbols and abbreviations instead of spelled-out words.",
      "The two (usually two) supporting examples from the lecture captured, not just the main point."
    ],
    "teach": [
      {
        "h": "Split the page before you hear anything",
        "body": "The single biggest TOEFL weakness is disorganised notes. Draw a line down your scratch paper the moment prep starts: left column for the reading, right column for the listening. When the lecture reacts to the reading, you write it directly across from the point it answers, so your answer’s structure is built before you speak.",
        "examples": {
          "bad": "A single paragraph of notes where you can’t tell which idea came from the passage and which from the professor.",
          "good": "LEFT: ‘new policy = free campus shuttle’. RIGHT (opposite it): ‘prof disagrees — too few routes’."
        }
      },
      {
        "h": "Write ideas, not sentences",
        "body": "If you’re writing full sentences you’ve stopped listening. Capture only the skeleton: subject + verb-idea + the key detail. You’ll rebuild the grammar when you speak. One line per idea, nothing more.",
        "examples": {
          "bad": "The professor says that the first reason the plan will not work is that the budget is too small to cover it.",
          "good": "prof: won’t work — budget 2 small"
        }
      },
      {
        "h": "Build a symbol kit",
        "body": "Speed comes from a fixed set of marks you never have to think about: → (leads to / causes), ↑↓ (increase/decrease), ≠ (unlike / disagrees), + (and / also), ∴ (therefore), ex (example), b/c (because), w/ (with). Practise them until they’re automatic, because hesitating over how to abbreviate means you miss the next sentence.",
        "examples": {
          "bad": "the sales went up because the price went down which caused more people to buy it",
          "good": "sales ↑ b/c price ↓ → more buyers"
        }
      },
      {
        "h": "Catch the two examples, not just the point",
        "body": "Lectures almost always support the main idea with two examples or details. Graders dock you for a missing key idea, and a dropped example is exactly that. Leave two bullet-slots under each main point before the lecture starts, so you’re primed to hear ‘first… second…’."
      }
    ],
    "exercises": [
      {
        "type": "choose",
        "q": "Prep has just started for an integrated task. What should you do first?",
        "options": [
          "Draw a vertical line to split the page into reading and listening columns.",
          "Start copying the key sentences from the reading passage.",
          "Memorise a strong opening sentence now so your answer starts off sounding confident."
        ],
        "answer": 0,
        "explain": "A two-column split made before any content arrives means every later note lands in the right place and the reading↔listening relationship is visible. Copying wording or pre-scripting an opener both feel productive but burn the prep window and stop you listening."
      },
      {
        "type": "choose",
        "q": "Which note best captures ‘The professor explains that the theory fails because it ignores the role of temperature’?",
        "options": [
          "theory / temperature / professor / fails / ignores",
          "prof: theory fails — ignores temp",
          "The professor explains that the theory fails because it ignores the role of temperature."
        ],
        "answer": 1,
        "explain": "The abbreviated ‘prof: theory fails — ignores temp’ note keeps the speaker, the claim and the reason in a speakable skeleton. Writing out the full sentence means you miss the next point; a pile of disconnected words loses the cause-and-effect you’ll need to report."
      },
      {
        "type": "choose",
        "q": "You’ve noted the professor’s main point but the mic is about to open and you only caught one of her two examples. What does that cost you?",
        "options": [
          "Very little, as long as you clearly state her main point and then develop it really thoroughly.",
          "Only a Delivery penalty, since all of her actual ideas are still in your answer.",
          "A content-accuracy hit, because a missing key idea is penalised on integrated tasks."
        ],
        "answer": 2,
        "explain": "Integrated tasks are scored partly on whether you relay the stimulus’s key ideas. A dropped example is itself a missing key idea and lowers Topic Development/accuracy — the main point alone isn’t enough, and the loss isn’t limited to Delivery. That’s why you leave two slots and listen for ‘first… second…’."
      },
      {
        "type": "rewrite",
        "prompt": "Turn this slow, wordy note into a fast integrated-notes line:",
        "weak": "The reading says the company should move its offices to the city centre, and the main benefit they mention is that it will be easier for employees to commute to work.",
        "model": "READ: move office → city centre | benefit: easier commute",
        "why": "The arrow and the single pipe separate the proposal from its benefit in a glance, abbreviations cut the word count by two-thirds, and the line sits in the reading column ready to pair with the lecture’s response."
      },
      {
        "type": "bank",
        "intro": "A core symbol kit to drill until it’s automatic:",
        "items": [
          {
            "phrase": "→",
            "use": "leads to / causes / results in"
          },
          {
            "phrase": "↑ / ↓",
            "use": "increases / decreases"
          },
          {
            "phrase": "≠",
            "use": "disagrees with / unlike / contrasts"
          },
          {
            "phrase": "b/c",
            "use": "because"
          },
          {
            "phrase": "∴",
            "use": "therefore / so"
          },
          {
            "phrase": "ex",
            "use": "example (leave a slot for two)"
          }
        ]
      },
      {
        "type": "drill",
        "kind": "retell",
        "prompt": "The examiner will read you a short news item twice. The first time, take two-column notes using only symbols and abbreviations. Then speak for 60 seconds reconstructing it from your notes alone.",
        "examiner": "This is a TOEFL note-taking drill. Read this news item aloud TWICE, word for word, with a short pause between: 'The city council has voted to close the main high street to cars every weekend, starting next month. Supporters say the move will cut pollution and bring more shoppers to local businesses. However, some shop owners are worried that delivery vans will struggle to reach them, and the council has promised to review the plan after six months.' Then say: 'Now please explain the news item using your notes.' Wait for their answer, then close the drill.",
        "tip": "If you had to look up from the page and recall from memory, that idea wasn’t in your notes — that’s the exact gap that costs points on the real test. Tighten your symbol kit and try again."
      }
    ]
  },
  "toefl_listening": {
    "id": "toefl_listening",
    "title": "Listening for notes",
    "tag": "Catch the concept and both examples",
    "icon": "Headphones",
    "matchLabels": [
      "Topic Development",
      "Note-taking",
      "Listening comprehension"
    ],
    "goal": "Lock onto the lecture’s single main concept and the (usually two) examples that support it, guided by the speaker’s signposts.",
    "whatExaminersWant": [
      "The one central concept of the lecture, stated in your own words.",
      "The two examples or details the professor uses to illustrate it.",
      "Attention to signpost phrases that flag what matters next.",
      "The gist over the detail — you can’t and shouldn’t transcribe everything."
    ],
    "teach": [
      {
        "h": "Hunt the main concept first",
        "body": "Within the first 10–15 seconds a lecturer almost always states the concept the whole clip is about (‘Today I want to look at why…’). If you catch nothing else, catch this — everything after it is support. Write it at the top of your listening column and underline it.",
        "examples": {
          "bad": "Notes full of dates and names but no line saying what the lecture was actually about.",
          "good": "MAIN: why some animals migrate at night (not day)"
        }
      },
      {
        "h": "Listen for signposts",
        "body": "Lecturers tell you what’s coming. ‘For example…’, ‘A good illustration is…’, ‘The first reason…’, ‘But here’s the thing…’ are flares marking the ideas you’ll be graded on. Train your ear to prick up at these phrases rather than trying to weigh every sentence equally.",
        "examples": {
          "bad": "Treating every sentence as equally important and drowning in detail.",
          "good": "Hearing ‘Let me give you two examples’ and immediately drawing two bullet slots."
        }
      },
      {
        "h": "Expect exactly two examples",
        "body": "Academic lectures in this task almost always ride on two concrete examples (a study, an experiment, a story, two cases). If you’ve only caught one, you’re missing half the support and your summary will be thin. Actively wait for the second — the signal is usually ‘Second…’, ‘Another case…’ or ‘Similarly…’.",
        "examples": {
          "bad": "MAIN + ex1 (and nothing else) → a 30-second answer that runs dry.",
          "good": "MAIN + ex1 (desert fox) + ex2 (owl) → a balanced 60-second summary."
        }
      }
    ],
    "exercises": [
      {
        "type": "choose",
        "q": "You can only reliably capture a few things from a fast lecture. Which should you prioritise?",
        "options": [
          "The main concept plus the two examples that support it.",
          "Every proper name, date and figure, since graders check for precise detail.",
          "The professor’s exact opening and closing words, so you can frame the summary."
        ],
        "answer": 0,
        "explain": "The task rewards relaying the central idea and its support. Names and dates are rarely the key ideas, and exact wording isn’t graded — the concept plus its two examples is the skeleton your summary needs, not a transcript."
      },
      {
        "type": "choose",
        "q": "The professor says, ‘Now, here’s what’s interesting…’ What should this trigger?",
        "options": [
          "Ease off slightly, since a filler phrase like this just links two sections.",
          "Sharpen your attention: a signpost like this usually flags a key idea coming next.",
          "Write the phrase down carefully so you can quote the professor accurately later."
        ],
        "answer": 1,
        "explain": "Signpost phrases mark the material you’ll be scored on. ‘Here’s what’s interesting’ is a flare that an important point follows; the smart move is to listen harder — not to relax, and not to waste a line transcribing the signpost itself."
      },
      {
        "type": "choose",
        "q": "Halfway through, you’ve caught the main concept and one clear example. What’s the best mindset for the rest?",
        "options": [
          "You have enough — one clear example really proves the point.",
          "Go back and refine the wording of the first example so you can report it precisely.",
          "Actively listen for a second example, since lectures usually give two."
        ],
        "answer": 2,
        "explain": "These lectures almost always use two examples. Settling for one leaves a gap in your notes and a thin summary, and polishing the wording of the first steals attention from the second; staying alert for ‘second…’ or ‘another case…’ catches the support you need."
      },
      {
        "type": "rewrite",
        "prompt": "A student’s notes read as below. Rewrite them into a clear main-concept-plus-examples structure:",
        "weak": "fox, desert, water, owl, hearing, cold, night, 1998 study, Dr Lane",
        "model": "MAIN: animals active at night to avoid heat/save water. ex1: desert fox — hunts at night, loses less water. ex2: owl — silent flight + sharp hearing suit darkness.",
        "why": "The rewrite recovers the concept the loose words were orbiting and sorts the details under two labelled examples — exactly the shape a 60-second summary needs. The date and the researcher’s name were never key ideas."
      },
      {
        "type": "bank",
        "intro": "Signposts to train your ear on:",
        "items": [
          {
            "phrase": "‘Today I want to focus on…’",
            "use": "the main concept is arriving — capture it"
          },
          {
            "phrase": "‘For example / A good illustration is…’",
            "use": "an example you’ll be graded on"
          },
          {
            "phrase": "‘The first… / Second…’",
            "use": "the two supporting points are being counted off"
          },
          {
            "phrase": "‘But here’s the catch / what’s interesting…’",
            "use": "a key twist or complication is next"
          },
          {
            "phrase": "‘In other words…’",
            "use": "the professor is restating the core idea more simply"
          }
        ]
      },
      {
        "type": "drill",
        "kind": "retell",
        "prompt": "The examiner will give a short academic talk. Listen once, taking notes. Then speak for 60 seconds giving only the main concept and the two main examples — nothing else.",
        "examiner": "This is a TOEFL listening drill. Give this short talk once, in a lecturing voice, word for word: 'Today's idea is mimicry, where one species copies the appearance of another to survive. Take the hoverfly. It's harmless, but its yellow and black stripes make birds think it's a wasp, so they leave it alone. A second example is the viceroy butterfly, which looks almost identical to the monarch. Monarchs taste bitter to birds, so birds that learn to avoid monarchs avoid viceroys too.' Then say: 'Now explain the main concept and the two examples.' Wait for their answer, then close the drill.",
        "tip": "Before you press play, write ‘MAIN:’ and two empty ‘ex’ bullets. Priming the page this way makes your ear reach for exactly those three things instead of drowning in detail."
      }
    ]
  },
  "toefl_synthesis": {
    "id": "toefl_synthesis",
    "title": "Read–listen synthesis",
    "tag": "Connect the passage to the talk (Tasks 2 & 3)",
    "icon": "Layers",
    "matchLabels": [
      "Topic Development",
      "Language Use",
      "Integrated task"
    ],
    "goal": "Explicitly connect the reading to the listening — state what the passage says, then how the conversation or lecture challenges, supports or illustrates it.",
    "whatExaminersWant": [
      "A clear statement of the reading’s point before you bring in the listening.",
      "An explicit relationship: the speaker agrees with / objects to / illustrates the reading.",
      "Reporting that keeps the two sources distinct — ‘the reading claims… the professor counters…’.",
      "Balanced coverage: don’t spend 50 seconds on the passage and 10 on the talk."
    ],
    "teach": [
      {
        "h": "Reading first, then the link",
        "body": "Tasks 2 and 3 are about the relationship between two sources. Open with the reading’s point in one or two sentences, then pivot to the listening with a connecting verb. The grader must hear the join — not two summaries sitting side by side.",
        "examples": {
          "bad": "The reading is about a new rule. The professor talks about plants. (Two islands, no bridge.)",
          "good": "The reading announces a new rule that students must register in person. The woman in the conversation strongly objects to this, for two reasons."
        }
      },
      {
        "h": "Name the relationship with the right verb",
        "body": "The connection is usually one of: the listening opposes the reading (Task 2 campus-announcement conversations often do this), or it illustrates/exemplifies a concept the reading defined (Task 3 academic). Pick the verb that fits: challenges, disputes, supports, exemplifies, illustrates, elaborates on.",
        "examples": {
          "bad": "The professor says some stuff about the reading.",
          "good": "The professor illustrates this concept with two real-world examples."
        }
      },
      {
        "h": "Keep the sources distinct",
        "body": "A common failure is blurring who said what. Use clear attribution tags throughout — ‘According to the reading…’, ‘However, the lecturer argues…’, ‘She points out that…’ — so the grader always knows the source. This also protects your content accuracy, since you won’t accidentally credit the reading with the lecture’s idea.",
        "examples": {
          "bad": "They think it’s a bad idea because it costs too much and also the examples prove it.",
          "good": "The reading proposes the plan; the student, however, thinks it’s a bad idea because of the cost."
        }
      },
      {
        "h": "Budget your 60 seconds",
        "body": "Roughly: 10–15 seconds on the reading, then 40–45 seconds on the listening and how it relates. The listening is where the development lives, so never let the passage eat your time. A quick reading setup, a clear pivot, then detail from the talk."
      }
    ],
    "exercises": [
      {
        "type": "choose",
        "q": "In a Task 2 campus item, the reading announces a new policy and a student speaks about it. What is the listening most likely doing?",
        "options": [
          "Expressing an opinion (often an objection) with two reasons.",
          "Restating the announced policy in the speaker’s own clearer words.",
          "Raising a separate campus issue that the announcement didn’t mention."
        ],
        "answer": 0,
        "explain": "Task 2 conversations almost always have a speaker react to the announcement — usually disagreeing — and give two reasons. Your job is to state the policy, then report that stance and its reasons; the speaker neither simply re-words the notice nor wanders onto an unrelated issue."
      },
      {
        "type": "choose",
        "q": "Which sentence best bridges the reading and the lecture?",
        "options": [
          "The reading and the lecture both explore how human memory works in everyday situations.",
          "The reading defines ‘the bystander effect’, and the professor illustrates it with two experiments from his own research.",
          "The reading introduces a key idea, and then the lecture goes on to add more detail about it."
        ],
        "answer": 1,
        "explain": "The option where the reading defines ‘the bystander effect’ and the professor illustrates it with two experiments names the reading’s concept and then uses a connecting verb (‘illustrates’) plus a preview of the support. The ones that merely note a shared topic (‘how memory works’) or a vague ‘adds more detail’ sound reasonable but give no specific relationship or concept — the exact thing graders look for."
      },
      {
        "type": "choose",
        "q": "You’ve spent 45 of your 60 seconds carefully explaining the reading passage. What has gone wrong?",
        "options": [
          "Nothing at all — a genuinely careful, thorough summary of the reading passage is exactly the goal.",
          "You should probably have skipped the reading and gone straight into the lecture.",
          "The balance is off; the listening (where the development lives) now has too little time."
        ],
        "answer": 2,
        "explain": "Tasks 2 and 3 are scored on the relationship and on the listening’s content. Over-investing in the reading starves the part that carries the most credit — but skipping the reading removes the setup the relationship needs; a tight 10–15 second reading setup leaves room for the talk."
      },
      {
        "type": "rewrite",
        "prompt": "This answer lists two summaries with no connection. Rewrite the opening to bridge them:",
        "weak": "The reading is about a plan to close the library early. The students in the conversation talk about studying and the gym.",
        "model": "The reading announces that the library will start closing two hours earlier to save money. The two students, however, strongly disagree with this decision, and the man gives two reasons why it will actually hurt students more than it helps.",
        "why": "The rewrite states the reading’s point precisely, then pivots with ‘however’ and a connecting verb to the students’ stance, previewing the two reasons — turning two disconnected summaries into a synthesis the grader can follow."
      },
      {
        "type": "bank",
        "intro": "Connecting phrases that make the relationship explicit:",
        "items": [
          {
            "phrase": "According to the reading, …",
            "use": "attribute the passage’s point"
          },
          {
            "phrase": "The professor, however, challenges this by…",
            "use": "signal the lecture opposes the reading"
          },
          {
            "phrase": "She illustrates this concept with two examples:",
            "use": "signal the lecture exemplifies the reading (Task 3)"
          },
          {
            "phrase": "The man disagrees, mainly because…",
            "use": "report a speaker’s stance + reason (Task 2)"
          },
          {
            "phrase": "This directly supports the idea that…",
            "use": "link an example back to the reading’s concept"
          }
        ]
      },
      {
        "type": "drill",
        "kind": "retell",
        "prompt": "The examiner will read a short claim, then a speaker's response to it. Speak for 60 seconds: state the claim in one sentence, then spend the rest on how the speaker responds, using at least two connecting verbs (‘challenges’, ‘disputes’, ‘supports’).",
        "examiner": "This is a TOEFL read-and-listen synthesis drill. Read this claim aloud, word for word: 'Some people argue that working from home makes employees less productive, because they are distracted and lose contact with colleagues.' Then say: 'Now listen to a speaker's response.' Then say, word for word: 'I disagree. Studies of large companies found that remote staff completed more work, because they spent less time commuting. And with video calls, teams stay in touch every day.' Then say: 'Now explain how the speaker responds to the claim.' Wait for their answer, then close the drill.",
        "tip": "If a listener couldn’t tell, from your answer alone, which idea came from the article and which from the video, add more attribution tags — ‘the article claims’, ‘the speaker counters’ — and try again."
      }
    ]
  },
  "toefl_summary": {
    "id": "toefl_summary",
    "title": "Lecture summary (Task 4)",
    "tag": "Organise a listen-only academic summary",
    "icon": "Presentation",
    "matchLabels": [
      "Topic Development",
      "Language Use",
      "Delivery"
    ],
    "goal": "Turn a single listen-only lecture into a well-ordered 60-second summary: the concept, then each supporting example in clear sequence.",
    "whatExaminersWant": [
      "The lecture’s central concept or term stated up front in your own words.",
      "Each example presented in order, with a connective between them.",
      "Clear progression — the grader can hear ‘first point… second point…’.",
      "No reading to lean on, so your structure must carry the whole answer."
    ],
    "teach": [
      {
        "h": "Open with the concept or term",
        "body": "Task 4 has no reading — just a lecture, often defining a concept and illustrating it with two examples. Start by naming the concept and giving a one-line definition in your own words. This frames everything that follows and shows you grasped the point, not just the details.",
        "examples": {
          "bad": "So the professor talked about some examples of, um, animal behaviour.",
          "good": "The lecture explains ‘convergent evolution’ — when unrelated species independently develop similar traits because they face similar environments."
        }
      },
      {
        "h": "Sequence the examples with connectives",
        "body": "After the concept, lay out the two examples in a visible order. Use sequencing connectives so the grader hears the structure: ‘The professor’s first example is…’, ‘Her second example is…’. This single move is what separates a rambling 3 from an organised 4 on this task.",
        "examples": {
          "bad": "There’s the shark thing and also dolphins have the shape too and birds and bats.",
          "good": "Her first example is sharks and dolphins, which both evolved a streamlined body for fast swimming. Her second is birds and bats, which independently evolved wings for flight."
        }
      },
      {
        "h": "Let structure do the work",
        "body": "Because there’s no passage, your organisation is the only scaffolding. A reliable shape is: concept + definition (sentence 1), example 1 explained (sentences 2–3), example 2 explained (sentences 4–5), one-line close. Rehearse this template so under pressure you’re filling a frame, not inventing an order."
      }
    ],
    "exercises": [
      {
        "type": "choose",
        "q": "A Task 4 lecture defines a term and gives two examples. How should you open your summary?",
        "options": [
          "By naming the concept/term and defining it in your own words.",
          "By going straight into the first example, which saves time and sounds concrete.",
          "By previewing both examples first, then explaining each one in turn afterwards."
        ],
        "answer": 0,
        "explain": "Naming and defining the concept first frames the whole answer and shows comprehension. Leading with an example leaves the grader guessing what it illustrates, and listing both upfront delays the development the concept should anchor."
      },
      {
        "type": "choose",
        "q": "Which best shows the clear progression graders want in Task 4?",
        "options": [
          "The professor discussed examples involving both plants and animals.",
          "The professor’s first example is the cactus; her second example is the camel.",
          "She gave two examples, a cactus and a camel, to illustrate it."
        ],
        "answer": 1,
        "explain": "Sequencing connectives (‘first example… second example’) make the structure audible, which is exactly what Topic Development rewards here. Saying the professor ‘discussed examples of plants and animals’, or that ‘she gave two examples, a cactus and a camel’, names the same examples but blurs them together without signposting the order."
      },
      {
        "type": "choose",
        "q": "Why is organisation especially critical on Task 4 compared with Tasks 2 and 3?",
        "options": [
          "Because Task 4’s prep time is shorter, leaving far less room to plan the sequence.",
          "Because the Task 4 lecture tends to be denser, so its ideas are much harder to hold in the right order.",
          "Because there’s no reading passage, so your structure is the only scaffolding for the content."
        ],
        "answer": 2,
        "explain": "Tasks 2 and 3 give you a reading to anchor the answer; Task 4 is listen-only, so if your own sequencing is weak the summary collapses into a list of half-remembered details. It isn’t about density or prep length — the absent passage is what makes your structure carry the whole response."
      },
      {
        "type": "rewrite",
        "prompt": "Rewrite this jumbled Task 4 answer so it opens with the concept and sequences the examples:",
        "weak": "There were these birds that store food, and also squirrels do it too, and it’s about remembering where things are, something with memory.",
        "model": "The lecture is about ‘spatial memory’ — an animal’s ability to remember specific locations. The professor’s first example is the Clark’s nutcracker, a bird that hides thousands of seeds and recalls where each one is months later. Her second example is the grey squirrel, which relocates buried nuts using the same kind of spatial recall.",
        "why": "The rewrite leads with the named concept and a definition, then labels two sequenced examples — converting a vague cluster of details into the clear concept-then-examples progression Task 4 is scored on."
      },
      {
        "type": "bank",
        "intro": "A Task 4 frame to rehearse until it’s automatic:",
        "items": [
          {
            "phrase": "The lecture explains the concept of…, which means…",
            "use": "sentence 1: name + define the concept"
          },
          {
            "phrase": "The professor’s first example is…",
            "use": "launch example 1 in sequence"
          },
          {
            "phrase": "This shows the concept because…",
            "use": "tie example 1 back to the definition"
          },
          {
            "phrase": "Her second example is…",
            "use": "launch example 2 in sequence"
          },
          {
            "phrase": "So, these two examples together illustrate…",
            "use": "one-line close that names the concept again"
          }
        ]
      },
      {
        "type": "drill",
        "kind": "retell",
        "prompt": "The examiner will explain one idea with two examples. Listen once. Then speak for 60 seconds using the frame: concept + definition, first example, second example, one-line close. Use ‘first’ and ‘second’.",
        "examiner": "This is a TOEFL lecture-summary drill. Give this short explanation once, word for word: 'In psychology, the mere exposure effect means we tend to like things more simply because we have seen them often. For example, people who hear a new song several times on the radio usually rate it higher than when they first heard it. Another example is advertising: brands repeat the same logo again and again so that it feels familiar and trustworthy.' Then say: 'Now summarise the concept and the two examples.' Wait for their answer, then close the drill.",
        "tip": "No reading means no safety net — if you freeze, fall back on the frame rather than the facts. A clearly structured answer with slightly fuzzy detail scores better than perfect detail in a jumble."
      }
    ]
  },
  "toefl_reporting": {
    "id": "toefl_reporting",
    "title": "Reporting, not copying",
    "tag": "Relay the lecture — in your own words",
    "icon": "Quote",
    "matchLabels": [
      "Language Use",
      "Topic Development",
      "Integrated task"
    ],
    "goal": "Paraphrase the source and relay the LECTURE’s ideas (not the reading’s), using reporting verbs that attribute each point to the right speaker.",
    "whatExaminersWant": [
      "Your own words, not whole phrases lifted from the reading passage.",
      "The lecture’s content foregrounded — the reading is just setup.",
      "Varied, accurate reporting verbs: explains, argues, points out, counters.",
      "Correct attribution so no idea is credited to the wrong source."
    ],
    "teach": [
      {
        "h": "Report the lecture, not the reading",
        "body": "A classic TOEFL error: candidates re-read the passage aloud and barely mention the talk. But in the integrated tasks the listening carries the most weight — it reacts to, disputes or illustrates the reading. Spend most of your answer relaying what the SPEAKER said; the reading is context you set up in one or two sentences.",
        "examples": {
          "bad": "A 60-second answer that’s 45 seconds of the reading and 15 seconds of ‘and the professor agrees’.",
          "good": "A 15-second reading setup, then 45 seconds on the professor’s argument and examples."
        }
      },
      {
        "h": "Paraphrase, don’t lift",
        "body": "Repeating the passage’s exact phrases shows memorisation, not comprehension, and weakens Language Use. Recast each idea in your own words — change the structure, swap in synonyms, simplify. If you catch yourself reciting a whole sentence from the reading, stop and rephrase it.",
        "examples": {
          "bad": "The reading says ‘the proposed initiative will enhance pedestrian accessibility’.",
          "good": "The reading says the plan is meant to make it easier for people to get around on foot."
        }
      },
      {
        "h": "Use a range of reporting verbs",
        "body": "Reporting verbs attribute each idea and signal the relationship at once. ‘Explains’ and ‘says’ are fine, but ‘argues’, ‘points out’, ‘counters’, ‘disputes’, ‘elaborates’ and ‘illustrates’ carry more meaning and lift your Language Use. Choose the verb that matches what the speaker is actually doing.",
        "examples": {
          "bad": "The professor says this and the professor says that and then she says the other thing.",
          "good": "The professor first points out a flaw, then counters it with her own data, and finally illustrates the fix with an example."
        }
      }
    ],
    "exercises": [
      {
        "type": "choose",
        "q": "On an integrated task, which allocation of your 60 seconds is right?",
        "options": [
          "A short reading setup, then most of the time relaying the lecture.",
          "Most of the time on the reading, since it sets up everything, then a quick lecture nod.",
          "Two equal halves, giving both sources fair, balanced coverage."
        ],
        "answer": 0,
        "explain": "The listening carries the weight in integrated tasks and is usually what the reading is building toward. A brief reading setup followed by detailed reporting of the lecture is the correct balance; dwelling on the reading, or splitting time evenly, both starve the part that scores most."
      },
      {
        "type": "choose",
        "q": "Which best paraphrases ‘the reading states the measure will mitigate traffic congestion’?",
        "options": [
          "The reading states that the measure will mitigate the area’s traffic congestion.",
          "The reading says the plan should help reduce traffic jams.",
          "The reading argues the measure will mitigate congestion and ease road use overall."
        ],
        "answer": 1,
        "explain": "Genuine paraphrase recasts the idea in simpler, natural words (‘help reduce traffic jams’) and shows comprehension. Echoing the original’s key term ‘mitigate … congestion’, however neatly rephrased around it, leans on the source’s vocabulary rather than your own and weakens Language Use."
      },
      {
        "type": "choose",
        "q": "The professor disagrees with the reading and gives evidence against it. Which reporting verb fits best?",
        "options": [
          "dismisses",
          "questions",
          "counters"
        ],
        "answer": 2,
        "explain": "‘Counters’ precisely captures a speaker who pushes back with evidence against the reading. ‘Questions’ only raises doubt without arguing the case, and ‘dismisses’ implies waving the idea away rather than engaging its evidence — both understate what she actually does."
      },
      {
        "type": "rewrite",
        "prompt": "This answer lifts the reading and under-reports the lecture. Rewrite it to foreground the professor and paraphrase:",
        "weak": "The reading says ‘the university will implement a mandatory meal plan to foster community cohesion’. The professor talks about it.",
        "model": "The reading explains that the university wants to require all students to buy a meal plan, hoping it will bring the community closer together. The professor, however, disputes this: she argues it will actually push students apart, and she points out that forcing people to eat on campus just makes them resent the policy.",
        "why": "The reading is paraphrased into plain words and cut to one sentence of setup, then the answer pivots to the professor with two reporting verbs (‘disputes’, ‘points out’) that both attribute and characterise her stance — fixing both the copying and the under-reporting."
      },
      {
        "type": "bank",
        "intro": "Reporting verbs, matched to what the speaker is doing:",
        "items": [
          {
            "phrase": "explains / describes",
            "use": "the speaker lays out a concept neutrally"
          },
          {
            "phrase": "argues / claims",
            "use": "the speaker takes a position"
          },
          {
            "phrase": "points out",
            "use": "the speaker highlights a specific fact or flaw"
          },
          {
            "phrase": "counters / disputes",
            "use": "the speaker pushes back against the reading"
          },
          {
            "phrase": "illustrates / elaborates on",
            "use": "the speaker gives an example or expands a point"
          }
        ]
      },
      {
        "type": "drill",
        "kind": "retell",
        "prompt": "The examiner will read a short opinion, then someone's response to it. Speak for 60 seconds, but allow yourself only ONE sentence on the opinion — the rest must relay the responder's points, in your own words, using at least three different reporting verbs.",
        "examiner": "This is a TOEFL reporting drill. Read this opinion aloud, word for word: 'Universities should stop giving homework, because students learn more in class.' Then say: 'Now listen to a student's response.' Then say, word for word: 'I don't agree. Homework is where I practise what we covered, and it shows me what I haven't understood. Also, our classes are short, so there isn't time to do everything there.' Then say: 'Now report the student's view.' Wait for their answer, then close the drill.",
        "tip": "Record yourself and count: how many seconds on the reading vs the listening, and did any phrase come straight from the article? If the reading ran over 15 seconds or you quoted it, do it again tighter."
      }
    ]
  },
  "toefl_pacing": {
    "id": "toefl_pacing",
    "title": "Prep window & pacing",
    "tag": "Use 15/20/30s prep; fill 45/60s cleanly",
    "icon": "Hourglass",
    "matchLabels": [
      "Delivery",
      "Topic Development",
      "Fluency"
    ],
    "goal": "Turn the short prep windows into a usable skeleton and pace your answer so it fills the time without over- or under-running.",
    "whatExaminersWant": [
      "Prep spent planning structure, not scripting full sentences.",
      "An answer that gets to the point immediately — no slow wind-up.",
      "Time filled to near the end, finishing on a complete sentence.",
      "A steady pace that sounds unhurried even against the clock."
    ],
    "teach": [
      {
        "h": "Prep makes a skeleton, not a script",
        "body": "You get 15s (Task 1), 20s (Task 4) or 30s (Tasks 2–3). That’s only enough to note a structure: your position or the concept, plus two reason/example words. Trying to write full sentences backfires — you can’t finish them and reading them aloud flattens your Delivery. Note words, speak sentences.",
        "examples": {
          "bad": "Prep note: ‘I believe that students should be allowed to choose their own courses because it gives them more freedom and…’ (never finished, read robotically).",
          "good": "Prep note: ‘AGREE | 1 freedom–pick electives | 2 motivation–my friend’."
        }
      },
      {
        "h": "Get to the point in sentence one",
        "body": "A slow wind-up (‘Well, this is a really interesting and difficult question that many people…’) burns the seconds that should carry content. Answer the prompt in your first sentence and start developing immediately. Graders reward development, and development needs room.",
        "examples": {
          "bad": "That’s a tough question, and honestly there are so many angles, but if I had to pick…",
          "good": "I’d choose the library, and the first reason is simple: it’s quiet."
        }
      },
      {
        "h": "Pace to fill the window",
        "body": "Under-running (stopping at 30 of 45 seconds) signals thin content; over-running means the mic cuts you mid-idea. Plan two developed points so you naturally land near the end, and keep an even pace — rushing to cram everything in hurts Delivery as much as drying up does. If you’re ahead of time, add a detail to a point you already made rather than inventing a shaky new one.",
        "examples": {
          "bad": "Finishing a Task 1 answer at 28 seconds with ‘…so yeah, that’s it.’",
          "good": "A steady answer that lands a final clean sentence at about 43 seconds."
        }
      }
    ],
    "exercises": [
      {
        "type": "choose",
        "q": "You have 15 seconds of prep for Task 1. What should your notes look like?",
        "options": [
          "Your position plus two reason/example cue-words.",
          "Two full opening sentences, written out so you can read them aloud cleanly.",
          "As many ideas as you can brainstorm, so you’re sure not to run out of things to say."
        ],
        "answer": 0,
        "explain": "Fifteen seconds only buys a skeleton. Cue-words for your position and two reasons let you speak natural sentences on the fly; scripted sentences can’t be finished and sound robotic when read, while a long brainstorm gives you more than you can actually deliver."
      },
      {
        "type": "choose",
        "q": "A candidate consistently stops speaking at 30 of the 45 seconds. What’s the fix?",
        "options": [
          "Slow your pace right down so the same points stretch out longer.",
          "Plan a second developed reason with an example so there’s enough to say.",
          "Open with a fuller introduction so the first seconds carry more weight."
        ],
        "answer": 1,
        "explain": "Under-running is a content problem, not a speed or framing problem. A second developed point naturally fills the window with substance; stretching your pace just sounds laboured, and a longer intro delays the development graders are listening for."
      },
      {
        "type": "choose",
        "q": "With 10 seconds left you’ve made both your points cleanly. What’s the best move?",
        "options": [
          "Add a quick third reason to show the depth of your thinking.",
          "Wrap up now with a tidy closing sentence so you finish safely inside the time.",
          "Add one more concrete detail to a point you already made, then close."
        ],
        "answer": 2,
        "explain": "Extending a point you’ve already set up keeps the answer coherent and fills the time safely. Launching an unplanned third reason risks getting cut off mid-idea, and closing this early leaves several seconds of silence and a thinner answer."
      },
      {
        "type": "rewrite",
        "prompt": "Rewrite this slow opening so it gets to the point immediately:",
        "weak": "Um, well, that’s a really interesting question and I think there are many different opinions, so let me think about which one I agree with more…",
        "model": "I agree that schools should start later in the morning, and my first reason is that teenagers simply aren’t alert at 7 a.m.",
        "why": "The weak version spends its most valuable seconds saying nothing. The rewrite answers the prompt and launches reason one in a single breath, protecting the time that should carry developed content."
      },
      {
        "type": "bank",
        "intro": "Shorthand for prep notes (write these, speak full sentences):",
        "items": [
          {
            "phrase": "AGREE / DISAGREE / PREFER A",
            "use": "lock your position instantly"
          },
          {
            "phrase": "1 … / 2 …",
            "use": "two reason cue-words, numbered"
          },
          {
            "phrase": "ex: (one word)",
            "use": "a trigger word for each example"
          },
          {
            "phrase": "CONCEPT = …",
            "use": "Task 4: the term you’ll define"
          },
          {
            "phrase": "READ ↔ LISTEN",
            "use": "Tasks 2–3: remind yourself to pivot, not re-read"
          }
        ]
      },
      {
        "type": "drill",
        "prompt": "Set a visible timer. Give yourself exactly 15 seconds to prep this prompt, then speak for 45: ‘Do you prefer to receive feedback immediately or after some time?’ Aim to finish a clean sentence between 43 and 45 seconds — not before, not cut off.",
        "tip": "Record it and check the end timestamp. If you dried up early, you needed a second developed reason; if you were cut off, you started a point you had no time to finish. Adjust and run it again."
      }
    ]
  },
  "toefl_accuracy": {
    "id": "toefl_accuracy",
    "title": "Content accuracy",
    "tag": "Get the stimulus right (optional)",
    "icon": "Scale",
    "matchLabels": [
      "Topic Development",
      "Integrated task",
      "Content accuracy"
    ],
    "goal": "Protect your integrated score by relaying the stimulus’s key ideas accurately — right source, right stance, right examples.",
    "whatExaminersWant": [
      "Key ideas from the reading and listening reported correctly, not guessed.",
      "The right stance attributed to the right speaker (agree vs disagree).",
      "No invented details that weren’t in the stimulus.",
      "Fluent delivery that doesn’t come at the cost of factual accuracy."
    ],
    "teach": [
      {
        "h": "Accuracy is scored on integrated tasks",
        "body": "On Tasks 2–4, graders don’t only judge how you speak — they check whether you got the content right. Misstating a key idea (saying the professor agreed when she objected, or inventing a reason she never gave) is penalised directly, no matter how fluent you sound. Smooth but wrong loses to plain but right.",
        "examples": {
          "bad": "Confidently reporting ‘the student loves the new plan’ when the student spent the whole conversation attacking it.",
          "good": "‘The student is strongly against the plan’ — matching what was actually said."
        }
      },
      {
        "h": "Check the stance before you speak",
        "body": "The most costly accuracy error is flipping a speaker’s position. In your prep, mark each speaker with a quick +/– for their stance before the mic opens. A single wrong ‘agrees/disagrees’ can unravel your whole answer, because every reason you then report is attached to the wrong side.",
        "examples": {
          "bad": "Notes with no stance marker, so under pressure you guess the direction.",
          "good": "Prep note: ‘woman = AGAINST (–), 2 reasons’."
        }
      },
      {
        "h": "Don’t invent to fill time",
        "body": "If you can’t remember a detail, paraphrase what you do remember rather than fabricating. Invented content that contradicts the stimulus hurts accuracy; a slightly thinner but correct answer is safer. Say what the speaker actually argued, even if you can only recall one of the two examples clearly.",
        "examples": {
          "bad": "Making up a second example (‘and she also mentioned cost’) that the professor never raised.",
          "good": "‘Her main example was the migration study; I’ll focus on that,’ reporting only what was there."
        }
      }
    ],
    "exercises": [
      {
        "type": "choose",
        "q": "You deliver a smooth, fluent answer but you said the professor supported the reading when she actually argued against it. What happens to your score?",
        "options": [
          "It drops, because misstating a key idea is penalised on integrated tasks.",
          "Only your Delivery score dips, as the ideas are all still present.",
          "It holds up, since fluent delivery weighs most on these tasks."
        ],
        "answer": 0,
        "explain": "Integrated tasks are scored partly on content accuracy. Flipping the professor’s stance is a misstated key idea and lowers the score regardless of how fluently it was delivered — fluency doesn’t rescue it, and the hit isn’t confined to Delivery."
      },
      {
        "type": "choose",
        "q": "What’s the best insurance against flipping a speaker’s position under pressure?",
        "options": [
          "Default to assuming the speaker disagrees — it’s more common.",
          "Mark each speaker’s stance with a quick +/– in your prep notes.",
          "Commit to the stance you first hear and trust your memory."
        ],
        "answer": 1,
        "explain": "A stance marker written during prep fixes the direction before the mic opens, so every reason you report attaches to the correct side. Trusting memory under pressure is exactly when the flip happens, and defaulting to ‘disagrees’ will eventually land on the wrong case."
      },
      {
        "type": "choose",
        "q": "You can only clearly remember one of the lecture’s two examples. What’s the safest move?",
        "options": [
          "Add a plausible second example that fits the topic, so the answer sounds complete.",
          "Mention a second example but admit you can’t recall it.",
          "Report the one example you remember accurately and develop it."
        ],
        "answer": 2,
        "explain": "A correct, developed single example protects your accuracy; a fabricated one contradicts the stimulus and is penalised. Flagging a second example you can’t report adds nothing and highlights the gap — better to develop the one you genuinely remember."
      },
      {
        "type": "rewrite",
        "prompt": "This answer misattributes the stance. Rewrite it to report the content accurately (the student is AGAINST the policy):",
        "weak": "The student is happy about the new parking policy and thinks it’s a great idea because it will be convenient.",
        "model": "The student is actually opposed to the new parking policy. He argues it’s a bad idea because the new lot is too far from the classrooms, so it will make students late rather than help them.",
        "why": "The rewrite corrects the flipped stance (happy → opposed) and attaches a reason that matches it, restoring content accuracy — the thing that was quietly sinking the original no matter how it was delivered."
      },
      {
        "type": "bank",
        "intro": "Accuracy-check habits to build into prep:",
        "items": [
          {
            "phrase": "+ / –",
            "use": "mark each speaker’s stance the moment you hear it"
          },
          {
            "phrase": "who said it?",
            "use": "label every note R (reading) or L (listening)"
          },
          {
            "phrase": "two slots for examples",
            "use": "so a missing one is obvious, not filled by invention"
          },
          {
            "phrase": "‘actually’ / ‘in fact’",
            "use": "flag a point that corrects or contradicts the reading"
          },
          {
            "phrase": "report, don’t guess",
            "use": "paraphrase what you remember; never fabricate detail"
          }
        ]
      },
      {
        "type": "drill",
        "kind": "retell",
        "prompt": "The examiner will play two speakers who disagree. Note each speaker's position. Then speak for 60 seconds reporting who held which position and one reason each.",
        "examiner": "This is a TOEFL accuracy drill. Read this short discussion aloud, word for word, naming each speaker: 'Maria says: I think the library should stay open until midnight, because many students work during the day and can only study late. James says: I disagree. Keeping it open costs too much, and the money would be better spent on new books.' Then say: 'Now report who held which position, with one reason each.' Wait for their answer, then close the drill.",
        "tip": "The fastest way to lose integrated marks is confidently crediting the wrong speaker. If your +/– markers were right, your report almost always is — so make marking stance the very first thing you do when a speaker starts."
      }
    ]
  }
};
const order = ["toefl_independent","toefl_notetaking","toefl_listening","toefl_synthesis","toefl_summary","toefl_reporting","toefl_pacing","toefl_accuracy","fluency","vocabulary","grammar","pronunciation"];
export default { lessons, order };
