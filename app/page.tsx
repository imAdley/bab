"use client";

import { useEffect, useRef, useState } from "react";

import {
  ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, Award, Blocks, Bot, Briefcase, BarChart3, ChevronRight, Coins, Crosshair, Gamepad2, Gauge, Gift, Globe, Headphones, Heart, Languages, Megaphone, Menu, MessageSquare, Music2, Palette, Paintbrush, Pickaxe, Server, Share2, Shield, ShoppingBag, Sparkles, ThumbsUp, Trophy, UserPlus, UserRound, Users, Wrench, X, Zap
} from "lucide-react";

const moduleAccents: Record<string, string> = {"MODERATION": "#9b7bff", "GIVEAWAYS": "#ffb84d", "GAMES TRACKER": "#f29a38", "INVITES TRACKER": "#55a9ff", "COMMISSIONS": "#b27bff", "ROBLOX": "#f15b65", "HYTALE": "#56c4d8", "MINECRAFT": "#75c94b", "TEBEX": "#648cff", "PTERODACTYL": "#e86d55", "XENFORO": "#6487d8", "LEVELS": "#c47b57", "FORTNITE INTEGRATION": "#687cff", "ACHIEVEMENTS": "#ffc04a", "AI": "#9b7bff", "SUPPORT": "#55b7ff", "ECONOMY": "#e9a33e", "TRANSLATION": "#5b8dff", "FINANCE": "#55a987", "GRAPHICS": "#b17cff", "LEADERBOARDS": "#e4a23b", "MARKETING": "#e47b59", "MINI GAMES": "#9475ff", "MUSIC": "#a17bff", "PROFILES": "#7185ff", "REACTIONS": "#f16e9b", "RECRUITMENT": "#688c79", "SOCIALS": "#638bff", "UTILITIES": "#58a9ff", "UPVOTE": "#65c86b"};

