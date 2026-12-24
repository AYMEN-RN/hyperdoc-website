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
      badge: "GEIW 2026 • ENSET Mohammedia",
      title: "48 Hours, 3 Competitions, 3 Podiums: My First GEIW Experience",
      deck: "April 16, 2026 • Global Entrepreneurship & Innovation Week — Turning pressure, teamwork, and version control into three consecutive awards.",
      readTime: "6 min read",
      date: "April 16, 2026",
      author: "Aymen Riani",
      stats: [
        { value: "1st Prize", label: "AI & Smart Tech Hackathon" },
        { value: "2nd Prize", label: "BEC E-Commerce Challenge" },
        { value: "3rd Place", label: "N7 Arena Championship" }
      ],
      blocks: [
        {
          type: "heading",
          eyebrow: "01 · The Setup",
          text: "Introduction"
        },
        {
          type: "paragraph",
          html: "On April 16, 2026, I took part in my very first GEIW (Global Entrepreneurship & Innovation Week) at ENSET Mohammedia. Over the span of 48 intense hours, I challenged myself across three very different arenas: industrial AI engineering, e-commerce innovation, and competitive e-sports. More than the trophies, it was a crash course in execution under tight deadlines, cross-functional teamwork, and staying calm when things break right before submission."
        },
        {
          type: "heading",
          eyebrow: "02 · Hackathon",
          text: "1st Prize — Hackathon AI & Smart Tech (WeldTracker AI)"
        },
        {
          type: "paragraph",
          html: "Everything kicked off at 9:00 AM, when our team PipeNovax received a real industrial problem statement provided by S2A Industrie. Before writing a single line of code, we analyzed the specifications and organized our strengths:"
        },
        {
          type: "list",
          items: [
            "<strong>Lahoucine Hikki</strong> stepped up as team leader and contributed to domain analysis.",
            "<strong>Sara Lemouden</strong> led research, communication, and business alignment.",
            "<strong>Samir Oubaha</strong> handled the electrical and industrial domain aspects.",
            "I took charge of the <strong>software and digital engineering</strong>—building the FastAPI backend, developing the React real-time monitoring dashboard, and integrating the Random Forest model for weld quality prediction and anomaly alerts."
          ]
        },
        {
          type: "callout",
          label: "Callout Box",
          title: "The Last-Minute Crisis & Git Save",
          html: "The hardest moment of the entire 48 hours happened minutes before the final deadline. We tried to push one last feature onto the dashboard, and a critical bug broke the UI—remaining stubbornly active even after we tried manually deleting the new code. With the clock ticking down, Git version control saved our demo: I cleanly rolled back to our last stable commit, verified the pipeline, and delivered a fully functional solution on time."
        },
        {
          type: "heading",
          eyebrow: "03 · E-Commerce",
          text: "2nd Prize — BEC Smart E-Commerce Marketing Challenge (BasArt)"
        },
        {
          type: "paragraph",
          html: "While the hackathon was underway, I also stepped out to compete in the BEC Smart E-Commerce Marketing Challenge alongside my teammate Mohamed Reda Elansari. Because we had prepared our concept and core presentation in advance, we were able to pivot smoothly during the event and add a working website prototype—with Reda building the prototype while I focused on the business strategy. Together, we co-pitched BasArt, an e-commerce platform designed to turn consumers into creators through deep product customization and AI-assisted design recommendations."
        },
        {
          type: "heading",
          eyebrow: "04 · E-Sports",
          text: "3rd Place — N7 ARENA CHAMPIONSHIP (Valorant)"
        },
        {
          type: "paragraph",
          html: "Between technical builds and business pitches, our Team FTCH also competed in the N7 Arena Championship organized by the N7 Game Dev and N7 Sportif clubs. After a tight 13–9 loss in our opening match around 5:00 PM on Day 1, we bounced back with a win in Match 2 and advanced by forfeit in Match 3 on Day 2 to secure 3rd place—proving that strategy and clear communication matter just as much in game as in software engineering."
        },
        {
          type: "heading",
          eyebrow: "05 · Award Ceremony",
          text: "The Unforgettable Podium Moment"
        },
        {
          type: "paragraph",
          html: "The proudest moment came during the award ceremony. Every time the host called out the winners for another competition, my name and team were called up to the podium—while my friends in the crowd cheered and chanted 'Allez Riani, Alleeez Riani!' Hearing that support after two days of zero sleep and intense pressure made every minute worth it."
        },
        {
          type: "video",
          src: "assets/videos/geiw-podium.mp4",
          caption: "Award ceremony highlights — friends cheering as our teams stepped onto the podium."
        },
        {
          type: "takeaways",
          eyebrow: "06 · Key Takeaways",
          title: "Key Takeaways",
          items: [
            "<strong>Ship stable, don't gamble late:</strong> Git discipline is non-negotiable under hackathon deadlines.",
            "<strong>Clear role division wins sprints:</strong> Trusting teammates with electrical, domain, business, and research tracks allowed me to stay focused on delivering reliable code.",
            "<strong>Idea to execution:</strong> Balancing three competitions taught me how to switch context rapidly without losing quality."
          ]
        },
        {
          type: "gallery",
          title: "Photo Gallery — 48 Hours in Pictures",
          intro: "Eight frames from the sprint — replace each placeholder with your own photo using the filename shown.",
          items: [
            {
              src: "assets/images/geiw/01-hackathon-kickoff.jpg",
              placeholder: "assets/images/geiw/01-hackathon-kickoff.svg",
              filename: "assets/images/geiw/01-hackathon-kickoff.jpg",
              alt: "Team PipeNovax analyzing S2A Industrie's specifications at the hackathon kickoff",
              caption: "Day 1 at 9:00 AM — Team PipeNovax analyzing S2A Industrie's specifications and planning the architecture."
            },
            {
              src: "assets/images/geiw/02-basart-pitch.jpg",
              placeholder: "assets/images/geiw/02-basart-pitch.svg",
              filename: "assets/images/geiw/02-basart-pitch.jpg",
              alt: "Co-pitching BasArt with Mohamed Reda Elansari during the BEC Smart E-Commerce Marketing Challenge",
              caption: "Co-pitching BasArt with Mohamed Reda Elansari during the BEC Smart E-Commerce Marketing Challenge."
            },
            {
              src: "assets/images/geiw/03-team-break.jpg",
              placeholder: "assets/images/geiw/03-team-break.svg",
              filename: "assets/images/geiw/03-team-break.jpg",
              alt: "A quick refueling break between coding sprints, pitches, and matches",
              caption: "Quick refueling break between coding sprints, pitches, and matches."
            },
            {
              src: "assets/images/geiw/04-late-night-grind.jpg",
              placeholder: "assets/images/geiw/04-late-night-grind.svg",
              filename: "assets/images/geiw/04-late-night-grind.jpg",
              alt: "Late-night work session finalizing the WeldTracker AI dashboard",
              caption: "Late-night grind — pushing through exhaustion to finalize the WeldTracker AI dashboard."
            },
            {
              src: "assets/images/geiw/05-podium-hackathon.jpg",
              placeholder: "assets/images/geiw/05-podium-hackathon.svg",
              filename: "assets/images/geiw/05-podium-hackathon.jpg",
              alt: "1st Prize at the Hackathon AI & Smart Tech with Team PipeNovax and the jury",
              caption: "1st Prize — Hackathon AI & Smart Tech with Team PipeNovax and the jury."
            },
            {
              src: "assets/images/geiw/06-podium-basart.jpg",
              placeholder: "assets/images/geiw/06-podium-basart.svg",
              filename: "assets/images/geiw/06-podium-basart.jpg",
              alt: "2nd Prize at the BEC Smart E-Commerce Marketing Challenge for BasArt",
              caption: "2nd Prize — BEC Smart E-Commerce Marketing Challenge for BasArt."
            },
            {
              src: "assets/images/geiw/07-podium-n7arena.jpg",
              placeholder: "assets/images/geiw/07-podium-n7arena.svg",
              filename: "assets/images/geiw/07-podium-n7arena.jpg",
              alt: "3rd Place at the N7 Arena Championship (Valorant) with Team FTCH",
              caption: "3rd Place — N7 Arena Championship (Valorant) with Team FTCH."
            },
            {
              src: "assets/images/geiw/08-team-and-friends.jpg",
              placeholder: "assets/images/geiw/08-team-and-friends.svg",
              filename: "assets/images/geiw/08-team-and-friends.jpg",
              alt: "Celebrating three podiums in 48 hours with teammates and friends at ENSET Mohammedia",
              caption: "Celebrating three podiums in 48 hours with teammates and friends at ENSET Mohammedia."
            }
          ]
        }
      ]
    },

    /* ======================= 05 · NETWORK TIPS ======================= */
    network: {
      template: "article",
      kicker: "Hyperdoc / Case 05 — Article",
      badge: "Career & Communication • Course Reflection",
      title: "Networking as an Engineering Student: Lessons from Class & Real Events",
      deck: "Digitalised Professional Communication Skills — a short reflection on building genuine connections long before you need them.",
      readTime: "1 min read",
      date: "Course Reflection · 2026",
      author: "Aymen Riani",
      blocks: [
        {
          type: "heading",
          eyebrow: "Introduction",
          text: "Why Networking Isn't Just Asking for a Job"
        },
        {
          type: "paragraph",
          html: "Early in my engineering studies, I used to think networking meant sending cold messages asking for an internship. Through our Digitalised Professional Communication Skills course—and my experiences at ENSET Mohammedia—I realized that real networking is about building genuine connections long before you need an opportunity."
        },
        {
          type: "heading",
          eyebrow: "Field Notes",
          text: "4 Practical Rules I Apply"
        },
        {
          type: "rules",
          items: [
            {
              title: "Tap Into the Hidden Job Market",
              text: "Many PFE internships and junior roles are filled through referrals, alumni, and direct conversations before they ever appear on job boards. Building visibility among peers, mentors, and industry partners puts you in the room early."
            },
            {
              title: "Turn Real Events Into Digital Bridges",
              text: "Campus hackathons (like GEIW), company challenges, and student clubs (N7 Game Dev & N7 Sportif) are the easiest places to meet engineers and recruiters naturally. My rule: follow up on LinkedIn within 24–48 hours with a short, personalized note mentioning what you discussed."
            },
            {
              title: "Make Your LinkedIn Work While You Sleep",
              text: "Following our class checklist—having a clear headline, showcasing concrete projects, and sharing real milestones honestly—gives people a reason to accept your connection and remember what you build."
            },
            {
              title: "Give Value & Stay Curious",
              text: "Instead of asking 'Do you have an internship?', ask thoughtful questions about a professional's work, share helpful resources, and show genuine interest in their technical challenges."
            }
          ]
        },
        {
          type: "cta",
          title: "Let's Connect",
          text: "I am always open to exchanging ideas on software architecture, backend engineering, AI, or upcoming PFE 2027 opportunities—whether you are a recruiter, an engineer, or a fellow student.",
          actions: [
            {
              label: "LinkedIn ↗",
              href: "https://www.linkedin.com/in/aymen-riani",
              external: true
            },
            {
              label: "GitHub ↗",
              href: "https://github.com/AYMEN-RN",
              external: true
            },
            {
              label: "Email Me ✉",
              href: "mailto:aymenriani001@gmail.com",
              primary: true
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
