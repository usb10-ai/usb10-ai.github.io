/* Gyaan — idea library.
   Each collection is a short "stack" of bite-sized ideas on one theme.
   To add ideas: add an object to a collection's `ideas` list ({ t: title, b: body }),
   or add a new collection with a unique `id` and an existing `topic`. */
window.GYAAN_TOPICS = [
  { id: "productivity", name: "Productivity", emoji: "⚡", hue: 32 },
  { id: "psychology", name: "Psychology", emoji: "🧠", hue: 280 },
  { id: "money", name: "Money", emoji: "💰", hue: 145 },
  { id: "health", name: "Health", emoji: "🌿", hue: 170 },
  { id: "science", name: "Science", emoji: "🔭", hue: 215 },
  { id: "philosophy", name: "Philosophy", emoji: "🏛️", hue: 45 },
  { id: "communication", name: "Communication", emoji: "💬", hue: 195 },
  { id: "creativity", name: "Creativity", emoji: "🎨", hue: 330 },
  { id: "learning", name: "Learning", emoji: "📚", hue: 255 },
  { id: "leadership", name: "Leadership", emoji: "🧭", hue: 10 },
  { id: "history", name: "History", emoji: "📜", hue: 25 },
  { id: "technology", name: "Technology", emoji: "💻", hue: 190 }
];

