/* ==========================================================================
   HYPERDOC — CENTRAL CONFIGURATION
   --------------------------------------------------------------------------
   Everything you need to personalise this site lives in this one file:
     • person       → name, headline, biography, contact details, social links
     • hero         → portrait badge and the three quick stats
     • ticker       → yellow scrolling strip between hero and intro video
     • introVideo   → front-page 1-minute video (paste any YouTube, Vimeo,
                      Google Drive or direct MP4 link; leave empty for fallback)
     • cards        → the 9 Hyperdoc cards, in display order
     • modals       → GEIW article, Network article, Video Resume, Pitching
     • footer       → module name and institution

   VIDEO LINKS
     Set `provider` to "youtube", "vimeo", "google-drive", "file" (MP4/WebM)
     or "auto", then paste the normal share/watch URL into `url`.
     Leave `url: ""` to show the built-in designed placeholder.

   DOCUMENTS
     The three external cards point to assets/docs/*.pdf. Replace those files
     with your final PDFs (keep the same file names) or edit the `href` values
     in the `cards` array below.
   ========================================================================== */

window.HYPERDOC_DATA = {
  /* ------------------------------------------------------------------------
     PERSONAL INFORMATION
  ------------------------------------------------------------------------ */
  person: {
    name: "Aymen Riani",
    firstName: "Aymen",
    lastName: "RIANI",
    initials: "AR",
    brandSub: "software engineer student",
    footerId: "Software Engineering Student · ENSETM",
    role: "Final-Year Software Engineering Student",
    focus: "Backend Engineering · APIs · AI Integration",
    status: "Open to Opportunities",
    location: "Mohammedia, Morocco",
    email: "aymenriani001@gmail.com",
    about: "I'm a final-year Software Engineering student at ENSET Mohammedia, interested in backend development, software architecture, and AI integration. I enjoy solving complex problems and building reliable, maintainable software solutions. I am currently seeking a February 2027 PFE internship to contribute, learn, and grow as an engineer.",
    profileImage: {
      src: "assets/images/profile.jpeg",
      alt: "Stylised editorial portrait of Aymen Riani",
      width: 900,
      height: 1125
    },
    github: {
      label: "GitHub",
      handle: "AYMEN-RN",
      url: "https://github.com/AYMEN-RN"
    },
    linkedin: {
      label: "LinkedIn",
      handle: "aymen-riani",
      url: "https://www.linkedin.com/in/aymen-riani"
    }
  },

  /* ------------------------------------------------------------------------
     HERO
  ------------------------------------------------------------------------ */
  hero: {
    portraitBadge: "PFE 2027",
    stats: [
      { value: "1st", label: "Prize · AI hackathon" },
      { value: "02", label: "Engineering internships" },
      { value: "1100+", label: "Chess.com Rating" }
    ]
  },

  /* ------------------------------------------------------------------------
     TICKER STRIP
  ------------------------------------------------------------------------ */
  ticker: [
    "Java",
    "Spring Boot",
    "Spring Cloud",
    "Python",
    "FastAPI",
    "React",
    "Flutter",
    "RAG & LLMs",
    "LangChain",
    "LangGraph",
    "PostgreSQL",
    "MySQL",
    "MongoDB",
    "ChromaDB",
    "Docker",
    "AWS",
    "Git / GitHub",
    "Linux"
  ],

  /* ------------------------------------------------------------------------
     FRONT-PAGE 1-MINUTE INTRO VIDEO
     Paste your link in `url`. Without one, a designed placeholder is shown.
  ------------------------------------------------------------------------ */
  introVideo: {
    provider: "google-drive",//"auto", // "auto" | "youtube" | "vimeo" | "google-drive" | "file"
    url: "",          // e.g. "https://www.youtube.com/watch?v=XXXXXXXXXXX"
    title: "Hyperdoc Overview",
    label: "Hyperdoc / Intro",
    duration: "01:00",
    watermark: "60″",
    placeholderKicker: "Video slot ready",
    placeholderTitle: "Your 60-second intro goes here.",
    placeholderText: "Paste a YouTube, Vimeo, Google Drive or MP4 link into js/data.js — this frame will switch to the player automatically.",
    placeholderMeta: "YouTube · Vimeo · Drive · MP4",
    placeholderFile: "js/data.js",
    chapters: [
      { time: "00:00", title: "The hook" },
      { time: "00:15", title: "Who I am" },
      { time: "00:35", title: "What I build" },
      { time: "00:50", title: "Let’s connect" }
    ]
  },

  /* ------------------------------------------------------------------------
     HYPERDOC HUB — 9 CARDS (3 × 3 ON DESKTOP)
     kind: "external"  → opens `href` in a new tab
           "modal"     → opens the modal whose key is in `modal`
     accent: "yellow" | "white" | "dark"
     action: "↗" new tab, "☰" article, "▶" video
  ------------------------------------------------------------------------ */
  cards: [
    {
      id: "cv",
      number: "01",
      title: "CV",
      category: "Document",
      tag: "ATS-Friendly Resume",
      cta: "Open CV",
      meta: "PDF · 1 page",
      action: "↗",
      actionLabel: "Opens in a new tab",
      kind: "external",
      href: "assets/docs/cv.pdf",
      icon: "cv",
      accent: "yellow"
    },
    {
      id: "cover-letter",
      number: "02",
      title: "Cover Letter",
      category: "Document",
      tag: "Customised Application",
      cta: "Open cover letter",
      meta: "PDF · 1 page",
      action: "↗",
      actionLabel: "Opens in a new tab",
      kind: "external",
      href: "assets/docs/cover-letter.pdf",
      icon: "cover",
      accent: "dark"
    },
    {
      id: "job-offer",
      number: "03",
      title: "Job Offer",
      category: "Target Role",
      tag: "Target Position",
      cta: "Open job offer",
      meta: "PDF · Sample role",
      action: "↗",
      actionLabel: "Opens in a new tab",
      kind: "external",
      href: "assets/docs/job-offer.pdf",
      icon: "job",
      accent: "white"
    },
    {
      id: "geiw",
      number: "04",
      title: "GEIW Experience",
      category: "Article",
      tag: "Experience Reflection",
      cta: "Read the story",
      meta: "6 min read",
      action: "☰",
      actionLabel: "Opens an article in this page",
      kind: "modal",
      modal: "geiw",
      icon: "geiw",
      accent: "white"
    },
    {
      id: "network",
      number: "05",
      title: "Network Tips",
      category: "Article",
      tag: "Networking Playbook",
      cta: "Read the playbook",
      meta: "7 min read",
      action: "☰",
      actionLabel: "Opens an article in this page",
      kind: "modal",
      modal: "network",
      icon: "network",
      accent: "yellow"
    },
    {
      id: "github",
      number: "06",
      title: "GitHub",
      category: "Portfolio",
      tag: "Digital Portfolio & Code",
      cta: "Visit GitHub",
      meta: "@AYMEN-RN",
      action: "↗",
      actionLabel: "Opens in a new tab",
      kind: "external",
      href: "https://github.com/AYMEN-RN",
      icon: "github",
      accent: "dark"
    },
    {
      id: "linkedin",
      number: "07",
      title: "LinkedIn",
      category: "Profile",
      tag: "Optimised Profile",
      cta: "View LinkedIn",
      meta: "in/aymen-riani",
      action: "↗",
      actionLabel: "Opens in a new tab",
      kind: "external",
      href: "https://www.linkedin.com/in/aymen-riani-950705282/",
      icon: "linkedin",
      accent: "dark"
    },
    {
      id: "video-resume",
      number: "08",
      title: "Video Resume",
      category: "Video",
      tag: "60-Second Personal Pitch",
      cta: "Watch video resume",
      meta: "60 sec max",
      action: "▶",
      actionLabel: "Opens a video in this page",
      kind: "modal",
      modal: "videoResume",
      icon: "video",
      accent: "yellow"
    },
    {
      id: "pitching",
      number: "09",
      title: "Pitching",
      category: "Video",
      tag: "1.5–3 Min Pitch Structure",
      cta: "Watch the pitch",
      meta: "1.5–3 min",
      action: "▶",
      actionLabel: "Opens a video in this page",
      kind: "modal",
      modal: "pitching",
      icon: "pitch",
      accent: "white"
    }
  ],

  /* ------------------------------------------------------------------------
     MODAL CONTENT
     Article blocks: lead, heading, paragraph, list, takeaways, feature,
                    highlights, script, quote, gallery
  ------------------------------------------------------------------------ */
  modals: {
    /* ====================== 04 · GEIW EXPERIENCE ====================== */
    geiw: {
      template: "article",
      kicker: "Hyperdoc / Case 04 — Article",
      badge: "Experience",
      title: "GEIW Experience",
      deck: "Five days. One multidisciplinary team. A fresh lens on what it means to engineer beyond the code.",
      readTime: "6 min read",
      date: "2026 · ENSETM",
      author: "Aymen Riani",
      hero: {
        src: "assets/images/geiw-hero.svg",
        alt: "Editorial illustration for the GEIW Experience showing a team turning an idea into a pitch",
        caption: "GEIW field notes — turning an idea into a working prototype, then into a story worth hearing."
      },
      blocks: [
        {
          type: "lead",
          html: "Some lessons refuse to fit inside a syllabus. GEIW packed them into a single week: how to listen before you build, how to turn a rough idea into a prototype, and how to explain your work so that someone outside your team actually cares."
        },
        {
          type: "heading",
          eyebrow: "Days 01 — 02",
          text: "From blank page to shared direction"
        },
        {
          type: "paragraph",
          html: "The first morning began with a deliberately vague brief and a room full of students from different engineering backgrounds. Our instinct was to jump straight to tools. Instead, we spent the first hour asking who had the problem, what they had tried before, and what a genuinely useful outcome would look like."
        },
        {
          type: "paragraph",
          html: "By lunchtime, our messy whiteboard had become a one-sentence problem statement. I took ownership of the technical direction: mapping data flows, sketching the API contract and keeping the architecture deliberately small. The constraint was not a lack of ambition — it was time. Every feature had to earn its place in a five-day sprint."
        },
        {
          type: "heading",
          eyebrow: "Days 03 — 04",
          text: "Engineering is a team sport"
        },
        {
          type: "paragraph",
          html: "Once the build started, the real work became translation. A backend decision about validation rules had to make sense to the teammate designing the interface; a design change had to be checked against what the API could realistically return. Daily stand-ups kept us honest, but the informal conversations around the board did the heavy lifting."
        },
        {
          type: "paragraph",
          html: "That week sharpened a skill I now treat as seriously as any framework: explaining trade-offs in plain language. I learned to say <strong>“here is what this costs, here is what it buys us, and here is what I recommend”</strong> instead of hiding behind jargon."
        },
        {
          type: "takeaways",
          eyebrow: "What I’m taking forward",
          title: "Key takeaways",
          items: [
            "<strong>Clarity scales better than complexity.</strong> The simplest architecture the whole team understands is usually the one that ships.",
            "<strong>A prototype is a conversation starter.</strong> It does not need every feature; it needs to make the value visible.",
            "<strong>Communication is an engineering deliverable.</strong> If nobody understands the solution, the solution is not finished.",
            "<strong>Ask for feedback early.</strong> The most useful critique arrived on day two, when there was still time to act on it."
          ]
        },
        {
          type: "heading",
          eyebrow: "Day 05",
          text: "The demo is part of the build"
        },
        {
          type: "paragraph",
          html: "On the final day, we had three minutes to present. We opened with the user’s pain, showed the working flow, named one result that proved the idea, and ended with a clear next step. The judges’ questions were sharp — and useful. They pushed us to separate what we had proven from what we still hoped."
        },
        {
          type: "quote",
          text: "The strongest teams were not the ones with the most features. They were the ones that could explain why every feature mattered.",
          cite: "A note I wrote after the final feedback session"
        },
        {
          type: "gallery",
          title: "Inside the week",
          intro: "Four snapshots from the sprint — from the first sticky note to the final round of applause.",
          items: [
            {
              src: "assets/images/geiw-workshop.svg",
              alt: "Illustration of a team mapping ideas on a whiteboard covered in sticky notes",
              caption: "Day 01 — mapping the problem before touching a single tool."
            },
            {
              src: "assets/images/geiw-sprint.svg",
              alt: "Overhead illustration of three teammates building around a table with laptops",
              caption: "Mid-week — heads-down building, quick reviews and far too much coffee."
            },
            {
              src: "assets/images/geiw-feedback.svg",
              alt: "Illustration of a mentor giving feedback beside a looping improvement diagram",
              caption: "Day 04 — one tough question from a mentor reshaped our demo story."
            },
            {
              src: "assets/images/geiw-pitch.svg",
              alt: "Illustration of a student presenting a final pitch on stage",
              caption: "Day 05 — three minutes to make the work land with the room."
            }
          ]
        }
      ]
    },

    /* ======================= 05 · NETWORK TIPS ======================= */
    network: {
      template: "article",
      kicker: "Hyperdoc / Case 05 — Article",
      badge: "Career Playbook",
      title: "Network Tips That Actually Feel Human",
      deck: "A practical field guide for students who want to build real professional relationships — without the awkward small talk.",
      readTime: "7 min read",
      date: "Career notes · 2026",
      author: "Aymen Riani",
      hero: {
        src: "assets/images/network-hero.svg",
        alt: "Editorial illustration of a constellation of connected people and ideas",
        caption: "Relationships compound. A thoughtful message today can become an opportunity months from now."
      },
      blocks: [
        {
          type: "lead",
          html: "Networking is not collecting contacts. It is building a small, trusted circle of people who know what you can do, what you care about and when to think of you. The good news? You do not need to be the loudest person in the room. You need to be curious, consistent and useful."
        },
        {
          type: "heading",
          eyebrow: "Start close to home",
          text: "Start where you already stand"
        },
        {
          type: "paragraph",
          html: "The easiest relationships to build are the ones already within reach. Before you chase strangers on the internet, look around your campus, your clubs and your group chats."
        },
        {
          type: "list",
          items: [
            "<strong>Classmates and project teammates</strong> are your first professional peers. In a few years, they will be inside the companies you want to join.",
            "<strong>Professors and lab supervisors</strong> know who is hiring, who is research-active and who writes the recommendations that matter.",
            "<strong>Alumni and club organisers</strong> are often one thoughtful question away from becoming a useful conversation.",
            "<strong>Hackathons, meetups and workshops</strong> — go for the talks, stay for the people. Ask one specific question before you leave."
          ]
        },
        {
          type: "paragraph",
          html: "After every meaningful conversation, I write a two-line note: what we talked about and one thing I could do to be helpful later. Memory is unreliable; a tiny log is not."
        },
        {
          type: "feature",
          eyebrow: "The Hidden Job Market",
          title: "The best roles are often filled before they are posted.",
          intro: "The hidden job market is not a secret list of jobs. It is the space where opportunities move through people — a teammate recommends a friend, a manager mentions a project at a meetup, an internship quietly turns into a hire. By the time a posting goes public, part of the shortlist may already be forming.",
          points: [
            {
              label: "01",
              title: "Be discoverable",
              text: "Share what you are learning and building. A clear GitHub, an updated LinkedIn and one thoughtful post beat a silent profile."
            },
            {
              label: "02",
              title: "Be referable",
              text: "Make it easy for someone to vouch for you. Be specific about the role you want, the problems you solve and the proof behind your claims."
            },
            {
              label: "03",
              title: "Be useful",
              text: "Referrals follow trust. Help a classmate debug an issue, share a resource, introduce two people. Generosity compounds."
            }
          ],
          note: "Your move: instead of asking “Do you have a job for me?”, try “I’m exploring backend roles for my February 2027 PFE — what would you look for in a candidate like me?”"
        },
        {
          type: "heading",
          eyebrow: "Make it easy to reply",
          text: "Make every message easy to answer"
        },
        {
          type: "paragraph",
          html: "Busy people rarely ignore a short, specific message. They ignore vague ones. Before you hit send, ask yourself: <strong>could this person reply in two sentences?</strong> If yes, you have written a good message."
        },
        {
          type: "highlights",
          items: [
            {
              icon: "target",
              title: "Ask about the path, not just the job",
              text: "“How did you move from ENSETM into backend engineering?” is easier to answer — and more useful — than “Can you refer me?”"
            },
            {
              icon: "gift",
              title: "Give before you ask",
              text: "Share an article they would actually like, congratulate a launch, or make a useful introduction. Earn the right to ask."
            },
            {
              icon: "clock",
              title: "Follow up within 48 hours",
              text: "Send a two-line thank-you with one detail from the conversation. It proves you listened and makes you easy to remember."
            },
            {
              icon: "notebook",
              title: "Keep a lightweight relationship log",
              text: "Name, context, last contact, next touchpoint. Five minutes a week keeps your network warm without feeling transactional."
            }
          ]
        },
        {
          type: "heading",
          eyebrow: "The 48-hour rule",
          text: "The follow-up almost nobody sends"
        },
        {
          type: "paragraph",
          html: "Most people leave a conversation inspired and then do nothing. The follow-up is where a nice chat becomes a relationship. Keep it short, personal and rooted in something specific."
        },
        {
          type: "script",
          eyebrow: "Steal this template",
          title: "A four-line follow-up that sounds like you",
          lines: [
            "Hi [Name] — I’m Aymen, a final-year software engineering student at ENSETM.",
            "I really enjoyed your point about [specific idea from the conversation]. It made me rethink how I’m approaching [my project / my PFE search].",
            "I’m exploring backend and AI engineering internships for February 2027. If you ever have 15 minutes, I’d love to hear how you moved from engineering school into [their field].",
            "Either way, thank you for the work you share — it’s already helped me think differently."
          ],
          footer: "Specific beats impressive. No attachments, no pressure, no essay. Send it within two days."
        },
        {
          type: "heading",
          eyebrow: "Online + offline",
          text: "Show up, then share"
        },
        {
          type: "paragraph",
          html: "LinkedIn is not a filing cabinet for your CV. Treat it like a living portfolio: a clear headline, a human About section, and posts that show your thinking — a bug you solved, a talk you attended, a lesson from a project."
        },
        {
          type: "paragraph",
          html: "Then bring that same energy offline. Ask a thoughtful question at the end of a talk, stay for the coffee, and introduce yourself to the speaker. A five-minute conversation at a meetup can travel further than a hundred cold applications."
        },
        {
          type: "takeaways",
          eyebrow: "Pocket version",
          title: "Five rules to remember",
          items: [
            "<strong>Quality over quantity.</strong> Five real relationships beat five hundred collected contacts.",
            "<strong>Curiosity opens doors.</strong> Ask about their story before you pitch yours.",
            "<strong>Be specific about what you want.</strong> Nobody can refer a blurry ambition.",
            "<strong>Follow up like a professional.</strong> Within 48 hours, with a personal detail.",
            "<strong>Give first, and keep giving.</strong> Trust is built long before you need a favour."
          ]
        },
        {
          type: "quote",
          text: "Your network is not who you know. It is who knows what you are capable of — and trusts you enough to say so.",
          cite: "Networking note to self"
        },
        {
          type: "heading",
          eyebrow: "Your first move",
          text: "Send one message today"
        },
        {
          type: "paragraph",
          html: "Pick one person — a classmate, an alumnus, a speaker you admired. Send one specific, generous message. Then set a reminder for 48 hours later. That is the whole strategy: small, human, repeatable."
        },
        {
          type: "gallery",
          title: "The field guide in pictures",
          intro: "Four everyday moments where professional relationships actually begin.",
          items: [
            {
              src: "assets/images/network-coffee.svg",
              alt: "Illustration of two people having a warm coffee chat at a small table",
              caption: "Coffee chats that go somewhere — trade questions, not business cards."
            },
            {
              src: "assets/images/network-event.svg",
              alt: "Illustration of students meeting and talking at a community tech event",
              caption: "Show up where builders meet — arrive curious, leave with one new name."
            },
            {
              src: "assets/images/network-followup.svg",
              alt: "Illustration of a follow-up message and a 48-hour reminder",
              caption: "The 48-hour follow-up — short, specific and easy to answer."
            },
            {
              src: "assets/images/network-share.svg",
              alt: "Illustration of a student sharing project notes online from a laptop",
              caption: "Share what you are learning — visibility turns quiet work into opportunity."
            }
          ]
        }
      ]
    },

    /* ======================= 08 · VIDEO RESUME ======================= */
    videoResume: {
      template: "video-checklist",
      kicker: "Hyperdoc / Case 08 — Video",
      badge: "Video Resume",
      title: "Video Resume",
      deck: "One minute to introduce the person behind the CV. Warm, clear and easy to remember — here is the exact checklist I use.",
      duration: "60 seconds max",
      videoLabel: "Video Resume — 60-second introduction",
      video: {
        provider: "auto",
        url: "",
        title: "60-Second Video Resume",
        label: "Video Resume / 01:00 max",
        duration: "01:00",
        watermark: "60″",
        placeholderKicker: "Video slot ready",
        placeholderTitle: "Your 60-second video resume goes here.",
        placeholderText: "Paste a YouTube, Vimeo, Google Drive or MP4 link into js/data.js. Keep the final cut under one minute.",
        placeholderMeta: "YouTube · Vimeo · Drive · MP4",
        placeholderFile: "js/data.js"
      },
      checklistTitle: "The 60-second checklist",
      checklistMeta: "7 beats · in this order",
      checklist: [
        {
          title: "Greeting & Smile",
          text: "Open with warmth and energy. Say your name clearly, smile before you speak and look straight into the lens."
        },
        {
          title: "Brief Intro",
          text: "Who you are, what you study and the one thread that connects your work: building reliable software with practical AI."
        },
        {
          title: "Target Position",
          text: "Name the role you want. For me: a six-month PFE internship in backend or AI engineering, starting February 2027."
        },
        {
          title: "Past Experience",
          text: "Choose two internships and one concrete result each — the RAG support agent at SmartSource and the PDF automation tool at MAROC-MODIS."
        },
        {
          title: "Top 3 Hard Skills",
          text: "Pick only what the role needs. Python, FastAPI and Spring Boot — backed by projects, not adjectives."
        },
        {
          title: "Top 3 Soft Skills",
          text: "Show, don’t just tell: curiosity, teamwork and clear communication. Let your tone and structure prove them."
        },
        {
          title: "Strong Closing",
          text: "Summarise your value in one line, thank the viewer and invite the next step: “Let’s build something reliable together.”"
        }
      ],
      tip: "Record three takes, keep the one where you sound most like yourself, and watch it once with the sound off — your energy should still read clearly."
    },

    /* ========================= 09 · PITCHING ========================= */
    pitching: {
      template: "video-pitch",
      kicker: "Hyperdoc / Case 09 — Video",
      badge: "Pitch Framework",
      title: "Pitching",
      deck: "From first sentence to final ask — a 1.5 to 3 minute pitch that moves people from polite interest to a clear next step.",
      duration: "1.5–3 minutes",
      videoLabel: "Pitching — 1.5 to 3 minute pitch",
      video: {
        provider: "auto",
        url: "",
        title: "The 3-Minute Pitch",
        label: "Pitching / 01:30–03:00",
        duration: "02:30",
        watermark: "2:30",
        placeholderKicker: "Video slot ready",
        placeholderTitle: "Your pitch video goes here.",
        placeholderText: "Paste a YouTube, Vimeo, Google Drive or MP4 link into js/data.js. Aim for 1.5 to 3 minutes — no longer.",
        placeholderMeta: "YouTube · Vimeo · Drive · MP4",
        placeholderFile: "js/data.js"
      },
      breakdownTitle: "The pitch, beat by beat",
      breakdownMeta: "Problem → Solution → Benefit/Impact → Proof → Ask",
      timingTitle: "Suggested 2:30 timing",
      timingNote: "Flexible within 1.5–3 minutes",
      steps: [
        {
          title: "Problem",
          time: "0:00–0:25",
          share: 17,
          icon: "problem",
          tag: "Hook",
          text: "Name a real, specific pain your audience recognises. One story or one number is enough — skip the long setup.",
          cue: "Make them nod."
        },
        {
          title: "Solution",
          time: "0:25–0:55",
          share: 20,
          icon: "solution",
          tag: "Bridge",
          text: "Show your project as the bridge. Explain what it does in plain language before you mention the tech stack.",
          cue: "Keep it concrete."
        },
        {
          title: "Benefit / Impact",
          time: "0:55–1:25",
          share: 20,
          icon: "impact",
          tag: "Outcome",
          text: "Translate features into outcomes: time saved, errors reduced, decisions made faster. Say who benefits and by how much.",
          cue: "Answer “so what?”"
        },
        {
          title: "Proof",
          time: "1:25–2:05",
          share: 28,
          icon: "proof",
          tag: "Trust",
          text: "Earn belief with a demo, a milestone or a result — like WeldTracker AI’s first prize or a working prototype.",
          cue: "Show, don’t claim."
        },
        {
          title: "Ask",
          time: "2:05–2:30",
          share: 15,
          icon: "ask",
          tag: "Next step",
          text: "Make the next step unmistakable and easy: a PFE interview, a pilot, a follow-up meeting. Say exactly what you want.",
          cue: "Land the ask."
        }
      ],
      cues: [
        {
          title: "Open with tension",
          text: "A specific problem earns attention faster than a list of skills."
        },
        {
          title: "One idea per beat",
          text: "If a sentence does not move the story forward, cut it."
        },
        {
          title: "Land the ask",
          text: "End on a clear invitation — then stop talking."
        }
      ],
      tip: "Time yourself out loud. If the pitch runs past three minutes, cut adjectives and background before you cut proof."
    }
  },

  /* ------------------------------------------------------------------------
     FOOTER
  ------------------------------------------------------------------------ */
  footer: {
    module: "Digitalised Professional Communication Skills",
    institution: "ENSETM — Mohammedia, Morocco"
  }
};
