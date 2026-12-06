"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, Bot, ChevronRight,
  Command, Gauge, Headphones, Menu, MessageSquare, Music2, Paintbrush, Shield,
  Sparkles, X, Zap, Layers3
} from "lucide-react";

const modules = [
  { id: "01", name: "MODERATION", type: "COMMUNITY SAFETY", copy: "Keep the signal clear. Set the rules once, then let the routine work happen quietly in the background.", detail: "Auto moderation · warnings · logs · custom filters", icon: Shield, tone: "acid", stat: "ALWAYS ON" },
  { id: "02", name: "LEVELS", type: "PARTICIPATION ENGINE", copy: "Give good conversations somewhere to go. Reward the people who make your community worth returning to.", detail: "XP rules · ranks · rewards · leaderboards", icon: Gauge, tone: "violet", stat: "MEMBER XP" },
  { id: "03", name: "MUSIC", type: "AUDIO LAYER", copy: "Bring a soundtrack into the room. Simple playback and queue controls, ready when your voice channels are.", detail: "Queues · playback · filters · controls", icon: Music2, tone: "orange", stat: "IN THE FLOW" },
  { id: "04", name: "SUPPORT", type: "TEAM WORKFLOW", copy: "Turn a request into a conversation your team can actually follow. Nothing important gets lost in the scroll.", detail: "Tickets · private threads · handoff · transcripts", icon: Headphones, tone: "blue", stat: "IN GOOD HANDS" },
  { id: "05", name: "ENGAGEMENT", type: "COMMUNITY MOMENTUM", copy: "Create little reasons to take part. Make your server feel active without making it feel noisy.", detail: "Polls · prompts · events · reactions", icon: MessageSquare, tone: "pink", stat: "GET INVOLVED" },
  { id: "06", name: "AUTOMATIONS", type: "CONNECTED SYSTEMS", copy: "Let the small things happen on their own. Build a smoother rhythm around the way your server works.", detail: "Triggers · scheduled actions · workflows", icon: Zap, tone: "acid", stat: "LESS REPETITION" },
];