window.GYAAN_COLLECTIONS = [
  /* ---------------- Productivity ---------------- */
  {
    id: "deep-work", topic: "productivity", title: "Doing Focused Work", kind: "Concept",
    ideas: [
      { t: "Attention residue", b: "When you switch from task A to task B, part of your mind stays on A. That leftover attention lowers your performance on B for a while. Checking messages for \"just a minute\" in the middle of hard work has a cost that lasts much longer than the minute. Finishing a task, or writing down where you stopped, lets your mind let go of it." },
      { t: "Protect blocks, not minutes", b: "Hard thinking needs warm-up time. A 90-minute block with no interruptions usually produces more than six scattered 15-minute slots, even though the total time is the same. Put your focus blocks on the calendar like meetings, and treat them as just as hard to move." },
      { t: "Make distraction harder, not willpower stronger", b: "Willpower is unreliable, but your surroundings are easy to change. Put the phone in another room, sign out of social apps, close the inbox tab. Every extra step between you and a distraction makes it less likely you'll take it. Design the room so that the focused choice is the easy one." },
      { t: "The shutdown ritual", b: "End each workday the same way: check your task list, write down tomorrow's first step and say a closing phrase such as \"done for today\". This tells your brain that open loops are recorded somewhere safe, so it stops chewing on them in the evening, and you start the next morning without wondering where to begin." },
      { t: "Shallow work expands", b: "Email, quick replies and small admin tasks feel productive because they're easy to finish. Left alone, they fill the whole day. Batch them into one or two fixed windows, such as before lunch and at the end of the day, so the best hours of your day go to the work that actually moves things forward." }
    ]
  },
  {
    id: "task-tools", topic: "productivity", title: "Small Rules That Get Things Done", kind: "Toolkit",
    ideas: [
      { t: "The two-minute rule", b: "If a task takes less than two minutes, do it now. Writing it down, tracking it and remembering it later costs more than just doing it. Replying \"yes, Thursday works\", filing a receipt or washing one cup all belong here. Anything bigger goes on the list." },
      { t: "Urgent is not the same as important", b: "Sort tasks on two axes: urgent or not, important or not. Most stress comes from urgent-but-unimportant tasks such as interruptions and other people's deadlines. Most progress comes from important-but-not-urgent work: planning, learning, health and relationships. That second group never shouts, so you have to schedule it on purpose." },
      { t: "Eat the frog", b: "Do the task you're most likely to put off first thing in the day. Your energy is highest, the day hasn't filled up yet and the relief carries forward. Putting it off doesn't make it smaller; it only keeps a low hum of dread running all day." },
      { t: "Parkinson's law", b: "Work expands to fill the time available for it. Give a report a week and it takes a week; give it two days and it often takes two days, with little loss in quality. Set shorter, self-imposed deadlines for tasks that have no natural end." },
      { t: "Define the next action", b: "\"Plan the trip\" sits on a to-do list for weeks because it isn't something you can actually do. \"Search for train times from Hyderabad to Chennai on the 14th\" is. When a task feels stuck, the fix is often just to name the very next physical step." }
    ]
  },

  /* ---------------- Psychology ---------------- */
  {
    id: "biases", topic: "psychology", title: "Bugs in Our Thinking", kind: "Concept",
    ideas: [
      { t: "Confirmation bias", b: "We notice, remember and believe evidence that supports what we already think, and skip what doesn't. The fix isn't to be smarter; smart people are often better at defending their views. Instead, ask on purpose: \"What would change my mind?\" and go looking for that." },
      { t: "The anchoring effect", b: "The first number you hear pulls later judgements toward it, even when it's irrelevant. A shirt \"reduced from ₹4,000 to ₹1,500\" feels cheap because of the ₹4,000. In negotiations, whoever names a reasonable number first often shapes the whole discussion." },
      { t: "Sunk cost fallacy", b: "We keep investing in something because of what we've already put in: watching a bad film to the end because we paid for the ticket, or sticking with a failing project because of the years spent on it. Past costs are gone either way. The only useful question is: from here on, is this worth it?" },
      { t: "The availability heuristic", b: "We judge how common something is by how easily examples come to mind. Plane crashes feel more dangerous than car journeys because crashes are vivid and widely reported. When a risk feels big, check whether it's actually common or just memorable." },
      { t: "Fundamental attribution error", b: "When someone else cuts in front of us in traffic, we decide they're rude. When we do it, it's because we're late for something important. We explain others' behaviour by their character and our own by our circumstances. Giving others the same context we give ourselves makes us fairer and calmer." }
    ]
  },
  {
    id: "habits", topic: "psychology", title: "How Habits Work", kind: "Concept",
    ideas: [
      { t: "The habit loop", b: "Every habit has a cue (a trigger), a routine (the behaviour) and a reward (the payoff). To change a habit, keep the cue and the reward but swap the routine. If stress at 4 pm sends you to the biscuit tin, a short walk might give the same break and change of scene." },
      { t: "Habit stacking", b: "Attach a new habit to one you already do every day: \"After I pour my morning tea, I'll write one line in my journal.\" The existing habit becomes a reliable trigger, so you don't depend on remembering or motivation." },
      { t: "Make it tiny", b: "Start a habit so small it feels almost silly: one push-up, one page, one minute of meditation. The goal at first isn't results; it's becoming someone who shows up every day. Once the habit is automatic, growing it is easy. Starting big usually means stopping soon." },
      { t: "Identity drives behaviour", b: "\"I'm trying to quit smoking\" and \"I'm not a smoker\" lead to different choices. Habits stick best when they express who you think you are. Each time you act in line with the person you want to be, you cast a small vote for that identity." },
      { t: "Never miss twice", b: "Missing one day doesn't break a habit; missing two starts a new habit of not doing it. When you slip, don't punish yourself and don't restart from zero in your head. Just make sure the next opportunity is a return to the routine, even in its smallest form." }
    ]
  },

  /* ---------------- Money ---------------- */
  {
    id: "money-basics", topic: "money", title: "Money Foundations", kind: "Concept",
    ideas: [
      { t: "Pay yourself first", b: "Most people save whatever is left at the end of the month, which is usually nothing. Flip the order: the day your salary arrives, move a fixed share into savings or investments automatically. You then adjust your spending to what remains, and saving no longer depends on discipline." },
      { t: "Compounding is slow, then sudden", b: "Money that earns returns, which then earn their own returns, grows on a curve rather than a line. At 10% a year, money roughly doubles every seven years. The early years look disappointing, and most of the growth comes at the end, so the most powerful thing you can give compounding is time." },
      { t: "The emergency fund", b: "Keep three to six months of essential expenses in a safe, easy-to-reach account. It turns a job loss, a hospital bill or a broken scooter from a crisis into an inconvenience, and it stops you selling investments or borrowing at high interest at the worst moment." },
      { t: "Lifestyle creep", b: "When income rises, spending quietly rises to match it: a bigger flat, a nicer phone, more meals out. Each step feels deserved, but together they leave you no better off. A simple guard is to save at least half of every raise before you get used to it." },
      { t: "Expensive debt first", b: "Credit card balances often cost 36% a year or more. No ordinary investment reliably earns that, so paying off high-interest debt is effectively a guaranteed, very high return. Clear the costliest debt first, then invest." }
    ]
  },
  {
    id: "investing", topic: "money", title: "Investing Without Drama", kind: "Toolkit",
    ideas: [
      { t: "Time in the market beats timing the market", b: "Nobody reliably predicts short-term market moves. A large share of long-term returns comes from a handful of very good days, which often arrive right after very bad ones. Investors who jump in and out tend to miss them. Staying invested through ups and downs usually wins." },
      { t: "Diversification: the only free lunch", b: "Spreading money across many companies, sectors and asset types reduces risk without necessarily reducing expected return. One company can collapse; a whole market rarely does. Low-cost index funds give you hundreds of companies in a single purchase." },
      { t: "Fees compound too", b: "A 1.5% yearly fee sounds tiny, but over 25 years it can eat roughly a quarter of your final amount. Fees are certain while returns aren't. Choosing low-cost funds is one of the few investing decisions fully in your control." },
      { t: "Rupee-cost averaging", b: "Investing a fixed amount every month, as in a SIP, means you automatically buy more units when prices are low and fewer when they're high. It removes the stress of picking the right moment and turns investing into a habit instead of a decision." },
      { t: "Know your real risk tolerance", b: "Everyone is brave in a rising market. Your true risk tolerance is how you'd feel, and what you'd do, if your portfolio fell 30% in a few months. Choose a mix of shares and safer assets that you could hold through that without panic-selling." }
    ]
  },

  /* ---------------- Health ---------------- */
  {
    id: "sleep", topic: "health", title: "The Science of Sleep", kind: "Concept",
    ideas: [
      { t: "Sleep is not optional maintenance", b: "During deep sleep, the brain clears waste products and turns the day's experiences into long-term memories. Regularly sleeping under seven hours is linked to weaker immunity, poorer mood, worse focus and higher risk of many long-term diseases. Sleep is the base the rest of your health stands on." },
      { t: "Same time, every day", b: "Your body clock works best with regularity. Going to bed and waking at roughly the same time, weekends included, often improves sleep more than any gadget or supplement. A big weekend lie-in works like jet lag on Monday morning." },
      { t: "Light sets the clock", b: "Bright light in the morning tells your brain the day has started and helps you feel sleepy at the right time at night. Dim, warm light in the evening does the opposite. Ten minutes outdoors after waking and lower screen brightness at night are simple, powerful levers." },
      { t: "Caffeine has a long tail", b: "Caffeine's half-life is about five to six hours. A coffee at 4 pm can leave a quarter of its caffeine in your system at bedtime, which reduces deep sleep even if you fall asleep fine. Try keeping caffeine to before noon or early afternoon." },
      { t: "The bed is for sleeping", b: "If you regularly lie awake in bed, your brain starts linking the bed with wakefulness. If you can't sleep after about 20 minutes, get up, do something calm in dim light and return when sleepy. Over time the bed becomes a strong cue for sleep again." }
    ]
  },
  {
    id: "movement", topic: "health", title: "Move, Eat, Recover", kind: "Toolkit",
    ideas: [
      { t: "Sitting all day is its own risk", b: "Even people who exercise daily face health risks from sitting for long, unbroken stretches. Short breaks, such as standing, stretching or walking for two or three minutes every half hour, improve blood sugar and circulation. Movement spread through the day matters, not just the gym hour." },
      { t: "Walking is underrated", b: "A brisk daily walk improves heart health, mood, digestion and sleep, with almost no injury risk and no equipment. For many people, simply walking more is the single most practical health upgrade. Walking after meals also helps control blood sugar." },
      { t: "Strength is a long-term investment", b: "Muscle mass declines from around age 30, and faster later in life. Strength training twice a week protects bones, joints, balance and metabolism. It isn't about bodybuilding; it's about being able to carry groceries and climb stairs easily at 75." },
      { t: "Eat mostly plants, mostly whole foods", b: "You don't need a complicated diet. Meals built mainly from vegetables, dal, legumes, whole grains, fruit and nuts, with few ultra-processed foods, cover most of what nutrition science agrees on. Fibre in particular feeds healthy gut bacteria and keeps you full." },
      { t: "Recovery is part of training", b: "Muscles get stronger while you rest, not during the workout itself. Training hard every day without sleep or rest days leads to stalled progress and injuries. Alternating hard and easy days and protecting sleep is what lets the effort turn into results." }
    ]
  },

  /* ---------------- Science ---------------- */
  {
    id: "universe", topic: "science", title: "Our Place in the Universe", kind: "Concept",
    ideas: [
      { t: "Looking out is looking back", b: "Light takes time to travel. Sunlight is about eight minutes old when it reaches you, and light from distant galaxies left them billions of years ago. Telescopes are time machines: the farther away we look, the further back in cosmic history we see." },
      { t: "You are made of star stuff", b: "Hydrogen formed shortly after the Big Bang, but almost every heavier element, such as the carbon in your cells, the oxygen you breathe and the iron in your blood, was forged inside stars and scattered when they died. Your body is assembled from the remains of ancient stars." },
      { t: "Space is mostly empty", b: "If the Sun were the size of a football in Delhi, the nearest star would be another football roughly in Australia. Even atoms are mostly empty space: if a nucleus were a marble, its electrons would be spread across a stadium." },
      { t: "Most of the universe is invisible", b: "Everything we can see, including stars, planets, gas and people, makes up only about 5% of the universe. The rest is dark matter (about 27%), which we detect only through gravity, and dark energy (about 68%), which is speeding up the universe's expansion. We don't yet know what either really is." },
      { t: "The Earth is a lucky place", b: "Earth sits at a distance from the Sun where water can be liquid. It has a magnetic field that shields life from solar radiation, a large moon that steadies its tilt and an atmosphere that keeps the temperature stable. Each of these took billions of years and a fair amount of luck." }
    ]
  },
  {
    id: "biology", topic: "science", title: "Wonders of Biology", kind: "Concept",
    ideas: [
      { t: "You are an ecosystem", b: "Your body hosts trillions of microbes, roughly as many as your own cells. Gut bacteria help digest food, make vitamins, train the immune system and even influence mood. Looking after them, mainly by eating fibre and varied plants, is looking after yourself." },
      { t: "Evolution has no goal", b: "Evolution isn't a ladder toward \"better\" creatures. Living things vary, and those whose features happen to suit their current environment leave more offspring. Change the environment and the \"best\" traits change too. That's why bacteria, which reproduce very fast, adapt to antibiotics so quickly." },
      { t: "The brain rewires itself", b: "Your brain physically changes with use. Neurons that fire together strengthen their connections, and unused pathways weaken. That's why practice works, why habits form and why learning remains possible at every age, though it takes more repetition later in life." },
      { t: "Trees talk underground", b: "Many forest trees are linked by networks of fungi around their roots. Through these networks, trees exchange water, sugars and chemical signals. The fungi get sugars in return. A forest behaves less like a crowd of competitors and more like a connected community." },
      { t: "DNA: a four-letter code", b: "All life uses the same chemical alphabet of four letters, A, T, G and C. Your genome is about 3 billion letters long. You share around 99.9% of it with every other human, and roughly 60% of your genes have a counterpart in a banana, a reminder of how related all life is." }
    ]
  },

  /* ---------------- Philosophy ---------------- */
  {
    id: "stoicism", topic: "philosophy", title: "Stoicism for Daily Life", kind: "Concept",
    ideas: [
      { t: "The dichotomy of control", b: "Some things are up to us: our judgements, effort and actions. Most things aren't: other people, the weather, the past, outcomes. The Stoics taught that suffering comes from confusing the two. Put your full energy into what you control, and meet the rest with acceptance." },
      { t: "It's not events, it's judgements", b: "A colleague's rude comment can't hurt you until you decide it means something about you. The Stoics argued that we're disturbed less by events than by the stories we tell about them. Pausing to ask \"Is this really bad, or just unexpected?\" creates room to respond instead of react." },
      { t: "Negative visualisation", b: "Occasionally imagine losing what you have: your health, a loved one, your home. It sounds gloomy, but it does two things. It makes you appreciate what you have right now, and it softens the shock if loss ever comes. Gratitude grows from remembering that nothing is guaranteed." },
      { t: "Memento mori", b: "\"Remember that you will die\" was not meant to be morbid. It's a filter. Knowing time is limited makes petty grudges, endless scrolling and postponed dreams look different. Ask: if this were one of my last days, would I spend this hour this way?" },
      { t: "The view from above", b: "Picture yourself from high above: your room, your city, the whole Earth, then the vastness of time. Problems that felt huge shrink to their real size. This isn't about feeling insignificant; it's about seeing clearly what really matters." }
    ]
  },
  {
    id: "thinking-tools", topic: "philosophy", title: "Tools for Clear Thinking", kind: "Toolkit",
    ideas: [
      { t: "Occam's razor", b: "When two explanations fit the facts equally well, prefer the simpler one, the one that needs fewer assumptions. If your phone won't turn on, a dead battery is more likely than a hacker. Simplicity isn't always right, but it's the best place to start." },
      { t: "Steelmanning", b: "The opposite of a strawman: before arguing against a view, state it in its strongest, most reasonable form, so well that its supporters would agree. If you can still disagree with that version, your position is solid. If you can't, you've learned something." },
      { t: "First principles", b: "Instead of reasoning by analogy (\"this is how it's always done\"), break a problem down to the basic facts you're sure of and rebuild from there. Asking \"What are batteries actually made of, and what do those materials cost?\" can reveal that \"too expensive\" was only a habit of thought." },
      { t: "Inversion", b: "Rather than asking how to succeed, ask how you'd surely fail, then avoid those things. \"How would I ruin this friendship?\" or \"How would this project certainly miss its deadline?\" Problems that are hard to solve forwards often become obvious backwards." },
      { t: "The map is not the territory", b: "Every model, plan, budget or theory is a simplification of reality, useful because it leaves things out. Trouble starts when we forget the omissions and trust the map over what's in front of us. When reality disagrees with the map, update the map." }
    ]
  },

  /* ---------------- Communication ---------------- */
  {
    id: "listening", topic: "communication", title: "The Art of Listening", kind: "Toolkit",
    ideas: [
      { t: "Listen to understand, not to reply", b: "Most of us listen while planning our response, waiting for a gap to speak. Real listening means focusing completely on what the other person means, including what they leave unsaid. People can tell the difference, and they open up far more to the second kind." },
      { t: "Reflect back", b: "Summarise what you heard before responding: \"So you're frustrated because the plan changed without anyone asking you?\" It shows you were paying attention, catches misunderstandings early and often calms emotional conversations on its own." },
      { t: "Ask open questions", b: "\"Did you like the trip?\" gets a yes or no. \"What was the best part of the trip?\" gets a story. Questions starting with what, how and tell me about invite people to share more, and turn small talk into real conversation." },
      { t: "Get comfortable with silence", b: "After someone finishes speaking, wait a beat before replying. People often add the most important thing after a pause. Rushing to fill every silence cuts that off, and pauses also make you seem calmer and more thoughtful." },
      { t: "Don't hijack the story", b: "When a friend shares a problem, it's tempting to reply with your own similar experience. It feels like empathy but often shifts the focus onto you. Stay with their story with a follow-up question before bringing in yours." }
    ]
  },
  {
    id: "speaking", topic: "communication", title: "Speaking and Writing Clearly", kind: "Toolkit",
    ideas: [
      { t: "Bottom line up front", b: "In emails, reports and updates, start with the conclusion or the request, then give the details. Busy readers may only read the first two lines. \"We need a decision on the vendor by Friday\" belongs at the top, not in paragraph four." },
      { t: "One message per talk", b: "If your audience could remember only one sentence, what should it be? Build the whole talk around that. Listeners forget most of what they hear within days, so repeat the core message at the start, middle and end." },
      { t: "Stories beat statistics", b: "People remember a single story far longer than a table of numbers. \"Each year, thousands of students drop out\" is easy to forget; the story of one student, Priya, and why she left is not. Use the number for credibility and the story for impact." },
      { t: "Short words, short sentences", b: "Clear writing isn't simple-minded; it respects the reader's time. Prefer \"use\" to \"utilise\", \"help\" to \"facilitate\". Break long sentences in two. If a sentence needs to be read twice, rewrite it." },
      { t: "Feedback: specific and kind", b: "\"Good job\" and \"this needs work\" don't help anyone improve. Name the exact behaviour, its effect and what to try next: \"In the meeting you interrupted Ravi twice; he stopped contributing. Could you let him finish next time?\" Specific feedback feels fair, while vague feedback feels personal." }
    ]
  },

  /* ---------------- Creativity ---------------- */
  {
    id: "creative-process", topic: "creativity", title: "Where Ideas Come From", kind: "Concept",
    ideas: [
      { t: "Creativity is connection", b: "New ideas are rarely created from nothing. They usually come from combining existing ideas in a new way: the printing press joined the wine press with movable type. The more varied the things you read, see and try, the more pieces you have to combine." },
      { t: "Quantity leads to quality", b: "People who produce lots of work, many sketches, drafts and prototypes, end up with more great pieces, simply because they've had more tries. Aim for many ideas first and judge later. The first idea is rarely the best one." },
      { t: "Incubation: step away", b: "After working hard on a problem, take a walk, shower or sleep on it. Your mind keeps working on it in the background, and the answer often appears when you're not trying. The key is to work on it seriously first so there's something to incubate." },
      { t: "Constraints spark creativity", b: "\"Write anything\" is paralysing; \"write a story in six words\" is fun. Limits on time, budget, materials or format force you off the obvious path. When you're stuck, try adding a rule rather than removing one." },
      { t: "Keep an idea notebook", b: "Ideas are fragile and vanish within minutes. Carry a notebook or use a notes app for every half-formed thought, interesting phrase or question. Reviewing it later, you'll find connections between scraps that were invisible when you wrote them." }
    ]
  },
  {
    id: "creative-blocks", topic: "creativity", title: "Getting Unstuck", kind: "Toolkit",
    ideas: [
      { t: "Give yourself permission to be bad", b: "The fear of making something bad stops most creative work before it starts. Every skilled creator made a mountain of bad work on the way. Call it a \"rough draft\" or an \"experiment\" and the pressure drops enough to begin." },
      { t: "Show up on a schedule", b: "Inspiration is unreliable; routine isn't. Professional writers and artists mostly work at the same time every day, whether or not they feel inspired. Inspiration tends to arrive once you're already working, not before." },
      { t: "Separate making from editing", b: "Creating and judging use different modes of thinking. If you edit each sentence as you write it, you'll write very little. Produce freely first, then come back later wearing your critic's hat." },
      { t: "Copy to learn", b: "Many artists learned by copying masters: painting their paintings, retyping their stories. Copying (privately, for practice) shows you choices you'd never notice by just looking. Your own style emerges from the mix of many influences." },
      { t: "Change the input", b: "When your ideas feel stale, change what goes in: read outside your field, visit a new place, talk to someone very different from you, listen to unfamiliar music. Fresh inputs lead to fresh outputs." }
    ]
  },

  /* ---------------- Learning ---------------- */
  {
    id: "learn-science", topic: "learning", title: "How Memory Works", kind: "Concept",
    ideas: [
      { t: "The forgetting curve", b: "Without review, we forget most new information within days, and the steepest drop comes in the first 24 hours. Each time you review just as you're about to forget, the memory lasts longer. A few well-timed reviews beat many hours of cramming." },
      { t: "Spaced repetition", b: "Review new material after one day, then three days, then a week, then a month. Spreading out practice feels harder than repeating it all at once, but that effort is exactly what makes memories stick. Flashcard apps can schedule this automatically." },
      { t: "Active recall beats rereading", b: "Rereading notes feels productive because the material looks familiar, but recognising isn't remembering. Closing the book and trying to recall what you just learned, or testing yourself with questions, builds far stronger memories." },
      { t: "Desirable difficulty", b: "Learning that feels easy often doesn't last. Mixing different types of problems, spacing out sessions and testing yourself all feel harder, but they lead to deeper, more flexible understanding. If studying feels effortless, you may not be learning much." },
      { t: "Sleep locks in learning", b: "While you sleep, the brain replays and strengthens what you learned during the day. Studying late into the night at the expense of sleep can undo much of the effort. Learning something before a good night's sleep is one of the best ways to keep it." }
    ]
  },
  {
    id: "learn-methods", topic: "learning", title: "Learning Techniques", kind: "Toolkit",
    ideas: [
      { t: "The Feynman technique", b: "Explain a concept in plain words, as if teaching a 12-year-old. Wherever you stumble or fall back on jargon, you've found a gap in your understanding. Go back to the source, fill the gap and try explaining again." },
      { t: "Learn by teaching", b: "Preparing to teach something makes you organise it, anticipate questions and find the gaps. Students who expect to teach material learn it better than those who expect a test. Explaining to a friend, or even to an empty chair, works." },
      { t: "Interleave your practice", b: "Instead of doing 20 problems of type A, then 20 of type B, mix them up. Interleaving forces you to work out which method fits each problem, which is the real skill an exam or job demands." },
      { t: "Deliberate practice", b: "Repeating what you can already do doesn't make you better. Improvement comes from working at the edge of your ability on specific weaknesses, with quick feedback. Ten focused minutes on the hard part of a piece beats an hour of playing the easy parts." },
      { t: "Build on what you know", b: "New information sticks best when you hook it to something you already understand. Ask: \"What is this like?\" or \"How does this connect to what I learned last week?\" Analogies and connections turn isolated facts into a web of knowledge." }
    ]
  },

  /* ---------------- Leadership ---------------- */
  {
    id: "lead-people", topic: "leadership", title: "Leading People Well", kind: "Concept",
    ideas: [
      { t: "Psychological safety", b: "The best teams aren't the ones with the smartest people; they're the ones where people feel safe to ask questions, admit mistakes and disagree without fear of embarrassment. Leaders build this by admitting their own mistakes and thanking people for raising problems." },
      { t: "Praise in public, correct in private", b: "Public recognition multiplies its effect: the person feels valued and others see what good work looks like. Criticism in public triggers defensiveness and humiliation. Give corrective feedback one-to-one, where people can actually take it in." },
      { t: "Explain the why", b: "People follow instructions; they commit to purposes. When you explain why a task matters and what it's for, people make better decisions on their own, especially in situations you didn't foresee." },
      { t: "Delegate outcomes, not tasks", b: "\"Book the room for 2 pm\" gets a booked room. \"Make sure the client meeting goes smoothly\" lets someone think, take ownership and grow. Say clearly what success looks like and leave room for them to find the way." },
      { t: "The shadow of the leader", b: "Teams copy what leaders do, not what they say. A manager who sends emails at midnight sets an expectation, whatever they say about balance. If you want punctuality, honesty or calm under pressure, model it first." }
    ]
  },
  {
    id: "decisions", topic: "leadership", title: "Making Better Decisions", kind: "Toolkit",
    ideas: [
      { t: "One-way and two-way doors", b: "Some decisions are like one-way doors: hard or impossible to reverse, such as selling the company or a major hire. Make those slowly and carefully. Most decisions are two-way doors you can walk back through; make those quickly. Treating every decision as permanent creates paralysis." },
      { t: "The pre-mortem", b: "Before starting a project, imagine it's a year from now and it has failed badly. Ask everyone to write down why. This makes it safe to voice doubts and surfaces risks that optimism would hide, while there's still time to act on them." },
      { t: "Decide with 70% of the information", b: "Waiting for complete information usually means deciding too late. Once you have about 70% of what you'd like to know, decide, and be ready to adjust. Being fast and correctable often beats being slow and slightly more right." },
      { t: "Judge decisions, not outcomes", b: "A good decision can turn out badly through bad luck, and a reckless one can turn out fine. Judging choices only by results teaches the wrong lessons. Ask instead: given what I knew then, was this a sensible choice?" },
      { t: "Disagree and commit", b: "Healthy teams debate openly, but once a decision is made, everyone commits fully, including those who disagreed. Half-hearted execution by a divided team is worse than either option done properly. Say your piece, then back the decision." }
    ]
  },

  /* ---------------- History ---------------- */
  {
    id: "ideas-changed", topic: "history", title: "Inventions That Changed Everything", kind: "Story",
    ideas: [
      { t: "Zero: the number that wasn't there", b: "Indian mathematicians were the first to treat zero as a number in its own right, with rules for adding and multiplying it, written down by Brahmagupta in 628 CE. Together with the place-value system, it made large calculations easy and travelled via the Arab world to Europe, where it became the foundation of modern maths." },
      { t: "The printing press", b: "Around 1440, Johannes Gutenberg combined movable metal type with a screw press. Book prices fell dramatically, literacy spread and ideas could be copied faithfully across a continent. The Reformation, the Scientific Revolution and modern newspapers all rode on this one invention." },
      { t: "The shipping container", b: "In 1956, a standard steel box changed world trade. Before containers, loading a ship by hand took days and goods were often stolen or damaged. Standard containers that move straight from ship to train to truck cut shipping costs so much that global supply chains became possible." },
      { t: "Germ theory", b: "For most of history, doctors blamed disease on bad air or imbalanced humours. In the 1800s, scientists showed that tiny microbes cause many illnesses. Handwashing, clean water, sterilised surgery and vaccines followed, and life expectancy has more than doubled since." },
      { t: "Refrigeration", b: "Before cheap refrigeration, food had to be eaten quickly, salted, dried or pickled. The fridge changed diets, cut food poisoning, allowed vaccines and medicines to be stored and transported, and reshaped cities and farming. Few inventions touch more of daily life." }
    ]
  },
  {
    id: "history-lessons", topic: "history", title: "Lessons From the Past", kind: "Story",
    ideas: [
      { t: "The Library of Alexandria wasn't lost in a day", b: "The popular story is a single great fire. In reality the library declined over centuries through budget cuts, political turmoil and neglect. Knowledge is rarely lost in one dramatic moment; it fades when nobody looks after it." },
      { t: "The Green Revolution", b: "In the 1960s India faced the threat of famine. High-yield wheat and rice, irrigation and fertilisers greatly increased harvests within a few years, making the country largely self-sufficient in food grains. It also left lessons about groundwater depletion and soil health that matter today." },
      { t: "The cobra effect", b: "A popular story says that colonial-era Delhi offered a bounty for dead cobras, so people bred cobras to claim it. When the bounty ended, the breeders released them, and there were more snakes than before. Whether or not it happened exactly so, the lesson is real: rewards change behaviour in ways planners don't expect." },
      { t: "Smallpox: humanity's greatest win", b: "Smallpox killed hundreds of millions of people over the centuries. A global vaccination campaign, using careful surveillance and targeted vaccination around each case, eradicated it by 1980. It remains the only human disease ever wiped out, proof of what coordinated global effort can achieve." },
      { t: "The Silk Road carried more than silk", b: "The trade routes linking China, India, Persia and Europe moved spices, paper, glass and horses, but also religions, languages, mathematics, recipes and diseases. Cultures that connect tend to grow faster in ideas than those that stay isolated." }
    ]
  },

  /* ---------------- Technology ---------------- */
  {
    id: "how-tech-works", topic: "technology", title: "How Everyday Tech Works", kind: "Concept",
    ideas: [
      { t: "The internet is a postal system", b: "When you load a page, the data is split into small packets, each labelled with an address. They travel independently across many routers, sometimes by different routes, and are reassembled in order on your device. No single computer controls it, which is why the network is so resilient." },
      { t: "GPS is a clock problem", b: "GPS satellites broadcast the exact time from atomic clocks. Your phone compares signals from at least four satellites and calculates its position from tiny differences in arrival time. The clocks are so precise that relativity has to be accounted for, or positions would drift by kilometres a day." },
      { t: "Passwords aren't stored as passwords", b: "Well-built websites don't store your password. They store a hash: the output of a one-way function that's easy to compute but practically impossible to reverse. When you log in, they hash what you typed and compare. That's also why reusing passwords is risky: one weak site can expose you everywhere." },
      { t: "UPI: money as messages", b: "When you pay with UPI, no cash moves in that instant. Your app sends a secure instruction through a shared network to your bank and the recipient's bank, which update their records in seconds. A shared public system that any bank or app can join made instant digital payments almost free." },
      { t: "Machine learning finds patterns", b: "Instead of being given rules, a machine learning model is shown many examples and adjusts millions of internal numbers until its guesses match the answers. It learns patterns, not understanding, which is why it can be brilliant at some tasks and confidently wrong on unfamiliar ones." }
    ]
  },
  {
    id: "digital-life", topic: "technology", title: "Living Well With Technology", kind: "Toolkit",
    ideas: [
      { t: "Your attention is the product", b: "Many free apps make money from advertising, so their goal is to keep you scrolling as long as possible. Infinite feeds, autoplay and notifications are designed for that. Knowing this helps you use apps on purpose instead of being used by them." },
      { t: "Turn off non-human notifications", b: "Keep notifications only for messages from real people who need you. Likes, offers, news and app reminders can wait. Each ping interrupts your focus and trains you to check your phone. Most people never miss the alerts they turn off." },
      { t: "Use a password manager", b: "Strong, unique passwords for every account are impossible to remember but easy for a password manager. Combined with two-factor authentication, it protects you from the most common kinds of account theft." },
      { t: "Back up by the 3-2-1 rule", b: "Keep three copies of important files, on two different kinds of storage, with one copy off-site or in the cloud. Phones get lost and drives fail without warning. A backup you set up today is the cheapest insurance you'll ever buy." },
      { t: "Pause before you share", b: "False stories spread faster than true ones because they're often more surprising or emotional. Before forwarding, check: who is the source? Is it reported anywhere reliable? Does it seem designed to make me angry? A few seconds of doubt slows misinformation." }
    ]
  }
];
