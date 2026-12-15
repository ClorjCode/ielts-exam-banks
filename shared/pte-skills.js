// PTE Academic Writing, Reading and Listening lessons. ES module: export default { lessons, order, typesFor }.
// SHARED FILE: keep byte-identical on the website (src/lib/lessons/pte-skills.js) and the app (lib/lessons/pte-skills.js).
// Original content, British English. Scoring facts follow Pearson's PTE Academic Score Guide
// (speakeasy-exam-banks/specs/pte-format.md). Speaking lessons live in pte.js.

const lessons = {
  // ---------------------------------------------------------------- WRITING
  "ptew-swt": {
    id: "ptew-swt",
    title: "Summarize Written Text: one sentence, every main idea",
    tag: "PTE Writing · Summarize Written Text",
    icon: "FileText",
    skill: "writing",
    matchLabels: ["summarize written text", "swt", "content", "form", "grammar", "vocabulary"],
    goal: "Read a passage of up to 300 words and, in 10 minutes, write ONE complete sentence of 5 to 75 words that joins its main ideas in your own words.",
    whatExaminersWant: [
      "Form: exactly one complete sentence between 5 and 75 words, not in capital letters. Anything else scores 0 for Form.",
      "Content (0–4): all the main ideas, connected logically, with minor details left out.",
      "Paraphrasing rather than copying long stretches of the text, joined with varied, accurate connectors.",
      "Grammar (0–2) and Vocabulary (0–2): a correct sentence structure and well-chosen words.",
    ],
    teach: [
      {
        h: "Find the main ideas, not the interesting details",
        body: "Most passages have three or four main ideas: the topic, the key claim or finding, the reason or evidence, and the conclusion or consequence. Examples, figures, names and dates are usually supporting detail. Write a two-word note for each main idea before you start the sentence. Content 4 needs every main idea, so do not let a vivid example take the place of one.",
        examples: {
          bad: "Noting that 'a 2019 survey in Norway asked 3,000 commuters' because it is the most memorable line.",
          good: "Noting 'cycling lanes / reduce car use / only if connected / so plan networks', the four main ideas.",
        },
      },
      {
        h: "Build one sentence with a clear spine",
        body: "A reliable shape is: main subject + main verb + main claim, then attach the other ideas with connectors such as 'because', 'although', 'which means that' and 'while'. Use one full stop, at the very end. A long chain of clauses joined only by 'and' is hard to follow, and the rubric rewards varied, appropriate connectors.",
        examples: {
          bad: "Cycling lanes reduce car use. But only when they are connected.",
          good: "Although new cycling lanes can reduce car use, they only do so when they form a connected network, which means that cities should plan routes as a whole rather than one street at a time.",
        },
      },
      {
        h: "Paraphrase the key ideas, keep the key terms",
        body: "The rubric rewards summaries that reformulate ideas in your own words and penalises responses that rely heavily on repeated excerpts. You do not need to change technical terms such as 'carbon emissions' or 'working memory', but change the structure around them: turn verbs into nouns, active into passive, and long phrases into one precise word.",
        examples: {
          bad: "Copying: 'the evidence increasingly suggests that the benefits of early bilingual exposure extend well beyond language itself'.",
          good: "Rewriting: 'early exposure to two languages appears to bring benefits beyond language skills'.",
        },
      },
      {
        h: "Check the count and the full stop",
        body: "Keep one or two minutes at the end to count your words and check that there is a capital letter at the start, a single full stop at the end, and a main verb. Aim for roughly 30 to 50 words: long enough to hold every main idea, short enough to stay accurate. Going over 75 words, or writing two sentences, gives you 0 for Form.",
        examples: {
          bad: "A 92-word answer with a full stop in the middle.",
          good: "A 44-word answer, one full stop, checked for the main verb.",
        },
      },
    ],
    exercises: [
      {
        type: "choose",
        q: "Which response would score 0 for Form?",
        options: [
          "A 38-word sentence joined with 'although' and 'which'",
          "Two sentences of 20 words each",
          "A 70-word sentence with three connectors",
          "A 12-word sentence with a main verb",
        ],
        answer: 1,
        explain: "Form needs one single, complete sentence. Two sentences score 0 for Form even though the total is only 40 words.",
      },
      {
        type: "choose",
        q: "A passage argues that remote work increases productivity for focused tasks but weakens informal learning between colleagues, so firms should adopt hybrid patterns. It also quotes a manager in Leeds. Which idea is supporting detail?",
        options: [
          "Remote work increases productivity for focused tasks",
          "Informal learning between colleagues is weakened",
          "Firms should adopt hybrid patterns",
          "The quotation from the manager in Leeds",
        ],
        answer: 3,
        explain: "The quotation illustrates a point; the other three are the main claim, the counter-point and the conclusion, which all belong in the summary.",
      },
      {
        type: "choose",
        q: "Which sentence best joins these ideas: 'Plastic recycling rates are low' and 'the main cause is contaminated waste'?",
        options: [
          "Plastic recycling rates are low, the main cause is contaminated waste.",
          "Plastic recycling rates remain low, largely because collected waste is often contaminated.",
          "Plastic recycling rates are low and contaminated waste and the main cause.",
          "Recycling rates, which are low, plastic is contaminated.",
        ],
        answer: 1,
        explain: "Option 2 is a single grammatical sentence with a clear cause connector. Option 1 is a comma splice, and options 3 and 4 have broken structure.",
      },
      {
        type: "rewrite",
        prompt: "Turn these notes into one sentence of 30–50 words: urban trees cool streets / reduce flooding / but young trees often die / so cities must fund aftercare, not just planting.",
        weak: "Urban trees are good. They cool streets and reduce flooding but young trees die. Cities must pay.",
        model: "Although urban trees help to cool streets and reduce flooding, many young trees die soon after planting, so cities need to fund their long-term care rather than simply planting more of them.",
        why: "The model is one complete sentence of 32 words, covers all four ideas in order and links them with 'although' and 'so', which earns Form and protects Content.",
      },
    ],
  },

  "ptew-essay": {
    id: "ptew-essay",
    title: "Write Essay: a clear argument in 200–300 words",
    tag: "PTE Writing · Write Essay",
    icon: "PenLine",
    skill: "writing",
    matchLabels: ["write essay", "essay", "content", "development structure and coherence", "general linguistic range", "spelling"],
    goal: "Write an argumentative essay of 200 to 300 words in 20 minutes that answers every part of the prompt with a clear position, developed paragraphs and specific support.",
    whatExaminersWant: [
      "Form (0–2): 200–300 words for full marks; 120–199 or 301–380 words scores 1; under 120 or over 380, capitals only, no punctuation or bullet points scores 0.",
      "Content (0–6): the prompt addressed in depth in your own words, with relevant examples, not generic statements or repeated prompt language.",
      "Development, Structure and Coherence (0–6): an introduction, logical body paragraphs and a conclusion, linked with varied connectors.",
      "Language: Grammar (0–2), General Linguistic Range (0–6), Vocabulary Range (0–2) and Spelling (0–2, where more than one spelling error scores 0).",
    ],
    teach: [
      {
        h: "Answer the exact question",
        body: "Spend the first two minutes on the prompt. Underline the issue and the instruction: 'to what extent do you agree', 'discuss both views', 'what are the causes and solutions'. If there are two parts, you must answer both. Then state your position in one sentence. Content 5 and 6 need the prompt reformulated in your own words and addressed in depth, so avoid copying the prompt into your introduction.",
        examples: {
          bad: "Prompt: 'Some say university should be free. To what extent do you agree?' Opening: 'Some say university should be free. I will discuss this.'",
          good: "Opening: 'Whether higher education should be funded entirely by the state is a contested question; I largely agree that it should, provided that places are linked to national skills needs.'",
        },
      },
      {
        h: "Use a four-paragraph frame",
        body: "A reliable shape is: introduction (about 40 words, with your position), body paragraph 1 (about 90 words: main reason, explanation, example), body paragraph 2 (about 90 words: second reason or the opposing view and your response), conclusion (about 30 words, restating your position). That gives roughly 250 words, safely inside the 200–300 range. The structure trait rewards a well-developed introduction and conclusion and clearly sequenced paragraphs.",
        examples: {
          bad: "One long block of 260 words with no paragraph breaks.",
          good: "Four paragraphs separated by a blank line, each with one job.",
        },
      },
      {
        h: "Develop each point: claim, reason, example",
        body: "The top Content bands ask for subsidiary points and relevant examples throughout. Each body paragraph should make one claim, explain why it is true, and give a concrete example (a type of country, a profession, a realistic situation). Do not invent statistics; a specific, plausible example is enough.",
        examples: {
          bad: "Free university is good because it helps people and society. It is very important for everyone.",
          good: "Free tuition widens access: a talented student from a low-income family is far more likely to apply if she will not graduate with a large debt, and the economy gains the skills she would otherwise not have developed.",
        },
      },
      {
        h: "Vary language, protect accuracy",
        body: "General Linguistic Range rewards precise, varied expression, but Grammar and Spelling punish errors. Use a few complex structures you control well (a conditional, a relative clause, a concessive 'although' clause) rather than risky ones. Keep three minutes at the end to check spelling: one error still scores 1, but more than one scores 0 for Spelling.",
        examples: {
          bad: "Repeating 'very important' four times, and writing 'goverment' and 'enviroment'.",
          good: "Using 'crucial', 'a priority' and 'essential' in different sentences, and checking 'government' and 'environment'.",
        },
      },
    ],
    exercises: [
      {
        type: "choose",
        q: "An essay is 335 words long, well organised and accurate. What will it score for Form?",
        options: ["2 out of 2", "1 out of 2", "0 out of 2", "It depends on the content score"],
        answer: 1,
        explain: "301–380 words scores 1 for Form. Only 200–300 words earns the full 2.",
      },
      {
        type: "choose",
        q: "The prompt says: 'Online learning will soon replace classrooms. Discuss the advantages and disadvantages, and give your own opinion.' Which plan answers every part?",
        options: [
          "Three paragraphs on the advantages of online learning",
          "Advantages, disadvantages, and a conclusion that states and justifies your view",
          "A paragraph on the history of classrooms and one on technology",
          "Disadvantages only, because you disagree",
        ],
        answer: 1,
        explain: "The prompt has three tasks: advantages, disadvantages and your opinion. Missing any of them limits Content.",
      },
      {
        type: "choose",
        q: "Which body-paragraph sentence would most help Content?",
        options: [
          "This is a very big problem in the world today.",
          "Many people have different opinions about this issue.",
          "For example, a hospital that moves staff training online can train night-shift nurses without taking them off the ward.",
          "As the prompt says, online learning will soon replace classrooms.",
        ],
        answer: 2,
        explain: "Option 3 is a specific, relevant example. The others are generic statements or repeat the prompt, which the rubric places in the lower Content bands.",
      },
      {
        type: "rewrite",
        prompt: "Rewrite this weak introduction so it reformulates the prompt and states a clear position. Prompt: 'Governments should tax sugary drinks to improve public health. Do you agree?'",
        weak: "Governments should tax sugary drinks to improve public health. This essay will talk about this topic.",
        model: "Rising rates of diet-related illness have led many to argue that the state should make sugary drinks more expensive. I broadly support such a tax, since it changes behaviour at low cost, although the revenue should be spent on making healthier food affordable.",
        why: "The model rephrases the issue in new words, gives a position and previews the reasons, which supports Content and the introduction element of Structure.",
      },
      {
        type: "bank",
        intro: "Connectors that show the logic of an argument",
        items: [
          { phrase: "Admittedly, … ; nevertheless, …", use: "Accept an opposing point, then return to your view." },
          { phrase: "This is largely because …", use: "Give the main reason for a claim." },
          { phrase: "A clear illustration of this is …", use: "Introduce a specific example." },
          { phrase: "As a result, … / Consequently, …", use: "Show an effect." },
          { phrase: "Taken together, these points suggest that …", use: "Begin the conclusion." },
        ],
      },
    ],
  },

  "ptew-sst": {
    id: "ptew-sst",
    title: "Summarize Spoken Text: 50–70 words from a lecture",
    tag: "PTE Writing · Summarize Spoken Text",
    icon: "Headphones",
    skill: "writing",
    matchLabels: ["summarize spoken text", "sst", "note-taking", "content", "form", "spelling"],
    goal: "Listen to a 60–90 second lecture once, take notes, and write a summary of 50 to 70 words in 10 minutes that covers the speaker's main points.",
    whatExaminersWant: [
      "Form (0–2): 50–70 words for full marks; 40–49 or 71–100 words scores 1; under 40, over 100, capitals only, no punctuation or bullet points scores 0.",
      "Content (0–4): the main points of the talk, in your own words, connected logically, without minor details.",
      "Grammar (0–2) and Vocabulary (0–2): correct structures and appropriate word choice.",
      "Spelling (0–2): one spelling error scores 1; more than one scores 0.",
    ],
    teach: [
      {
        h: "Take notes in keywords and arrows",
        body: "You hear the lecture once, so do not try to write sentences while you listen. Note content words only (nouns, verbs, numbers) and use symbols: an arrow for 'causes' or 'leads to', '+' for advantages, '–' for problems, '≠' for a contrast. Listen especially for signposts like 'the key point is', 'however' and 'so what this means is', because they introduce main ideas.",
        examples: {
          bad: "Writing 'The lecturer is talking about the way that bees are…' and missing the next 20 seconds.",
          good: "Writing 'bees → pollinate 1/3 crops; pesticides – ; BUT urban gardens + ; so: policy'.",
        },
      },
      {
        h: "Use a three-part frame",
        body: "Topic sentence (what the lecture is about and the main claim), two or three supporting points, then the conclusion or implication. Several sentences are allowed in Summarize Spoken Text, unlike Summarize Written Text, so short, clear sentences are fine as long as they are connected.",
        examples: {
          bad: "Bees. Pesticides. Gardens. Policy is needed.",
          good: "The lecturer explained that bees pollinate a large share of food crops but are threatened by pesticides. However, she noted that urban gardens can support them, and concluded that planning policy should protect such spaces.",
        },
      },
      {
        h: "Hit 50–70 words, then check spelling",
        body: "Count your words before you finish. If you have 45, add one precise detail; if you have 80, remove an example. Then read once purely for spelling: the trait is strict (more than one error scores 0), and lecture vocabulary such as 'environment', 'necessary' and 'occurred' is easy to misspell under pressure.",
        examples: {
          bad: "A 74-word summary containing 'enviroment' and 'neccesary'.",
          good: "A 62-word summary, re-read once for spelling.",
        },
      },
    ],
    exercises: [
      {
        type: "choose",
        q: "A summary is 45 words long, accurate and complete. What does it score for Form?",
        options: ["2 out of 2", "1 out of 2", "0 out of 2", "Form is not scored in this task"],
        answer: 1,
        explain: "40–49 words scores 1 for Form. Full marks need 50–70 words.",
      },
      {
        type: "choose",
        q: "The lecturer says: 'Now, the figure people usually quote is 80 per cent, but the real point I want you to take away is that the decline is speeding up.' What belongs in your summary?",
        options: [
          "That people usually quote 80 per cent",
          "That the decline is accelerating",
          "That the lecturer wants you to take something away",
          "Both the figure and the word 'now'",
        ],
        answer: 1,
        explain: "'The real point I want you to take away' signals the main idea. The 80 per cent figure is set aside by the speaker.",
      },
      {
        type: "choose",
        q: "Which response would score 0 for Form?",
        options: [
          "A 68-word paragraph in three sentences",
          "Five bullet points totalling 60 words",
          "A 52-word paragraph in two sentences",
          "A 73-word paragraph in four sentences",
        ],
        answer: 1,
        explain: "A summary that consists only of bullet points scores 0 for Form. The 73-word paragraph scores 1; the others score 2.",
      },
      {
        type: "rewrite",
        prompt: "Turn these lecture notes into a 50–70 word summary: sleep → memory consolidation; teens body clock later; school starts early → sleep loss; trial: 1-hr later start → better grades + attendance; so: rethink timetables.",
        weak: "Sleep, memory. Teenagers body clock is later. School early. Trial later start better grades. Rethink timetable.",
        model: "The lecturer explained that sleep plays a central role in consolidating memory, yet teenagers' body clocks run later than adults', so early school start times cause chronic sleep loss. She described a trial in which starting school an hour later improved both grades and attendance, and argued that schools should therefore reconsider their timetables.",
        why: "The model is 54 words, keeps every main point in order, uses connectors ('yet', 'so', 'therefore') and is written in full sentences, so it earns Form and protects Content.",
      },
    ],
  },

  // ---------------------------------------------------------------- READING
  "pter-rwfib": {
    id: "pter-rwfib",
    title: "Reading & Writing Fill in the Blanks: collocation and word form",
    tag: "PTE Reading · R&W Fill in the Blanks",
    icon: "Braces",
    skill: "reading",
    matchLabels: ["reading and writing fill in the blanks", "rwfib", "dropdown", "collocation", "word form"],
    goal: "Choose the one word from each dropdown that fits a passage of up to 200 words in meaning, grammar and collocation.",
    whatExaminersWant: [
      "Each correctly completed blank scores 1 point; there is no penalty for a wrong choice, so never leave a blank empty.",
      "The word that fits the grammar of the gap: the right part of speech, tense and number.",
      "The word that naturally goes with its neighbours (collocation), not just a word with a similar meaning.",
      "The word that fits the logic of the whole sentence and paragraph.",
    ],
    teach: [
      {
        h: "Grammar first: what kind of word is missing?",
        body: "Before reading the options, look at the words either side of the gap. After 'the' or an adjective you need a noun; after 'to' you often need a base verb; between 'has' and a noun you may need a past participle. Cross out any option that is the wrong part of speech. This often removes two of the four choices immediately.",
        examples: {
          bad: "'The government made a significant ___ to the scheme.' Choosing 'contribute' because it means the right thing.",
          good: "Seeing 'a significant ___' needs a noun and choosing 'contribution'.",
        },
      },
      {
        h: "Collocation: which word goes with its neighbours?",
        body: "Many distractors have the right meaning but do not combine naturally. English says 'pose a threat', 'conduct research', 'draw a conclusion' and 'play a role'. Learn academic verbs with their usual nouns, because the test checks exactly these pairs.",
        examples: {
          bad: "'Researchers ___ a conclusion from the data': choosing 'made' or 'took'.",
          good: "Choosing 'drew': 'draw a conclusion' is the natural academic collocation.",
        },
      },
      {
        h: "Logic: read the whole sentence, then the next one",
        body: "When two options pass the grammar and collocation checks, the deciding clue is usually the logic: a contrast ('however', 'despite'), a cause ('because', 'as a result') or a result. Read to the end of the sentence, and sometimes into the next, before deciding.",
        examples: {
          bad: "'Despite heavy investment, results were ___.' Choosing 'impressive' because it is a positive academic word.",
          good: "Choosing 'disappointing': 'despite' signals that the result goes against what the investment would lead you to expect.",
        },
      },
    ],
    exercises: [
      {
        type: "choose",
        q: "'The findings ___ serious questions about the safety of the procedure.' Choose the best word.",
        options: ["raise", "rise", "arise", "rouse"],
        answer: 0,
        explain: "'Raise questions' is the collocation, and 'raise' takes an object. 'Rise' and 'arise' cannot take an object.",
      },
      {
        type: "choose",
        q: "'Urban expansion has led to a sharp ___ in the number of native bird species.' Choose the best word.",
        options: ["decline", "declined", "declining", "decrease of"],
        answer: 0,
        explain: "After 'a sharp' you need a noun, and 'a sharp decline in' is a natural collocation. 'Decrease of' would create 'decrease of in'.",
      },
      {
        type: "choose",
        q: "'Although the drug was effective in trials, its high cost has ___ its use in poorer countries.' Choose the best word.",
        options: ["promoted", "limited", "encouraged", "expanded"],
        answer: 1,
        explain: "'Although' sets up a contrast with 'effective', and 'high cost' logically restricts use. The other three are the opposite of what the sentence means.",
      },
      {
        type: "bank",
        intro: "Academic collocations that appear often in reading passages",
        items: [
          { phrase: "conduct / carry out research", use: "Doing a study." },
          { phrase: "play a key role in", use: "Being important to a process." },
          { phrase: "pose a risk / a threat to", use: "Being dangerous to something." },
          { phrase: "draw a conclusion / a distinction", use: "Reasoning from evidence." },
          { phrase: "meet a need / a demand / a target", use: "Satisfying a requirement." },
          { phrase: "a growing body of evidence", use: "More and more research supports something." },
        ],
      },
    ],
  },

  "pter-mc": {
    id: "pter-mc",
    title: "Reading multiple choice: single and multiple answers",
    tag: "PTE Reading · Multiple Choice",
    icon: "ListChecks",
    skill: "reading",
    matchLabels: ["multiple choice single answer", "multiple choice multiple answers", "mcsa", "mcma", "negative marking"],
    goal: "Choose the option or options that are fully supported by an academic text, and understand how negative marking changes your strategy for multiple answers.",
    whatExaminersWant: [
      "Single answer: one correct option, scored correct or incorrect (1 or 0). Always choose one.",
      "Multiple answers: +1 for each correct option and −1 for each incorrect option chosen, with a minimum of 0 for the question.",
      "Options chosen because the text supports them, not because they share words with it.",
      "Careful reading of the question: main idea, detail, writer's purpose or inference.",
    ],
    teach: [
      {
        h: "Know the maths of multiple answers",
        body: "In multiple answers, every wrong option you tick cancels a right one. If you choose two correct options and one wrong one, you score 1. If you choose one correct and one wrong, you score 0. So only choose options you can point to in the text. Choosing one option you are sure of is better than choosing three in hope.",
        examples: {
          bad: "Ticking four of six options 'to be safe': two right, two wrong, score 0.",
          good: "Ticking the two options you can prove: score 2.",
        },
      },
      {
        h: "Prove every option with a line from the text",
        body: "For each option, find the sentence that supports it. If you cannot find one, or the text says something slightly different, reject it. Typical traps are options that are too strong ('always', 'proves', 'all'), that reverse a cause and effect, or that are true in general but not stated in this text.",
        examples: {
          bad: "Choosing 'Exercise cures depression' because the text mentions exercise and depression.",
          good: "Rejecting it because the text only says exercise 'may reduce some symptoms in mild cases'.",
        },
      },
      {
        h: "Single answer: read the question type",
        body: "Single-answer questions often ask for the main idea, the writer's purpose or what the text implies. For a main-idea question, the correct option covers the whole passage, not one sentence. For an inference question, the correct option is a small, safe step from the text, never a dramatic claim.",
        examples: {
          bad: "Choosing an option about the second sentence for a 'main idea' question.",
          good: "Choosing the option that summarises the opening claim and the conclusion together.",
        },
      },
    ],
    exercises: [
      {
        type: "choose",
        q: "In a multiple-answers question there are three correct options. You choose two correct options and two incorrect ones. What is your score?",
        options: ["0", "2", "3", "−2"],
        answer: 0,
        explain: "+1 +1 −1 −1 = 0. The minimum is 0, and here the wrong choices cancel the right ones completely.",
      },
      {
        type: "choose",
        q: "The text says: 'Some economists argue that a four-day week could raise productivity, although evidence so far comes mainly from office-based firms.' Which option is supported?",
        options: [
          "A four-day week raises productivity in all industries.",
          "Evidence for the four-day week is limited in scope.",
          "Economists agree that the four-day week works.",
          "Office-based firms have rejected the four-day week.",
        ],
        answer: 1,
        explain: "'Evidence so far comes mainly from office-based firms' means it is limited in scope. The others overgeneralise ('all', 'agree') or contradict the text.",
      },
      {
        type: "choose",
        q: "You are sure one option is correct and think a second is possibly correct, but you cannot find support for it. What is the best strategy?",
        options: [
          "Choose both, because there are usually two or more answers",
          "Choose only the option you are sure of",
          "Choose neither, to avoid negative marking",
          "Choose every option except the ones that are clearly wrong",
        ],
        answer: 1,
        explain: "One sure option guarantees 1 point. Adding an unsupported option risks −1, which would bring your score back to 0.",
      },
    ],
  },

  "pter-reorder": {
    id: "pter-reorder",
    title: "Reorder Paragraphs: follow the chain of reference",
    tag: "PTE Reading · Reorder Paragraphs",
    icon: "Shuffle",
    skill: "reading",
    matchLabels: ["reorder paragraphs", "reorder", "cohesion", "adjacent pairs"],
    goal: "Put four or five jumbled text boxes into their original order by using topic sentences, pronouns, articles, connectors and time order.",
    whatExaminersWant: [
      "Scoring is 1 point for each correctly ordered adjacent pair, so getting pairs right matters even if the whole order is not perfect.",
      "A first sentence that can stand alone: it introduces the topic and refers back to nothing.",
      "Links between boxes: 'this', 'these', 'such', 'the' plus a noun already introduced, and connectors like 'however' and 'as a result'.",
      "Logical or chronological order: general to specific, problem to solution, earlier to later.",
    ],
    teach: [
      {
        h: "Find the opener",
        body: "The first box introduces the topic using full names and 'a' or no article. It does not start with 'However', 'This', 'They', 'As a result' or 'The study', because those point back to something earlier. If two boxes could open, choose the more general one.",
        examples: {
          bad: "Starting with 'This approach, however, proved costly.'",
          good: "Starting with 'In the 1950s, many cities began replacing trams with buses.'",
        },
      },
      {
        h: "Follow pronouns and articles",
        body: "If a box says 'these vehicles' or 'the scheme', the box before it must introduce vehicles or a scheme. Link boxes into pairs this way. Because the score counts adjacent pairs, two pairs you are certain of are worth securing first; then decide how the pairs connect.",
        examples: {
          bad: "Placing 'The scheme was abandoned in 1972' before the box that first mentions the scheme.",
          good: "Pairing 'The council launched a car-sharing scheme' → 'The scheme was abandoned in 1972'.",
        },
      },
      {
        h: "Use connectors and time",
        body: "'However' introduces a contrast with the previous box, 'as a result' a consequence, 'for example' a specific case of the previous general point. Dates and words like 'initially', 'later' and 'today' give a time line. The closing box often contains a conclusion or the most recent development.",
        examples: {
          bad: "Putting 'Today, several cities are bringing trams back' second.",
          good: "Putting it last, after the history that explains why trams disappeared.",
        },
      },
    ],
    exercises: [
      {
        type: "choose",
        q: "Which box is most likely to be the first?",
        options: [
          "As a result, the bees were unable to find their way back to the hive.",
          "Researchers have long suspected that certain pesticides affect bee navigation.",
          "These results were later confirmed in field trials.",
          "However, the effect only appeared at higher doses.",
        ],
        answer: 1,
        explain: "It introduces the topic with no back-reference. 'As a result', 'These results' and 'However' all depend on an earlier box.",
      },
      {
        type: "choose",
        q: "The correct order is A-B-C-D. A candidate submits A-B-D-C. How many points do they score?",
        options: ["0", "1", "2", "3"],
        answer: 1,
        explain: "The correct pairs are A-B, B-C and C-D. The answer A-B-D-C contains only one of them, A-B, so it scores 1.",
      },
      {
        type: "choose",
        q: "Box X says: 'The museum opened a free evening programme for teenagers.' Box Y says: 'Within a year, attendance by under-18s had doubled.' What is the relationship?",
        options: [
          "Y comes before X, because it gives a figure",
          "X comes before Y: Y describes the result of X",
          "They cannot be next to each other",
          "Y must be the first box",
        ],
        answer: 1,
        explain: "'Within a year' refers to a time after an event, and the doubling is a result of the programme in X.",
      },
    ],
  },

  "pter-fib": {
    id: "pter-fib",
    title: "Reading Fill in the Blanks: drag the right word",
    tag: "PTE Reading · Fill in the Blanks",
    icon: "Layers",
    skill: "reading",
    matchLabels: ["reading fill in the blanks", "drag and drop", "fib", "word form", "meaning"],
    goal: "Drag words from a box into the gaps of a short text of up to 80 words. There are more words than gaps, so some words are distractors.",
    whatExaminersWant: [
      "Each correctly completed blank scores 1 point, so fill every gap.",
      "The right part of speech and form for each gap.",
      "The word that fits the meaning of the whole sentence, not only the words next to the gap.",
      "Awareness that each word in the box can only be used once.",
    ],
    teach: [
      {
        h: "Sort the box by part of speech",
        body: "Before you drag anything, sort the words in your head: nouns, verbs, adjectives, adverbs. Then label each gap with the type it needs. A gap after 'an' needs a word starting with a vowel sound; a gap after 'were' may need a participle or an adjective.",
        examples: {
          bad: "Dragging the first word that sounds right into gap 1.",
          good: "Labelling: gap 1 noun, gap 2 past participle, gap 3 adverb, then matching.",
        },
      },
      {
        h: "Fill the easiest gap first",
        body: "Unlike the dropdown task, here every word competes for every gap. Start with the gap that has only one possible word. Each correct placement removes a word from the box and makes the remaining gaps easier.",
        examples: {
          bad: "Struggling with gap 1 for a minute while gap 4 is obvious.",
          good: "Filling gap 4 ('thrive' is the only verb that fits after 'to'), then returning to gap 1.",
        },
      },
      {
        h: "Read the finished text once",
        body: "When every gap is filled, read the whole text for sense. Distractors are often close in meaning to an answer ('effect' and 'affect', 'rise' and 'raise', 'economic' and 'economical'), and a quick read usually shows which one is wrong.",
        examples: {
          bad: "'Renewable energy is now more economical than ever to policy makers.'",
          good: "Swapping to 'attractive': 'more attractive than ever to policy makers' makes sense.",
        },
      },
    ],
    exercises: [
      {
        type: "choose",
        q: "'Coral reefs are highly ___ to changes in water temperature.' Box: sensitive, sensible, sense, sensitivity. Which word fits?",
        options: ["sensitive", "sensible", "sense", "sensitivity"],
        answer: 0,
        explain: "After 'highly' you need an adjective, and 'sensitive to' means easily affected. 'Sensible' means practical and wise.",
      },
      {
        type: "choose",
        q: "'The new law had little ___ on air quality.' Box: affect, effect, effective, effecting. Which word fits?",
        options: ["affect", "effect", "effective", "effecting"],
        answer: 1,
        explain: "After 'little' you need a noun, and 'have an effect on' is the collocation. 'Affect' is usually a verb.",
      },
      {
        type: "choose",
        q: "A text has four gaps and the box has seven words. What does this tell you?",
        options: [
          "Some words can be used twice",
          "Three words are distractors that fit no gap",
          "Two gaps need two words each",
          "You lose a point for each unused word",
        ],
        answer: 1,
        explain: "There are more words than gaps, so some words are not needed. There is no penalty for unused words; you score 1 for each correct gap.",
      },
    ],
  },

  // ---------------------------------------------------------------- LISTENING
  "ptel-wfd": {
    id: "ptel-wfd",
    title: "Write from Dictation: every word, spelled right",
    tag: "PTE Listening · Write from Dictation",
    icon: "Ear",
    skill: "listening",
    matchLabels: ["write from dictation", "wfd", "spelling", "short-term memory"],
    goal: "Hear a short sentence of 3–5 seconds once and type it exactly, with every word spelled correctly.",
    whatExaminersWant: [
      "1 point for each correct word spelled correctly; incorrect or misspelt words score 0.",
      "Every small word: articles, prepositions, plural -s and past -ed endings.",
      "Spelling that is correct, because a misspelt word earns nothing.",
      "Both listening and writing are scored, so this short task matters.",
    ],
    teach: [
      {
        h: "Hold the sentence in chunks",
        body: "A 12-word sentence is hard to remember as 12 words but easy as three chunks of meaning: 'The library will extend / its opening hours / during the exam period.' As you listen, repeat the chunks silently in your head, then type them straight away.",
        examples: {
          bad: "Trying to remember the words one by one and losing the end of the sentence.",
          good: "Holding three meaning chunks and typing them immediately.",
        },
      },
      {
        h: "Write first letters if you need to",
        body: "If the sentence is long, type the first letter of each word quickly in the box as you hear it, for example 'T l w e i o h d t e p', then expand it into full words. Delete the letters before you move on.",
        examples: {
          bad: "Waiting until the end and then typing from memory.",
          good: "Typing initials during the audio, then expanding them into the full sentence.",
        },
      },
      {
        h: "Check grammar to recover small words",
        body: "Small words are often unstressed and hard to hear. Use grammar to recover them: a plural subject needs a plural verb, a countable singular noun needs 'a' or 'the', and a past time phrase needs a past verb. Then check spelling carefully.",
        examples: {
          bad: "'Student must submit assignment before deadline.'",
          good: "'Students must submit their assignments before the deadline.'",
        },
      },
    ],
    exercises: [
      {
        type: "choose",
        q: "The sentence is 'The results were published in a leading scientific journal.' A candidate types 'The results were publish in a leading scientific jornal.' How many points out of 10?",
        options: ["10", "9", "8", "0"],
        answer: 2,
        explain: "'publish' and 'jornal' are incorrect or misspelt, so they score 0. The other 8 words score 1 each.",
      },
      {
        type: "choose",
        q: "You heard 'Most of the ___ were collected over a three-year period', but the word in the gap was unclear. It sounded like 'data'. Which is most likely correct?",
        options: ["data", "date", "dates", "dated"],
        answer: 0,
        explain: "'Collected over a three-year period' fits data, and in academic English 'data' can take a plural verb ('were'). 'Dates' would not normally be 'collected over a period'.",
      },
      {
        type: "choose",
        q: "Which version is most likely what the speaker said?",
        options: [
          "Participant who completed survey received voucher.",
          "Participants who completed the survey received a voucher.",
          "Participants who complete the survey receives a voucher.",
          "Participants whom completed the survey received the vouchers.",
        ],
        answer: 1,
        explain: "Only option 2 is fully grammatical. Use grammar to rebuild unstressed words such as 'the', 'a' and plural endings.",
      },
    ],
  },

  "ptel-hiw": {
    id: "ptel-hiw",
    title: "Highlight Incorrect Words: follow and click only when sure",
    tag: "PTE Listening · Highlight Incorrect Words",
    icon: "Eye",
    skill: "listening",
    matchLabels: ["highlight incorrect words", "hiw", "negative marking", "reading while listening"],
    goal: "Follow a transcript while a speaker reads a slightly different version, and click the words on screen that differ from what is said.",
    whatExaminersWant: [
      "+1 for each correct word highlighted and −1 for each incorrect word highlighted, with a minimum of 0.",
      "Keeping your place in the transcript at the speaker's pace.",
      "Clicking only words you heard differently, never guesses.",
      "Both listening and reading are scored.",
    ],
    teach: [
      {
        h: "Track with your cursor",
        body: "Move your mouse pointer along the transcript as the speaker talks. When you hear a different word, click it straight away and keep moving. If you stop to think, you will lose your place and miss the next change.",
        examples: {
          bad: "Reading ahead silently and then trying to remember which word was different.",
          good: "Pointer follows the voice, a quick click on the changed word, then on.",
        },
      },
      {
        h: "Changes are usually meaning words",
        body: "The swapped words are usually content words with a plausible alternative: 'rapidly' for 'gradually', 'reduce' for 'increase', 'majority' for 'minority'. The changed word still makes sense in the sentence, so you cannot find it by reading; you must hear it.",
        examples: {
          bad: "Clicking 'the' because the speaker said it quickly.",
          good: "Clicking 'decline' because the speaker clearly said 'rise'.",
        },
      },
      {
        h: "Do not click when unsure",
        body: "Because each wrong click costs a point, a doubtful click is a bad bet. If you are not sure you heard a different word, leave it. Missing a word scores 0 for that word; a wrong click takes away a point you already earned.",
        examples: {
          bad: "Clicking eight words when there were five changes: five right, three wrong, score 2.",
          good: "Clicking the four you were sure of: score 4.",
        },
      },
    ],
    exercises: [
      {
        type: "choose",
        q: "There are six incorrect words. You click five correct words and two words that were actually correct in the transcript. What is your score?",
        options: ["7", "5", "3", "0"],
        answer: 2,
        explain: "+5 for the correct clicks and −2 for the wrong ones gives 3.",
      },
      {
        type: "choose",
        q: "Transcript: 'Coastal erosion has slowed considerably over the last decade.' The speaker says: 'Coastal erosion has accelerated considerably over the last decade.' Which word do you click?",
        options: ["erosion", "slowed", "considerably", "decade"],
        answer: 1,
        explain: "'Slowed' on screen was 'accelerated' in the audio. The other words match.",
      },
      {
        type: "choose",
        q: "Near the end of the audio you think one word might have been different, but you are not sure. What should you do?",
        options: [
          "Click it, because there is usually a change near the end",
          "Leave it unclicked",
          "Click it and the words either side of it",
          "Replay the audio",
        ],
        answer: 1,
        explain: "A wrong click costs a point, and the audio plays only once. If you are not sure, leaving it is the safer choice.",
      },
    ],
  },

  "ptel-fib": {
    id: "ptel-fib",
    title: "Listening Fill in the Blanks: type what you hear",
    tag: "PTE Listening · Fill in the Blanks",
    icon: "PenLine",
    skill: "listening",
    matchLabels: ["listening fill in the blanks", "fib", "type in", "spelling"],
    goal: "Follow a transcript while a 30–60 second recording plays, and type the missing word in each gap, spelled correctly.",
    whatExaminersWant: [
      "1 point for each correct word spelled correctly.",
      "The exact word spoken, in the right form (plural, tense), not a synonym.",
      "Keeping pace with the transcript so no gap passes unnoticed.",
      "Accurate spelling of academic words.",
    ],
    teach: [
      {
        h: "Preview the gaps",
        body: "Before the audio starts, glance at each gap and predict the type of word: a noun after 'the', a verb after 'to', an adjective before a noun. Knowing you need a plural noun helps you hear the final -s.",
        examples: {
          bad: "Waiting for the audio before looking at the transcript.",
          good: "Noting 'gap 2: plural noun, gap 4: past verb' in the seconds before the audio.",
        },
      },
      {
        h: "Type quickly, correct afterwards",
        body: "As the speaker reaches a gap, type the word, or its first few letters, at once and move on. When the audio ends you have time to complete and correct the spelling. Do not stop listening to fix a word.",
        examples: {
          bad: "Stopping to perfect 'phenomenon' and missing the next two gaps.",
          good: "Typing 'phenom', following on, and completing it at the end.",
        },
      },
      {
        h: "Spelling decides the mark",
        body: "A word you heard correctly but misspelt earns nothing. Practise the academic words that are easy to get wrong: 'environment', 'accommodation', 'separate', 'necessary', 'government', 'occurrence'.",
        examples: {
          bad: "Typing 'goverment' or 'enviroment'.",
          good: "Typing 'government' and 'environment', checked letter by letter.",
        },
      },
    ],
    exercises: [
      {
        type: "choose",
        q: "The speaker says 'significant'. Which of these answers scores the point?",
        options: ["signifcant", "significant", "significance", "important"],
        answer: 1,
        explain: "Only the exact word spelled correctly scores. 'Significance' is a different word and 'important' is a synonym, not what was said.",
      },
      {
        type: "choose",
        q: "The transcript reads 'Several ___ were identified in the early stages of the project.' You hear a word that sounds like 'risk'. What should you type?",
        options: ["risk", "risks", "risky", "risked"],
        answer: 1,
        explain: "'Several' and 'were' both need a plural noun, so the word is 'risks'. Grammar helps you hear the final -s.",
      },
      {
        type: "choose",
        q: "Which word is spelled correctly?",
        options: ["accomodation", "acommodation", "accommodation", "accommadation"],
        answer: 2,
        explain: "'Accommodation' has double c and double m. Misspelt words score 0 in this task.",
      },
    ],
  },

  "ptel-mc": {
    id: "ptel-mc",
    title: "Listening multiple choice and Highlight Correct Summary",
    tag: "PTE Listening · Multiple Choice & Highlight Correct Summary",
    icon: "Target",
    skill: "listening",
    matchLabels: ["multiple choice single answer", "multiple choice multiple answers", "highlight correct summary", "hcs", "negative marking"],
    goal: "Hear a recording once and choose the option or options that match it, or the paragraph that best summarises it, without falling for options that only repeat its words.",
    whatExaminersWant: [
      "Multiple answers: +1 for each correct option and −1 for each incorrect option chosen, with a minimum of 0.",
      "Single answer and Highlight Correct Summary: one correct option, scored correct or incorrect.",
      "Understanding of the speaker's main point and attitude, not isolated words.",
      "Rejecting summaries that misstate, overgeneralise or focus on a minor point.",
    ],
    teach: [
      {
        h: "Read the question and options before the audio",
        body: "You have a few seconds before the recording starts. Read the question and skim the options so you know what to listen for: a reason, an opinion, a recommendation. While listening, take short notes on the main points and the speaker's view.",
        examples: {
          bad: "Reading the options for the first time after the audio has finished.",
          good: "Knowing from the question that you need 'the speaker's main concern', and listening for words like 'what worries me'.",
        },
      },
      {
        h: "Words you heard are not proof",
        body: "Wrong options often repeat words from the recording but change the meaning: they reverse a cause and effect, turn 'some' into 'all', or present a view the speaker rejected. Choose the option that matches the meaning, even if it uses different words.",
        examples: {
          bad: "Choosing 'Social media causes loneliness' because the speaker said both words.",
          good: "Choosing 'The link between social media and loneliness is not yet clear', because the speaker said 'the research doesn't show which comes first'.",
        },
      },
      {
        h: "Highlight Correct Summary: test each paragraph",
        body: "The four summaries look similar. For each one, ask three questions: Does it cover the main point? Does it say anything the speaker did not say? Does it give too much weight to a minor detail? The correct summary passes all three. Wrong ones usually fail one clearly.",
        examples: {
          bad: "Choosing the summary that is mostly about the example the speaker gave.",
          good: "Choosing the summary that states the speaker's claim and conclusion and mentions the example only briefly.",
        },
      },
      {
        h: "Multiple answers: choose only what you can confirm",
        body: "The same negative marking applies as in reading. Each wrong choice cancels a right one, so tick only options that match your notes or your clear memory of the recording.",
        examples: {
          bad: "Ticking three options when you are sure of only one.",
          good: "Ticking the one you are sure of, and a second only if it matches your notes.",
        },
      },
    ],
    exercises: [
      {
        type: "choose",
        q: "The lecturer says: 'Many assume that bilingual children fall behind in reading. In fact, after an initial delay, most catch up by the age of eight.' Which summary is correct?",
        options: [
          "Bilingual children fall behind in reading.",
          "Bilingual children may start slower in reading but usually catch up.",
          "All bilingual children read better than monolingual children by eight.",
          "Reading should be delayed until the age of eight.",
        ],
        answer: 1,
        explain: "The speaker rejects the assumption in option 1 and describes an early delay followed by catching up. Option 3 overgeneralises and option 4 is not said.",
      },
      {
        type: "choose",
        q: "In a listening multiple-answers question you choose three options: two correct and one incorrect. What do you score?",
        options: ["0", "1", "2", "3"],
        answer: 1,
        explain: "+1 +1 −1 = 1. The incorrect choice cancels one of the correct ones.",
      },
      {
        type: "choose",
        q: "A talk explains that city parks lower summer temperatures, gives the example of one park in Melbourne, and argues that planners should treat green space as infrastructure. Which summary is weakest?",
        options: [
          "City parks reduce heat, so planners should regard them as essential infrastructure.",
          "The talk is mainly about one park in Melbourne and its visitors.",
          "Green space cools cities, and the speaker calls for it to be planned like roads or drains.",
          "Because parks help keep cities cool, the speaker argues they deserve the same planning priority as other infrastructure.",
        ],
        answer: 1,
        explain: "It focuses on a minor example and adds 'visitors', which was not the point. The others state the main claim and the conclusion.",
      },
    ],
  },

  "ptel-smw": {
    id: "ptel-smw",
    title: "Select Missing Word: predict the ending",
    tag: "PTE Listening · Select Missing Word",
    icon: "HelpCircle",
    skill: "listening",
    matchLabels: ["select missing word", "smw", "prediction", "logic"],
    goal: "Listen to a 20–70 second recording whose last word or words are replaced by a beep, and choose the option that completes it logically.",
    whatExaminersWant: [
      "One correct option, scored correct or incorrect (1 or 0). Always choose one.",
      "Following the direction of the argument right up to the beep.",
      "Using signal words near the end ('so', 'however', 'in contrast') to predict the ending.",
      "Choosing the option that fits both the meaning and the grammar of the final sentence.",
    ],
    teach: [
      {
        h: "Read the options before the audio",
        body: "The options appear on screen before the recording. Read them first: they tell you the topic and what kind of ending to expect (a result, a contrast, a conclusion). Then listen for the line of argument.",
        examples: {
          bad: "Looking at the options for the first time after the beep.",
          good: "Seeing 'increase / remain stable / decline / be abandoned' and listening for which direction the speaker is heading.",
        },
      },
      {
        h: "The last sentence matters most",
        body: "Concentrate hardest on the final sentence. If it begins with 'so' or 'as a result', the ending is a consequence of what came before. If it begins with 'however' or 'yet', the ending contrasts with it. Many wrong options would fit earlier in the talk but not after the final signal word.",
        examples: {
          bad: "Choosing 'become more popular' because the speaker spent most of the talk on its benefits.",
          good: "Hearing 'However, because of the cost, most schools have now…' and choosing 'abandoned the scheme'.",
        },
      },
      {
        h: "Check grammar at the beep",
        body: "The missing words must continue the sentence grammatically. If the speaker says 'which led to a', the next words must start with a noun phrase. If an option breaks the grammar, reject it.",
        examples: {
          bad: "After 'which led to a', choosing 'increasing'.",
          good: "After 'which led to a', choosing 'sharp fall in demand'.",
        },
      },
    ],
    exercises: [
      {
        type: "choose",
        q: "The speaker says: 'The new vaccine was cheap and easy to store. However, because it needed three doses, uptake in rural areas remained…' [beep]. Which option fits?",
        options: ["remarkably high", "disappointingly low", "the main priority", "a great success"],
        answer: 1,
        explain: "'However' signals a contrast with the advantages, and needing three doses is a barrier in rural areas, so uptake stayed low.",
      },
      {
        type: "choose",
        q: "The speaker says: 'Bees, butterflies and some birds all carry pollen between plants. Without these animals, many crops would simply fail to…' [beep]. Which option fits?",
        options: ["produce fruit", "attract insects", "grow taller", "need water"],
        answer: 0,
        explain: "The talk is about pollination, and without pollination crops fail to produce fruit. The others do not follow from the argument.",
      },
      {
        type: "choose",
        q: "You did not catch the last sentence clearly. What is the best strategy?",
        options: [
          "Leave the question unanswered",
          "Choose the option that best fits the overall direction of the talk",
          "Choose the option that repeats a word you heard",
          "Choose the longest option",
        ],
        answer: 1,
        explain: "There is no negative marking in this task, so always answer. The overall argument is your best clue to the ending.",
      },
    ],
  },
};

const order = [
  "ptew-swt", "ptew-essay", "ptew-sst",
  "pter-rwfib", "pter-mc", "pter-reorder", "pter-fib",
  "ptel-wfd", "ptel-hiw", "ptel-fib", "ptel-mc", "ptel-smw",
];

// Which bank item types each lesson's test uses (pte/reading, pte/listening, pte/writing).
const TYPES = { "pter-rwfib": ["pte-rwfib"], "pter-mc": ["pte-mcma","pte-mcsa"], "pter-reorder": ["pte-reorder"], "pter-fib": ["pte-fib"], "ptel-wfd": ["pte-wfd"], "ptel-hiw": ["pte-hiw"], "ptel-fib": ["pte-l-fib"], "ptel-mc": ["pte-l-mcma","pte-l-mcsa","pte-hcs"], "ptel-smw": ["pte-smw"], "ptew-swt": ["swt"], "ptew-essay": ["essay"], "ptew-sst": ["sst"] };
export function typesFor(lessonId) { return TYPES[lessonId] || null; }

export default { lessons, order, typesFor };
