const chatbotResponses = [
  {
    keywords: ["hello", "hi", "hey", "hii", "yo"],
    response:
      "Hey there! 👋 I'm Kunal's portfolio assistant. Ask me anything about him — his education, skills, projects, DSA journey, AI/ML learning, or internship interests. What would you like to know?"
  },
 
  {
    keywords: ["who are you", "about chatbot", "what can you do"],
    response:
      "I'm a little chatbot built for Kunal's portfolio 🤖 I can walk you through his education, technical skills, projects like jhaGit and Nestify, his DSA practice, his AI/ML learning path, and how to get in touch with him for internships or collaboration."
  },
 
  {
    keywords: ["who is kunal", "about kunal", "tell me about kunal", "about me"],
    response:
      "Kunal Jha is a B.Tech Information Technology student at Haldia Institute of Technology (batch 2024–2028), currently in his 3rd year. He's a full-stack web developer at heart — building real projects with the MERN stack — while also sharpening his DSA skills in Java and exploring AI/ML with Python. He genuinely enjoys building things end-to-end, from the database to the UI."
  },
 
  {
    keywords: ["education", "college", "university", "study"],
    response:
      "Kunal is pursuing his B.Tech in Information Technology at Haldia Institute of Technology (HIT), part of the 2024–2028 batch. He's currently in his 3rd year, balancing coursework like Operating Systems and Abstract Algebra with hands-on full-stack projects."
  },
 
  {
    keywords: ["degree", "qualification"],
    response:
      "He's working toward a Bachelor of Technology (B.Tech) in Information Technology from HIT."
  },
 
  {
    keywords: ["semester", "year", "current semester"],
    response:
      "Kunal is currently in his 3rd year — 5th semester — of the B.Tech IT program."
  },
 
  {
    keywords: ["skills", "technical skills", "technologies"],
    response:
      "Kunal's core stack is MERN — MongoDB, Express.js, React, and Node.js — along with Java (mainly for DSA), Git/GitHub for version control, and REST API design. He's also learning Python for AI/ML, and has hands-on experience with cloud tools like Cloudflare, Render, and MongoDB Atlas for deploying full-stack apps."
  },
 
  {
    keywords: ["programming language", "languages", "coding language"],
    response:
      "Java is Kunal's go-to for DSA and problem-solving, JavaScript powers his full-stack projects (React + Node/Express), and he's currently building up his Python skills for AI/ML work."
  },
 
  {
    keywords: ["java", "dsa", "data structures", "algorithms"],
    response:
      "Kunal practices DSA in Java and has solved 230+ problems on LeetCode so far, covering arrays, strings, stacks, queues, trees, BSTs, graphs (BFS/DFS), cycle detection, shortest paths, and DSU. He even keeps his solutions organized in a dedicated GitHub repo — pretty disciplined about it, honestly!"
  },
 
  {
    keywords: ["python", "python skills"],
    response:
      "Kunal is learning Python mainly to support his AI/ML journey. He's also used Python with ReportLab for practical scripting — like programmatically generating formatted PDF documents."
  },
 
  {
    keywords: ["frontend", "front end", "frontend development"],
    response:
      "On the frontend, Kunal works with React (including React 19 with Vite and React Router), alongside solid HTML, CSS, and JavaScript fundamentals."
  },
 
  {
    keywords: ["backend", "back end", "backend development"],
    response:
      "For the backend, Kunal builds with Node.js and Express.js — REST APIs, JWT authentication, database integration with MongoDB/Mongoose, and even real-time features using Socket.IO."
  },
 
  {
    keywords: ["mern", "mern stack"],
    response:
      "Yep, Kunal's comfortable across the full MERN stack — MongoDB, Express.js, React, and Node.js — and has used it to ship complete, deployed projects."
  },
 
  {
    keywords: ["database", "databases", "mongodb", "mysql"],
    response:
      "Kunal primarily works with MongoDB (via Mongoose) for his Node/Express projects, and has experience with MySQL as well."
  },
 
  {
    keywords: ["github", "git", "version control"],
    response:
      "Kunal uses Git and GitHub daily — for version control, branching, pull requests, and deployment workflows. In fact, he even built his own Git clone from scratch (check out jhaGit!) to deeply understand how Git works under the hood."
  },
 
  {
    keywords: ["projects", "project", "built", "build"],
    response:
      "Kunal has built several solid full-stack projects — jhaGit (a Git clone with its own CLI and web platform), Nestify (a listing marketplace app), plus smaller builds like a Spotify UI clone and a weather app. Ask me about jhaGit or Nestify for the details!"
  },
 
  {
    keywords: ["github clone", "jhagit", "jha git", ".jhagit"],
    response:
      "jhaGit is Kunal's most ambitious project — a distributed version control system, basically his own take on Git! It has a CLI supporting 15 Git-like commands (init, add, commit, branch, merge, push, pull, and more), a 3-way merge algorithm using LCS diffing and BFS for common-ancestor detection, and Cloudflare R2 as the remote storage backend. The web platform (React 19 + Vite) adds a file explorer, a 365-day contribution heatmap, an issue tracker, and repo search. It's live at jhagit.kunalkj.dev, with the backend on Render and database on MongoDB Atlas. Roughly 4 months of work — research, architecture, algorithms, and deployment, all included."
  },
 
  {
    keywords: ["nestify", "nestify project"],
    response:
      "Nestify is Kunal's flagship portfolio project — a full-stack listing marketplace where users can list and book things like property/room rentals as well as hourly-priced services (like tutoring), all through one flexible listing model. It's built with Node.js, Express, MongoDB/Mongoose, and EJS, with authentication, role-based access control (RBAC), full CRUD functionality, and third-party API integration. You can check it out live at nestify.kunalkj.dev."
  },
 
  {
    keywords: ["ai", "artificial intelligence", "aiml", "ai ml"],
    response:
      "Kunal is actively building his AI/ML foundation. His learning roadmap goes: Machine Learning → Deep Learning → Generative AI & RAG → Agentic AI. He's taking it step by step to build real understanding rather than rushing through it."
  },
 
  {
    keywords: ["machine learning", "machine learning skills", "ml"],
    response:
      "Kunal is currently working through core Machine Learning concepts and algorithms as the foundation for his broader AI/ML journey, before moving on to Deep Learning and Generative AI."
  },
 
  {
    keywords: ["deep learning", "dl"],
    response:
      "Deep Learning is next on Kunal's AI/ML roadmap, right after he solidifies his Machine Learning fundamentals — building toward Generative AI and Agentic AI down the line."
  },
 
  {
    keywords: ["generative ai", "gen ai"],
    response:
      "Generative AI and RAG (Retrieval-Augmented Generation) are on Kunal's roadmap once he's confident with ML and Deep Learning fundamentals."
  },
 
  {
    keywords: ["agentic ai", "agents", "ai agents"],
    response:
      "Agentic AI is the long-term goal on Kunal's learning path — he wants to explore autonomous AI agents once he's built up through Machine Learning, Deep Learning, and Generative AI/RAG."
  },
 
  {
    keywords: ["career", "career goal", "future", "career plans"],
    response:
      "Kunal's aiming to grow into a strong software/AI engineer, ideally at a product-based company where he can combine his full-stack development skills, DSA foundation, and growing AI/ML expertise on real, meaningful problems."
  },
 
  {
    keywords: ["job", "looking for job", "employment"],
    response:
      "Right now Kunal's focused on internships and hands-on experience — building real skills through projects, DSA, and AI/ML — as the foundation for his software/AI engineering career."
  },
 
  {
    keywords: ["internship", "intern", "internship opportunity"],
    response:
      "Yes, Kunal is actively looking for Web Dev / Full-stack internships! He's open to paid or unpaid roles, and both remote and onsite opportunities (including onsite in the Kolkata–Haldia region). He's mainly interested in genuine, learning-focused roles where he can contribute to real projects."
  },
 
  {
    keywords: ["available", "joining", "start"],
    response:
      "Kunal is currently open to internship opportunities and can discuss availability and joining timelines directly — feel free to reach out through the contact section or email!"
  },
 
  {
    keywords: ["experience", "work experience"],
    response:
      "Kunal's experience so far comes from building complete, deployed full-stack projects (like jhaGit and Nestify), consistent DSA practice, and ongoing AI/ML learning — and he's now looking to bring that into a real internship setting."
  },
 
  {
    keywords: ["problem solving", "competitive programming"],
    response:
      "Kunal regularly sharpens his problem-solving skills through DSA practice in Java, working through topics progressively and solving problems on LeetCode — 230+ and counting."
  },
 
  {
    keywords: ["leetcode", "leet code"],
    response:
      "Kunal actively practices on LeetCode using Java, with 230+ problems solved so far across arrays, graphs, trees, DP-adjacent topics, and more."
  },
 
  {
    keywords: ["deployment", "deploy", "hosting"],
    response:
      "Kunal has real deployment experience — using Cloudflare Pages for frontends, Render for backend services, MongoDB Atlas for databases, and Netlify for other projects. He's also set up custom domains and DNS through Cloudflare."
  },
 
  {
    keywords: ["cloud", "aws", "cloudflare"],
    response:
      "Kunal has hands-on experience with Cloudflare (R2 object storage, Pages hosting, DNS) and cloud-based deployment workflows in general — all self-taught while building jhaGit and his other projects."
  },
 
  {
    keywords: ["resume", "cv"],
    response:
      "You can check out Kunal's resume for a full breakdown of his education, technical skills, projects, and DSA journey. If you'd like a copy directly, just drop him an email!"
  },
 
  {
    keywords: ["contact", "email", "reach", "connect"],
    response:
      "You can reach Kunal directly at jhakunal124@gmail.com 📧 — he's happy to talk about internships, collaboration, or anything else. Feel free to also check the contact section of this portfolio!"
  },
 
  {
    keywords: ["hire", "hiring", "hire kunal"],
    response:
      "If you're considering Kunal for an internship or opportunity, that's great to hear! You can reach him at jhakunal124@gmail.com — he's actively looking and would love to chat."
  },
 
  {
    keywords: ["strength", "strengths"],
    response:
      "Kunal's biggest strengths are consistency and genuine curiosity — steady DSA practice, real full-stack projects shipped end-to-end (not just tutorials), and a structured approach to learning AI/ML. He likes understanding how things work under the hood, which is part of why he built his own Git clone!"
  },
 
  {
    keywords: ["why hire", "why should we hire"],
    response:
      "Kunal brings a solid mix: practical full-stack development (MERN), strong DSA fundamentals in Java, and a self-driven, structured approach to learning — evident in projects like jhaGit, where he built complex systems like merge algorithms and cloud storage integration from scratch. He's eager to learn fast and contribute meaningfully from day one."
  },
 
  {
    keywords: ["learning", "currently learning", "what learning"],
    response:
      "Right now, Kunal's splitting focus between AI/ML fundamentals and continuing his DSA practice, while also polishing his full-stack projects. Longer-term, his AI/ML path goes Machine Learning → Deep Learning → Generative AI/RAG → Agentic AI."
  },
 
  {
    keywords: ["hobbies", "interests", "interest"],
    response:
      "Kunal's genuinely into programming and building things — full-stack development, solving DSA problems, and diving into AI/ML. He enjoys learning new technologies just for the sake of understanding how they work."
  },
 
  {
    keywords: ["thank", "thanks", "thank you"],
    response:
      "You're very welcome! 😊 Anything else you'd like to know about Kunal?"
  },

  {
    keywords: ["yes", "yeah", "yep", "yup", "sure", "of course"],
    response:
      "Great! 😄 Go ahead and ask me anything — about Kunal's skills, projects, education, or career goals!"
  },

  {
    keywords: ["no", "nope", "nah", "not really"],
    response:
      "No worries! 😊 If anything comes to mind later, just drop a question. I'm always here!"
  },

  {
    keywords: ["nice", "cool", "awesome", "great", "amazing", "wonderful", "fantastic"],
    response:
      "Glad you think so! 🎉 Want to explore more about Kunal's work — maybe his projects or skills?"
  },

  {
    keywords: ["good", "good job", "well done", "impressive"],
    response:
      "Thanks! Kunal puts real effort into everything he builds 💪 Want to know about a specific project like jhaGit or Nestify?"
  },

  {
    keywords: ["okay", "ok", "alright", "aight"],
    response:
      "Alright! 👍 Let me know if there's anything else you'd like to ask about Kunal."
  },

  {
    keywords: ["lol", "haha", "hehe", "lmao", "rofl", "😂"],
    response:
      "Haha 😄 Glad I could make you smile! Anything else you want to know about Kunal?"
  },

  {
    keywords: ["how are you", "how r u", "how you doing", "how's it going"],
    response:
      "I'm doing great, thanks for asking! 😊 I'm just a chatbot, but I'm always happy to chat about Kunal. What would you like to know?"
  },

  {
    keywords: ["what's up", "whats up", "sup", "wassup"],
    response:
      "Not much — just here waiting to tell you about Kunal's awesome work! 🚀 Ask me about his projects, skills, or anything else!"
  },

  {
    keywords: ["wow", "whoa", "woah", "damn"],
    response:
      "Right?! 🤩 Kunal's been putting in a lot of work. Want to dive deeper into any of his projects or skills?"
  },

  {
    keywords: ["help", "help me", "what can i ask", "menu", "options"],
    response:
      "Sure! Here's what I can help with:\n👨‍💻 About Kunal\n🎓 Education\n🛠️ Skills & Technologies\n🚀 Projects (jhaGit, Nestify)\n🤖 AI/ML Journey\n💼 Career & Internship\n📞 Contact Info\n\nJust type or tap any topic!"
  },

  {
    keywords: ["hmm", "hmmm", "let me think", "thinking"],
    response:
      "Take your time! 🤔 I'll be right here whenever you're ready to ask something about Kunal."
  },

  {
    keywords: ["really", "seriously", "for real"],
    response:
      "Absolutely! 😄 Everything I share here comes straight from Kunal's portfolio and experience. Ask me anything!"
  },

  {
    keywords: ["tell me more", "more", "continue", "go on", "elaborate"],
    response:
      "Sure! What would you like to explore further? Kunal's projects, his DSA journey, AI/ML roadmap, or something else? Just ask! 🚀"
  },

  {
    keywords: ["good morning", "morning"],
    response:
      "Good morning! ☀️ Ready to explore Kunal's portfolio? Fire away with your questions!"
  },

  {
    keywords: ["good night", "night", "gn"],
    response:
      "Good night! 🌙 Thanks for visiting Kunal's portfolio. Sweet dreams — and come back anytime!"
  },

  {
    keywords: ["sorry", "my bad", "apologies"],
    response:
      "No need to apologize! 😊 Just go ahead and ask whatever you'd like about Kunal."
  },

  {
    keywords: ["bye", "goodbye", "see you"],
    response:
      "Thanks for stopping by! 👋 Feel free to come back anytime — and if you'd like to connect with Kunal directly, he's at jhakunal124@gmail.com. Take care!"
  }
];
 
 
// Main chatbot response function
function getChatbotResponse(userInput) {
  if (!userInput || typeof userInput !== "string") {
    return {
      type: "error",
      message: "Hmm, I couldn't quite catch that. Could you try asking something about Kunal — his skills, projects, or internship interests?",
      showMainMenu: true
    };
  }
 
  const input = userInput
    .toLowerCase()
    .trim()
    .replace(/[^\w\s]/gi, "")
    .trim();
 
  // Check empty input
  if (!input) {
    return {
      type: "error",
      message: "Looks like that came through empty — go ahead and type your question!",
      showMainMenu: true
    };
  }
 
  // Find matching response (whole-word / whole-phrase match, not substring)
  const matchedResponse = chatbotResponses.find((item) =>
    item.keywords.some((keyword) => {
      const escaped = keyword.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const pattern = new RegExp(`\\b${escaped}\\b`, "i");
      return pattern.test(input);
    })
  );
 
  if (matchedResponse) {
    return {
      type: "success",
      message: matchedResponse.response,
      showMainMenu: true
    };
  }
 
  // Unknown / irrelevant question
  return {
    type: "unknown",
    message:
      "Hmm, I'm not sure about that one 😕 I can help with questions about Kunal's education, skills, projects (like jhaGit and Nestify), DSA practice, AI/ML learning, or internship opportunities. For anything else, feel free to email him directly at jhakunal124@gmail.com.",
    showMainMenu: true
  };
}
 
 
// Main menu
const mainMenu = [
  "👨‍💻 About Kunal",
  "🎓 Education",
  "🛠️ Skills",
  "🚀 Projects",
  "🤖 AI/ML",
  "💼 Career & Internship",
  "📞 Contact"
];
 