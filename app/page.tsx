"use client";

import { useEffect, useState, type ReactNode } from "react";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Bot, Check, ChevronDown,
  Command, Cpu, Gamepad2, Gauge, Layers3, Menu, MessageSquare,
  Music2, Shield, Sparkles, Terminal, X, Zap
} from "lucide-react";

const modules = [
  { icon: Shield, name: "Moderation", tag: "SECURITY", desc: "Keep your community in check with automod, warnings and a complete case log.", tone: "lime" },
  { icon: Gauge, name: "Levels", tag: "ENGAGEMENT", desc: "Give your members a reason to come back with XP, ranks and rewards.", tone: "violet" },
  { icon: Music2, name: "Music", tag: "ENTERTAINMENT", desc: "Bring the soundtrack to your server with queues, filters and playback.", tone: "blue" },
  { icon: MessageSquare, name: "Support", tag: "COMMUNITY", desc: "Turn questions into organised conversations with a ticket flow built for teams.", tone: "orange" },
];

const plans = [
  { name: "Free", price: "$0", period: "forever", desc: "The perfect place to start.", features: ["1 Discord bot", "1 installed module", "Fully hosted", "Full bot access"], cta: "Start for free" },
  { name: "Premium", price: "$2.50", period: "/ month", desc: "More room for one community.", features: ["1 Discord bot", "Up to 5 modules", "Priority support", "Remove Build a Bot branding"], cta: "Choose Premium" },
  { name: "Supreme", price: "$5.00", period: "/ month", desc: "For communities ready to level up.", features: ["Up to 2 Discord bots", "Up to 10 modules", "Priority support", "Remove Build a Bot branding"], cta: "Choose Supreme", featured: true },
  { name: "Enterprise", price: "$7.50", period: "/ month", desc: "More power for growing networks.", features: ["Up to 3 Discord bots", "Up to 20 modules", "Enterprise support", "Remove Build a Bot branding"], cta: "Choose Enterprise" },
];

