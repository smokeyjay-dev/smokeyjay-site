// Central project data for SmokeyJay247 portfolio
const SITE_PROJECTS = [
  {
    id: "cyber-syndicate",
    title: "> CYBER SYNDICATE // v2.0",
    category: "games",
    status: "Live",
    statusClass: "status-live",
    featured: true,
    summary: "A cyberpunk gangster tycoon game built in plain HTML, CSS, and JS. Acquire underground fronts, manage heat/trace, run risky contracts, and save your empire via Sign Up/Profile accounts or jump in with Guest Mode.",
    tags: ["HTML5", "CSS3", "Vanilla JS", "Tycoon", "Account Save"],
    playUrl: "./cyber-syndicate/",
    playLabel: "Play Live in Browser",
    repoUrl: "https://github.com/smokeyjay-dev/smokeyjay-site/tree/main/cyber-syndicate",
    repoLabel: "View Source"
  },
  {
    id: "connect-heist",
    title: "> CONNECT (Browser Heist Game)",
    category: "games",
    status: "Live",
    statusClass: "status-live",
    featured: true,
    summary: "A 3-to-5-minute one-thumb terminal heist game. Scan networks, crack per-digit locks, grab the target file, and decide whether to disconnect safely or risk a second payload before Trace hits 100.",
    tags: ["HTML5", "CSS3", "Vanilla JS", "Procedural Seeds", "Daily Heist"],
    playUrl: "./connect/",
    playLabel: "Play Live in Browser",
    repoUrl: "https://github.com/smokeyjay-dev/smokeyjay-site/tree/main/connect",
    repoLabel: "View Source"
  },
  {
    id: "keith-assistant",
    title: "Keith — Offline Voice Assistant & DJ",
    category: "automation",
    status: "Active Build",
    statusClass: "status-active",
    featured: true,
    summary: "Lightweight offline Windows voice assistant powered by Vosk speech recognition and pygame audio playback, built for hands-free app launching, rapid web searches, and a dual-mode DJ function with both manual and automatic playback.",
    tags: ["Python", "Vosk", "pygame", "DJ Mode", "Offline Speech"],
    repoUrl: "https://github.com/smokeyjay-dev",
    repoLabel: "GitHub Profile"
  },
  {
    id: "tv-media-server",
    title: "Local TV Media Server",
    category: "tools",
    status: "Running 24/7",
    statusClass: "status-live",
    featured: true,
    summary: "Self-hosted Python HTTP streaming server delivering local MP4 video and MP3 audio libraries straight to smart TV web browsers with zero bloated media suites.",
    tags: ["Python", "HTTP Streaming", "Smart TV", "Self-Hosted"],
    repoUrl: "https://github.com/smokeyjay-dev",
    repoLabel: "GitHub Profile"
  },
  {
    id: "matrix-screensaver",
    title: "Matrix Digital Rain Screensaver",
    category: "tools",
    status: "Shipped",
    statusClass: "status-live",
    featured: false,
    summary: "Native Windows screensaver written in C# rendering classic falling green terminal glyphs with crisp multi-monitor support and low CPU overhead.",
    tags: ["C#", "Windows", "Graphics", "Terminal UI"],
    repoUrl: "https://github.com/smokeyjay-dev",
    repoLabel: "GitHub Profile"
  },
  {
    id: "smokeys-review-bot",
    title: "Smokeys-24/7-Heaven Review Bot",
    category: "automation",
    status: "Running 24/7",
    statusClass: "status-live",
    featured: false,
    summary: "Automated Discord community bot pulling curated top-10 film, TV, and gaming lists via TMDB and RAWG APIs for the Smokeys-24/7-Heaven gaming server.",
    tags: ["Python", "Discord API", "TMDB", "RAWG"],
    repoUrl: "https://github.com/smokeyjay-dev",
    repoLabel: "GitHub Profile"
  },
  {
    id: "faceless-video-pipeline",
    title: "Prompt-to-Video Automation Pipeline",
    category: "automation",
    status: "Active Build",
    statusClass: "status-active",
    featured: false,
    summary: "End-to-end automated video creation workflow combining structured script generation, local neural TTS (Piper / Kokoro), visual generation, and automated assembly.",
    tags: ["Python", "Piper TTS", "Kokoro", "Automation"],
    repoUrl: "https://github.com/smokeyjay-dev",
    repoLabel: "GitHub Profile"
  },
  {
    id: "smokeyjay-portfolio",
    title: "SmokeyJay247 Static Portfolio",
    category: "web",
    status: "Live",
    statusClass: "status-live",
    featured: false,
    summary: "Fast, zero-framework HTML, CSS, and JavaScript developer portfolio hosted on GitHub Pages with a unified dark-terminal visual system.",
    tags: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
    repoUrl: "https://github.com/smokeyjay-dev/smokeyjay-site",
    repoLabel: "Repository"
  }
];