const modules = [
  { id: "01", name: "MODERATION", image: "Moderation.png", type: "COMMUNITY SAFETY", copy: "Keep conversations healthy with configurable safeguards and clear moderation workflows.", detail: "Auto moderation · warnings · logs · custom filters", icon: Shield, tone: "acid", stat: "ALWAYS ON" },
  { id: "02", name: "GIVEAWAYS", image: "Giveaways.png", type: "COMMUNITY REWARDS", copy: "Run community giveaways and make special moments easy to organise.", detail: "Prize entries · eligibility · winners · scheduling", icon: Gift, tone: "violet", stat: "SHARE THE LOVE" },
  { id: "03", name: "GAME TRACKER", image: "Games Tracker.png", type: "LIVE GAME DATA", copy: "Bring game activity and updates into the places your community already gathers.", detail: "Game stats · updates · activity tracking", icon: Gamepad2, tone: "orange", stat: "GAME ON" },
  { id: "04", name: "INVITES", image: "Invites.png", type: "COMMUNITY GROWTH", copy: "Understand how your community grows and recognise the people bringing others in.", detail: "Invite links · referrals · join tracking", icon: UserPlus, tone: "blue", stat: "GROW TOGETHER" },
  { id: "05", name: "COMMISSIONS", image: "Commissions.png", type: "CREATOR WORKFLOW", copy: "Keep commission requests, progress and client conversations organised.", detail: "Requests · status updates · client workflow", icon: Briefcase, tone: "pink", stat: "WORK IN PROGRESS" },
  { id: "06", name: "ROBLOX", image: "Roblox.png", type: "GAME INTEGRATION", copy: "Connect your community to Roblox experiences, groups and game activity.", detail: "Roblox integration · group links · game data", icon: Blocks, tone: "violet", stat: "CONNECTED" },
  { id: "07", name: "HYTALE", image: "Hytale.png", type: "GAME INTEGRATION", copy: "Bring Hytale community information and activity closer to your server.", detail: "Hytale integration · community updates · links", icon: Pickaxe, tone: "green", stat: "CONNECTED" },
  { id: "08", name: "MINECRAFT", image: "Minecraft.png", type: "GAME INTEGRATION", copy: "Give players a home for server information, status and community activity.", detail: "Server status · player info · game updates", icon: Blocks, tone: "green", stat: "CRAFT YOUR WORLD" },
  { id: "09", name: "TEBEX", image: "Tebex.png", type: "STORE INTEGRATION", copy: "Connect store activity with your community experience and workflows.", detail: "Store events · purchase updates · notifications", icon: ShoppingBag, tone: "orange", stat: "STORE CONNECTED" },
  { id: "10", name: "PTERODACTYL", image: "Pterodactyl.png", type: "SERVER MANAGEMENT", copy: "Bring game-server management signals and useful status information together.", detail: "Server status · power actions · monitoring", icon: Server, tone: "blue", stat: "SERVER ONLINE" },
  { id: "11", name: "XENFORO", image: "Xenforo.png", type: "FORUM INTEGRATION", copy: "Connect your forum community with your Discord space.", detail: "Forum activity · member links · notifications", icon: Globe, tone: "violet", stat: "BRIDGE COMMUNITIES" },
  { id: "12", name: "LEVELS", image: "Levels.png", type: "PARTICIPATION ENGINE", copy: "Reward the people who make your community worth returning to.", detail: "XP rules · ranks · rewards · leaderboards", icon: Gauge, tone: "acid", stat: "MEMBER XP" },
  { id: "13", name: "FORTNITE", image: "Fortnite.png", type: "GAME INTEGRATION", copy: "Bring Fortnite-related player and community information into your server.", detail: "Player lookups · stats · game updates", icon: Crosshair, tone: "orange", stat: "DROP IN" },
  { id: "14", name: "ACHIEVEMENTS", image: "Achievements.png", type: "MILESTONE SYSTEM", copy: "Celebrate milestones and give members goals worth reaching.", detail: "Milestones · badges · unlocks · rewards", icon: Award, tone: "pink", stat: "EARN YOURS" },
  { id: "15", name: "AI", image: "AI.png", type: "INTELLIGENT TOOLS", copy: "Add helpful AI-powered experiences to your community workflows.", detail: "AI assistance · prompts · smart responses", icon: Sparkles, tone: "violet", stat: "THINK DIFFERENT" },
  { id: "16", name: "SUPPORT", image: "Support.png", type: "TEAM WORKFLOW", copy: "Turn requests into conversations your team can follow from start to finish.", detail: "Tickets · private threads · handoff · transcripts", icon: Headphones, tone: "blue", stat: "IN GOOD HANDS" },
  { id: "17", name: "ECONOMY", image: "Economy.png", type: "VIRTUAL ECONOMY", copy: "Create a playful community economy with balances and member activity.", detail: "Balances · currency · rewards · transactions", icon: Coins, tone: "orange", stat: "MAKE IT COUNT" },
  { id: "18", name: "TRANSLATION", image: "Translator.png", type: "GLOBAL COMMUNITY", copy: "Help members understand one another across language barriers.", detail: "Message translation · language options · accessibility", icon: Languages, tone: "green", stat: "SPEAK EVERY LANGUAGE" },
  { id: "19", name: "FINANCE", image: "Finance.png", type: "FINANCE TOOLS", copy: "Keep financial information and money-related workflows organised.", detail: "Records · summaries · finance utilities", icon: BarChart3, tone: "blue", stat: "CLEAR OVERVIEW" },
  { id: "20", name: "GRAPHICS", image: "Graphics.png", type: "CREATIVE TOOLS", copy: "Bring visual creativity into your server with useful graphic workflows.", detail: "Creative utilities · image tools · visual content", icon: Palette, tone: "pink", stat: "MAKE IT VISUAL" },
  { id: "21", name: "LEADERBOARDS", image: "Leaderboards.png", type: "COMMUNITY RANKINGS", copy: "Showcase participation and celebrate the people making an impact.", detail: "Rankings · activity scores · leaderboards", icon: Trophy, tone: "acid", stat: "TOP OF THE BOARD" },
  { id: "22", name: "MARKETING", image: "Marketing.png", type: "COMMUNITY PROMOTION", copy: "Coordinate announcements and help important updates reach your audience.", detail: "Campaigns · announcements · scheduling", icon: Megaphone, tone: "orange", stat: "GET THE WORD OUT" },
  { id: "23", name: "MINI GAMES", image: "Mini Games.png", type: "QUICK PLAY", copy: "Give members quick ways to play, compete and interact together.", detail: "Quick games · challenges · casual play", icon: Gamepad2, tone: "violet", stat: "PLAY A ROUND" },
  { id: "24", name: "MUSIC", image: "Music.png", type: "AUDIO LAYER", copy: "Bring a soundtrack into the room with simple playback and queue controls.", detail: "Queues · playback · filters · controls", icon: Music2, tone: "blue", stat: "IN THE FLOW" },
  { id: "25", name: "PROFILES", image: "Profiles.png", type: "MEMBER IDENTITY", copy: "Give members a place to express who they are in your community.", detail: "Member profiles · preferences · identity", icon: UserRound, tone: "pink", stat: "YOUR SPACE" },
  { id: "26", name: "REACTIONS", image: "Reactions.png", type: "COMMUNITY INTERACTION", copy: "Make it easy for members to respond, vote and take part.", detail: "Reaction roles · interactive responses · polls", icon: Heart, tone: "red", stat: "MAKE SOME NOISE" },
  { id: "27", name: "RECRUITMENT", image: "Recruitment.png", type: "TEAM BUILDING", copy: "Organise applications and help your community find the right people.", detail: "Applications · forms · review workflow", icon: Users, tone: "green", stat: "FIND YOUR PEOPLE" },
  { id: "28", name: "SOCIALS", image: "Socials.png", type: "SOCIAL CONNECTIONS", copy: "Bring your community's wider online presence into one place.", detail: "Social links · feed updates · notifications", icon: Share2, tone: "violet", stat: "STAY CONNECTED" },
  { id: "29", name: "UTILITIES", image: "Utilities.png", type: "EVERYDAY TOOLS", copy: "A collection of practical tools that make running a server simpler.", detail: "Useful commands · helpers · server utilities", icon: Wrench, tone: "blue", stat: "HANDY BY DESIGN" },
  { id: "30", name: "UPVOTE", image: "upvote.png", type: "DISCOVERY & SUPPORT", copy: "Make it easier for your community to support and discover your server.", detail: "Upvote reminders · vote tracking · rewards", icon: ThumbsUp, tone: "acid", stat: "SHOW YOUR SUPPORT" },
];

function Cursor() {
  const pulse = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const move = (e: MouseEvent) => {
      if (pulse.current) {
        pulse.current.style.transform = `translate3d(${e.clientX}px,${e.clientY}px,0)`;
        pulse.current.classList.add("cursor-visible");
      }
    };
    const hover = (e: Event) => {
      const target = e.target as HTMLElement;
      document.body.classList.toggle("cursor-hover", !!target.closest("a,button,[data-cursor]"));
    };
    addEventListener("mousemove", move);
    addEventListener("mouseover", hover);
    return () => {
      removeEventListener("mousemove", move);
      removeEventListener("mouseover", hover);
    };
  }, []);
  return <div className="cursor-pulse" ref={pulse} aria-hidden="true"><span/><i/><b/></div>;
}

