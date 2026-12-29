import { ArrowLeft, ArrowRight, Download } from 'lucide-react';
import { AppleIcon, ThemeToggle } from './ui';

export const DOCS_GUIDES = [
  {
    id: 'start',
    group: 'Learn',
    title: 'Feel at home in lidZen in five minutes',
    subtitle: 'Six short guides. Each shows how lidZen turns your MacBook notch into a native command center.',
    steps: [
      'Open lidZen from your Applications folder — it lives quietly inside your MacBook notch and menu bar (18 MB, zero Electron).',
      'Hover or click the notch to open Now Playing, Audio Routing, Claude Code usage, Clipboard, or Mirror.',
      'Choose Big Notch or Floating Dynamic Island style anytime without restarting.',
    ],
  },
  {
    id: 'install',
    group: 'Learn',
    title: 'Install lidZen on Apple Silicon',
    subtitle: 'Requires Apple Silicon (M1–M4) and macOS 14.4 or later. One-time purchase, no subscriptions.',
    steps: [
      'Download lidZen.dmg (PRICE_ONE One Mac or PRICE_TWO Two Macs).',
      'Open lidZen.dmg and drag lidZen to your Applications folder.',
      'Launch lidZen — zero virtual audio drivers or kernel extensions needed.',
    ],
  },
  {
    id: 'audio',
    group: 'Features',
    title: 'Per-App Audio Routing',
    subtitle: 'Send Google Chrome to Bluetooth Headphones and Spotify to MacBook Speakers at the exact same time.',
    steps: [
      'Open the Audio tab in the notch or menu bar control center.',
      'Pick a separate output device for any running app using native Core Audio Process Taps.',
      'Screen & System Audio Recording permission is requested only when you enable Per-App Audio.',
    ],
  },
  {
    id: 'claude',
    group: 'Features',
    title: 'Claude Code & AI Quota Monitoring',
    subtitle: 'Track tokens today, active streaks, tool calls, sessions, and reset windows across 13 AI tools.',
    steps: [
      'Open the AI Quota view to see today’s token count, streak, and 48-day consistency heatmap.',
      'Monitor remaining limits for Claude Code, Codex CLI, ChatGPT, Gemini CLI, Cursor, Ollama, and more.',
      'Everything is read locally on your Mac with zero telemetry.',
    ],
  },
  {
    id: 'notch-styles',
    group: 'Guides',
    title: 'Big Notch, Floating Island & Live Activities',
    subtitle: 'Pin any metric to the closed notch or run custom marquee messages across it.',
    steps: [
      'Switch between Big Notch (flush to the top bezel) and Floating Dynamic Island.',
      'Pick any tool to own the resting state — CPU temperature, wheel timer, or Caps Lock flare.',
      'Use the Message Marquee for reminders with calm, continuous motion.',
    ],
  },
  {
    id: 'mirror-prompter',
    group: 'Guides',
    title: 'Mirror, Teleprompter & Local Utilities',
    subtitle: 'Pre-call camera check with ring light, lens-aligned teleprompter, Clipboard search, and Convert & Shelf.',
    steps: [
      'Open Mirror for a quick ring-light + rule-of-thirds check; the camera turns off the moment you leave.',
      'Run Teleprompter right under the camera and click anywhere to pause or resume mid-sentence.',
      'Search Clipboard history, convert images to JPEG/PNG/HEIC/PDF, or AirDrop and .zip from the Shelf.',
    ],
  },
];

const GROUPS = ['Learn', 'Features', 'Guides'];

export default function DocsPage({
  activeDocId,
  onSelectDoc,
  onBackHome,
  priceOne,
  priceTwo,
  purchaseCtaLabel,
  onPurchaseClick,
  shareNotice,
  downloadHref,
  isMac,
  theme,
  onToggleTheme,
}) {
  const currentIdx = Math.max(0, DOCS_GUIDES.findIndex((d) => d.id === activeDocId));
  const doc = DOCS_GUIDES[currentIdx];
  const prevDoc = DOCS_GUIDES[(currentIdx - 1 + DOCS_GUIDES.length) % DOCS_GUIDES.length];
  const nextDoc = DOCS_GUIDES[(currentIdx + 1) % DOCS_GUIDES.length];

  return (
    <div className="docs-page">
      {shareNotice && (
        <div className="share-notice" role="status">
          {shareNotice}
        </div>
      )}
      <header className="docs-topbar">
        <button type="button" className="brand" onClick={onBackHome}>
          <img src="/lidzen-logo.png" alt="" className="brand-logo" />
          <span>lidZen Docs</span>
        </button>
        <div className="docs-top-actions">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <button type="button" className="btn btn-ghost btn-sm" onClick={onBackHome}>
            <ArrowLeft size={14} /> Back to lidZen
          </button>
          <a
            className="btn btn-white btn-sm"
            href={isMac ? downloadHref : '#download'}
            onClick={(event) => {
              onPurchaseClick(event);
            }}
          >
            <AppleIcon size={12} /> {purchaseCtaLabel}
            <span className="docs-btn-price"> · {priceOne}</span>
          </a>
        </div>
      </header>

      <div className="docs-layout">
        <aside className="docs-sidebar">
          {GROUPS.map((group) => (
            <div key={group} className="docs-nav-group">
              <small>{group}</small>
              {DOCS_GUIDES.filter((item) => item.group === group).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={doc.id === item.id ? 'active' : ''}
                  onClick={() => onSelectDoc(item.id)}
                >
                  {item.title}
                </button>
              ))}
            </div>
          ))}
        </aside>

        <article className="docs-content" key={doc.id}>
          <span className="eyebrow">{doc.group}</span>
          <h1>{doc.title}</h1>
          <p className="docs-lead">{doc.subtitle}</p>

          <div className="docs-steps">
            {doc.steps.map((step, idx) => (
              <div key={idx} className="docs-step-card">
                <span>0{idx + 1}</span>
                <p>{step.replace('PRICE_ONE', priceOne).replace('PRICE_TWO', priceTwo)}</p>
              </div>
            ))}
          </div>

          <div className="docs-footer-nav">
            <button type="button" className="btn btn-ghost" onClick={() => onSelectDoc(prevDoc.id)}>
              <ArrowLeft size={14} /> {prevDoc.title}
            </button>
            <button type="button" className="btn btn-primary" onClick={() => onSelectDoc(nextDoc.id)}>
              Next: {nextDoc.title} <ArrowRight size={14} />
            </button>
          </div>

          <div className="docs-cta">
            <div>
              <Download size={17} />
              <span>
                <strong>18 MB native app · macOS 14.4+ · Apple Silicon</strong>
                <small>One-time purchase · {priceOne} One Mac · {priceTwo} Two Macs</small>
              </span>
            </div>
            <a
              className="btn btn-white btn-sm"
              href={isMac ? downloadHref : '#download'}
              onClick={(event) => onPurchaseClick(event)}
            >
              <AppleIcon size={12} /> {purchaseCtaLabel} · {priceOne}
            </a>
          </div>
        </article>
      </div>
    </div>
  );
}