const UPCOMING_PROJECTS = [
  {
    id: "hacker-den-tycoon",
    title: "Hacker Den Tycoon (Godot Mobile)",
    status: "In Design / Parked",
    statusClass: "status-planned",
    summary: "Cyberpunk idle/tycoon game featuring server rack upgrades, crew managers, and > CONNECT integrated directly as a playable heist mini-game.",
    tags: ["Godot", "GDScript", "Game Design"]
  },
  {
    id: "smokeys-community-hub",
    title: "Smokeys Community Hub Web Page",
    status: "Planned",
    statusClass: "status-planned",
    summary: "Companion web dashboard for Smokeys-24/7-Heaven featuring live session countdowns, community highlights, and squad event boards.",
    tags: ["HTML", "CSS", "JavaScript", "Discord"]
  },
  {
    id: "desktop-news-dashboard",
    title: "Desktop News & Dev Feed Dashboard",
    status: "Planned",
    statusClass: "status-planned",
    summary: "Single-screen morning terminal dashboard aggregating coding/AI videos, tech and world headlines, and live weather forecasts.",
    tags: ["HTML/JS", "RSS / APIs", "Dashboard"]
  },
  {
    id: "phone-remote-couch-launcher",
    title: "Phone Remote & Couch Launcher",
    status: "Planned",
    statusClass: "status-planned",
    summary: "Browser-based touchscreen macro pad and controller-friendly living-room launcher for quick media and PC shortcuts.",
    tags: ["Python", "WebSockets", "Touch UI"]
  },
  {
    id: "custom-phone-theme",
    title: "SmokeyJay247 Phone Theme & Icon Set",
    status: "Planned",
    statusClass: "status-planned",
    summary: "Cohesive obsidian, Matrix green, and electric cyan minimalist icon pack and launcher layout matching the SmokeyJay247 brand kit.",
    tags: ["UI Design", "Brand Kit", "Icons"]
  }
];

function renderProjectCard(project) {
  const featuredClass = project.featured ? " featured-game" : "";
  const playBtn = project.playUrl
    ? `<a class="card-link play-now" href="${project.playUrl}">${project.playLabel || "Launch"}</a>`
    : "";
  const repoBtn = project.repoUrl
    ? `<a class="card-link" href="${project.repoUrl}" target="_blank" rel="noopener noreferrer">${project.repoLabel || "Source"}</a>`
    : "";

  return `
    <article class="card${featuredClass}" data-category="${project.category || "all"}">
      <div>
        <div class="card-top">
          <span class="status-pill ${project.statusClass || "status-active"}">${project.status}</span>
          <span class="tag">${(project.category || "build").toUpperCase()}</span>
        </div>
        <h3>${project.title}</h3>
        <p>${project.summary}</p>
      </div>
      <div>
        <div class="tag-list">
          ${project.tags.map(t => `<span class="tag">${t}</span>`).join("")}
        </div>
        ${(playBtn || repoBtn) ? `<div class="card-actions">${playBtn}${repoBtn}</div>` : ""}
      </div>
    </article>
  `;
}

function renderUpcomingCard(item) {
  return `
    <article class="card">
      <div>
        <div class="card-top">
          <span class="status-pill ${item.statusClass}">${item.status}</span>
          <span class="tag">ROADMAP</span>
        </div>
        <h3>${item.title}</h3>
        <p>${item.summary}</p>
      </div>
      <div class="tag-list">
        ${item.tags.map(t => `<span class="tag">${t}</span>`).join("")}
      </div>
    </article>
  `;
}