function ShatterField() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = canvas.current, ctx = el?.getContext("2d");
    if (!el || !ctx) return;
    const accentColor = () => getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || "#9b7bff";
    const fragments = Array.from({ length: 110 }, (_, i) => ({
      x: Math.random(), y: Math.random(), size: 12 + Math.random() * 70,
      angle: Math.random() * Math.PI * 2, drift: (Math.random() - .5) * 2.6,
      delay: Math.random() * .45, tint: i % 4
    }));
    let frame = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      el.width = innerWidth * dpr; el.height = innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const draw = () => {
      const section = el.parentElement;
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, (innerHeight - rect.top) / (rect.height * .72)));
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      fragments.forEach((f) => {
        const t = Math.max(0, Math.min(1, (progress - f.delay) / (1 - f.delay)));
        if (t <= 0 || t >= 1) return;
        const px = f.x * innerWidth, py = f.y * innerHeight;
        const dx = (px - innerWidth * .5) * t * .72 + Math.cos(f.angle) * f.size * t;
        const dy = (py - innerHeight * .5) * t * .72 + Math.sin(f.angle) * f.size * t + t * t * 120;
        ctx.save(); ctx.translate(px + dx, py + dy); ctx.rotate(f.angle + f.drift * t);
        ctx.globalAlpha = (1 - t) * .8;
        ctx.fillStyle = f.tint === 0 ? accentColor() : ["", "rgba(255,255,255,.82)", "rgba(150,145,165,.65)", "rgba(190,175,220,.72)"][f.tint];
        ctx.beginPath(); ctx.moveTo(-f.size * .55, -f.size * .3);
        ctx.lineTo(f.size * .6, -f.size * .12); ctx.lineTo(-f.size * .05, f.size * .7);
        ctx.closePath(); ctx.fill(); ctx.strokeStyle = "rgba(255,255,255,.24)"; ctx.lineWidth = .7; ctx.stroke();
        ctx.restore();
      });
      frame = requestAnimationFrame(draw);
    };
    resize(); addEventListener("resize", resize); frame = requestAnimationFrame(draw);
    return () => { removeEventListener("resize", resize); cancelAnimationFrame(frame); };
  }, []);
  return <canvas ref={canvas} className="shatter-canvas" aria-hidden="true"/>;
}


function ThemeCustomizer() {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<"dark" | "light">("dark");
  const [accent, setAccent] = useState("purple");
  const accents = [
    ["purple", "#9b7bff"], ["blue", "#59a9ff"], ["cyan", "#55dce0"],
    ["green", "#8edb78"], ["lime", "#c9ed69"], ["orange", "#ff9b5e"],
    ["pink", "#f18ac5"], ["red", "#f07878"],
  ] as const;

  useEffect(() => {
    const savedMode = localStorage.getItem("bab-theme-mode");
    const savedAccent = localStorage.getItem("bab-theme-accent");
    if (savedMode === "light" || savedMode === "dark") setMode(savedMode);
    if (accents.some(([name]) => name === savedAccent)) setAccent(savedAccent!);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = mode;
    document.documentElement.dataset.accent = accent;
    localStorage.setItem("bab-theme-mode", mode);
    localStorage.setItem("bab-theme-accent", accent);
  }, [mode, accent]);

  return <div className="theme-customizer">
    {open && <div className="theme-panel">
      <div className="theme-panel-head">
        <div><b>APPEARANCE</b><small>MAKE IT YOURS</small></div>
        <button onClick={() => setOpen(false)} aria-label="Close customizer"><X size={16}/></button>
      </div>
      <div className="theme-option-label">DISPLAY MODE</div>
      <div className="mode-switch">
        <button className={mode === "dark" ? "chosen" : ""} onClick={() => setMode("dark")}>◐ DARK</button>
        <button className={mode === "light" ? "chosen" : ""} onClick={() => setMode("light")}>☼ LIGHT</button>
      </div>
      <div className="theme-option-label">ACCENT COLOUR</div>
      <div className="accent-grid">
        {accents.map(([name, color]) => <button key={name} title={name} aria-label={`Use ${name} accent`}
          className={accent === name ? "accent-swatch active" : "accent-swatch"}
          style={{ "--swatch": color } as React.CSSProperties}
          onClick={() => setAccent(name)}><span/></button>)}
      </div>
      <small className="theme-note">Your appearance preference is saved on this device.</small>
    </div>}
    <button className="theme-trigger" onClick={() => setOpen(!open)} aria-label="Open appearance customizer" aria-expanded={open}>
      <Paintbrush size={20}/>
    </button>
  </div>;
}


