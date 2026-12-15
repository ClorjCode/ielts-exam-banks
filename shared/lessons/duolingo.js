// Duolingo English Test (DET) Speaking lessons (authored). AI-scored, adaptive.
// Graded speaking tasks: Speak About the Photo, Read Then Speak, Interactive
// Speaking (zero-prep), plus the ungraded Speaking Sample video sent to schools.
// Six criteria: Content · Discourse Coherence · Fluency · Grammar · Lexis ·
// Pronunciation. Shared language lessons resolve from _shared. See
// specs/lesson-coverage.md.
const lessons = {
  "det_photo": {
    "id": "det_photo",
    "title": "Speak About the Photo",
    "tag": "20s prep · describe for 90s",
    "icon": "Image",
    "matchLabels": [
      "Content",
      "Discourse Coherence",
      "Lexis",
      "Speak About the Photo"
    ],
    "goal": "Describe a photo to someone who can’t see it, filling the full 90 seconds with people, objects, actions, relationships and a sensible inference.",
    "whatExaminersWant": [
      "You use the whole 90 seconds — stopping at 30 seconds leaves marks on the table.",
      "You cover more than the obvious: not just what’s there, but what people are doing and why.",
      "Clear ordering — you move through the image in a logical sweep, not at random.",
      "Precise, concrete vocabulary for what you can actually see."
    ],
    "teach": [
      {
        "h": "Describe it to a blind listener",
        "body": "The AI rewards content and detail, so imagine the listener cannot see the photo at all. Your job is to rebuild the image in their mind. That mindset forces you to name things explicitly instead of pointing at “this” and “that”.",
        "examples": {
          "bad": "There is a person here and some stuff around them.",
          "good": "In the foreground, a young woman in a red apron is standing behind a wooden market stall, arranging oranges into a pyramid."
        }
      },
      {
        "h": "Use a five-layer sweep",
        "body": "Give yourself a fixed running order so you never freeze: (1) the setting, (2) the people, (3) the objects, (4) the actions, (5) the relationships and an inference. Walking these five layers alone fills 90 seconds.",
        "examples": {
          "bad": "A kitchen. People cooking. Nice.",
          "good": "The setting is a busy home kitchen. Two people — a man and a teenager — are working side by side. On the counter there are vegetables and a chopping board. They’re preparing a meal together, which suggests it might be a family dinner."
        }
      },
      {
        "h": "Spend your 20 seconds choosing an order, not words",
        "body": "You cannot script 90 seconds in 20. Instead, decide your sweep: where you’ll start and where you’ll end. A plan of “setting → left person → right person → what they’re doing → why” beats a half-written sentence."
      },
      {
        "h": "Infer at the end, don’t stall at the start",
        "body": "Finish strong with a guess the picture supports: how someone feels, what happens next, why they’re there. Signal it as a guess — “it looks as though…”, “they seem to be…” — so you’re never wrong, only reasonable."
      }
    ],
    "exercises": [
      {
        "type": "choose",
        "q": "The photo shows a woman smiling at a laptop in a café. Which opening best fits ‘describe it to someone who can’t see it’?",
        "options": [
          "This looks like a café scene. A woman in her thirties is sitting at a small round table, smiling at an open laptop with a coffee cup beside her.",
          "She looks genuinely happy and relaxed, as if she’s enjoying a calm, private moment to herself in a bright, comfortable spot, completely absorbed in whatever she is doing."
        ],
        "answer": 0,
        "explain": "The café-scene opening rebuilds the image — place, person, objects, action — so a listener who can’t see it can picture it. Saying she looks happy and relaxed describes your reaction, not the photo."
      },
      {
        "type": "choose",
        "q": "You’ve described everything visible and 40 seconds remain. What’s the best use of the rest?",
        "options": [
          "Add relationships and an inference: why she might be there, how she seems to feel, what she could be doing.",
          "Finish with a neat summary sentence and stop, since you’ve covered everything visible.",
          "Go back over the things you’ve already mentioned, restating them to make sure they were clear."
        ],
        "answer": 0,
        "explain": "Content and length both score. Pushing into relationships and a supported inference fills the time with new, gradable detail — a tidy recap or an early finish add nothing new to grade."
      },
      {
        "type": "rewrite",
        "prompt": "This description is too thin and stops far too soon. Rebuild it as a fuller opening:",
        "weak": "There are some children. They are playing. It is outside.",
        "model": "The photo is taken outdoors in what looks like a park. In the centre, three primary-school-aged children are playing together on the grass — one is kicking a football while the other two chase after it, all of them laughing.",
        "why": "It names the setting, the number and type of people, their precise actions, and a detail (‘laughing’) that sets up an inference — far more gradable content than the vague original."
      },
      {
        "type": "bank",
        "intro": "Spatial and sequencing phrases to pace a 90-second description:",
        "items": [
          {
            "phrase": "in the foreground / in the background",
            "use": "place things in depth"
          },
          {
            "phrase": "on the left-hand side / to the right of them",
            "use": "move across the image clearly"
          },
          {
            "phrase": "what stands out most is …",
            "use": "lead with the focal point"
          },
          {
            "phrase": "it looks as though / they seem to be …",
            "use": "make a safe inference"
          },
          {
            "phrase": "judging by their expressions …",
            "use": "ground a guess in visible evidence"
          }
        ]
      },
      {
        "type": "drill",
        "prompt": "Picture a photo of a crowded train platform at rush hour. Speak for a full 90 seconds: sweep through setting, people, objects, actions, then finish with an inference about how the commuters feel. Don’t stop early.",
        "tip": "Glance at a clock. If you reach 60 seconds with things left to say, you’re pacing well; if you dry up at 30, you skipped the relationships-and-inference layer — go back to it."
      }
    ]
  },
  "det_circumlocution": {
    "id": "det_circumlocution",
    "title": "Circumlocution & Paraphrase",
    "tag": "Name it even when the word escapes you",
    "icon": "Shuffle",
    "matchLabels": [
      "Lexis",
      "Content",
      "Fluency",
      "Circumlocution"
    ],
    "goal": "When you don’t have the exact word, describe what it looks like, what it’s made of, or what it does — and keep talking instead of freezing.",
    "whatExaminersWant": [
      "You stay fluent when a word escapes you, rather than falling silent.",
      "You convey the meaning precisely by describing function, shape or category.",
      "Your paraphrase sounds deliberate, not like panic.",
      "You protect both Lexis and Content — the idea still lands."
    ],
    "teach": [
      {
        "h": "A missing word is not a dead end",
        "body": "Native speakers paraphrase constantly. If ‘corkscrew’ won’t come, you say “the tool you use to open a wine bottle”. On an adaptive, AI-scored test, a smooth paraphrase keeps your fluency intact and still shows you can manage meaning.",
        "examples": {
          "bad": "It’s a… a… I don’t know the word. [silence]",
          "good": "It’s that small metal tool you twist into a cork to pull it out of a wine bottle."
        }
      },
      {
        "h": "Use the three describers",
        "body": "Reach for one of three routes: what it looks like (shape, size, colour), what it’s made of, or what it’s for / what it does. ‘What it does’ is the most powerful — function almost always identifies an object.",
        "examples": {
          "bad": "A spatula… no idea.",
          "good": "It’s a flat kitchen tool, usually plastic or metal, that you use to flip food in a pan."
        }
      },
      {
        "h": "Start the sentence before you’ve solved it",
        "body": "Don’t wait silently for the word. Begin with a frame — “it’s a kind of…”, “it’s the thing that…” — and let the description carry you. Starting out loud buys thinking time without a pause."
      },
      {
        "h": "Category first, then detail",
        "body": "Place the thing in a family first (“it’s a type of vehicle / fruit / machine”), then narrow it. The listener locks onto the category immediately, so even a rough description communicates."
      }
    ],
    "exercises": [
      {
        "type": "choose",
        "q": "You can’t recall the word ‘stethoscope’. Which is the best circumlocution?",
        "options": [
          "It’s one of those tools a doctor carries around and uses on patients when examining them.",
          "It’s that instrument doctors wear around their neck and put on your chest to listen to your heartbeat.",
          "It’s a piece of medical equipment, the sort of thing you’d always see a doctor using when they examine someone in a hospital."
        ],
        "answer": 1,
        "explain": "It gives category (a medical instrument), appearance (worn round the neck) and function (listening to the heartbeat) — the listener identifies it at once, and your fluency never breaks."
      },
      {
        "type": "choose",
        "q": "Which opener best buys you thinking time while you paraphrase?",
        "options": [
          "Hmm, let me think…",
          "Give me a second…",
          "It’s a kind of…"
        ],
        "answer": 2,
        "explain": "‘It’s a kind of…’ starts the sentence out loud and commits you to the category route, so you keep speaking while your brain finds the detail. The others just stall — a pause dressed up as a phrase still costs fluency marks."
      },
      {
        "type": "rewrite",
        "prompt": "The speaker froze on a word. Rewrite the turn so they paraphrase instead:",
        "weak": "I needed a… a… the thing, you know, the… I can’t remember. Never mind.",
        "model": "I needed a — it’s a kind of ladder, but it folds flat, the sort you stand on to reach a high shelf. A step-ladder, that’s it.",
        "why": "It opens with a frame, uses category (‘a kind of ladder’) plus function (‘to reach a high shelf’), and keeps talking — the meaning lands even before the exact word arrives."
      },
      {
        "type": "bank",
        "intro": "Circumlocution frames — keep two or three ready to fire:",
        "items": [
          {
            "phrase": "it’s a kind of / a type of …",
            "use": "give the category first"
          },
          {
            "phrase": "it’s the thing you use to …",
            "use": "describe by function"
          },
          {
            "phrase": "it looks a bit like …, but …",
            "use": "describe by appearance"
          },
          {
            "phrase": "it’s made of … and it’s used for …",
            "use": "material plus purpose"
          },
          {
            "phrase": "you’d find it in … / a … would have one",
            "use": "describe by context"
          }
        ]
      },
      {
        "type": "drill",
        "prompt": "Describe each of these WITHOUT naming it, so a listener could guess: a kettle, a seatbelt, a referee. Spend about 20 seconds on each, using category + function.",
        "tip": "If the exact word pops into your head mid-description, add it at the end (‘…a kettle, basically’) — but the description should stand on its own without it."
      }
    ]
  },
  "det_read_then_speak": {
    "id": "det_read_then_speak",
    "title": "Read Then Speak",
    "tag": "20s to plan · answer the prompt for 90s",
    "icon": "FileText",
    "matchLabels": [
      "Content",
      "Discourse Coherence",
      "Grammar",
      "Read Then Speak"
    ],
    "goal": "Use the 20 seconds and the on-screen bullet prompts to structure a well-developed 90-second answer with reasons and examples.",
    "whatExaminersWant": [
      "You address the question and every on-screen bullet point.",
      "A clear structure — opening, developed middle, brief close.",
      "Each point is developed with a reason or an example, not just stated.",
      "You read the prompt accurately and don’t drift off-topic."
    ],
    "teach": [
      {
        "h": "The bullets are your free outline",
        "body": "The screen shows the question plus two or three guiding bullets. They are a gift: answer them in order and your structure is built for you. In your 20 seconds, assign one idea to each bullet rather than scripting sentences.",
        "examples": {
          "bad": "[Ignores the bullets, talks generally about the topic and runs out of things to say at 30 seconds.]",
          "good": "[Takes the three bullets — ‘a place you visited / why you went / whether you’d return’ — and spends ~30 seconds on each.]"
        }
      },
      {
        "h": "Develop every point — PEE",
        "body": "Don’t just name a point; develop it. Use Point → Explain → Example. “I’d recommend it (point) because it’s so quiet (explain) — for instance, you can read on the beach without a single interruption (example).” That depth is Content.",
        "examples": {
          "bad": "It was good. I liked the food.",
          "good": "The food was the highlight for me, mainly because everything was so fresh — for example, the seafood was caught that same morning."
        }
      },
      {
        "h": "Open and close deliberately",
        "body": "Begin by reframing the question into a one-line answer so the AI hears you’re on-topic. End with a short wrap — a recommendation or a final opinion — so the turn sounds finished, not cut off."
      },
      {
        "h": "Spend 20 seconds on an outline, not a script",
        "body": "You can’t write 90 seconds in 20. Note one keyword per bullet and your opening line. You’ll speak more naturally from keywords than from half-remembered full sentences."
      }
    ],
    "exercises": [
      {
        "type": "choose",
        "q": "The prompt is ‘Describe a hobby you enjoy’ with bullets: what it is · how you started · why you recommend it. What’s the best plan for your 20 seconds?",
        "options": [
          "Note one keyword for each bullet and your opening line.",
          "Plan a strong introduction and conclusion, and improvise the middle.",
          "Write out your opening sentence in full, word for word."
        ],
        "answer": 0,
        "explain": "One keyword per bullet gives you a three-part structure you can speak naturally for 90 seconds. Scripting one sentence wastes the prep and leaves the rest unplanned."
      },
      {
        "type": "choose",
        "q": "Which response develops the point rather than just stating it?",
        "options": [
          "I like photography a lot, I take photos all the time, I’ve got a decent camera, and it’s probably my favourite hobby and a big part of my week.",
          "I’m really into photography — mainly because it makes me notice small details I’d otherwise walk past, like the light on a building in the early morning."
        ],
        "answer": 1,
        "explain": "The ‘notice small details’ answer uses Point → Explain → Example: it gives a reason (‘notice small details’) and a concrete example (‘the light… in the early morning’). That development is what the Content criterion rewards."
      },
      {
        "type": "rewrite",
        "prompt": "This answer states points but never develops them. Rewrite one point using Point → Explain → Example:",
        "weak": "My favourite app is for maps. It is useful. I use it every day.",
        "model": "My favourite app is a maps app, and it’s genuinely indispensable — it saves me from getting lost in unfamiliar areas. Just last week, for example, it rerouted me around a closed road and still got me to a meeting on time.",
        "why": "It keeps the point but adds a reason (‘saves me from getting lost’) and a specific example (‘rerouted me… on time’), turning a flat statement into developed, gradable content."
      },
      {
        "type": "bank",
        "intro": "Structure signposts for a 90-second Read Then Speak answer:",
        "items": [
          {
            "phrase": "To answer the question directly, …",
            "use": "open on-topic in one line"
          },
          {
            "phrase": "The first thing worth mentioning is …",
            "use": "start the first bullet"
          },
          {
            "phrase": "On top of that / Another point is …",
            "use": "move to the next bullet"
          },
          {
            "phrase": "A good example of this would be …",
            "use": "develop with an example"
          },
          {
            "phrase": "So, all in all, I’d say …",
            "use": "close the turn cleanly"
          }
        ]
      },
      {
        "type": "drill",
        "prompt": "Prompt: ‘Describe a skill you would like to learn.’ Bullets: what the skill is · why you want it · how you’d start learning. Take 20 seconds to note one keyword each, then speak for 90 seconds, developing each bullet with Point → Explain → Example.",
        "tip": "Finish with the ‘all in all’ wrap. If you hit the third bullet with time to spare, add a second example rather than trailing into silence."
      }
    ]
  },
  "det_interactive": {
    "id": "det_interactive",
    "title": "Interactive Speaking: zero-prep",
    "tag": "Think on your feet, no prep time",
    "icon": "Timer",
    "matchLabels": [
      "Fluency",
      "Content",
      "Discourse Coherence",
      "Interactive Speaking"
    ],
    "goal": "Respond to each spoken question within 35 seconds with no prep, keeping going even when a question is hard or only half-understood.",
    "whatExaminersWant": [
      "You start speaking quickly — hesitation eats into your 35 seconds.",
      "You keep going fluently even if you didn’t fully catch the question.",
      "You handle questions that get progressively harder without collapsing.",
      "Each answer is relevant and developed, not a single word."
    ],
    "teach": [
      {
        "h": "Zero prep means buy time out loud",
        "body": "There’s no silent planning time here — you hear the question once and have 35 seconds total. So think out loud. A short reaction phrase (“That’s an interesting one…”) starts the clock in your favour and gives your brain a second to catch up.",
        "examples": {
          "bad": "[4 seconds of silence, then] Um… yes.",
          "good": "Oh, that’s a good question — I’d say the biggest change for me has definitely been…"
        }
      },
      {
        "h": "Caught only half the question? Answer the half",
        "body": "The questions are played once. If you miss a word, don’t freeze — answer the part you understood and keep moving. A confident, relevant answer to 80% of the question scores far better than silence over the missing 20%.",
        "examples": {
          "bad": "Sorry, I didn’t catch that. Can you repeat? [you can’t rewind]",
          "good": "If I understood right, you’re asking about weekends — for me, weekends are mostly about…"
        }
      },
      {
        "h": "The questions escalate — don’t panic",
        "body": "This task is adaptive: do well and the questions get harder and more abstract (‘why’, ‘what if’, ‘do you agree that…’). Treat a hard question as a good sign. Give an opinion and one reason; you don’t need a perfect answer, just a developed one."
      },
      {
        "h": "React → Answer → Reason, fast",
        "body": "A reliable 35-second shape: a short reaction to buy a beat, a direct answer, then one reason or example. It’s quick enough to deliver without prep and gives the AI relevant, connected content."
      }
    ],
    "exercises": [
      {
        "type": "choose",
        "q": "You hear a question once and catch most of it but miss one word. With 35 seconds and no replay, what’s best?",
        "options": [
          "Politely ask for the question to be repeated so that you can answer it fully and accurately.",
          "Answer the part you understood, signalling your assumption: ‘If you mean…, then…’.",
          "Pause for a moment to work out the exact word you missed before you start your answer."
        ],
        "answer": 1,
        "explain": "The question plays once and there’s no replay. Answering the understood part — and flagging your assumption — keeps you fluent and relevant, which is exactly what the task rewards."
      },
      {
        "type": "choose",
        "q": "Why is it a good sign when the Interactive questions start getting harder and more abstract?",
        "options": [
          "It’s a cue to keep your answers short and simple so you don’t get caught out.",
          "It means you’re starting to struggle, and the system is testing whether you’ll slip up.",
          "It means you’re performing well — the task is adaptive and raises difficulty in response."
        ],
        "answer": 2,
        "explain": "Interactive Speaking is adaptive: stronger performance pushes the difficulty up. Harder questions are feedback that you’re doing well — meet them with an opinion plus a reason."
      },
      {
        "type": "rewrite",
        "prompt": "This zero-prep answer stalls and stays thin. Rewrite it using React → Answer → Reason:",
        "weak": "Um… I… yes, I think so. Maybe. I don’t know.",
        "model": "That’s a tricky one — but yes, on balance I do think so, mainly because the benefits tend to outweigh the downsides in my experience.",
        "why": "It opens with a reaction to buy a beat, commits to a clear answer, and backs it with one reason — a complete, fluent 35-second turn with no dead air."
      },
      {
        "type": "bank",
        "intro": "Fast openers that buy a beat without sounding stuck:",
        "items": [
          {
            "phrase": "That’s a good / tricky question …",
            "use": "react and start the clock"
          },
          {
            "phrase": "If I understood you correctly, …",
            "use": "cover a half-heard question"
          },
          {
            "phrase": "Off the top of my head, I’d say …",
            "use": "commit to an answer fast"
          },
          {
            "phrase": "I suppose it depends, but on balance …",
            "use": "handle an abstract question"
          },
          {
            "phrase": "The main reason I say that is …",
            "use": "add a reason quickly"
          }
        ]
      },
      {
        "type": "drill",
        "kind": "free",
        "prompt": "The examiner will ask you three questions, one at a time, once only. Answer each within 35 seconds with React → Answer → Reason. The third is more abstract — meet it the same way. Each question appears below once the examiner has asked it.",
        "examiner": "This is a Duolingo Interactive Speaking drill. Ask these three questions ONE AT A TIME, word for word: (1) 'What did you do last weekend?' (2) 'Do you prefer working alone or in a team?' (3) 'Do you agree that technology makes us less social?' After each answer, ask the next question with no comment. After the third answer, close the drill.",
        "tip": "Start talking within two seconds every time. If you catch yourself going silent to plan, use an opener out loud instead — the clock never stops for you."
      }
    ]
  },
  "det_speaking_sample": {
    "id": "det_speaking_sample",
    "title": "Speaking Sample",
    "tag": "30s prep · up to 3 minutes, human-viewed",
    "icon": "Presentation",
    "matchLabels": [
      "Content",
      "Discourse Coherence",
      "Fluency",
      "Speaking Sample"
    ],
    "goal": "Sustain up to three minutes of coherent, well-organised speech on one topic — the video sample that admissions staff at schools actually watch.",
    "whatExaminersWant": [
      "You can keep going coherently for far longer than a 90-second task.",
      "A clear through-line — the talk builds, it doesn’t wander.",
      "Real examples and specifics that make you memorable to a human viewer.",
      "A composed, confident delivery — this one is watched, not just scored."
    ],
    "teach": [
      {
        "h": "This one is for human eyes",
        "body": "The Speaking Sample isn’t part of your numerical score — it’s an unscored video sent to the institutions you apply to. Admissions officers watch it. So beyond accuracy, it’s about coming across as clear, organised and personable for up to three minutes."
      },
      {
        "h": "Three minutes needs a map",
        "body": "You can’t improvise three coherent minutes. Use a simple map: a one-line position, three supporting chunks, and a short close. Think of it as three mini-answers stitched together — each with its own reason and example.",
        "examples": {
          "bad": "[One idea stated three different ways until the time runs out.]",
          "good": "[Position → chunk 1 with example → chunk 2 with example → chunk 3 with example → one-line close.]"
        }
      },
      {
        "h": "Concrete beats general",
        "body": "A human viewer remembers specifics, not generalities. Name the place, the moment, the number, the person. ‘A trip’ is forgettable; ‘a week volunteering at a rural school where I taught thirty kids’ is vivid.",
        "examples": {
          "bad": "I’ve had some good experiences that taught me a lot.",
          "good": "One summer I spent a week volunteering at a rural school, and teaching thirty restless ten-year-olds taught me more about patience than any job since."
        }
      },
      {
        "h": "Pace yourself across the time",
        "body": "Don’t sprint and finish at 45 seconds, or ramble and get cut off. Aim to reach your second chunk around the halfway mark. If you’re running short, add another example; if long, move to your close."
      }
    ],
    "exercises": [
      {
        "type": "choose",
        "q": "How does the Speaking Sample differ from the other speaking tasks?",
        "options": [
          "It isn’t part of your numerical score — it’s a video that admissions staff at schools watch.",
          "It’s the one task with no real time limit, so you can speak for as long as you need to.",
          "It’s the most heavily weighted task of all, counting for a large share of your overall final score."
        ],
        "answer": 0,
        "explain": "The Sample is ungraded by the AI but sent to institutions as a video. That changes your goal: be clear, organised and personable for a human viewer, not just accurate."
      },
      {
        "type": "choose",
        "q": "Which plan best sustains a coherent three-minute talk?",
        "options": [
          "Cover as many different points as you can so the viewer sees the full range of your ideas.",
          "A one-line position, three developed chunks each with an example, and a short close.",
          "Pick your single strongest point and explore it in real depth for the full three minutes."
        ],
        "answer": 1,
        "explain": "Three coherent minutes need a map. Three developed chunks around a central position give you length AND coherence; one point stretched thin, or a scatter of unconnected points, gives you neither."
      },
      {
        "type": "rewrite",
        "prompt": "Make this opening to a 3-minute talk more concrete and memorable for a human viewer:",
        "weak": "I want to talk about an experience that was good and taught me things.",
        "model": "I’d like to tell you about the summer I spent working in my uncle’s small bakery — three months that quietly taught me more about hard work than school ever did.",
        "why": "It swaps a vague ‘experience’ for a specific place, time and relationship, and previews the through-line (‘hard work’) — exactly the kind of concrete, organised opening a human viewer remembers."
      },
      {
        "type": "bank",
        "intro": "Signposts that hold a longer talk together:",
        "items": [
          {
            "phrase": "I’d like to start by …",
            "use": "open the talk"
          },
          {
            "phrase": "The first thing that comes to mind is …",
            "use": "launch chunk one"
          },
          {
            "phrase": "Building on that, …",
            "use": "connect to chunk two"
          },
          {
            "phrase": "Perhaps the most important part was …",
            "use": "signal your strongest chunk"
          },
          {
            "phrase": "So, to sum up, …",
            "use": "land the close on time"
          }
        ]
      },
      {
        "type": "drill",
        "prompt": "Take 30 seconds to map three chunks, then speak for a full 2–3 minutes on: ‘Describe a person who has influenced you, and explain how.’ Use a one-line position, three developed chunks each with a concrete example, and a short close.",
        "tip": "Record it and watch yourself back as an admissions officer would: are you easy to follow, and do you look composed? Aim to be at your second chunk by the 90-second mark."
      }
    ]
  },
  "det_fluency_engine": {
    "id": "det_fluency_engine",
    "title": "Fluency Engine",
    "tag": "~140 wpm · smooth, few repairs",
    "icon": "Activity",
    "matchLabels": [
      "Fluency",
      "Pronunciation",
      "Discourse Coherence",
      "Fluency Engine"
    ],
    "goal": "Speak at a natural pace (~140 words a minute), chunk your speech at clause boundaries, and cut the restarts and long pauses the AI reads as breakdowns.",
    "whatExaminersWant": [
      "A steady, natural rate — roughly 140 words a minute, neither rushed nor halting.",
      "Pausing at clause boundaries, not in the middle of phrases.",
      "Few false starts and self-interruptions — the AI penalises ‘repairs’.",
      "Fillers kept rare; silent thinking pauses instead."
    ],
    "teach": [
      {
        "h": "The AI hears breakdowns and repairs",
        "body": "DET’s model doesn’t just count words — it detects disfluencies: long silences, mid-word restarts, and ‘repairs’ (starting a sentence, abandoning it, starting again). Each one dents your Fluency score. The fix isn’t speed; it’s finishing the sentence you began.",
        "examples": {
          "bad": "I think the— no, what I mean is— the thing about it is— it’s good.",
          "good": "I think the main point is that it works well in practice."
        }
      },
      {
        "h": "Aim for ~140 words a minute",
        "body": "Natural, confident English runs around 140 wpm. Much faster and you mumble and slur; much slower and it sounds halting. Roughly, that’s a little over two words a second — a relaxed, even flow, not a race.",
        "examples": {
          "bad": "[Rapid-fire 190 wpm, words blurring together] / [Halting 90 wpm with gaps].",
          "good": "[A steady, even pace you could tap along to.]"
        }
      },
      {
        "h": "Chunk at clause boundaries",
        "body": "Group words into meaningful chunks and pause only between them, never inside. ‘When I was younger // I used to play the guitar // but I gave it up at university.’ Pausing between clauses sounds thoughtful; pausing mid-phrase sounds lost.",
        "examples": {
          "bad": "I used to… play the… guitar but I… gave it… up.",
          "good": "I used to play the guitar // but I gave it up at university."
        }
      },
      {
        "h": "Commit to the sentence you started",
        "body": "The single biggest fluency leak is abandoning sentences. Once you begin, finish — even if it’s not the sentence you’d ideally say. A complete ‘good enough’ sentence always beats three abandoned ‘perfect’ ones."
      }
    ],
    "exercises": [
      {
        "type": "choose",
        "q": "The DET speaking model specifically detects which of these as a fluency problem?",
        "options": [
          "A noticeable regional or non-native accent in your speech.",
          "Occasionally reaching for vocabulary that’s a little too simple.",
          "‘Repairs’ — starting a sentence, abandoning it, and restarting."
        ],
        "answer": 2,
        "explain": "The model reads disfluencies like repairs, false starts and long silences. Accent isn’t penalised, and your word choice is scored under Lexis rather than Fluency — but abandoning and restarting sentences directly lowers Fluency."
      },
      {
        "type": "choose",
        "q": "Where should you pause in: ‘Although it was raining we decided to walk to the station’?",
        "options": [
          "After ‘Although it was raining’ (between the clauses).",
          "After a few words, wherever you naturally need to pause for breath.",
          "Just before the words you most want to stress, for emphasis."
        ],
        "answer": 0,
        "explain": "Pause at the clause boundary — after ‘raining’ — so each chunk is a complete unit of meaning. Pausing wherever you run short of breath, or before a stressed word, breaks the phrase mid-flow and sounds like you’ve lost your place."
      },
      {
        "type": "rewrite",
        "prompt": "This turn is full of repairs and restarts. Rewrite it as one smooth, committed version:",
        "weak": "I went— well, we went— the thing is we, um, we went to the— to the coast and it was, it was kind of, it was nice.",
        "model": "We went to the coast for the weekend, and it was genuinely lovely.",
        "why": "It cuts every false start, abandoned clause and filler, and delivers one complete sentence — the same idea the AI now hears as fluent rather than as a string of repairs."
      },
      {
        "type": "bank",
        "intro": "Habits that smooth your delivery (drill one at a time):",
        "items": [
          {
            "phrase": "finish the sentence you started",
            "use": "kill repairs — the biggest leak"
          },
          {
            "phrase": "pause only between clauses",
            "use": "sound thoughtful, not lost"
          },
          {
            "phrase": "silent beat, not ‘um’",
            "use": "replace fillers with a short silence"
          },
          {
            "phrase": "~140 wpm ≈ two words a second",
            "use": "keep an even, natural rate"
          },
          {
            "phrase": "slow the start, not the whole",
            "use": "steady your opening line to set the pace"
          }
        ]
      },
      {
        "type": "drill",
        "prompt": "Speak for 60 seconds on ‘a typical weekday for me’. Rule: once you begin a sentence, you must finish it — no restarts allowed. Pause only at clause boundaries, and swap any ‘um’ for a silent beat.",
        "tip": "Record it and listen back for restarts. Count them — your goal next time is fewer. One finished ‘good enough’ sentence always beats three abandoned perfect ones."
      }
    ]
  },
  "det_discourse": {
    "id": "det_discourse",
    "title": "Discourse Coherence",
    "tag": "Link ideas, track pronouns, order logically",
    "icon": "Layers",
    "matchLabels": [
      "Discourse Coherence",
      "Fluency",
      "Content",
      "Discourse"
    ],
    "goal": "Make your speech easy to follow by linking ideas with the right connectors, keeping pronoun reference clear, and ordering points logically.",
    "whatExaminersWant": [
      "Ideas joined with varied, accurate linking words — not just ‘and’ and ‘then’.",
      "Pronouns (it, they, this, that) that clearly point back to something named.",
      "A logical order — points build on each other rather than jumping about.",
      "The listener never has to work out what you mean or what ‘it’ refers to."
    ],
    "teach": [
      {
        "h": "Coherence is its own criterion",
        "body": "DET scores Discourse Coherence separately from Fluency. You can speak smoothly and still score low here if your ideas don’t connect. Coherence is about the joins between ideas, not the speed of delivery."
      },
      {
        "h": "Match the connector to the relationship",
        "body": "Each connector signals a specific relationship: contrast (‘whereas’, ‘on the other hand’), result (‘as a result’, ‘which means’), sequence (‘to begin with’, ‘after that’), addition (‘on top of that’). Using the right one tells the listener how your ideas relate.",
        "examples": {
          "bad": "I like the city and it’s expensive and I might move and the rent is high.",
          "good": "I like the city; however, it’s expensive — in fact the rent is so high that I might eventually move."
        }
      },
      {
        "h": "Keep your pronouns anchored",
        "body": "‘It’, ‘they’, ‘this’ must clearly point back to something you named. Strings of unanchored pronouns force the listener to guess. Name the thing first, then refer back — and re-name it if there’s any doubt.",
        "examples": {
          "bad": "They said it would help with that, but it didn’t really do it for them.",
          "good": "The teachers said the new app would help with revision, but it didn’t really work for the students."
        }
      },
      {
        "h": "Order with a spine",
        "body": "Give your answer a backbone the listener can feel: general point first, then specifics, then a close — or chronological order for a story. A predictable order is a coherent order; random jumps read as incoherent even when each sentence is fine."
      }
    ],
    "exercises": [
      {
        "type": "choose",
        "q": "Choose the connector that correctly signals a result: ‘The trains were cancelled, ___ everyone had to work from home.’",
        "options": [
          "on the other hand",
          "so as a result",
          "whereas"
        ],
        "answer": 1,
        "explain": "A cancellation causing remote work is a cause-and-result link, so ‘so as a result’ fits. ‘Whereas’ and ‘on the other hand’ both signal contrast, which would mislead the listener."
      },
      {
        "type": "choose",
        "q": "Which sentence keeps pronoun reference clear?",
        "options": [
          "The council gave residents the grant, and the residents said the money was welcome.",
          "They handed it over to them, and they said that it had all worked out well."
        ],
        "answer": 0,
        "explain": "The council-and-residents version names each thing (‘the council’, ‘residents’, ‘the grant/the money’) so nothing is ambiguous. The ‘they handed it over to them’ version is a pile-up of unanchored pronouns the listener can’t resolve."
      },
      {
        "type": "rewrite",
        "prompt": "This answer is smooth but incoherent — ideas don’t connect and pronouns float. Rewrite it so a listener can follow:",
        "weak": "I studied it for years and they helped and it was hard but then it got better and I passed it.",
        "model": "I studied law for years, and my tutors helped a lot. The course was hard at first, but as I got used to the workload it became more manageable — and in the end I passed the final exams.",
        "why": "It names the subject (‘law’), anchors the people (‘my tutors’) and the thing that got better (‘the course’), and links the ideas with ‘but’ and ‘as’ — so each ‘it’ now has a clear home and the order is logical."
      },
      {
        "type": "bank",
        "intro": "Connectors sorted by the relationship they signal:",
        "items": [
          {
            "phrase": "however / whereas / on the other hand",
            "use": "contrast"
          },
          {
            "phrase": "as a result / which means / therefore",
            "use": "result"
          },
          {
            "phrase": "to begin with / after that / finally",
            "use": "sequence"
          },
          {
            "phrase": "on top of that / what’s more",
            "use": "addition"
          },
          {
            "phrase": "for instance / to give an example",
            "use": "illustration"
          }
        ]
      },
      {
        "type": "drill",
        "prompt": "Tell a 60-second story about a time something went wrong and you fixed it. Rules: order it chronologically with at least three sequence markers (‘to begin with’, ‘then’, ‘in the end’), and every time you say ‘it’ or ‘they’, make sure you named the thing first.",
        "tip": "Play it back and freeze on each ‘it’/‘they’ — can you instantly say what it points to? If you hesitate, name the thing again next time."
      }
    ]
  }
};
const order = ["det_photo","det_read_then_speak","det_interactive","det_speaking_sample","det_circumlocution","det_fluency_engine","det_discourse","vocabulary","grammar","pronunciation"];
export default { lessons, order };