function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return <div className={`reveal ${className}`} style={{ ["--delay" as string]: `${delay}ms` }}>{children}</div>;
}

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [annual, setAnnual] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <div className="grain" aria-hidden="true" />
      <header className="site-header">
        <a href="/" className="brand" aria-label="Build a Bot home">
          <span className="brand-mark"><Bot size={20} strokeWidth={2.4} /></span>
          <span>BUILD<span className="brand-light">A</span>BOT<span className="brand-dot">.</span></span>
        </a>
        <nav className={`main-nav ${menuOpen ? "nav-open" : ""}`}>
          <a href="#platform" onClick={closeMenu}>Platform</a>
          <a href="#modules" onClick={closeMenu}>Modules</a>
          <a href="#marketplace" onClick={closeMenu}>Marketplace</a>
          <a href="#pricing" onClick={closeMenu}>Pricing</a>
        </nav>
        <div className="header-actions">
          <a className="login-link" href="#get-started">Log in</a>
          <a className="button button-small button-light" href="#get-started">Build your bot <ArrowUpRight size={15} /></a>
        </div>
        <button className="menu-toggle" aria-label={menuOpen ? "Close menu" : "Open menu"} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <section className="hero">
        <div className="hero-orbit orbit-one" />
        <div className="hero-orbit orbit-two" />
        <div className="hero-grid" />
        <div className="hero-content">
          <Reveal><div className="eyebrow"><span className="pulse-dot" /> YOUR SERVER. YOUR RULES. YOUR BOT.</div></Reveal>
          <Reveal delay={100}>
            <h1>MAKE YOUR<br /><span className="outline-word">SERVER</span><br /><span className="accent-word">YOUR OWN.</span></h1>
          </Reveal>
          <Reveal delay={190}>
            <div className="hero-bottom">
              <p>One bot. The modules you want.<br />Everything managed from one place.</p>
              <div className="hero-ctas">
                <a href="#get-started" className="button button-accent">Build your bot <ArrowUpRight size={17} /></a>
                <a href="#modules" className="text-link">Explore modules <ArrowRight size={16} /></a>
              </div>
            </div>
          </Reveal>
        </div>
        <div className="hero-side-note">MODULAR BY DESIGN <span>—</span> BUILT FOR COMMUNITY</div>
        <div className="hero-bottom-line"><span>SCROLL TO EXPLORE</span><ArrowDown size={15} /><span className="hero-index">01 / 04</span></div>
        <div className="hero-art" aria-hidden="true">
          <div className="art-ring ring-a" /><div className="art-ring ring-b" />
          <div className="art-cross cross-a">+</div><div className="art-cross cross-b">+</div>
          <div className="art-core"><Bot size={112} strokeWidth={1.05} /></div>
          <div className="art-label label-top">B.A.B / SYSTEM ONLINE</div>
          <div className="art-label label-bottom">MODULAR ENGINE <span>●</span></div>
        </div>
      </section>

      <section className="ticker" aria-label="Platform highlights">
        <div className="ticker-track">
          {Array.from({ length: 2 }).map((_, i) => <div className="ticker-set" key={i}>
            <span>NO CODE NEEDED</span><i>✳</i><span>22+ MODULES</span><i>✳</i><span>ONE CONTROL PANEL</span><i>✳</i><span>MADE FOR YOUR COMMUNITY</span><i>✳</i>
          </div>)}
        </div>
      </section>

      <section className="intro section-pad" id="platform">
        <Reveal><div className="section-kicker"><span>01</span> / THE PLATFORM</div></Reveal>
        <div className="intro-layout">
          <Reveal className="intro-heading"><h2>LESS BOT.<br /><em>MORE</em> <span>YOU.</span></h2></Reveal>
          <Reveal delay={120} className="intro-copy">
            <p className="large-copy">Why settle for an all-in-one bot packed with things you’ll never use?</p>
            <p>Build a Bot gives you a blank canvas. Switch on the tools your community needs, shape how they work, and manage it all from one clean dashboard. No code. No clutter. Just your setup.</p>
            <a href="#modules" className="underlined-link">Find your modules <ArrowUpRight size={16} /></a>
          </Reveal>
        </div>
        <div className="feature-strip">
          <div><span className="feature-number">01</span><Layers3 /><strong>Pick your<br />modules</strong><small>Only run what you need.</small></div>
          <div><span className="feature-number">02</span><Command /><strong>Make it<br />yours</strong><small>Configure from the web.</small></div>
          <div><span className="feature-number">03</span><Zap /><strong>Launch<br />and go</strong><small>Hosted and ready to run.</small></div>
        </div>
      </section>

      <section className="console-section">
        <div className="console-backdrop" />
        <div className="console-wrap section-pad">
          <Reveal><div className="section-kicker"><span>02</span> / YOUR CONTROL ROOM</div></Reveal>
          <div className="console-heading">
            <Reveal><h2>ALL SYSTEMS.<br /><span>YOUR CONTROL.</span></h2></Reveal>
            <Reveal delay={100}><p>One place to configure, monitor and fine-tune your bot. Your server runs the way you want it to.</p></Reveal>
          </div>
          <Reveal delay={160} className="dashboard-frame">
            <div className="dashboard-top"><div className="window-dots"><i /><i /><i /></div><span>BUILD A BOT / CONTROL PANEL</span><span className="dashboard-live"><b /> LIVE PREVIEW</span></div>
            <div className="dashboard-body">
              <aside className="dash-sidebar">
                <div className="dash-logo"><Bot size={18} /> <b>NEBULA</b></div>
                <small>WORKSPACE</small><div className="dash-nav active"><Gauge size={14} /> Overview</div><div className="dash-nav"><Layers3 size={14} /> Modules</div><div className="dash-nav"><Terminal size={14} /> Console</div><div className="dash-nav"><Command size={14} /> Settings</div>
                <div className="dash-server"><span className="server-avatar">N</span><span><b>Nebula</b><small>Connected</small></span><span className="online-dot" /></div>
              </aside>
              <div className="dash-main">
                <div className="dash-welcome"><div><small>MONDAY, 09:41 AM</small><h3>Good to see you.</h3><p>Your bot is running smoothly.</p></div><span className="dash-status"><i /> ALL SYSTEMS NORMAL</span></div>
                <div className="dash-stats"><div><small>BOT STATUS</small><b className="green-text">● Online</b><span>Running smoothly</span></div><div><small>ACTIVE MODULES</small><b>04 <em>/ 22+</em></b><span>Modules enabled</span></div><div><small>UPTIME</small><b>99.9<em>%</em></b><span>Last 30 days</span></div></div>
                <div className="dash-lower">
                  <div className="dash-card"><div className="dash-card-title">ACTIVE MODULES <span>VIEW ALL ↗</span></div>{[["MD","Moderation","lime"],["LV","Levels","violet"],["EC","Economy","orange"],["MU","Music","blue"]].map(([code,name,tone])=><div className="module-row" key={code}><span className={`module-icon ${tone}`}>{code}</span><b>{name}</b><span className="module-enabled">ENABLED</span><span className="switch-on" /></div>)}</div>
                  <div className="dash-card console-card"><div className="dash-card-title">LIVE CONSOLE <span>● STREAMING</span></div><p><i>09:40:12</i> <b>INFO</b> Bot connected successfully</p><p><i>09:40:15</i> <b>MOD</b> Moderation module loaded</p><p><i>09:40:18</i> <b>CMD</b> /play request received</p><p><i>09:40:18</i> <b className="green-text">OK</b> Track added to queue</p><div className="console-prompt">› <span>Waiting for events...</span><i /></div></div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="modules-section section-pad">
        <Reveal><div className="section-kicker"><span>03</span> / THE MODULE LIBRARY</div></Reveal>
        <div className="modules-title">
          <Reveal><h2>BUILT AROUND<br /><span>YOUR WORLD.</span></h2></Reveal>
          <Reveal delay={100}><p>Start with the essentials. Add new capabilities whenever your community needs them. There are 22+ modules to explore.</p><a href="#modules" className="underlined-link">Explore all modules <ArrowUpRight size={16} /></a></Reveal>
        </div>
        <div className="module-grid">
          {modules.map((item, i) => { const Icon = item.icon; return <Reveal key={item.name} delay={i * 75}><a className="module-card" href="#modules"><div className="module-card-top"><span>{item.tag}</span><ArrowUpRight size={18} /></div><div className={`module-card-icon ${item.tone}`}><Icon size={27} /></div><h3>{item.name}</h3><p>{item.desc}</p><div className="module-card-bottom"><span>DISCOVER MODULE</span><ArrowRight size={15} /></div></a></Reveal>; })}
        </div>
        <div className="module-footnote"><span>AND THAT’S JUST THE START.</span><span>22+ MODULES AND COUNTING ↗</span></div>
      </section>

      <section className="creator-section" id="marketplace">
        <div className="creator-shape shape-one" /><div className="creator-shape shape-two" />
        <div className="creator-content section-pad">
          <Reveal><div className="section-kicker"><span>04</span> / THE MARKETPLACE</div></Reveal>
          <div className="creator-layout">
            <Reveal><h2>GOT AN IDEA?<br /><span>MAKE IT A</span><br /><em>MODULE.</em></h2></Reveal>
            <Reveal delay={120}><div className="creator-copy"><Sparkles size={24} /><p>Build something useful. Put it in front of a community of bot owners. Set your price, ship updates and grow your audience.</p><a href="#marketplace" className="button button-light">Explore the marketplace <ArrowUpRight size={17} /></a></div></Reveal>
          </div>
          <Reveal delay={180} className="creator-ticket">
            <div className="ticket-icon"><Cpu size={30} /></div><div><small>CREATOR PROGRAM / 001</small><h3>Your module. Your rules.</h3><p>Build once. Publish to the marketplace. Let communities install in a click.</p></div><span className="ticket-stamp">CREATE<br />MORE ↗</span>
          </Reveal>
        </div>
      </section>

      <section className="pricing-section section-pad" id="pricing">
        <Reveal><div className="section-kicker"><span>05</span> / SIMPLE PRICING</div></Reveal>
        <div className="pricing-heading"><Reveal><h2>START SMALL.<br /><span>GO BIG.</span></h2></Reveal><Reveal delay={100}><p>Get started for free. Upgrade when your community is ready for more. No complicated maths.</p><div className="billing-toggle"><button className={!annual ? "selected" : ""} onClick={() => setAnnual(false)}>Monthly</button><button className={annual ? "selected" : ""} onClick={() => setAnnual(true)}>Annual <span>SAVE 20%</span></button></div></Reveal></div>
        <div className="pricing-grid">
          {plans.map((plan, i) => {
            const price = annual && i > 0 ? ["", "$2.00", "$4.00", "$6.00"][i] : plan.price;
            return <Reveal key={plan.name} delay={i * 60}><article className={`price-card ${plan.featured ? "price-featured" : ""}`}><div className="price-top"><span>{plan.name}</span>{plan.featured && <b>MOST POPULAR</b>}</div><p>{plan.desc}</p><div className="price-amount">{price}<small>{plan.period}</small></div><div className="price-divider" /><ul>{plan.features.map(f => <li key={f}><Check size={15} />{f}</li>)}</ul><a href="#get-started" className={`button ${plan.featured ? "button-accent" : "button-outline"}`}>{plan.cta}<ArrowUpRight size={16} /></a></article></Reveal>
          })}
        </div>
        <p className="pricing-note">Prices shown in USD. Annual figures are illustrative 20% savings; confirm current billing options at checkout.</p>
      </section>

      <section className="final-cta section-pad">
        <div className="final-glow" />
        <Reveal><div className="section-kicker"><span>06</span> / YOUR MOVE</div></Reveal>
        <Reveal delay={100}><h2>YOUR SERVER.<br /><span>YOUR RULES.</span><br /><em>LET’S BUILD.</em></h2></Reveal>
        <Reveal delay={180}><div className="final-bottom"><p>Everything your community needs.<br />Nothing it doesn’t.</p><a href="#get-started" className="button button-accent button-large">Build your bot <ArrowUpRight size={19} /></a></div></Reveal>
      </section>

      <footer className="site-footer">
        <a href="/" className="brand"><span className="brand-mark"><Bot size={19} /></span><span>BUILD<span className="brand-light">A</span>BOT<span className="brand-dot">.</span></span></a>
        <span className="footer-copy">© 2026 BUILD A BOT. A MCKENZIE VENTURES PROJECT.</span>
        <div className="footer-links"><a href="#modules">Modules</a><a href="#marketplace">Marketplace</a><a href="#pricing">Pricing</a><a href="#get-started">Login</a></div>
      </footer>
    </main>
  );
}