const featureTabs = [
  { id: "modules", label: "MODULE SELECTOR", eyebrow: "01 / MODULES", title: "Only the tools you need.", copy: "Switch capabilities on or off, see what each module includes and shape your bot around your server.", rows: [["Finance", "Manage your finances", true], ["Invites", "Track invites and rewards", true], ["Support", "Create and manage tickets", true], ["Giveaways", "Create community giveaways", false], ["Moderation", "Keep your server safe", false]] },
  { id: "console", label: "LIVE CONSOLE", eyebrow: "02 / CONSOLE", title: "See what is happening.", copy: "Monitor activity and use the power controls to start, restart, stop or invite your bot.", rows: [["3:55:09 PM", "INFO  modules/utilities/reminder registered", true], ["3:55:09 PM", "INFO  modules/utilities/serverinfo registered", true], ["3:55:10 PM", "INFO  Commands registered successfully", true], ["3:55:10 PM", "INFO  config-api listening", true]] },
  { id: "team", label: "TEAM ACCESS", eyebrow: "03 / TEAM", title: "Share the work, not the keys.", copy: "Choose a server and role to preview the access your team receives.", rows: [["Modules", "Turn modules on and off", true], ["Configure", "Per-server settings and saved replies", true], ["Console", "Live logs and console view", false], ["Appearance", "Status, branding and profile look", true]] },
  { id: "functions", label: "FUNCTIONS", eyebrow: "04 / FUNCTIONS", title: "Automate the everyday.", copy: "Create rules around the events that matter, then connect triggers to useful actions.", rows: [["Welcome joiners", "Trigger: Member joins", true], ["Role updates", "Trigger: Member role changes", true], ["Ticket follow-up", "Trigger: Ticket closes", false]] },
  { id: "appearance", label: "APPEARANCE", eyebrow: "05 / APPEARANCE", title: "Make it feel like your bot.", copy: "Customise the bot profile, upload its picture and banner, and manage rotating activity statuses.", rows: [["Bot name", "Bot Name", true], ["Avatar", "Upload PNG, JPEG, GIF or WebP", true]] },
  { id: "messages", label: "MESSAGE EDITOR", eyebrow: "06 / MESSAGES", title: "Make every message sound right.", copy: "Choose how each message is delivered, then import or export your message collection.", rows: [["Footer", "Shared message footer", true], ["Packages & invoices", "5 templates", true], ["Auctions", "3 templates", true]] },
];

function FeatureShowcase() {
  const [tab, setTab] = useState("modules");
  const [botPower, setBotPower] = useState("ONLINE");
  const [server, setServer] = useState("Main Community");
  const [role, setRole] = useState("Administrator");
  const [profileName, setProfileName] = useState("Build a Bot");
  const [profileDescription, setProfileDescription] = useState("Your community, powered your way.");
  const [activityEnabled, setActivityEnabled] = useState(true);
  const [activityIndex, setActivityIndex] = useState(0);
  const [avatarName, setAvatarName] = useState("No image selected");
  const [bannerName, setBannerName] = useState("No image selected");
  const [messageMode, setMessageMode] = useState<Record<string, string>>({Welcome:"Embed", Goodbye:"Embed", Announcement:"Components", Ticket:"External"});
  const activities = ["Watching over the community", "Playing community games", "Listening to members"];
  const selected = featureTabs.find(item => item.id === tab) ?? featureTabs[0];
  return <section className="feature-showcase section-pad" id="features">
    <div className="feature-heading"><h2 className="reveal">A BETTER WAY<br/><i>TO BUILD.</i></h2><p className="reveal">The tools behind your bot, brought together in one considered space. Explore the parts of the control room.</p></div>
    <div className="feature-tabs" role="tablist" aria-label="Control room features">
      {featureTabs.map(item => <button key={item.id} role="tab" aria-selected={tab === item.id} className={tab === item.id ? "feature-tab selected" : "feature-tab"} onClick={() => setTab(item.id)}>{item.label}</button>)}
    </div>
    <div className="feature-layout" key={selected.id}>
      <div className="feature-copy">
        <span>{selected.eyebrow}</span><h3>{selected.title}</h3><p>{selected.copy}</p>
        <div className="feature-pagination">{featureTabs.map((item, i) => <button key={item.id} aria-label={`Show ${item.label}`} className={tab === item.id ? "active" : ""} onClick={() => setTab(item.id)}>{String(i + 1).padStart(2, "0")}</button>)}</div>
      </div>
      <div className={`feature-preview preview-${selected.id}`}>
        <div className="preview-top"><span><i/><i/><i/></span><b>BUILD A BOT / {selected.label}</b><small>LIVE PREVIEW</small></div>
        <div className="preview-body">
          <aside className="preview-sidebar"><b><Bot size={16}/> WORKSPACE</b><span>Overview</span><span className={tab === "modules" ? "on" : ""}>Modules</span><span className={tab === "console" ? "on" : ""}>Console</span><span className={tab === "team" ? "on" : ""}>Team</span><span className={tab === "appearance" ? "on" : ""}>Appearance</span></aside>
          <div className="preview-main"><div className="preview-kicker">{selected.eyebrow}</div><h4>{selected.label === "MODULE SELECTOR" ? "Your modules" : selected.label === "LIVE CONSOLE" ? "Recent activity" : selected.label === "TEAM ACCESS" ? "Team access" : selected.label === "FUNCTIONS" ? "Rules" : selected.label === "APPEARANCE" ? "Bot profile" : "Message templates"}</h4>
            {tab === "console" && <div className="console-controls">
              <div className="console-status-line"><span className={botPower === "ONLINE" ? "status-dot online" : "status-dot"}/><b>BOT {botPower}</b><small>Demo controls</small></div>
              <div className="power-actions"><button onClick={() => setBotPower("ONLINE")}>START</button><button onClick={() => setBotPower("RESTARTING")}>RESTART</button><button onClick={() => setBotPower("OFFLINE")}>STOP</button><a href="https://discord.com/oauth2/authorize" target="_blank" rel="noreferrer">INVITE BOT <ArrowUpRight size={12}/></a></div>
            </div>}
            {tab === "team" && <div className="team-selectors"><label>SERVER SELECTION<select value={server} onChange={e => setServer(e.target.value)}><option>Main Community</option><option>Gaming Community</option><option>Creator Hub</option></select></label><label>ROLE SELECTION<select value={role} onChange={e => setRole(e.target.value)}><option>Administrator</option><option>Moderator</option><option>Support Team</option><option>Community Manager</option></select></label></div>}
            {tab === "appearance" && <div className="appearance-editor">
              <div className="profile-upload-row"><label>PROFILE PICTURE<input type="file" accept="image/*" onChange={e => setAvatarName(e.target.files?.[0]?.name || "No image selected")}/><small>{avatarName}</small></label><label>PROFILE BANNER<input type="file" accept="image/*" onChange={e => setBannerName(e.target.files?.[0]?.name || "No image selected")}/><small>{bannerName}</small></label></div>
              <label>PROFILE NAME<input value={profileName} onChange={e => setProfileName(e.target.value)} /></label>
              <label>PROFILE DESCRIPTION<textarea value={profileDescription} onChange={e => setProfileDescription(e.target.value)} rows={2}/></label>
              <div className="activity-editor"><div><b>AUTOMATED ACTIVITY</b><small>{activityEnabled ? activities[activityIndex] : "Activity status is disabled"}</small></div><label className="activity-toggle"><input type="checkbox" checked={activityEnabled} onChange={e => setActivityEnabled(e.target.checked)}/> ON</label><button disabled={!activityEnabled} onClick={() => setActivityIndex((activityIndex + 1) % activities.length)}>ROTATE STATUS ↻</button></div>
            </div>}
            {tab === "messages" && <div className="message-editor-options">
              {["Welcome", "Goodbye", "Announcement", "Ticket"].map(name => <div className="message-option" key={name}><b>{name} message</b><div>{["Embed", "Components", "External"].map(mode => <button key={mode} className={messageMode[name] === mode ? "chosen" : ""} onClick={() => setMessageMode(prev => ({...prev, [name]:mode}))}>{mode}</button>)}</div></div>)}
              <div className="message-transfer"><button onClick={() => alert("Import Messages preview")}>IMPORT MESSAGES</button><button onClick={() => alert("Export Messages preview")}>EXPORT MESSAGES</button></div>
            </div>}
            {tab === "functions" && <div className="preview-rule"><b>New rule</b><span>Rule name　 Welcome joiners</span><span>Trigger　 Member joins</span><span>Actions　 + Add action</span></div>}
            {tab === "modules" && <div className="preview-rows">{selected.rows.map((row, i) => <div className="preview-row" key={`${String(row[0])}-${i}`}><div><b>{row[0]}</b><small>{row[1]}</small></div><i className={row[2] ? "toggle on" : "toggle"}/></div>)}</div>}
            <div className="preview-foot"><span>● CONNECTED</span><span>CHANGES SAVED AUTOMATICALLY</span></div>
          </div>
        </div>
      </div>
    </div>
  </section>;
}

