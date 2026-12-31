/* Every project on the site. To add one, copy a block and edit it.
   group: "ai" | "web" | "games" | "systems"
   image: file name in assets/projects (without .webp), or
   plate: a few characters shown large when there is no screenshot
   big:   true gives the card a double-width place at the top           */
const PROJECTS = [
  { id: "nexusos", name: "NexusOS", group: "ai", big: true, image: "nexusos",
    kind: "Qortron product, in development",
    text: "Runs a shop from one place: sales, stock, suppliers, staff and money, in English and Urdu. AI agents prepare purchase orders and reminders, and a person approves each one.",
    tech: ["React", "FastAPI", "SQL", "AI agents"],
    links: [["See it at Qortron", "https://qortron.vercel.app/work.html"]] },

  { id: "agentforge", name: "AgentForge", group: "ai", big: true, image: "agentforge",
    kind: "Qortron product",
    text: "Lets a business build its own AI assistant without programming. Add price lists and rules, test the answers, then put it on a website. Each answer names the document it came from.",
    tech: ["FastAPI", "AI agents", "SQL"],
    links: [["See it at Qortron", "https://qortron.vercel.app/work.html"]] },

  { id: "omnifile", name: "OmniFile", group: "systems", big: true, image: "omnifile",
    kind: "Qortron product, Windows app",
    text: "More than 150 tools for PDFs, pictures, sound, video and archives. Drop files in and it shows the tools that fit. Nothing is uploaded; files stay on your computer.",
    tech: ["Windows", "PDF", "Audio and video"],
    links: [["See it at Qortron", "https://qortron.vercel.app/work.html"]] },

  { id: "titan-arena", name: "Titan Arena", group: "games", big: true, image: "titan-arena",
    kind: "3D browser game, private build",
    text: "Two action games on one site: a one-on-one fighter and a five-against-five shooter. Play the computer, a friend by room code, or a quick match. The server decides every hit.",
    tech: ["TypeScript", "three.js", "WebSockets", "Node.js"], links: [] },

  { id: "voxora", name: "Voxora", group: "ai", image: "voxora",
    kind: "Text-to-speech",
    text: "Turns text into speech with 101 characters in 32 languages, including Urdu, English, Hindi and Arabic, and saves it as an MP3.",
    tech: ["Python", "FastAPI", "Neural voices"],
    links: [["Open", "https://voxora-voice-generator.vercel.app"], ["Code", "https://github.com/AadiMalik666/Voxora-Voice-Generator"]] },

  { id: "visionmate", name: "VisionMate AI", group: "ai", plate: "See. Say.",
    kind: "University prototype",
    text: "An assistant for visually impaired people. A camera sees the surroundings, AI models interpret them, and the computer describes them aloud. Works offline after setup.",
    tech: ["Python", "Computer vision", "Speech"],
    links: [["Code", "https://github.com/AadiMalik666/VisionMate-AI"]] },

  { id: "dollar-world", name: "Dollar World", group: "web", image: "dollar-world",
    kind: "Online store",
    text: "A full store for a shop in Rawalpindi, with cart, accounts, order tracking and local payment methods. The owner manages products, stock and orders.",
    tech: ["JavaScript", "Supabase", "SQL"],
    links: [["See it at Qortron", "https://qortron.vercel.app/work.html"]] },

  { id: "nexmind", name: "Nexmind", group: "games", image: "nexmind",
    kind: "Game site, private build",
    text: "50 browser games on one website, from racing and strategy to puzzles and online chess. Most games build a new level each time.",
    tech: ["React", "TypeScript", "SQL"], links: [] },

  { id: "lifeline", name: "LifeLine AI", group: "ai", plate: "1122",
    kind: "Emergency help, private build",
    text: "Turns what you see in an emergency into a clear report to read to 1122, with sourced first-aid steps, in English and Urdu. It does not replace calling for help.",
    tech: ["React", "Python", "Offline first"], links: [] },

  { id: "qortron", name: "Qortron", group: "web", image: "qortron",
    kind: "Company website",
    text: "The website of Qortron, the software company I founded, with its services, products and team.",
    tech: ["HTML", "CSS", "JavaScript", "Python"],
    links: [["Open", "https://qortron.vercel.app"]] },

  { id: "parkmind", name: "ParkMind AI", group: "ai", image: "parkmind",
    kind: "University project",
    text: "A simulated car park where an agent scores every free space, picks the best one, finds the way there and explains its choice. Compares BFS with A*.",
    tech: ["Python", "A* search", "Tkinter"],
    links: [["Code", "https://github.com/AadiMalik666/Parkmind-AI"]] },

  { id: "email-sorter", name: "Smart Email Sorter", group: "ai", plate: "Inbox: 3 ways",
    kind: "Machine learning tool",
    text: "Sorts unread Gmail into queries, complaints and urgent messages with a locally trained model. It replies to routine mail and stars urgent mail for a person.",
    tech: ["Python", "TF-IDF", "Naive Bayes", "IMAP"],
    links: [["Code", "https://github.com/AadiMalik666/AI-Email-Classifier-Auto-Responder-main"]] },

  { id: "sync-visualizer", name: "Synchronization Visualizer", group: "systems", image: "sync-visualizer",
    kind: "University team project",
    text: "Real POSIX threads compete for shared resources while you watch who works, waits or deadlocks. Built by a team of three.",
    tech: ["C", "POSIX threads", "Python"],
    links: [["Code", "https://github.com/AadiMalik666/Synchronization-Visualizer"]] },

  { id: "neocore", name: "NeoCore-16", group: "systems", plate: "16-bit",
    kind: "University project",
    text: "A 16-bit CPU simulator with its own instruction set, a two-pass assembler, single-step debugging and performance charts.",
    tech: ["Python", "Assembly", "Matplotlib"],
    links: [["Code", "https://github.com/AadiMalik666/NeoCore-16"]] },

  { id: "picking-coins", name: "Picking Up Coins", group: "systems", image: "picking-coins",
    kind: "Algorithms project",
    text: "A playable grid puzzle, solved with brute force and with dynamic programming, then compared step by step and by benchmark.",
    tech: ["Python", "Dynamic programming"],
    links: [["Code", "https://github.com/AadiMalik666/Picking-Up-Coins"]] },

  { id: "reel-studio", name: "Reel Studio", group: "ai", plate: "1080 × 1920",
    kind: "Video tool, private build",
    text: "Write one line in English, Urdu or Roman Urdu and get a finished advertising reel of about 20 seconds, with music.",
    tech: ["Node.js", "3D scenes", "Video"], links: [] },

  { id: "chatbot", name: "AI Chatbot", group: "ai", image: "chatbot",
    kind: "Full-stack app",
    text: "Chat with a Llama model, keep several conversations and upload PDFs for context.",
    tech: ["React", "FastAPI", "LangGraph", "Groq"],
    links: [["Code", "https://github.com/AadiMalik666/ReactChatbot"]] },

  { id: "mall-agent", name: "Mall Social Media Agent", group: "ai", plate: "Draft → approve",
    kind: "AI agent, private build",
    text: "Plans and drafts posts for a shopping mall and checks them against real prices and offers. The agent can only draft; people approve and publish.",
    tech: ["FastAPI", "React", "SQLite"], links: [] },

  { id: "exploregb", name: "ExploreGB", group: "web", image: "exploregb",
    kind: "Tourism website",
    text: "A site for exploring Gilgit-Baltistan, with destinations and tours to browse.",
    tech: ["TypeScript", "React", "Tailwind CSS"],
    links: [["Open", "https://explore-gb-pk.vercel.app"], ["Code", "https://github.com/AadiMalik666/exploreGb.pk"]] },

  { id: "job-agent", name: "Job Agent", group: "ai", plate: "Match %",
    kind: "Personal tool, private build",
    text: "Finds remote jobs, freelance work and scholarships, scores them against a profile and prepares a tailored draft. It never submits anything by itself.",
    tech: ["Node.js", "TypeScript", "SQLite"], links: [] },

  { id: "voicestudio", name: "The Voice Studio", group: "web", image: "voicestudio",
    kind: "Business website",
    text: "The website of an IT solutions provider, presenting its services and team.",
    tech: ["Web design"],
    links: [["Open", "https://thevoicestudio.net/"]] },

  { id: "wortwelt", name: "Wortwelt Akademie", group: "web", plate: "A1 – C2",
    kind: "Learning platform, private build",
    text: "A German language academy in one system: admissions, courses, assignments, attendance and fees, with separate student, teacher and admin portals.",
    tech: ["Web app", "Three portals"], links: [] },

  { id: "broadcast", name: "Broadcast", group: "web", image: "broadcast",
    kind: "Business website",
    text: "The website of a connectivity and telecom company in the UAE.",
    tech: ["Web design"],
    links: [["Open", "https://broadcastuae.net/"]] },

  { id: "github-pusher", name: "GitHub Project Pusher", group: "systems", plate: "git push",
    kind: "Developer tool, private build",
    text: "Creates repositories, uploads folders and opens pull requests from a local web page. It shows every file first and stops on likely secrets.",
    tech: ["Node.js", "React", "GitHub CLI"], links: [] },

  { id: "huffman", name: "Huffman Zipper", group: "systems", image: "huffman",
    kind: "Compression tool",
    text: "Compresses and restores files with Huffman coding.",
    tech: ["C++", "Trees"],
    links: [] /* the GitHub repo currently holds the ticket system code; link it once fixed */ },

  { id: "hangman", name: "Hangman", group: "games", image: "hangman",
    kind: "Desktop game",
    text: "The word game with three difficulty levels, hints, a timer, scoring and a leaderboard.",
    tech: ["Python", "Tkinter"],
    links: [["Code", "https://github.com/AadiMalik666/Hangman-Game"]] },

  { id: "ticket", name: "Ticket Reservation System", group: "systems", image: "ticket",
    kind: "Object-oriented programming project",
    text: "A console app for booking transport. Passengers buy, cancel and print tickets; admins manage services and view reservations.",
    tech: ["C++", "OOP"],
    links: [["Code", "https://github.com/AadiMalik666/Ticket-Reservation-System"]] },

  { id: "smart-parking-docs", name: "Smart Parking System", group: "systems", plate: "SEN 220",
    kind: "Software engineering documentation",
    text: "The full design of a campus parking system: requirements, models, architecture, test plan and project management.",
    tech: ["Requirements", "UML", "Testing"],
    links: [["Documents", "https://github.com/AadiMalik666/sen220-smart-parking-documentation"]] },

  { id: "codealpha", name: "CodeAlpha tasks", group: "systems", plate: "4 in Python",
    kind: "Python internship work",
    text: "Four small programs: file automation, Hangman, a stock portfolio tracker and a chatbot.",
    tech: ["Python"],
    links: [["Code", "https://github.com/AadiMalik666/codealpha_tasks"]] },

  { id: "photography", name: "Photography Portfolio", group: "web", plate: "f / 1.8",
    kind: "Website template",
    text: "A dark, minimal portfolio for a photographer, with galleries and small animations.",
    tech: ["HTML", "CSS", "JavaScript"],
    links: [["Code", "https://github.com/AadiMalik666/Fahad-Rasool-Portfolio"]] },

  { id: "portfolio-v1", name: "First portfolio", group: "web", image: "portfolio-v1",
    kind: "Earlier version of this site",
    text: "My earlier portfolio, kept online to show where I started.",
    tech: ["TypeScript", "React"],
    links: [["Open", "https://portfolio-ten-rust-92.vercel.app"], ["Code", "https://github.com/AadiMalik666/My-Portfolio"]] }
];
