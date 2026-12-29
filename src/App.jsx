import { useEffect, useRef, useState } from 'react';
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronUp,
  CircleHelp,
  Download,
  Gauge,
  Headphones,
  Infinity as InfinityIcon,
  Laptop,
  LayoutGrid,
  Menu,
  Monitor,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { LANGUAGES, TRANSLATIONS } from './i18n';
import DocsPage, { DOCS_GUIDES } from './components/DocsPage';
import HeroVisual from './components/HeroVisual';
import HeroBackdrop from './components/HeroBackdrop';
import NotchShowcase from './components/NotchShowcase';
import { AudioSection, TraySection } from './components/AudioTraySections';
import HardwareSection from './components/HardwareSection';
import LiveActivitiesSection from './components/LiveActivitiesSection';
import SuiteSection from './components/SuiteSection';
import AiSection from './components/AiSection';
import MoreSection from './components/MoreSection';
import LiveDemo from './components/LiveDemo';
import { AppleIcon, Reveal, SectionHead, ThemeToggle } from './components/ui';

const SITE_CONFIG = {
  downloadUrl: 'lidZen.dmg',
};

const HERO_QUOTES = [
  {
    text: 'Dead space, put to work.',
    label: 'The lidZen idea',
    icon: Sparkles,
  },
  {
    text: 'Two apps. Two outputs. At the same time.',
    label: 'Per-App Audio · zero virtual drivers',
    icon: Headphones,
  },
  {
    text: 'The notch is the interface.',
    label: 'Now Playing · Live Hardware · AI Quotas',
    icon: Gauge,
  },
];

const HERO_STATS = [
  { value: '18 MB', label: 'native Swift app', icon: Laptop },
  { value: '13', label: 'AI agents tracked', icon: Sparkles },
  { value: '0', label: 'virtual audio drivers', icon: Headphones },
  { value: '2×', label: 'Macs per license', icon: InfinityIcon },
];

const PRICING_VALUES = [
  {
    icon: InfinityIcon,
    title: 'One price. Yours for good.',
    text: 'One-time purchase. No subscription, no renewals.',
  },
  {
    icon: LayoutGrid,
    title: 'Every feature included.',
    text: 'Dynamic Notch, Per-App Audio, Live Hardware, AI Quotas, Lid Closed, and the full Notch Suite.',
  },
  {
    icon: RefreshCw,
    title: 'Free 1.x updates.',
    text: 'Every lidZen update, installed whenever you choose.',
  },
  {
    icon: Laptop,
    title: 'One license, two Macs.',
    text: 'Moving to a new Mac? Move the license in seconds.',
  },
];

function isIndiaRegion() {
  const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const locales = navigator.languages?.length ? navigator.languages : [navigator.language];
  const hasIndiaLocale = locales.some((locale) => {
    try {
      return new Intl.Locale(locale).region === 'IN';
    } catch {
      return false;
    }
  });
  return ['Asia/Kolkata', 'Asia/Calcutta'].includes(timezone) || hasIndiaLocale;
}

function isMacDevice() {
  const platform = navigator.userAgentData?.platform || navigator.platform || '';
  const isIPadDesktopMode = /Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1;
  return /mac/i.test(platform) && !isIPadDesktopMode;
}

const MODULE_ICONS = {
  Notch: Sparkles,
  'Menu Bar Monitor': Monitor,
  'Per-App Audio': Headphones,
  'AI Agents Monitor': Activity,
};