function PublishingSection() {
  return <section className="publishing-section section-pad" id="publishing">
    <div className="publisher-intro">
      <div className="publisher-copy">
        <span className="publisher-tag"><Sparkles size={14}/> THE BUILD A BOT CREATOR PROGRAM</span>
        <h2 className="reveal">YOUR IDEAS.<br/><i>THEIR NEXT TOOL.</i></h2>
        <p className="publisher-lead">Build something useful. Put it in the hands of communities everywhere.</p>
        <p className="publisher-description">Create your own modules, shape how they work, and share them with server owners through the Build a Bot marketplace.</p>
        <a className="publisher-link" href="https://buildbots.net/dashboard">BECOME A PUBLISHER <ArrowUpRight size={16}/></a>
      </div>
      <div className="publisher-visual reveal" aria-label="Publisher workflow preview">
        <div className="publisher-visual-glow"/>
        <div className="publisher-window">
          <div className="publisher-window-top"><span/><span/><span/><small>MODULE STUDIO</small></div>
          <div className="publisher-window-content">
            <div className="publisher-icon"><Blocks size={28}/></div>
            <span className="publisher-status">READY TO PUBLISH</span>
            <h3>Make it yours.</h3>
            <p>One idea can become an essential part of someone's community.</p>
            <div className="publisher-window-bottom"><span>YOUR MODULE</span><ArrowUpRight size={17}/></div>
          </div>
        </div>
        <div className="publisher-orbit publisher-orbit-one"/>
        <div className="publisher-orbit publisher-orbit-two"/>
      </div>
    </div>
    <div className="publisher-steps">
      <div><span>01</span><b>CREATE</b><small>Turn your idea into a useful module.</small></div>
      <div><span>02</span><b>PUBLISH</b><small>Make it available in the marketplace.</small></div>
      <div><span>03</span><b>GROW</b><small>Reach more communities with your work.</small></div>
    </div>
  </section>;
}

