/* Ask Julia: a small Q&A chat widget for the portfolio.
   No server, no API key. It answers from the FAQ list below (KB).
   To teach it something new, add an entry to KB: keys = words/phrases visitors might type,
   en = English answer, tl = Taglish answer (optional), more = follow-up chip ids. */
(function () {
  "use strict";

  var NAME = "Julia";
  var EMAIL = "cassandraalemania@gmail.com";
  var PHONE = "0956-297-3655";
  var STORE_KEY = "askbot-chat-v1";

  /* ---------- Knowledge base ---------- */
  var KB = [
    {
      id: "about", chip: "Who is Julia?",
      keys: ["who is", "who is julia", "who is she", "sino", "sino si", "introduce", "introduction", "about julia", "about her", "about herself", "about yourself", "kilala", "profile", "student", "estudyante", "name", "full name", "pangalan", "background"],
      en: "<b>Julia Cassandra U. Alemania</b> is a BS Information Technology student at La Consolacion College Tanauan, based in Tanauan City, Batangas. She builds websites, Laravel systems and Flutter games, and she was a Dean's Lister in 2025. More on the <a href=\"about.html\">About page</a>.",
      tl: "Si <b>Julia Cassandra U. Alemania</b> ay BSIT student sa La Consolacion College Tanauan, taga-Tanauan City, Batangas. Gumagawa siya ng websites, Laravel systems at Flutter games, at Dean's Lister siya noong 2025. May kuwento pa sa <a href=\"about.html\">About page</a>.",
      more: ["projects", "skills", "hire"]
    },
    {
      id: "skills", chip: "What are her skills?",
      keys: ["skill", "skills", "stack", "tech", "technology", "tools", "language", "languages", "programming", "marunong", "kaya", "magaling", "know", "alam", "html", "css", "javascript", "js", "php", "laravel", "python", "java", "flutter", "dart", "mysql", "git"],
      en: "Web: HTML, CSS, JavaScript, PHP and Laravel. Apps and games: Flutter and Dart. Data and tools: MySQL, Git and GitHub. She has also studied Python, Java, C and C++. On the IT side: networking (Cisco IOS, IPv4/IPv6), troubleshooting, OS installation and PC maintenance. For design: layouts, posters and graphic design. Full list on the <a href=\"experience.html\">Experience page</a>.",
      tl: "Web: HTML, CSS, JavaScript, PHP at Laravel. Apps at games: Flutter at Dart. May MySQL, Git at GitHub din. Nag-aral rin siya ng Python, Java, C at C++. Sa IT side: networking (Cisco IOS, IPv4/IPv6), troubleshooting, OS installation at PC maintenance. Sa design: layouts, posters at graphic design. Kumpletong listahan nasa <a href=\"experience.html\">Experience page</a>.",
      more: ["projects", "certs", "design"]
    },
    {
      id: "projects", chip: "What projects has she built?",
      keys: ["project", "projects", "proyekto", "built", "gawa", "ginawa", "portfolio", "work", "works", "made", "system", "systems", "case study", "sample"],
      en: "Four projects so far: three solo projects from 3rd year (2026) and one group project from 2nd year:<br>1. <b>Tom and Jerry: Intel Byte Chase</b>, a Flutter maze game with online multiplayer.<br>2. <b>School Maintenance Ticketing System</b>, a Laravel system for the school Maintenance Office.<br>3. <b>SALRC Library System</b>, a Laravel system for loans, returns and reports.<br>4. <b>Aether LMS Computer Management System (LCCTlibTrack)</b>, a group-built computer management system used by the La Consolacion College Tanauan library.<br>See them on the <a href=\"web-projects.html\">projects page</a>.",
      tl: "Apat na projects na hanggang ngayon: tatlong solo noong 3rd year (2026) at isang group project noong 2nd year:<br>1. <b>Tom and Jerry: Intel Byte Chase</b>, Flutter maze game na may online multiplayer.<br>2. <b>School Maintenance Ticketing System</b>, Laravel system para sa Maintenance Office ng school.<br>3. <b>SALRC Library System</b>, Laravel system para sa loans, returns at reports.<br>4. <b>Aether LMS Computer Management System (LCCTlibTrack)</b>, group-built na computer management system na ginagamit ng library ng La Consolacion College Tanauan.<br>Tingnan sa <a href=\"web-projects.html\">projects page</a>.",
      more: ["game", "ticketing", "library"]
    },
    {
      id: "game", chip: "Tell me about the game",
      keys: ["game", "games", "laro", "tom", "jerry", "tom and jerry", "byte chase", "intel", "maze", "flutter", "multiplayer", "online", "leaderboard", "play", "laruin"],
      en: "<b>Tom and Jerry: Intel Byte Chase</b> is a maze game with INTEL (Information Technology Enthusiasts of La Consolacion) branding. You can play alone against an AI at three difficulty levels, or online in a room with a QR code or room code. It has player accounts, a leaderboard and light/dark themes. Julia built all of it solo with Flutter, Dart and Firebase Hosting. <a href=\"https://tom-jerry-multiplayer.web.app/\" target=\"_blank\" rel=\"noopener\">Play it live</a> · <a href=\"https://github.com/lcct-24-13115/tom_and_jerry_new\" target=\"_blank\" rel=\"noopener\">GitHub</a>.",
      tl: "Ang <b>Tom and Jerry: Intel Byte Chase</b> ay maze game na may INTEL (Information Technology Enthusiasts of La Consolacion) branding. Puwede kang maglaro mag-isa laban sa AI (3 difficulty levels), o online sa room gamit ang QR code o room code. May player accounts, leaderboard at light/dark themes. Si Julia mag-isang gumawa gamit ang Flutter, Dart at Firebase Hosting. <a href=\"https://tom-jerry-multiplayer.web.app/\" target=\"_blank\" rel=\"noopener\">Laruin dito</a> · <a href=\"https://github.com/lcct-24-13115/tom_and_jerry_new\" target=\"_blank\" rel=\"noopener\">GitHub</a>.",
      more: ["ticketing", "library", "hire"]
    },
    {
      id: "ticketing", chip: "School Maintenance Ticketing System",
      keys: ["ticket", "ticketing", "maintenance", "request", "requests", "approval", "approvals", "dashboard", "president", "repair", "requisition", "facilities", "lcct", "office"],
      en: "The <b>School Maintenance Ticketing System</b> is a Laravel web system for the school Maintenance Office. Staff file requests for materials, equipment or repairs, and each ticket goes through role-based approvals up to the school president. It has three request forms, a dashboard for each role (requester, maintenance, finance, custodian, president), a New / Doing / Done board, and in-app alerts with sound. Stack: Laravel, PHP, MySQL, Blade. <a href=\"https://lcct-maintenance.infinityfreeapp.com/login\" target=\"_blank\" rel=\"noopener\">Live demo</a> · <a href=\"https://github.com/lcct-24-13115/maintenance_system\" target=\"_blank\" rel=\"noopener\">GitHub</a>.",
      tl: "Ang <b>School Maintenance Ticketing System</b> ay Laravel web system para sa Maintenance Office ng school. Nagfa-file ang staff ng requests para sa materials, equipment o repairs, at dumadaan ang bawat ticket sa role-based approvals hanggang sa school president. May tatlong request forms, dashboard bawat role (requester, maintenance, finance, custodian, president), New / Doing / Done board, at in-app alerts na may tunog. Stack: Laravel, PHP, MySQL, Blade. <a href=\"https://lcct-maintenance.infinityfreeapp.com/login\" target=\"_blank\" rel=\"noopener\">Live demo</a> · <a href=\"https://github.com/lcct-24-13115/maintenance_system\" target=\"_blank\" rel=\"noopener\">GitHub</a>.",
      more: ["library", "game", "hire"]
    },
    {
      id: "library", chip: "SALRC Library System",
      keys: ["library", "libary", "aklatan", "book", "books", "libro", "loan", "loans", "borrow", "return", "reservation", "attendance", "patron", "report", "reports", "scan", "accession"],
      en: "The <b>SALRC Library System</b> handles book loans and returns, patron profiles, reservations, attendance logging, borrowing history and staff accounts with roles. Staff scan the patron ID and accession number to issue or return a book, and can print loan history, overdue, circulation and shelf reports. Stack: Laravel, PHP, Blade, Tailwind CSS. <a href=\"https://library-system-3eas.onrender.com\" target=\"_blank\" rel=\"noopener\">Live demo</a> · <a href=\"https://github.com/lcct-24-13115/library-system\" target=\"_blank\" rel=\"noopener\">GitHub</a>.",
      tl: "Ang <b>SALRC Library System</b> ay para sa book loans at returns, patron profiles, reservations, attendance logging, borrowing history at staff accounts na may roles. Ini-scan ng staff ang patron ID at accession number para mag-issue o mag-return ng libro, at puwedeng mag-print ng loan history, overdue, circulation at shelf reports. Stack: Laravel, PHP, Blade, Tailwind CSS. <a href=\"https://library-system-3eas.onrender.com\" target=\"_blank\" rel=\"noopener\">Live demo</a> · <a href=\"https://github.com/lcct-24-13115/library-system\" target=\"_blank\" rel=\"noopener\">GitHub</a>.",
      more: ["ticketing", "game", "hire"]
    },
    {
      id: "lcms", chip: "Aether LMS (library computers)",
      keys: ["lcms", "l-cms", "aether", "lcctlibtrack", "kiosk", "computer management", "pc", "pcs", "computers", "session", "sessions", "student id", "group project", "group", "data privacy", "privacy", "analytics", "demo video"],
      en: "<b>Aether LMS Computer Management System (LCCTlibTrack)</b> is a group project from 2nd year that La Consolacion College Tanauan uses for its library computers. Students start a session from a kiosk on each PC, and librarians use an admin dashboard for live PC status, active sessions, session history with filters and export, analytics, and settings like time limits and PC mapping. There is no live demo because it handles student records covered by the Data Privacy Act, but there is a <a href=\"web-projects.html#lcms\">walkthrough video</a>.",
      tl: "Ang <b>Aether LMS Computer Management System (LCCTlibTrack)</b> ay group project noong 2nd year na ginagamit ng La Consolacion College Tanauan para sa mga computer ng library. Nagsisimula ng session ang students sa kiosk ng bawat PC, at may admin dashboard ang librarian para sa live PC status, active sessions, session history na may filters at export, analytics, at settings tulad ng time limits at PC mapping. Walang live demo dahil may student records ito na sakop ng Data Privacy Act, pero may <a href=\"web-projects.html#lcms\">walkthrough video</a>.",
      more: ["library", "ticketing", "hire"]
    },
    {
      id: "education", chip: "Where does she study?",
      keys: ["education", "school", "paaralan", "eskwela", "college", "university", "course", "kurso", "degree", "study", "studying", "nag-aaral", "aral", "bsit", "senior high", "shs", "stem", "accountancy", "national teachers", "lcc", "tanauan", "year level", "graduate", "grad"],
      en: "<b>2024 to present:</b> BS Information Technology at La Consolacion College Tanauan.<br><b>2023 to 2024:</b> BS Accountancy at National Teachers College (a year before shifting to IT).<br><b>2021 to 2023:</b> STEM strand at Immaculate Heart of Mary College Inc.",
      tl: "<b>2024 hanggang ngayon:</b> BS Information Technology sa La Consolacion College Tanauan.<br><b>2023 hanggang 2024:</b> BS Accountancy sa National Teachers College (isang taon bago lumipat sa IT).<br><b>2021 hanggang 2023:</b> STEM strand sa Immaculate Heart of Mary College Inc.",
      more: ["awards", "certs", "skills"]
    },
    {
      id: "awards", chip: "Awards and honors",
      keys: ["award", "awards", "honor", "honors", "achievement", "achievements", "parangal", "panalo", "won", "win", "champion", "dean", "lister", "recognition", "contest", "best in work immersion", "research excellence", "runner"],
      en: "Highlights: <b>Dean's Lister 2025</b> (La Consolacion College Tanauan), <b>Champion</b> in the LCC Tanauan Graphic Design Contest (2024), <b>2nd Runner-Up</b> in Organizational Performance (2024), and in senior high: <b>Best in Work Immersion</b>, <b>Research Excellence Awardee</b> and Academic and Leadership Awardee (Immaculate Heart of Mary College). Her site lists 11 awards and honors in total.",
      tl: "Ilan sa mga highlights: <b>Dean's Lister 2025</b> (La Consolacion College Tanauan), <b>Champion</b> sa LCC Tanauan Graphic Design Contest (2024), <b>2nd Runner-Up</b> sa Organizational Performance (2024), at noong senior high: <b>Best in Work Immersion</b>, <b>Research Excellence Awardee</b> at Academic and Leadership Awardee (Immaculate Heart of Mary College). 11 awards and honors ang nakalista sa site niya.",
      more: ["education", "certs", "projects"]
    },
    {
      id: "certs", chip: "Certifications",
      keys: ["certificate", "certificates", "certification", "certifications", "sertipiko", "cert", "certs", "cisco", "networking academy", "training", "course", "courses", "webinar", "webinars", "bitcon", "event", "events", "seminar", "credential", "credentials", "html essentials", "javascript essentials"],
      en: "She lists 15 certificates. <b>Web:</b> HTML Essentials and JavaScript Essentials 1 (Cisco Networking Academy with JS Institute, 2026). <b>Networking (Cisco, April 2026):</b> Network Technician Career Path, Network Support and Security, Network Addressing and Basic Troubleshooting, Networking Devices and Basic Configuration, Networking Basics. <b>Events:</b> BITCON 2025 in Lipa City, IT Week 2026 exposure trip at BGC, and a webinar series on cloud tools, data analytics, cybersecurity, social media marketing and freelancing. See them on the <a href=\"experience.html\">Experience page</a>.",
      tl: "15 certificates ang nakalista niya. <b>Web:</b> HTML Essentials at JavaScript Essentials 1 (Cisco Networking Academy with JS Institute, 2026). <b>Networking (Cisco, April 2026):</b> Network Technician Career Path, Network Support and Security, Network Addressing and Basic Troubleshooting, Networking Devices and Basic Configuration, Networking Basics. <b>Events:</b> BITCON 2025 sa Lipa City, IT Week 2026 exposure trip sa BGC, at webinar series tungkol sa cloud tools, data analytics, cybersecurity, social media marketing at freelancing. Nasa <a href=\"experience.html\">Experience page</a> ang lahat.",
      more: ["skills", "awards", "networking"]
    },
    {
      id: "networking", chip: "Networking and IT support",
      keys: ["network", "networking", "cisco", "ios", "ipv4", "ipv6", "troubleshoot", "troubleshooting", "pc", "computer", "repair", "install", "installation", "hardware", "it support", "technician", "ayos"],
      en: "Besides coding, Julia has Cisco Networking Academy training (Network Technician Career Path) and works with Cisco IOS, IPv4/IPv6 addressing and basic network troubleshooting. She also does OS installation and PC maintenance.",
      tl: "Bukod sa coding, may training si Julia sa Cisco Networking Academy (Network Technician Career Path) at marunong sa Cisco IOS, IPv4/IPv6 addressing at basic network troubleshooting. Kaya rin niya ang OS installation at PC maintenance.",
      more: ["certs", "skills", "hire"]
    },
    {
      id: "design", chip: "Design work",
      keys: ["design", "designer", "graphic", "poster", "posters", "layout", "layouts", "ui", "ux", "figma", "canva", "accessibility", "responsive", "journalism"],
      en: "Julia designs before she codes: layouts, colours, fonts and posters, always responsive for phones, tablets and desktops, with accessibility in mind. She won the LCC Tanauan Graphic Design Contest in 2024 and also lists poster making and sports journalism among her skills.",
      tl: "Nagdi-design muna si Julia bago mag-code: layouts, colours, fonts at posters, laging responsive sa phone, tablet at desktop, at may accessibility. Champion siya sa LCC Tanauan Graphic Design Contest noong 2024, at kasama rin sa skills niya ang poster making at sports journalism.",
      more: ["awards", "skills", "projects"]
    },
    {
      id: "hire", chip: "Is she open to work?",
      keys: ["hire", "hiring", "available", "availability", "open", "opportunity", "opportunities", "job", "trabaho", "internship", "intern", "ojt", "practicum", "freelance", "collab", "collaboration", "collaborate", "team up", "offer", "work with", "magkasama", "kunin", "recruit", "employment"],
      en: "Yes. Her site says she's <b>available for opportunities</b>: internships, collaborations, team-ups and school projects. The best way to reach her is email at <a href=\"mailto:" + EMAIL + "\">" + EMAIL + "</a>, or use the <a href=\"contact.html\">contact page</a>. Her <a href=\"docs/Julia_Alemania_CV.pdf\" target=\"_blank\" rel=\"noopener\">CV is here</a>.",
      tl: "Oo. Nakasaad sa site niya na <b>available siya for opportunities</b>: internships, collaborations, team-ups at school projects. Pinakamabilis siyang maabot sa email: <a href=\"mailto:" + EMAIL + "\">" + EMAIL + "</a>, o sa <a href=\"contact.html\">contact page</a>. Ito ang <a href=\"docs/Julia_Alemania_CV.pdf\" target=\"_blank\" rel=\"noopener\">CV niya</a>.",
      more: ["contact", "cv", "projects"]
    },
    {
      id: "contact", chip: "How do I contact her?",
      keys: ["contact", "email", "e-mail", "gmail", "mail", "reach", "message", "mensahe", "mag-message", "text", "call", "tawag", "number", "phone", "cellphone", "mobile", "numero", "address", "makausap", "kausap", "kontak", "makontak", "macontact"],
      en: "Email (best for projects and internships): <a href=\"mailto:" + EMAIL + "\">" + EMAIL + "</a><br>Call or text (for urgent things): <a href=\"tel:" + PHONE.replace(/-/g, "") + "\">" + PHONE + "</a><br>Or use the <a href=\"contact.html\">contact page</a>. She's in Tanauan City, PH time (UTC+8).",
      tl: "Email (pinakamaganda para sa projects at internships): <a href=\"mailto:" + EMAIL + "\">" + EMAIL + "</a><br>Tawag o text (para sa urgent): <a href=\"tel:" + PHONE.replace(/-/g, "") + "\">" + PHONE + "</a><br>O gamitin ang <a href=\"contact.html\">contact page</a>. Nasa Tanauan City siya, PH time (UTC+8).",
      more: ["socials", "cv", "hire"]
    },
    {
      id: "socials", chip: "Social media links",
      keys: ["social", "socials", "linkedin", "facebook", "fb", "instagram", "ig", "tiktok", "github", "online", "profile", "profiles", "follow", "find her", "messenger", "links"],
      en: "<a href=\"https://www.linkedin.com/in/julia-cassandra-alemania-911831444\" target=\"_blank\" rel=\"noopener\">LinkedIn</a> · <a href=\"https://github.com/lcct-24-13115\" target=\"_blank\" rel=\"noopener\">GitHub</a> · <a href=\"https://www.facebook.com/JCUA24\" target=\"_blank\" rel=\"noopener\">Facebook</a> · <a href=\"https://www.instagram.com/makethoiu_\" target=\"_blank\" rel=\"noopener\">Instagram</a> · <a href=\"https://www.tiktok.com/@liaxdcute\" target=\"_blank\" rel=\"noopener\">TikTok</a>. LinkedIn and GitHub are the best ones for work. Everything is also on the <a href=\"links.html\">Links page</a>.",
      tl: "<a href=\"https://www.linkedin.com/in/julia-cassandra-alemania-911831444\" target=\"_blank\" rel=\"noopener\">LinkedIn</a> · <a href=\"https://github.com/lcct-24-13115\" target=\"_blank\" rel=\"noopener\">GitHub</a> · <a href=\"https://www.facebook.com/JCUA24\" target=\"_blank\" rel=\"noopener\">Facebook</a> · <a href=\"https://www.instagram.com/makethoiu_\" target=\"_blank\" rel=\"noopener\">Instagram</a> · <a href=\"https://www.tiktok.com/@liaxdcute\" target=\"_blank\" rel=\"noopener\">TikTok</a>. LinkedIn at GitHub ang pinakaangkop para sa trabaho. Nasa <a href=\"links.html\">Links page</a> din lahat.",
      more: ["contact", "cv", "projects"]
    },
    {
      id: "cv", chip: "Download her CV",
      keys: ["cv", "resume", "résumé", "curriculum", "vitae", "download", "pdf", "bio-data", "biodata", "vcf", "save contact"],
      en: "You can download her CV here: <a href=\"docs/Julia_Alemania_CV.pdf\" target=\"_blank\" rel=\"noopener\">Julia_Alemania_CV.pdf</a>. The <a href=\"links.html\">Links page</a> also has a \"Save contact\" button.",
      tl: "I-download ang CV niya dito: <a href=\"docs/Julia_Alemania_CV.pdf\" target=\"_blank\" rel=\"noopener\">Julia_Alemania_CV.pdf</a>. Mayroon ding \"Save contact\" button sa <a href=\"links.html\">Links page</a>.",
      more: ["contact", "hire", "skills"]
    },
    {
      id: "process", chip: "How does she work?",
      keys: ["process", "approach", "how do you work", "how does she work", "paano siya magtrabaho", "workflow", "method", "steps", "plan", "planning", "prototype", "testing", "test", "client", "clients"],
      en: "Four steps: <b>1. Discovery and planning</b> (goal, audience, limits), <b>2. Design and prototype</b> (layouts you can try before it's built), <b>3. Build and test</b> (clean code, tested on phones, tablets and desktops), <b>4. Review and improve</b> (feedback from teachers, teammates and users). Details on the <a href=\"contact.html\">contact page</a>.",
      tl: "Apat na hakbang: <b>1. Discovery at planning</b> (goal, para kanino, limitations), <b>2. Design at prototype</b> (layouts na masusubukan bago i-build), <b>3. Build at test</b> (malinis na code, tine-test sa phone, tablet at desktop), <b>4. Review at improve</b> (feedback mula sa teachers, teammates at users). Detalye sa <a href=\"contact.html\">contact page</a>.",
      more: ["hire", "projects", "contact"]
    },
    {
      id: "location", chip: "Where is she based?",
      keys: ["where", "saan", "taga", "location", "lugar", "based", "live", "lives", "city", "batangas", "philippines", "ph", "timezone", "time zone", "oras", "nasaan", "residence"],
      en: "Julia is based in <b>Tanauan City, Batangas, Philippines</b> (UTC+8).",
      tl: "Taga-<b>Tanauan City, Batangas, Philippines</b> si Julia (UTC+8).",
      more: ["contact", "education", "hire"]
    },
    {
      id: "references", chip: "Do you have references?",
      keys: ["reference", "references", "referral", "recommend", "recommendation", "recommendations", "professor", "teacher", "adviser", "program chair", "practicum coordinator"],
      en: "Yes. She lists four references on the <a href=\"contact.html\">contact page</a>: her BSIT Program Chair, her Practicum Coordinator, and two college professors, each with their contact details.",
      tl: "Meron. Apat na references ang nakalista sa <a href=\"contact.html\">contact page</a>: ang BSIT Program Chair niya, ang Practicum Coordinator, at dalawang college professors, kasama ang contact details nila.",
      more: ["contact", "hire", "cv"]
    },
    {
      id: "website", chip: "How was this site built?",
      keys: ["website", "site", "built with", "made with", "source", "source code", "code", "repo", "repository", "theme", "dark mode", "light mode", "this site", "framework", "github pages", "hosted"],
      en: "This portfolio is plain HTML, CSS and JavaScript with no framework, hosted on GitHub Pages. It has a space theme, a light/dark toggle, and works on phones, tablets and desktops. It's the web version of her Flutter portfolio app.",
      tl: "Plain HTML, CSS at JavaScript lang ang portfolio na ito, walang framework, naka-host sa GitHub Pages. May space theme, light/dark toggle, at gumagana sa phone, tablet at desktop. Ito ang web version ng Flutter portfolio app niya.",
      more: ["skills", "projects", "contact"]
    },
    {
      id: "bot", chip: "What can I ask you?",
      keys: ["bot", "chatbot", "ai", "robot", "human", "tao", "ikaw", "what are you", "who are you", "help", "tulong", "what can", "ano pwede", "commands", "menu", "options"],
      en: "I'm a small FAQ bot on Julia's portfolio, not a person and not a full AI. I can answer questions about her background, skills, projects, awards, certificates and how to contact her. Try one of the buttons below, or type your own question. You can ask in English or Filipino.",
      tl: "Maliit na FAQ bot lang ako sa portfolio ni Julia, hindi tao at hindi full AI. Masasagot ko ang mga tanong tungkol sa background, skills, projects, awards, certificates niya at kung paano siya makokontak. Pumili sa mga button sa baba o i-type ang tanong mo. Puwede sa English o Filipino.",
      more: ["about", "projects", "contact"]
    }
  ];

  var GREET = ["hi", "hello", "hey", "hola", "kumusta", "kamusta", "musta", "good morning", "good afternoon", "good evening", "magandang umaga", "magandang hapon", "magandang gabi", "yo", "hii", "helo"];
  var THANKS = ["thanks", "thank you", "thank", "salamat", "ty", "thx", "maraming salamat", "tnx"];
  var BYE = ["bye", "goodbye", "paalam", "see you", "sige", "ingat"];
  var TL_MARKERS = ["ano", "anong", "sino", "saan", "nasaan", "paano", "bakit", "kailan", "magkano", "ba", "mo", "ka", "niya", "siya", "ni", "ng", "mga", "po", "opo", "pwede", "puwede", "gusto", "ikaw", "kayo", "ako", "yung", "yong", "naman", "lang", "din", "rin", "may", "meron", "mayroon", "hindi", "oo", "salamat", "kumusta", "kamusta", "taga", "gawa", "marunong", "magaling", "kaya", "tungkol", "tulong", "pa", "na", "sa", "ang"];

  var STARTERS = ["about", "projects", "skills", "hire", "contact"];

  /* ---------- Matching ---------- */
  function norm(s) {
    return (" " + String(s).toLowerCase()
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9\s\-+#.]/g, " ")
      .replace(/\s+/g, " ").trim() + " ");
  }
  function tokens(s) { return norm(s).trim().split(" ").filter(Boolean); }

  function isTagalog(text) {
    var t = tokens(text), n = 0;
    // "sa", "ang", "na", "pa" alone are weak; need a strong marker or 2+ markers
    var strong = ["ano", "anong", "sino", "saan", "nasaan", "paano", "bakit", "kailan", "magkano", "mo", "ka", "niya", "siya", "mga", "po", "opo", "pwede", "puwede", "gusto", "ikaw", "kayo", "ako", "yung", "yong", "naman", "hindi", "oo", "salamat", "kumusta", "kamusta", "taga", "gawa", "marunong", "magaling", "kaya", "tungkol", "tulong", "meron", "mayroon", "ba"];
    for (var i = 0; i < t.length; i++) {
      if (strong.indexOf(t[i]) > -1) return true;
      if (TL_MARKERS.indexOf(t[i]) > -1) n++;
    }
    return n >= 2;
  }

  function hasAny(text, list) {
    var n = norm(text);
    for (var i = 0; i < list.length; i++) {
      if (n.indexOf(" " + list[i] + " ") > -1) return true;
    }
    return false;
  }

  function score(entry, text) {
    var n = norm(text), toks = tokens(text), s = 0;
    for (var i = 0; i < entry.keys.length; i++) {
      var k = entry.keys[i];
      if (k.indexOf(" ") > -1) {
        if (n.indexOf(" " + k + " ") > -1) s += 3;
      } else {
        for (var j = 0; j < toks.length; j++) {
          var t = toks[j];
          if (t === k) { s += 2; break; }
          if (k.length >= 5 && t.length >= 5 && (t.indexOf(k) === 0 || k.indexOf(t) === 0)) { s += 1; break; }
          if (k.length >= 6 && t.length > k.length && t.indexOf(k) > 0) { s += 2; break; }
        }
      }
    }
    return s;
  }

  function findAnswer(text) {
    var best = null, bestScore = 0;
    for (var i = 0; i < KB.length; i++) {
      var sc = score(KB[i], text);
      if (sc > bestScore) { bestScore = sc; best = KB[i]; }
    }
    return bestScore >= 2 ? best : null;
  }

  function byId(id) { for (var i = 0; i < KB.length; i++) if (KB[i].id === id) return KB[i]; return null; }

  /* ---------- UI ---------- */
  /* Inline icons so the widget does not depend on the Font Awesome CDN */
  function svg(d, size) {
    return "<svg width=\"" + size + "\" height=\"" + size + "\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" focusable=\"false\">" + d + "</svg>";
  }
  var ICON = {
    chat: svg("<path d=\"M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.4A8 8 0 1 1 21 12z\"/>", 22),
    send: svg("<path d=\"M22 2 11 13\"/><path d=\"M22 2 15 22l-4-9-9-4z\"/>", 18),
    close: svg("<path d=\"M18 6 6 18\"/><path d=\"m6 6 12 12\"/>", 18),
    reset: svg("<path d=\"M3 12a9 9 0 1 0 3-6.7L3 8\"/><path d=\"M3 3v5h5\"/>", 17),
    bot: svg("<rect x=\"4\" y=\"8\" width=\"16\" height=\"12\" rx=\"3\"/><path d=\"M12 4v4\"/><circle cx=\"9\" cy=\"14\" r=\"1\"/><circle cx=\"15\" cy=\"14\" r=\"1\"/>", 20)
  };

  var root, fab, panel, log, form, input, chipsEl;
  var history = [];
  var tagalog = false;
  var busy = false;

  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }

  function save() {
    try { sessionStorage.setItem(STORE_KEY, JSON.stringify({ h: history.slice(-40), tl: tagalog })); } catch (e) { /* ignore */ }
  }
  function load() {
    try {
      var raw = sessionStorage.getItem(STORE_KEY);
      if (!raw) return null;
      return JSON.parse(raw);
    } catch (e) { return null; }
  }

  function scrollDown() { log.scrollTop = log.scrollHeight; }

  function addMsg(role, html, isText, skipSave) {
    var row = el("div", "ab-msg ab-" + role);
    var bubble = el("div", "ab-bubble");
    if (isText) bubble.textContent = html; else bubble.innerHTML = html;
    row.appendChild(bubble);
    log.appendChild(row);
    scrollDown();
    if (!skipSave) { history.push({ r: role, t: html, x: !!isText }); save(); }
    return row;
  }

  function setChips(ids, extra) {
    chipsEl.innerHTML = "";
    var list = ids.map(byId).filter(Boolean);
    list.forEach(function (e) {
      var b = el("button", "ab-chip");
      b.type = "button";
      b.textContent = e.chip;
      b.addEventListener("click", function () { ask(e.chip, e.id); });
      chipsEl.appendChild(b);
    });
    if (extra) chipsEl.appendChild(extra);
  }

  function reply(html, moreIds) {
    busy = true;
    var typing = el("div", "ab-msg ab-bot ab-typing", "<div class=\"ab-bubble\"><span></span><span></span><span></span></div>");
    log.appendChild(typing);
    scrollDown();
    var delay = Math.min(900, 350 + html.length * 1.2);
    window.setTimeout(function () {
      if (typing.parentNode) typing.parentNode.removeChild(typing);
      addMsg("bot", html);
      setChips(moreIds && moreIds.length ? moreIds : STARTERS);
      busy = false;
    }, window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : delay);
  }

  function ask(text, forcedId) {
    text = String(text || "").trim();
    if (!text || busy) return;
    if (text.length > 300) text = text.slice(0, 300);
    if (!forcedId) {
      if (isTagalog(text)) tagalog = true;
      else if (tokens(text).length >= 3) tagalog = false;
    }
    addMsg("user", text, true);

    var entry = forcedId ? byId(forcedId) : null;
    if (!entry) {
      if (hasAny(text, THANKS) && tokens(text).length <= 4) {
        return reply(tagalog ? "Walang anuman! May iba ka pa bang gustong malaman tungkol kay Julia?" : "You're welcome! Anything else you'd like to know about Julia?");
      }
      if (hasAny(text, BYE) && tokens(text).length <= 4) {
        return reply(tagalog ? "Salamat sa pagbisita! Kung gusto mo siyang makausap, nasa <a href=\"contact.html\">contact page</a> ang detalye." : "Thanks for visiting! If you'd like to reach Julia, the details are on the <a href=\"contact.html\">contact page</a>.");
      }
      entry = findAnswer(text);
      if (!entry && hasAny(text, GREET) && tokens(text).length <= 4) {
        return reply(tagalog ? "Hi! Ako ang assistant ni Julia dito sa portfolio. Ano ang gusto mong malaman?" : "Hi! I'm Julia's assistant on this portfolio. What would you like to know?");
      }
    }

    if (entry) {
      reply(tagalog && entry.tl ? entry.tl : entry.en, entry.more);
    } else {
      reply(tagalog
        ? "Hindi ko pa sigurado ang sagot diyan. Subukan ang isa sa mga button sa baba, o direktang tanungin si Julia sa <a href=\"mailto:" + EMAIL + "\">" + EMAIL + "</a> o sa <a href=\"contact.html\">contact page</a>."
        : "I'm not sure about that one yet. Try one of the buttons below, or ask Julia directly at <a href=\"mailto:" + EMAIL + "\">" + EMAIL + "</a> or on the <a href=\"contact.html\">contact page</a>.",
        STARTERS);
    }
  }

  function open(noFocus) {
    root.classList.add("open");
    fab.setAttribute("aria-expanded", "true");
    panel.removeAttribute("hidden");
    window.setTimeout(function () { if (!noFocus) input.focus(); scrollDown(); }, 60);
    try { sessionStorage.setItem(STORE_KEY + "-open", "1"); } catch (e) { /* ignore */ }
  }
  function close() {
    root.classList.remove("open");
    fab.setAttribute("aria-expanded", "false");
    panel.setAttribute("hidden", "");
    fab.focus();
    try { sessionStorage.removeItem(STORE_KEY + "-open"); } catch (e) { /* ignore */ }
  }

  function reset() {
    history = []; tagalog = false; save();
    log.innerHTML = "";
    welcome();
  }

  function welcome() {
    addMsg("bot", "Hi! I'm Julia's assistant. Ask me about her projects, skills, awards or how to reach her. <span class=\"ab-tl\">Puwede rin sa Filipino.</span>");
    setChips(STARTERS);
  }

  function build() {
    root = el("div", "askbot");
    root.id = "askBot";

    fab = el("button", "ab-fab", ICON.chat + "<span class=\"ab-fab-text\">Ask</span>");
    fab.type = "button";
    fab.setAttribute("aria-label", "Ask Julia's assistant a question");
    fab.setAttribute("aria-expanded", "false");
    fab.setAttribute("aria-controls", "askBotPanel");

    panel = el("section", "ab-panel");
    panel.id = "askBotPanel";
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-label", "Ask Julia's assistant");
    panel.setAttribute("hidden", "");

    var head = el("header", "ab-head");
    head.appendChild(el("div", "ab-avatar", ICON.bot));
    head.appendChild(el("div", "ab-title", "<strong>Ask " + NAME + "</strong><small>FAQ assistant · replies instantly</small>"));
    var resetBtn = el("button", "ab-icon", ICON.reset);
    resetBtn.type = "button"; resetBtn.setAttribute("aria-label", "Start over"); resetBtn.title = "Start over";
    var closeBtn = el("button", "ab-icon", ICON.close);
    closeBtn.type = "button"; closeBtn.setAttribute("aria-label", "Close chat"); closeBtn.title = "Close";
    head.appendChild(resetBtn); head.appendChild(closeBtn);

    log = el("div", "ab-log");
    log.setAttribute("role", "log");
    log.setAttribute("aria-live", "polite");
    log.tabIndex = 0;

    chipsEl = el("div", "ab-chips");

    form = el("form", "ab-form");
    form.setAttribute("autocomplete", "off");
    input = el("input", "ab-input");
    input.type = "text"; input.maxLength = 300;
    input.placeholder = "Type a question…";
    input.setAttribute("aria-label", "Your question");
    var send = el("button", "ab-send", ICON.send);
    send.type = "submit"; send.setAttribute("aria-label", "Send");
    form.appendChild(input); form.appendChild(send);

    panel.appendChild(head); panel.appendChild(log); panel.appendChild(chipsEl); panel.appendChild(form);
    root.appendChild(panel); root.appendChild(fab);
    document.body.appendChild(root);

    fab.addEventListener("click", function () { if (root.classList.contains("open")) close(); else open(); });
    closeBtn.addEventListener("click", close);
    resetBtn.addEventListener("click", reset);
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var v = input.value; input.value = "";
      ask(v);
    });
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && root.classList.contains("open")) close();
    });

    var saved = load();
    if (saved && saved.h && saved.h.length) {
      tagalog = !!saved.tl;
      saved.h.forEach(function (m) { addMsg(m.r, m.t, m.x, true); });
      history = saved.h;
      setChips(STARTERS);
    } else {
      welcome();
    }
    try { if (sessionStorage.getItem(STORE_KEY + "-open")) open(true); } catch (e) { /* ignore */ }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", build);
  else build();
})();