function getInitialTheme() {
  if (typeof window === 'undefined') return 'dark';
  try {
    return window.localStorage.getItem('lidzen-theme') === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}

export default function App() {
  const [theme, setTheme] = useState(getInitialTheme);
  const [lang, setLang] = useState('en');
  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef(null);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [licenseTier, setLicenseTier] = useState('one');
  const [openFaq, setOpenFaq] = useState(0);
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [activeDocId, setActiveDocId] = useState(null);
  const [indiaRegion] = useState(isIndiaRegion);
  const [macDevice] = useState(isMacDevice);
  const [shareNotice, setShareNotice] = useState('');
  const [modules, setModules] = useState({
    Notch: true,
    'Menu Bar Monitor': true,
    'Per-App Audio': false,
    'AI Agents Monitor': true,
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      window.localStorage.setItem('lidzen-theme', theme);
    } catch {
      // Ignore storage failures (private mode, blocked cookies).
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'light' ? '#f5f6fb' : '#000000');
  }, [theme]);

  useEffect(() => {
    if (!langOpen) return undefined;
    const handleOutside = (e) => {
      if (langRef.current && !langRef.current.contains(e.target)) setLangOpen(false);
    };
    document.addEventListener('pointerdown', handleOutside);
    return () => document.removeEventListener('pointerdown', handleOutside);
  }, [langOpen]);

  useEffect(() => {
    if (!shareNotice) return undefined;
    const timeout = window.setTimeout(() => setShareNotice(''), 6000);
    return () => window.clearTimeout(timeout);
  }, [shareNotice]);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }
    const id = window.setInterval(() => {
      setQuoteIdx((i) => (i + 1) % HERO_QUOTES.length);
    }, 6200);
    return () => window.clearInterval(id);
  }, [quoteIdx]);

  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;
  const activeLang = LANGUAGES.find((l) => l.code === lang) || LANGUAGES[0];
  const priceOne = indiaRegion ? '₹699' : '$6.99';
  const priceTwo = indiaRegion ? '₹999' : '$9.99';
  const priceText = licenseTier === 'one' ? priceOne : priceTwo;
  const purchaseCtaLabel = macDevice ? t.buyCta : 'Send to your Mac';
  const downloadHref = macDevice ? SITE_CONFIG.downloadUrl : '#download';
  const shareUrl = `${window.location.origin}/#download`;

  const handlePurchaseClick = async (event) => {
    if (macDevice) return;
    event.preventDefault();
    const shareData = {
      title: 'lidZen for Mac',
      text: 'Send lidZen to your Mac. Open this link on your Mac to download it.',
      url: shareUrl,
    };
    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch (error) {
        if (error.name === 'AbortError') return;
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      setShareNotice('Link copied. Send it to your Mac to download lidZen.');
    } catch {
      setShareNotice(`Open this link on your Mac: ${shareUrl}`);
    }
  };

  const openGuide = (docId) => {
    setActiveDocId(docId);
    setMobileMenu(false);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const closeGuide = () => {
    setActiveDocId(null);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const toggleModule = (name) => {
    setModules((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  if (activeDocId) {
    return (
      <DocsPage
        activeDocId={activeDocId}
        onSelectDoc={openGuide}
        onBackHome={closeGuide}
        priceOne={priceOne}
        priceTwo={priceTwo}
        purchaseCtaLabel={purchaseCtaLabel}
        onPurchaseClick={handlePurchaseClick}
        shareNotice={shareNotice}
        downloadHref={downloadHref}
        isMac={macDevice}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
    );
  }

  const quote = HERO_QUOTES[quoteIdx];
  const QuoteIcon = quote.icon;

  return (
    <div className="site">
      {shareNotice && (
        <div className="share-notice" role="status">
          {shareNotice}
        </div>
      )}

      <header className="topbar">
        <div className="topbar-inner">
          <a className="brand" href="#top" aria-label="lidZen home">
            <img src="/lidzen-logo.png" alt="" className="brand-logo" />
            <span>lidZen</span>
          </a>

          <nav className="desktop-nav" aria-label="Main navigation">
            {t.nav.map((item, idx) => {
              const targets = ['#features', '#demo', '#pricing', '#privacy', '#faq', '#download'];
              return (
                <a key={item} href={targets[idx]}>
                  {item}
                </a>
              );
            })}
          </nav>

          <div className="topbar-actions">
            <ThemeToggle theme={theme} onToggle={toggleTheme} />
            <div className="lang-switcher" ref={langRef}>
              <button
                type="button"
                className={`lang-trigger ${langOpen ? 'open' : ''}`}
                onClick={() => setLangOpen((v) => !v)}
                aria-expanded={langOpen}
                aria-label="Select language"
              >
                <span className="lang-code">{activeLang.short}</span>
                <span className="lang-label">{activeLang.label}</span>
                {langOpen ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
              </button>
              {langOpen && (
                <div className="lang-dropdown" role="menu">
                  {LANGUAGES.map((item) => (
                    <button
                      key={item.code}
                      type="button"
                      role="menuitem"
                      className={`lang-option ${lang === item.code ? 'active' : ''}`}
                      onClick={() => {
                        setLang(item.code);
                        setLangOpen(false);
                      }}
                    >
                      <span className="lang-code">{item.short}</span>
                      <span>{item.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <a
              className="btn btn-white btn-sm topbar-buy"
              href={macDevice ? downloadHref : '#pricing'}
              onClick={(e) => {
                if (macDevice) handlePurchaseClick(e);
              }}
            >
              <AppleIcon size={12} /> {t.buyCta}
            </a>

            <button
              type="button"
              className="mobile-menu-btn"
              aria-label={mobileMenu ? 'Close navigation' : 'Open navigation'}
              aria-expanded={mobileMenu}
              onClick={() => setMobileMenu((v) => !v)}
            >
              {mobileMenu ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>

        {mobileMenu && (
          <nav className="mobile-nav" aria-label="Mobile navigation">
            {t.nav.map((item, idx) => {
              const targets = ['#features', '#demo', '#pricing', '#privacy', '#faq', '#download'];
              return (
                <a key={item} href={targets[idx]} onClick={() => setMobileMenu(false)}>
                  {item} <ArrowRight size={14} />
                </a>
              );
            })}
          </nav>
        )}
      </header>

      <main>
        <section className="hero" id="top">
          <div className="hero-bg" aria-hidden="true">
            <span className="hero-glow hero-glow-a" />
            <span className="hero-glow hero-glow-b" />
            <HeroBackdrop theme={theme} />
          </div>

          <div className="container hero-inner">
            <Reveal className="hero-badge">
              <span className="pulse-dot" />
              {t.heroEyebrow[0]} <span>·</span> {t.heroEyebrow[1]} <span>·</span> {t.heroEyebrow[2]}
            </Reveal>

            <Reveal className="hero-title" delay={60}>
              <h1>
                Supercharged <span className="grad-blue">Dynamic Notch</span>
                <br />
                for every{' '}
                <span className="hero-apple">
                  <AppleIcon size={54} />
                </span>
                Mac.
              </h1>
            </Reveal>

            <Reveal className="hero-sub" delay={120}>
              <p>{t.heroSubtitle}</p>
            </Reveal>

            <Reveal className="hero-actions" delay={160}>
              <a
                className="btn btn-primary btn-lg"
                href={downloadHref}
                onClick={handlePurchaseClick}
              >
                <AppleIcon size={15} /> {macDevice ? t.downloadBtn : purchaseCtaLabel}
              </a>
              <a className="btn btn-white btn-lg" href="#pricing">
                Buy · {priceOne}, once
              </a>
            </Reveal>

            <Reveal className="hero-trail" delay={200}>
              <a href="#demo">
                {t.demoBtn} <ArrowRight size={14} />
              </a>
              <span className="hero-trail-dot">·</span>
              <span>{t.heroNote.join(' · ')}</span>
            </Reveal>

            <Reveal delay={220}>
              <HeroVisual />
            </Reveal>
          </div>
        </section>

        <section className="proof-section" aria-label="Highlights">
          <div className="container">
            <Reveal className="quote-box">
              <div className="quote-mark" aria-hidden="true">
                “
              </div>
              <blockquote key={quote.text}>{quote.text}</blockquote>
              <div className="quote-label" key={quote.label}>
                <QuoteIcon size={14} /> {quote.label}
              </div>
              <div className="quote-dots" role="tablist" aria-label="Highlights">
                {HERO_QUOTES.map((item, idx) => (
                  <button
                    key={item.text}
                    type="button"
                    role="tab"
                    aria-selected={quoteIdx === idx}
                    aria-label={item.label}
                    className={quoteIdx === idx ? 'active' : ''}
                    onClick={() => setQuoteIdx(idx)}
                  />
                ))}
              </div>
            </Reveal>

            <Reveal className="stats-row" delay={100}>
              {HERO_STATS.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div key={stat.label} className="stat-item">
                    <Icon size={15} />
                    <span>
                      <strong>{stat.value}</strong> {stat.label}
                    </span>
                  </div>
                );
              })}
            </Reveal>
          </div>
        </section>

        <NotchShowcase />
        <AudioSection t={t} />
        <TraySection />
        <HardwareSection t={t} />
        <LiveActivitiesSection />
        <SuiteSection />
        <AiSection t={t} />
        <MoreSection />
        <LiveDemo t={t} />

        <section className="section film-section" id="film">
          <div className="container">
            <SectionHead
              eyebrow="SEE IT IN MOTION"
              title={
                <>
                  37 seconds with <span className="grad-blue">lidZen.</span>
                </>
              }
              sub="A calm walkthrough of the notch, per-app audio, live telemetry, and the built-in suite."
            />
            <Reveal className="promo-frame">
              <video
                controls
                playsInline
                preload="metadata"
                poster="/video/lidzen-promo-poster.jpg"
                aria-label="lidZen product walkthrough video"
              >
                <source src="/video/lidzen-promo.mp4" type="video/mp4" />
              </video>
              <div className="promo-meta">
                <span>
                  <span className="pulse-dot" /> Real lidZen · recorded on a MacBook Pro
                </span>
                <span>0:37 · with sound</span>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="section pricing-section" id="pricing">
          <div className="container">
            <SectionHead
              eyebrow="PRICING"
              title={
                <>
                  One price. <span className="grad-blue">Everything in it.</span>
                </>
              }
              sub="No subscriptions. No feature tiers. Pay once, keep it for good."
            />

            <div className="pricing-values">
              {PRICING_VALUES.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <Reveal key={item.title} className="value-card" delay={idx * 70}>
                    <span className="value-ico">
                      <Icon size={16} />
                    </span>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </Reveal>
                );
              })}
            </div>

            <Reveal className="price-card" delay={100}>
              <div className="price-card-left">
                <div className="price-card-brand">
                  <img src="/lidzen-logo.png" alt="" />
                  <div>
                    <strong>lidZen for Mac</strong>
                    <span>18 MB native app · macOS 14.4+ · Apple Silicon</span>
                  </div>
                </div>
                <div className="price-toggle" role="group" aria-label="License size">
                  <button
                    type="button"
                    className={licenseTier === 'one' ? 'active' : ''}
                    onClick={() => setLicenseTier('one')}
                  >
                    One Mac
                  </button>
                  <button
                    type="button"
                    className={licenseTier === 'two' ? 'active' : ''}
                    onClick={() => setLicenseTier('two')}
                  >
                    Two Macs
                    <span className="best-pill">Best value</span>
                  </button>
                </div>
                <ul className="price-features">
                  <li>
                    <Check size={14} /> Dynamic Notch, Per-App Audio &amp; Live Hardware
                  </li>
                  <li>
                    <Check size={14} /> AI Quotas for 13 AI tools
                  </li>
                  <li>
                    <Check size={14} /> Full Notch Suite: Mirror, Teleprompter, Clipboard &amp; more
                  </li>
                  <li>
                    <Check size={14} /> Lid-Closed mode with 0W display power
                  </li>
                  <li>
                    <Check size={14} /> Every lidZen 1.x update included
                  </li>
                </ul>
              </div>

              <div className={`price-card-right ${licenseTier === 'two' ? 'is-two' : ''}`}>
                <span className="price-kicker">
                  {licenseTier === 'one' ? 'ONE-TIME · ONE MAC' : 'ONE-TIME · TWO MACS'}
                </span>
                <div className="price-amount">{priceText}</div>
                <span className="price-note">one-time purchase, plus tax where it applies</span>
                <a
                  className="btn btn-primary btn-lg price-cta"
                  href={macDevice ? downloadHref : '#download'}
                  onClick={handlePurchaseClick}
                >
                  <AppleIcon size={15} /> {purchaseCtaLabel} · {priceText}
                  <ArrowRight size={15} />
                </a>
                <div className="price-trust">
                  <span>
                    <ShieldCheck size={13} /> Gatekeeper Ready
                  </span>
                  <span>
                    <Download size={13} /> 18 MB download
                  </span>
                  <span>
                    <AppleIcon size={12} /> macOS 14.4+
                  </span>
                </div>
                <p className="price-fine">
                  {licenseTier === 'one'
                    ? `One Mac · ${priceOne}. Need a second Mac? Switch to Two Macs for ${priceTwo}.`
                    : `Two Macs · ${priceTwo}. One license, home and work.`}
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="section privacy-section" id="privacy">
          <div className="container split-grid privacy-grid">
            <Reveal className="split-copy">
              <span className="eyebrow">
                <ShieldCheck size={14} /> {t.privacyEyebrow}
              </span>
              <h2>
                {t.privacyTitle1}
                <br />
                <span className="grad-blue">{t.privacyTitle2}</span>
              </h2>
              <p>{t.privacyBody}</p>
              <div className="native-strip">
                <span>{t.builtNatively}</span>
                <strong>Swift 6</strong>
                <strong>SwiftUI</strong>
                <strong>AppKit</strong>
                <strong>Core Audio</strong>
                <strong>Metal</strong>
                <strong>IOKit</strong>
              </div>
              <div className="privacy-badges">
                <span>
                  <Check size={13} /> No telemetry
                </span>
                <span>
                  <Check size={13} /> No account
                </span>
                <span>
                  <Check size={13} /> No Electron
                </span>
              </div>
            </Reveal>

            <Reveal className="split-visual" delay={120}>
              <div className="glass-card module-card">
                <div className="gc-head">
                  <div>
                    <span className="gc-kicker">{t.modulesHeading.toUpperCase()}</span>
                    <strong>{t.modulesSub}</strong>
                  </div>
                  <span className="count-pill soft">On demand</span>
                </div>
                <div className="module-list">
                  {Object.entries(modules).map(([name, enabled]) => {
                    const Icon = MODULE_ICONS[name] || Sparkles;
                    return (
                      <button
                        key={name}
                        type="button"
                        className={`module-row ${enabled ? 'enabled' : ''}`}
                        onClick={() => toggleModule(name)}
                        aria-pressed={enabled}
                      >
                        <span className="module-icon">
                          <Icon size={15} />
                        </span>
                        <span className="module-name">
                          <strong>{name}</strong>
                          <small>{enabled ? 'Active when you need it' : 'Off until you turn it on'}</small>
                        </span>
                        <span className={`toggle ${enabled ? 'on' : ''}`}>
                          <i />
                        </span>
                      </button>
                    );
                  })}
                </div>
                <div className="gc-foot">
                  <span>
                    <Check size={13} /> {t.modulesFoot}
                  </span>
                  <span className="gc-foot-muted">Permissions only when enabled</span>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="requirements-section">
          <div className="container">
            <Reveal className="requirement-card">
              <div className="requirement-icon">
                <Laptop size={22} />
              </div>
              <div className="requirement-copy">
                <span className="eyebrow">{t.reqEyebrow}</span>
                <h3>{t.reqTitle}</h3>
                <p>{t.reqBody}</p>
              </div>
              <div className="requirement-chips">
                <span>macOS 14.4+</span>
                <span>Apple Silicon</span>
                <span>M1 – M4</span>
                <span>18 MB</span>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="section faq-section" id="faq">
          <div className="container">
            <div className="faq-layout">
              <Reveal className="faq-intro">
                <span className="eyebrow">
                  <CircleHelp size={14} /> {t.faqEyebrow}
                </span>
                <h2>
                  Questions,
                  <br />
                  <span className="grad-blue">answered.</span>
                </h2>
                <p>
                  {t.faqTitle} Everything you need to know before putting your notch to work.
                </p>
                <a className="faq-link" href="#download">
                  See install steps <ArrowUpRight size={14} />
                </a>
              </Reveal>

              <div className="faq-list">
                {t.faqs.map(([question, answer], idx) => (
                  <Reveal
                    key={question}
                    className={`faq-item ${openFaq === idx ? 'open' : ''}`}
                    delay={idx * 40}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                      aria-expanded={openFaq === idx}
                    >
                      <span>0{idx + 1}</span>
                      <strong>{question}</strong>
                      <ChevronDown size={18} />
                    </button>
                    {openFaq === idx && <p>{answer}</p>}
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section install-section" id="download">
          <div className="container">
            <SectionHead
              eyebrow={t.installEyebrow}
              title={
                <>
                  Ready when <span className="grad-blue">your Mac is.</span>
                </>
              }
              sub={t.installSub}
            />

            <div className="install-steps">
              {t.installSteps.map(([title, detail], idx) => (
                <Reveal key={title} className="install-step" delay={idx * 80}>
                  <span className="install-num">0{idx + 1}</span>
                  <div className="install-ico">
                    {idx === 0 ? (
                      <Download size={20} />
                    ) : idx === 1 ? (
                      <ArrowRight size={20} />
                    ) : (
                      <img src="/lidzen-logo.png" alt="" />
                    )}
                  </div>
                  <h3>{title}</h3>
                  <p>{detail}</p>
                </Reveal>
              ))}
            </div>

            <Reveal className="finale-cta" delay={120}>
              <div className="finale-glow" aria-hidden="true" />
              <span className="finale-eyebrow">YOUR NEW MAC NOTCH</span>
              <h2>
                Dead space, <span className="grad-blue">put to work.</span>
              </h2>
              <p>
                One 18 MB native app for audio routing, hardware vitals, AI usage, and everyday
                utilities. {priceOne} One Mac · {priceTwo} Two Macs. No subscriptions.
              </p>
              <div className="finale-actions">
                <a
                  className="btn btn-primary btn-lg"
                  href={downloadHref}
                  onClick={handlePurchaseClick}
                >
                  <AppleIcon size={15} /> {macDevice ? t.downloadBtn : purchaseCtaLabel}
                </a>
                <a className="btn btn-white btn-lg" href="#pricing">
                  See pricing <ArrowRight size={15} />
                </a>
              </div>
              <div className="finale-chips">
                <span>Dynamic Notch</span>
                <span>Per-App Audio</span>
                <span>Live Hardware</span>
                <span>AI Quotas</span>
                <span>Lid Closed</span>
                <span>Notch Suite</span>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <div className="footer-top">
            <div className="footer-brand">
              <a className="brand" href="#top">
                <img src="/lidzen-logo.png" alt="" className="brand-logo" />
                <span>lidZen</span>
              </a>
              <p>{t.footerText}</p>
              <div className="footer-meta">
                <span>18 MB</span>
                <span>Swift 6 · Native</span>
                <span>macOS 14.4+</span>
                <span>Zero telemetry</span>
              </div>
            </div>

            <div className="footer-col">
              <h4>lidZen</h4>
              <a href="#how-it-works" onClick={(e) => { e.preventDefault(); openGuide('start'); }}>
                How it works
              </a>
              <a href="#features">Features</a>
              <a href="#suite">Notch Suite</a>
              <a href="#demo">Live Demo</a>
              <a href="#pricing">Pricing</a>
              <a href="#privacy">Privacy</a>
              <a href="#faq">FAQ</a>
              <a href="#download">Download</a>
            </div>

            <div className="footer-col">
              <h4>Guides</h4>
              {DOCS_GUIDES.map((guide) => (
                <button key={guide.id} type="button" onClick={() => openGuide(guide.id)}>
                  {guide.title}
                </button>
              ))}
            </div>

            <div className="footer-col">
              <h4>Support</h4>
              <a href="#pricing">
                Buy &amp; license ({priceOne} / {priceTwo})
              </a>
              <a href="#download">Apple Silicon requirements</a>
              <a href="#privacy">Zero telemetry policy</a>
              <a href="#faq">Troubleshooting &amp; FAQ</a>
              <a href="mailto:support@lidzen.app">support@lidzen.app</a>
            </div>
          </div>

          <div className="footer-bottom">
            <a className="brand" href="#top">
              <img src="/lidzen-logo.png" alt="" className="brand-logo" />
              <span>lidZen</span>
            </a>
            <span>Native macOS utility for audio, hardware, and AI tracking.</span>
            <span>© 2026 lidZen</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