function PricingSection() {
  const [billing, setBilling] = useState<"monthly" | "annual">("monthly");
  const plans = [
    { name: "PREMIUM", monthly: 4.99, official: "3", bots: "1", modules: "5", support: "Priority Support", full: false },
    { name: "SUPREME", monthly: 9.99, official: "5", bots: "2", modules: "10", support: "Priority Support", full: true, featured: true },
    { name: "ENTERPRISE", monthly: 19.99, official: "10", bots: "3", modules: "20", support: "Enterprise Support", full: true },
  ];
  const annualPrice = (price: number) => (price * 12 * 0.8).toFixed(2);
  const addons = [
    ["UNLIMITED MODULES", "$4.99", "ONE TIME"],
    ["3 SERVER INVITES", "$4.99", "ONE TIME"],
    ["10 DISCORD BOTS", "$4.99", "ONE TIME"],
  ];
  return <section className="pricing-section section-pad" id="pricing">
    <div className="pricing-heading reveal">
      <div><span className="pricing-kicker">CHOOSE YOUR BUILD</span><h2>THE RIGHT PLAN.<br/><i>YOUR KIND OF SCALE.</i></h2></div>
      
    </div>
    <div className="billing-switch-wrap">
      <span className={billing === "monthly" ? "billing-label active" : "billing-label"}>MONTHLY</span>
      <button className={"billing-switch " + (billing === "annual" ? "annual" : "")} type="button" role="switch" aria-checked={billing === "annual"} aria-label="Switch between monthly and annual billing" onClick={() => setBilling(billing === "monthly" ? "annual" : "monthly")}><span/></button>
      <span className={billing === "annual" ? "billing-label active" : "billing-label"}>ANNUAL</span>
      <em>SAVE 20%</em>
    </div>
    <div className="pricing-grid">
      {plans.map(plan => <article className={"price-card reveal " + (plan.featured ? "featured" : "")} key={plan.name}>
        {plan.featured && <span className="price-popular">MOST POPULAR</span>}
        <span className="price-plan">{plan.name} PLAN</span>
        <div className="price-amount"><strong>${billing === "monthly" ? plan.monthly.toFixed(2) : annualPrice(plan.monthly)}</strong><span>/{billing === "monthly" ? "month" : "year"}</span></div>
        {billing === "annual" && <small className="price-billed">Billed annually · 20% saving</small>}
        <div className="price-divider"/>
        <ul>
          <li>Includes {plan.official} Official Modules</li>
          <li>{plan.support}</li>
          <li>Fully Hosted</li>
          <li>Branding Removal</li>
          <li>Host up to {plan.bots} Discord Bot{plan.bots === "1" ? "" : "s"}</li>
          <li>Install up to {plan.modules} Modules</li>
          <li>Invites to 1 Discord Server</li>
          {plan.full && <li>Full Bot Access</li>}
        </ul>
        <a className="price-cta" href="#start">CHOOSE {plan.name} <ArrowUpRight size={15}/></a>
      </article>)}
    </div>
    <div className="addons-block">
      <div className="addons-heading"><div><span className="pricing-kicker">EXTRA FLEXIBILITY</span><h3>SUBSCRIPTION ADD-ONS</h3></div><p>One-time purchases to expand your setup whenever you need.</p></div>
      <div className="addons-grid">{addons.map(([name, price, timing]) => <div className="addon-card" key={name}><div><b>{name}</b><small>{timing}</small></div><strong>{price}</strong></div>)}</div>
    </div>
  </section>;
}