function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let x = innerWidth / 2, y = innerHeight / 2, rx = x, ry = y, raf = 0;
    const move = (e: MouseEvent) => {
      x = e.clientX; y = e.clientY;
      if (dot.current) dot.current.style.transform = `translate3d(${x}px,${y}px,0)`;
    };
    const tick = () => {
      rx += (x - rx) * .16; ry += (y - ry) * .16;
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px,${ry}px,0)`;
      raf = requestAnimationFrame(tick);
    };
    const hover = (e: Event) => {
      const target = e.target as HTMLElement;
      document.body.classList.toggle("cursor-hover", !!target.closest("a,button,[data-cursor]"));
    };
    addEventListener("mousemove", move); addEventListener("mouseover", hover);
    raf = requestAnimationFrame(tick);
    return () => { removeEventListener("mousemove", move); removeEventListener("mouseover", hover); cancelAnimationFrame(raf); };
  }, []);
  return <><div className="cursor-dot" ref={dot}/><div className="cursor-ring" ref={ring}/></>;
}

function ShatterField() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = canvas.current, ctx = el?.getContext("2d");
    if (!el || !ctx) return;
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
        ctx.fillStyle = ["#c9f36d", "#e7eadf", "#77836a", "#9a88d8"][f.tint];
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

  const colours = [
    ["purple", "#9b7bff"],
    ["blue", "#59a9ff"],
    ["cyan", "#55dce0"],
    ["green", "#8edb78"],
    ["lime", "#c9ed69"],
    ["orange", "#ff9b5e"],
    ["pink", "#f18ac5"],
    ["red", "#f07878"],
  ];

  useEffect(() => {
    const savedMode = localStorage.getItem("bab-theme-mode");
    const savedAccent = localStorage.getItem("bab-theme-accent");
    if (savedMode === "light" || savedMode === "dark") setMode(savedMode);
    if (colours.some(([name]) => name === savedAccent)) {
      setAccent(savedAccent!);
    }
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = mode;
    document.documentElement.dataset.accent = accent;
    localStorage.setItem("bab-theme-mode", mode);
    localStorage.setItem("bab-theme-accent", accent);
  }, [mode, accent]);

  return (
    <div className="theme-customizer">
      {open && (
        <div className="theme-panel">
          <div className="theme-panel-head">
            <div><b>APPEARANCE</b><small>MAKE IT YOURS</small></div>
            <button onClick={() => setOpen(false)}><X size={16}/></button>
          </div>
          <div className="theme-option-label">DISPLAY MODE</div>
          <div className="mode-switch">
            <button className={mode === "dark" ? "chosen" : ""} onClick={() => setMode("dark")}>DARK</button>
            <button className={mode === "light" ? "chosen" : ""} onClick={() => setMode("light")}>LIGHT</button>
          </div>
          <div className="theme-option-label">ACCENT COLOUR</div>
          <div className="accent-grid">
            {colours.map(([name, color]) => (
              <button
                key={name}
                aria-label={`Use ${name}`}
                className={accent === name ? "accent-swatch active" : "accent-swatch"}
                style={{ "--swatch": color } as React.CSSProperties}
                onClick={() => setAccent(name)}
              >
                <span/>
              </button>
            ))}
          </div>
          <small className="theme-note">Saved on this device.</small>
        </div>
      )}
      <button
        className="theme-trigger"
        onClick={() => setOpen(!open)}
        aria-label="Appearance customizer"
      >
        <Paintbrush size={20}/>
      </button>
    </div>
  );
}

export default function HomePage() {
  const [active, setActive] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const nodes = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add("in-view"); observer.unobserve(entry.target); }
    }), { threshold: .12 });
    nodes.forEach(node => observer.observe(node));
    return () => observer.disconnect();
  }, []);
  const selected = modules[active];
  const ActiveIcon = selected.icon;

  return <main className="site-shell" id="top">
    <Cursor/>
    <header className="site-nav">
      <a href="#top" className="brand"><span className="brand-symbol"><Bot size={19}/></span><span>BUILD A BOT<span className="acid">.</span></span></a>
      <nav className={menuOpen ? "nav-links nav-open" : "nav-links"}>
        <a href="#platform" onClick={() => setMenuOpen(false)}>PLATFORM</a>
        <a href="#modules" onClick={() => setMenuOpen(false)}>MODULES</a>
        <a href="#studio" onClick={() => setMenuOpen(false)}>CONTROL ROOM</a>
      </nav>
      <div className="nav-actions"><a className="nav-signin" href="#start">SIGN IN</a><a className="nav-button" href="#start" data-cursor>BUILD YOUR BOT <ArrowUpRight size={14}/></a></div>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X/> : <Menu/>}</button>
    </header>

    <section className="hero">
      <div className="hero-grid"/>
      <div className="hero-meta"><span>TOOLS FOR DIGITAL COMMUNITIES</span><span>INDEPENDENT BY DESIGN / 2026</span></div>
      <div className="hero-main reveal">
        <p className="eyebrow"><i/> A DIFFERENT KIND OF COMMUNITY TOOLKIT</p>
        <h1>MAKE<br/><em>SPACE</em><br/>FOR <span>MORE.</span></h1>
        <div className="hero-lower"><p>Your community has its own rhythm.<br/>Build the tools around it — one piece at a time.</p><a href="#platform" className="circle-link" data-cursor><ArrowDownRight size={23}/></a></div>
      </div>
      <div className="hero-sculpture" aria-hidden="true"><div className="sculpture-glow"/><div className="sculpture-ring ring-one"/><div className="sculpture-ring ring-two"/><div className="sculpture-core"><Bot size={104} strokeWidth={.85}/></div><span className="sculpture-label label-one">SYSTEM / 001</span><span className="sculpture-label label-two">MODULAR BY NATURE</span><span className="sculpture-star">✳</span></div>
      <div className="hero-footer"><span>SCROLL TO EXPLORE</span><span className="hero-rule"/><span>01 — 04</span></div>
    </section>

    <section className="shatter-section">
      <div className="shatter-copy"><span className="section-index">TRANSITION / 001</span><h2>BREAK THE<br/><i>EXPECTED.</i></h2><p>Not another one-size-fits-all bot.</p></div>
      <span className="shatter-side">KEEP WHAT WORKS. LEAVE THE REST.</span>
      <ShatterField/>
    </section>

    <section className="intro section-pad" id="platform">
      <div className="section-top reveal"><span>01 / THE IDEA</span><span>LESS NOISE. MORE SIGNAL.</span></div>
      <div className="intro-layout">
        <h2 className="reveal">YOUR COMMUNITY<br/>IS <i>NOT</i> A TEMPLATE.</h2>
        <div className="intro-copy reveal"><p className="intro-lead">So why should its tools be?</p><p>Start with a clean foundation. Add only what makes sense. Shape the experience around the people who make your server what it is.</p><a className="text-arrow" href="#modules">EXPLORE THE SYSTEM <ArrowUpRight size={15}/></a></div>
      </div>
      <div className="principles"><div><span>01</span><b>MODULAR BY DESIGN</b><small>Choose only what you need</small></div><div><span>02</span><b>BUILT AROUND PEOPLE</b><small>Tools that fit your community</small></div><div><span>03</span><b>ONE CLEAR CONTROL ROOM</b><small>Everything in its place</small></div></div>
    </section>

    <section className="modules-section section-pad" id="modules">
      <div className="section-top reveal"><span>02 / THE MODULES</span><span>SELECT A LAYER TO EXPLORE</span></div>
      <div className="modules-heading"><h2 className="reveal">PICK YOUR<br/><i>BUILDING BLOCKS.</i></h2><p className="reveal">A flexible toolkit for the spaces you bring to life. Choose the parts that fit, leave the rest behind.</p></div>
      <div className="module-gallery" role="list" aria-label="Explore modules">
        {modules.map((m, i) => { const Icon = m.icon; return <button role="listitem" key={m.id} className={active === i ? `gallery-card active tone-${m.tone}` : `gallery-card tone-${m.tone}`} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} onClick={() => setActive(i)} data-cursor>
          <div className="gallery-art"><div className="gallery-orbit"/><div className="gallery-emblem"><Icon size={76} strokeWidth={1.05}/></div><span className="gallery-index">{m.id} / 06</span><span className="gallery-spark">✳</span></div>
          <div className="gallery-info"><small>{m.type}</small><b>{m.name}</b><span>{m.detail}</span><i>{active === i ? "SELECTED MODULE" : "EXPLORE MODULE"} <ArrowUpRight size={13}/></i></div>
        </button>; })}
      </div>
      <div className="gallery-description" key={selected.id}><span>SELECTED / {selected.id}</span><p>{selected.copy}</p><b>{selected.stat}</b></div>
      <div className="module-foot"><span>MORE MODULES. MORE POSSIBILITIES.</span><span>THE RIGHT TOOLS, NOTHING EXTRA.</span></div>
    </section>

    <section className="studio-section section-pad" id="studio">
      <div className="studio-glow"/>
      <div className="section-top reveal"><span>03 / YOUR CONTROL ROOM</span><span>ONE PLACE. YOUR PACE.</span></div>
      <div className="studio-heading"><h2 className="reveal">THE WHOLE<br/><i>PICTURE.</i></h2><p className="reveal">Bring every moving part into focus. Configure your setup, keep an eye on what matters and make changes without getting buried in complexity.</p></div>
      <div className="control-window reveal">
        <div className="window-bar"><span><i/><i/><i/></span><b>BA / CONTROL SURFACE</b><small>● SYSTEM PREVIEW</small></div>
        <div className="window-content"><aside><b><Bot size={18}/> WORKSPACE</b><small>OVERVIEW</small><span className="current">◈ Dashboard</span><span>▧ Modules</span><span>⌘ Activity</span><span>⚙ Settings</span><div className="workspace-status"><i/> YOUR COMMUNITY<br/><small>CONNECTED</small></div></aside><div className="window-main"><small>YOUR SPACE / AT A GLANCE</small><h3>Everything in its place.</h3><p>A snapshot of your community toolkit.</p><div className="metrics"><div><small>BOT STATUS</small><b>● ONLINE</b><span>Running smoothly</span></div><div><small>ACTIVE MODULES</small><b>04 <i>/ 22+</i></b><span>Configured for you</span></div><div><small>UPTIME</small><b>99.9%</b><span>Last 30 days</span></div></div><div className="activity"><b>RECENT ACTIVITY</b><p><i>09:41</i> <strong>MODULE</strong> Moderation is ready</p><p><i>09:38</i> <strong>UPDATE</strong> Workspace preferences saved</p><p><i>09:32</i> <strong>STATUS</strong> Connection established</p></div></div></div>
      </div>
    </section>

    <section className="closing section-pad" id="start"><div className="section-top reveal"><span>04 / YOUR NEXT MOVE</span><span>MAKE IT YOURS</span></div><div className="closing-layout"><h2 className="reveal">START WITH<br/><i>WHAT MATTERS.</i></h2><div className="closing-copy reveal"><Sparkles size={24}/><p>Build a space that feels like yours. Begin with the essentials and let it grow from there.</p><a href="https://buildbots.net" className="closing-button" data-cursor>ENTER BUILD A BOT <ArrowUpRight/></a></div></div><div className="closing-foot"><span>BUILD A BOT®</span><span>TOOLS FOR THE COMMUNITIES YOU CREATE.</span><span>© 2026</span></div></section>
    <ThemeCustomizer/>\n    <footer className="footer"><a href="#top" className="brand"><span className="brand-symbol"><Bot size={18}/></span><span>BUILD A BOT<span className="acid">.</span></span></a><span>MADE FOR THE PEOPLE BEHIND THE SERVER.</span><a href="#top">BACK TO TOP ↑</a></footer>
  </main>;
}
