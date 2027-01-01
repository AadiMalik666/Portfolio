/* Every project on the site. To add one, copy a block and edit it.
   group: "ai" | "web" | "games" | "systems"
   image: file name in assets/projects (without .webp); leave it out for a
          description-only card, which is shown after the cards with photos
   links: source code only for repositories that are public on GitHub
   big:   true gives the card a double-width place at the top           */
const PROJECTS = [
  { id: "nexusos", name: "NexusOS", group: "ai", big: true, image: "nexusos",
    kind: "Qortron product, in development",
    text: "Runs a shop from one place: sales, stock, suppliers, staff and money, in English and Urdu. AI agents prepare purchase orders and reminders, and a person approves each one.",
    tech: ["React", "FastAPI", "SQL", "AI agents"],
    links: [] },

  { id: "agentforge", name: "AgentForge", group: "ai", big: true, image: "agentforge",
    kind: "Qortron product",
    text: "Lets a business build its own AI assistant without programming. Add price lists and rules, test the answers, then put it on a website. Each answer names the document it came from.",
    tech: ["FastAPI", "AI agents", "SQL"],
    links: [] },

  { id: "titan-arena", name: "Titan Arena", group: "games", big: true, image: "titan-arena",
    kind: "3D browser game",
    text: "Two action games on one site: a one-on-one fighter and a five-against-five shooter. Play the computer, a friend by room code, or a quick match. The server decides every hit.",
    tech: ["TypeScript", "three.js", "WebSockets", "Node.js"], links: [] },

  { id: "voxora", name: "Voxora", group: "ai", big: true, image: "voxora",
    kind: "Text-to-speech",
    text: "Turns text into speech with 101 characters in 32 languages, including Urdu, English, Hindi and Arabic, and saves it as an MP3.",
    tech: ["Python", "FastAPI", "Neural voices"],
    links: [["Open", "https://voxora-voice-generator.vercel.app"], ["Code", "https://github.com/AadiMalik666/Voxora-Voice-Generator"]] },

  { id: "exploregb", name: "ExploreGB", group: "web", big: true, image: "exploregb",
    kind: "Tourism website",
    text: "A site for exploring Gilgit-Baltistan, with destinations and tours to browse.",
    tech: ["TypeScript", "React", "Tailwind CSS"],
    links: [["Open", "https://explore-gb-pk.vercel.app"], ["Code", "https://github.com/AadiMalik666/exploreGb.pk"]] },

  { id: "parkmind", name: "ParkMind AI", group: "ai", big: true, image: "parkmind",
    kind: "University project",
    text: "A simulated car park where an agent scores every free space, picks the best one, finds the way there and explains its choice. Compares BFS with A*.",
    tech: ["Python", "A* search", "Tkinter"],
    links: [["Code", "https://github.com/AadiMalik666/Parkmind-AI"]] },

  { id: "sync-visualizer", name: "Synchronization Visualizer", group: "systems", image: "sync-visualizer",
    kind: "University team project",
    text: "Real POSIX threads compete for shared resources while you watch who works, waits or deadlocks. Built by a team of three.",
    tech: ["C", "POSIX threads", "Python"],
    links: [["Code", "https://github.com/AadiMalik666/Synchronization-Visualizer"]] },

  { id: "neocore", name: "NeoCore-16", group: "systems", image: "neocore",
    kind: "University team project",
    text: "A 16-bit CPU simulator with its own instruction set, a two-pass assembler, single-step debugging and performance charts.",
    tech: ["Python", "Assembly", "Matplotlib"],
    links: [["Code", "https://github.com/AadiMalik666/NeoCore-16"]] },

  { id: "chatbot", name: "AI Chatbot", group: "ai", image: "chatbot",
    kind: "Full-stack app",
    text: "Chat with a Llama model, keep several conversations and upload PDFs for context.",
    tech: ["React", "FastAPI", "LangGraph", "Groq"],
    links: [["Code", "https://github.com/AadiMalik666/ReactChatbot"]] },

  { id: "visionmate", name: "VisionMate AI", group: "ai", image: "visionmate",
    kind: "University prototype",
    text: "An assistant for visually impaired people. A camera sees the surroundings, AI models interpret them, and the computer describes them aloud. Works offline after setup.",
    tech: ["Python", "Computer vision", "Speech"],
    links: [["Code", "https://github.com/AadiMalik666/VisionMate-AI"]] },

  { id: "email-sorter", name: "Smart Email Sorter", group: "ai", image: "email-sorter",
    kind: "Machine learning tool",
    text: "Sorts unread Gmail into queries, complaints and urgent messages with a locally trained model. It replies to routine mail and stars urgent mail for a person.",
    tech: ["Python", "TF-IDF", "Naive Bayes", "IMAP"],
    links: [["Code", "https://github.com/AadiMalik666/AI-Email-Classifier-Auto-Responder-main"]] },

  { id: "picking-coins", name: "Picking Up Coins", group: "systems", image: "picking-coins",
    kind: "Algorithms project",
    text: "A playable grid puzzle, solved with brute force and with dynamic programming, then compared step by step and by benchmark.",
    tech: ["Python", "Dynamic programming"],
    links: [["Code", "https://github.com/AadiMalik666/Picking-Up-Coins"]] },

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

  { id: "smart-parking-docs", name: "Smart Parking System", group: "systems", image: "smart-parking",
    kind: "Software engineering documentation",
    text: "The full design of a campus parking system: requirements, models, architecture, test plan and project management.",
    tech: ["Requirements", "UML", "Testing"],
    links: [["Documents", "https://github.com/AadiMalik666/sen220-smart-parking-documentation"]] },

  { id: "codealpha", name: "CodeAlpha tasks", group: "systems", image: "codealpha",
    kind: "Python internship work",
    text: "Four small programs: file automation, Hangman, a stock portfolio tracker and a chatbot.",
    tech: ["Python"],
    links: [["Code", "https://github.com/AadiMalik666/codealpha_tasks"]] },

  { id: "photography", name: "Photography Portfolio", group: "web", image: "photography",
    kind: "Website for a photographer",
    text: "A dark, minimal portfolio for a photographer, with galleries and small animations.",
    tech: ["HTML", "CSS", "JavaScript"],
    links: [["Code", "https://github.com/AadiMalik666/Fahad-Rasool-Portfolio"]] },

  { id: "portfolio-v1", name: "First portfolio", group: "web", image: "portfolio-v1",
    kind: "Earlier version of this site",
    text: "My earlier portfolio, kept online to show where I started.",
    tech: ["TypeScript", "React"],
    links: [["Open", "https://portfolio-ten-rust-92.vercel.app"], ["Code", "https://github.com/AadiMalik666/My-Portfolio"]] }
];