export default function HomePage() {
  const [active, setActive] = useState(0);
  const [hoveredModule, setHoveredModule] = useState<number | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const galleryRef = useRef<HTMLDivElement>(null);
  const galleryReady = useRef(false);
  const wrapping = useRef(false);
  const dragState = useRef<{ pointerId: number; startX: number; startScroll: number; moved: boolean } | null>(null);

  useEffect(() => {
    const gallery = galleryRef.current;
    if (!gallery) return;
    const frame = requestAnimationFrame(() => {
      const segment = gallery.scrollWidth / 3;
      const firstCard = gallery.querySelector<HTMLElement>(".gallery-card");
      gallery.scrollLeft = segment - (gallery.clientWidth - (firstCard?.offsetWidth ?? 0)) / 2;
      galleryReady.current = true;
      updateCenteredModule();
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  // Smooth, time-based autoplay. It keeps moving while a card is hovered;
  // hover only controls which card receives the enlarged treatment.
  useEffect(() => {
    const gallery = galleryRef.current;
    if (!gallery || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    let previous = 0;
    const tick = (time: number) => {
      if (!previous) previous = time;
      const elapsed = Math.min(time - previous, 40);
      previous = time;
      if (galleryReady.current && !document.hidden && !dragState.current && !gallery.classList.contains("is-dragging")) {
        gallery.scrollLeft += elapsed * ((gallery.scrollWidth / 3) / 10000);
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  const updateCenteredModule = () => {
    const gallery = galleryRef.current;
    if (!gallery) return;
    const center = gallery.getBoundingClientRect().left + gallery.clientWidth / 2;
    const cards = Array.from(gallery.querySelectorAll<HTMLElement>(".gallery-card"));
    let nearest = 0;
    let nearestDistance = Infinity;
    cards.forEach(card => {
      const rect = card.getBoundingClientRect();
      const distance = Math.abs(rect.left + rect.width / 2 - center);
      if (distance < nearestDistance) {
        nearestDistance = distance;
        nearest = Number(card.dataset.moduleIndex ?? 0);
      }
    });
    setActive(nearest);
  };

  const handleGalleryPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    const gallery = galleryRef.current;
    if (!gallery) return;
    dragState.current = { pointerId: event.pointerId, startX: event.clientX, startScroll: gallery.scrollLeft, moved: false };
    gallery.classList.add("is-dragging");
    gallery.setPointerCapture(event.pointerId);
  };
  const handleGalleryPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragState.current;
    const gallery = galleryRef.current;
    if (!drag || !gallery || drag.pointerId !== event.pointerId) return;
    const delta = event.clientX - drag.startX;
    if (Math.abs(delta) > 4) drag.moved = true;
    if (drag.moved) gallery.scrollLeft = drag.startScroll - delta;
  };
  const handleGalleryPointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    const gallery = galleryRef.current;
    if (dragState.current?.pointerId === event.pointerId) dragState.current = null;
    gallery?.classList.remove("is-dragging");
  };
  const handleGalleryScroll = () => {
    const gallery = galleryRef.current;
    if (!gallery || !galleryReady.current || wrapping.current) return;
    const segment = gallery.scrollWidth / 3;
    const left = gallery.scrollLeft;
    if (left < segment * 0.5) {
      wrapping.current = true;
      gallery.scrollLeft = left + segment;
      requestAnimationFrame(() => { wrapping.current = false; });
    } else if (left > segment * 1.5) {
      wrapping.current = true;
      gallery.scrollLeft = left - segment;
      requestAnimationFrame(() => { wrapping.current = false; });
    }
    updateCenteredModule();
  };
  const scrollModules = (direction: number) => {
    galleryRef.current?.scrollBy({ left: direction * Math.max(260, galleryRef.current.clientWidth * 0.72), behavior: "smooth" });
  };
  useEffect(() => {
    const nodes = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add("in-view"); observer.unobserve(entry.target); }
    }), { threshold: .12 });
    nodes.forEach(node => observer.observe(node));
    return () => observer.disconnect();
  }, []);
  const selected = modules[hoveredModule ?? active];
  const ActiveIcon = selected.icon;

  return <main className="site-shell" id="top">
    <Cursor/>
    <header className="site-nav">
      <a href="#top" className="brand"><span className="brand-symbol"><img src="/bab-winter.gif" alt="Build a Bot logo" /></span><span>BUILD A BOT<span className="acid">.</span></span></a>
      <nav className={menuOpen ? "nav-links nav-open" : "nav-links"}>
        <a href="#platform" onClick={() => setMenuOpen(false)}>PLATFORM</a>
        <a href="#modules" onClick={() => setMenuOpen(false)}>MODULES</a>
        <a href="#features" onClick={() => setMenuOpen(false)}>FEATURES</a><a href="#publishing" onClick={() => setMenuOpen(false)}>PUBLISH</a>
      </nav>
      <div className="nav-actions"><a className="nav-signin" href="#start">SIGN IN</a><a className="nav-button" href="#start" data-cursor>BUILD YOUR BOT <ArrowUpRight size={14}/></a></div>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X/> : <Menu/>}</button>
    </header>

    <section className="hero">
      <div className="hero-grid"/>
      
      <div className="hero-main reveal">
        <p className="eyebrow"><i/> A DIFFERENT KIND OF COMMUNITY TOOLKIT</p>
        <h1>MAKE<br/><em>SPACE</em><br/>FOR <span>MORE.</span></h1>
        <div className="hero-lower"><p>Your community has its own rhythm.<br/>Build the tools around it — one piece at a time.</p><a href="#platform" className="circle-link" data-cursor><ArrowDownRight size={23}/></a></div>
      </div>
      <div className="hero-sculpture" aria-hidden="true"><div className="sculpture-glow"/><div className="sculpture-ring ring-one"/><div className="sculpture-ring ring-two"/><div className="sculpture-core"><Bot size={104} strokeWidth={.85}/></div><span className="sculpture-label label-one">SYSTEM / 001</span><span className="sculpture-label label-two">MODULAR BY NATURE</span><span className="sculpture-star">✳</span></div>
      <div className="hero-footer"><span>SCROLL TO EXPLORE</span><span className="hero-rule"/><span>01 — 04</span></div>
    </section>

    <PricingSection/>

    <section className="intro section-pad" id="platform">
      <div className="intro-layout">
        <h2 className="reveal">YOUR COMMUNITY<br/>IS <i>NOT</i> A TEMPLATE.</h2>
        <div className="intro-copy reveal"><p className="intro-lead">So why should its tools be?</p><p>Start with a clean foundation. Add only what makes sense. Shape the experience around the people who make your server what it is.</p><a className="text-arrow" href="#modules">EXPLORE THE SYSTEM <ArrowUpRight size={15}/></a></div>
      </div>
      <div className="principles"><div><span>01</span><b>MODULAR BY DESIGN</b><small>Choose only what you need</small></div><div><span>02</span><b>BUILT AROUND PEOPLE</b><small>Tools that fit your community</small></div><div><span>03</span><b>ONE CLEAR CONTROL ROOM</b><small>Everything in its place</small></div></div>
    </section>

    <section className="modules-section section-pad" id="modules">
      <div className="modules-heading"><h2 className="reveal">PICK YOUR<br/><i>BUILDING BLOCKS.</i></h2><p className="reveal">A flexible toolkit for the spaces you bring to life. Choose the parts that fit, leave the rest behind.</p></div>
      <div className="module-gallery-wrap">
        <div className="module-gallery-controls">
          <span>30 MODULES / AUTO PREVIEW · DRAG TO EXPLORE</span>
          <div>
            <button type="button" aria-label="Scroll modules left" onClick={() => scrollModules(-1)}><ArrowDownRight className="gallery-left-arrow" size={17}/></button>
            <button type="button" aria-label="Scroll modules right" onClick={() => scrollModules(1)}><ArrowDownRight size={17}/></button>
          </div>
        </div>
        <div className="module-gallery" ref={galleryRef} role="list" aria-label="Explore all 30 modules" onScroll={handleGalleryScroll} onPointerDown={handleGalleryPointerDown} onPointerMove={handleGalleryPointerMove} onPointerUp={handleGalleryPointerUp} onPointerCancel={handleGalleryPointerUp}>
          {Array.from({ length: 3 }, (_, copy) => modules.map((m, i) => (
            <button
              role="listitem"
              key={`${copy}-${m.id}`}
              className={(hoveredModule ?? active) === i ? `gallery-card active tone-${m.tone}` : `gallery-card tone-${m.tone}`}
              style={{ "--module-accent": moduleAccents[m.name] } as React.CSSProperties}
              data-module-index={i}
              onMouseEnter={() => setHoveredModule(i)}
              onMouseLeave={() => setHoveredModule(null)}
              onFocus={() => setHoveredModule(i)}
              onBlur={() => setHoveredModule(null)}
              onClick={() => setActive(i)}
              data-cursor
            >
              <div className="gallery-art">
                <div className="gallery-orbit"/>
                <div className="gallery-emblem">
                  <img src={`/module-icons/Icons/${encodeURIComponent(m.image).replace(/%2F/g, "/")}`} alt={`${m.name} module icon`} loading="lazy" />
                </div>
                <span className="gallery-index">{m.id} / 30</span>
              </div>
              <div className="gallery-info">
                <small>{m.type}</small><b>{m.name}</b><span className="module-card-price">{["AI", "TRANSLATION", "SOCIALS"].includes(m.name) ? "$4.99" : "FREE"}</span>
                <i>{(hoveredModule ?? active) === i ? "ACTIVE MODULE" : "EXPLORE MODULE"} <ArrowUpRight size={13}/></i>
              </div>
            </button>
          )))}
        </div>
      </div>
      <div className="gallery-description" key={selected.id}><p>{selected.copy}</p><b>{selected.stat}</b></div>
      
    </section>

    <section className="studio-section section-pad" id="studio">
      <div className="studio-glow"/>
      <div className="studio-heading"><h2 className="reveal">THE WHOLE<br/><i>PICTURE.</i></h2><p className="reveal">Bring every moving part into focus. Configure your setup, keep an eye on what matters and make changes without getting buried in complexity.</p></div>
      <div className="control-window reveal">
        <div className="window-bar"><span><i/><i/><i/></span><b>BA / CONTROL SURFACE</b><small>● SYSTEM PREVIEW</small></div>
        <div className="window-content"><aside><b><Bot size={18}/> WORKSPACE</b><small>OVERVIEW</small><span className="current">◈ Dashboard</span><span>▧ Modules</span><span>⌘ Activity</span><span>⚙ Settings</span><div className="workspace-status"><i/> YOUR COMMUNITY<br/><small>CONNECTED</small></div></aside><div className="window-main"><small>YOUR SPACE / AT A GLANCE</small><h3>Everything in its place.</h3><p>A snapshot of your community toolkit.</p><div className="metrics"><div><small>BOT STATUS</small><b>● ONLINE</b><span>Running smoothly</span></div><div><small>ACTIVE MODULES</small><b>04 <i>/ 30</i></b><span>Configured for you</span></div><div><small>UPTIME</small><b>99.9%</b><span>Last 30 days</span></div></div><div className="activity"><b>RECENT ACTIVITY</b><p><i>09:41</i> <strong>MODULE</strong> Moderation is ready</p><p><i>09:38</i> <strong>UPDATE</strong> Workspace preferences saved</p><p><i>09:32</i> <strong>STATUS</strong> Connection established</p></div></div></div>
      </div>
    </section>

    <FeatureShowcase/>
    <PublishingSection/>

    <section className="closing section-pad" id="start"><div className="closing-layout"><h2 className="reveal">START WITH<br/><i>WHAT MATTERS.</i></h2><div className="closing-copy reveal"><Sparkles size={24}/><p>Build a space that feels like yours. Begin with the essentials and let it grow from there.</p><a href="https://buildbots.net" className="closing-button" data-cursor>ENTER BUILD A BOT <ArrowUpRight/></a></div></div><div className="closing-foot"><span>BUILD A BOT®</span><span>TOOLS FOR THE COMMUNITIES YOU CREATE.</span><span>© 2026</span></div></section>
    <ThemeCustomizer/>
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand-block">
          <a href="#top" className="brand footer-brand"><span className="brand-symbol"><img src="/bab-winter.gif" alt="Build a Bot logo" /></span><span>Build a Bot</span></a>
          <p>Tools for the communities you create.</p>
        </div>
        <div className="footer-links">
          <div><h3>Company</h3>
            <a href="https://buildbots.net/dashboard">Dashboard</a>
            <a href="https://buildbots.net/marketplace">Marketplace</a>
            <a href="https://buildbots.net/pricing">Pricing</a>
            <a href="https://discord.gg/buildbots" target="_blank" rel="noreferrer">Discord</a>
            <a href="https://buildbots.net/docs">Documentation</a>
          </div>
          <div><h3>Legal</h3>
            <a href="https://buildbots.net/legal/guidelines">Community Guidelines</a>
            <a href="https://buildbots.net/legal/terms">Terms of Service</a>
            <a href="https://buildbots.net/legal/privacy">Privacy Policy</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} Mck Ventures Ltd</span><a href="#top">Back to top ↑</a></div>
    </footer>
  </main>;
}
