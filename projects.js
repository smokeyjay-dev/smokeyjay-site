// ============================================================================
// SMOKEYJAY247 PROJECT DATA
// Edit this file anytime to add, update, or remove projects!
// ============================================================================

const CURRENT_PROJECTS = [
  {
    title: "Hacker Den Tycoon",
    status: "In Development",
    statusType: "wip", // options: "active", "wip", "planned"
    description:
      "A cyberpunk idle/tycoon mobile game where you build an underground tech operation. Features ad rewards, an in-game store, and a VIP pass system.",
    tech: ["Godot", "GDScript", "Mobile"]
  },
  {
    title: "Keith (Offline Voice Assistant)",
    status: "Active / GUI Planned",
    statusType: "wip",
    description:
      "An offline-first voice assistant that handles music playback and desktop app commands locally without cloud dependency. Desktop GUI currently in the works.",
    tech: ["Python", "Vosk", "Offline AI"]
  },
  {
    title: "TV Media Server",
    status: "Active",
    statusType: "active",
    description:
      "A lightweight local streaming server that serves personal MP4 video and MP3 audio libraries straight to smart TV web browsers over the home network.",
    tech: ["Python", "HTML5 Media", "Local Network"]
  },
  {
    title: "Matrix Digital Rain Screensaver",
    status: "Complete",
    statusType: "active",
    description:
      "A custom Windows screensaver rendering classic cascading Matrix digital rain across desktop displays.",
    tech: ["C#", "Windows", ".NET"]
  },
  {
    title: "Discord Community & Custom Bots",
    status: "Active",
    statusType: "active",
    description:
      "A gaming community hub focused on Call of Duty, powered by custom bots for member reviews, top-10 leaderboards, and monthly community match scheduling.",
    tech: ["Python", "discord.py", "Automation"]
  },
  {
    title: "Warzone Cloud Streaming Setup",
    status: "Active",
    statusType: "active",
    description:
      "A streamlined Twitch broadcast workflow running Call of Duty: Warzone via cloud gaming without heavy local GPU overhead.",
    tech: ["Twitch", "Cloud Gaming", "OBS"]
  },
  {
    title: "Faceless YouTube Automation Pipeline",
    status: "In Development",
    statusType: "wip",
    description:
      "An automated prompt-to-video pipeline that scripts, generates visuals/voiceovers, and assembles ready-to-upload videos for a faceless YouTube channel.",
    tech: ["Python", "AI APIs", "FFmpeg"]
  }
];

const UPCOMING_PROJECTS = [
  {
    title: "Phone Remote",
    status: "Queued",
    statusType: "planned",
    blurb:
      "Turns a smartphone or old tablet into a custom Wi-Fi macro pad and media remote to control PC apps, volume, and shortcuts from across the room."
  },
  {
    title: "Terminal-Based Hacking Game",
    status: "Concept",
    statusType: "planned",
    blurb:
      "A text-driven cyberpunk hacking sim played right inside a command-line interface—scan networks, crack simulated nodes, and upgrade your rig."
  },
  {
    title: "Couch Launcher",
    status: "Concept",
    statusType: "planned",
    blurb:
      "A controller-friendly, big-screen game and media launcher built for kicking back on the sofa without reaching for a mouse and keyboard."
  },
  {
    title: "Desktop News Feed Dashboard",
    status: "Concept",
    statusType: "planned",
    blurb:
      "A single-screen daily command centre pulling in coding and AI video feeds, tech and world headlines, and live local weather."
  },
  {
    title: "Custom Phone Theme & Icon Set",
    status: "Concept",
    statusType: "planned",
    blurb:
      "A cohesive dark cyberpunk launcher layout paired with a custom-designed neon icon pack for a clean, distraction-free mobile home screen."
  }
];

// ============================================================================
// RENDER FUNCTIONS (No need to edit below unless changing card layout)
// ============================================================================

function renderCurrentProjects() {
  const container = document.getElementById("current-projects-grid");
  if (!container) return;

  container.innerHTML = CURRENT_PROJECTS.map(
    (project) => `
    <article class="card">
      <div>
        <div class="card-header">
          <h3>${project.title}</h3>
          <span class="status-badge status-${project.statusType}">${project.status}</span>
        </div>
        <p>${project.description}</p>
      </div>
      <ul class="tech-list" aria-label="Built with">
        ${project.tech.map((item) => `<li>${item}</li>`).join("")}
      </ul>
    </article>
  `
  ).join("");
}

function renderUpcomingProjects() {
  const container = document.getElementById("upcoming-projects-grid");
  if (!container) return;

  container.innerHTML = UPCOMING_PROJECTS.map(
    (item) => `
    <article class="card">
      <div>
        <div class="card-header">
          <h3>${item.title}</h3>
          <span class="status-badge status-${item.statusType}">${item.status}</span>
        </div>
        <p>${item.blurb}</p>
      </div>
    </article>
  `
  ).join("");
}

document.addEventListener("DOMContentLoaded", () => {
  renderCurrentProjects();
  renderUpcomingProjects();
});
