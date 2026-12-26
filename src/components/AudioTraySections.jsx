import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  Clipboard,
  FileArchive,
  FileBox,
  FileText,
  Headphones,
  Image as ImageIcon,
  Monitor,
  Pin,
  Search,
  Send,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { Reveal } from './ui';

const DEVICES = ['Bluetooth Headphones', 'MacBook Speakers', 'AirPods Pro', 'Studio Display'];

const INITIAL_ROUTES = [
  { app: 'Google Chrome', icon: 'C', tone: 'blue', device: 'Bluetooth Headphones', volume: 78, muted: false },
  { app: 'Spotify', icon: 'S', tone: 'green', device: 'MacBook Speakers', volume: 46, muted: false },
  { app: 'Zoom', icon: 'Z', tone: 'violet', device: 'AirPods Pro', volume: 62, muted: false },
];

export function AudioSection({ t }) {
  const [routes, setRoutes] = useState(INITIAL_ROUTES);
  const feature = t.features.find((f) => f.id === 'audio') || t.features[1];

  const updateRoute = (idx, patch) => {
    setRoutes((prev) => prev.map((route, i) => (i === idx ? { ...route, ...patch } : route)));
  };

  return (
    <section className="section split-section" id="audio">
      <div className="container split-grid">
        <Reveal className="split-copy">
          <span className="eyebrow">
            <Headphones size={14} /> PER-APP AUDIO
          </span>
          <h2>
            Each app gets
            <br />
            <span className="grad-blue">its own output.</span>
          </h2>
          <p>{feature.body}</p>
          <ul className="check-list">
            {feature.points.map((point) => (
              <li key={point}>
                <span className="check-dot" aria-hidden="true">
                  <Check size={11} />
                </span>
                {point}
              </li>
            ))}
            <li>
              <span className="check-dot" aria-hidden="true">
                <Check size={11} />
              </span>
              Zero virtual audio drivers or kernel extensions
            </li>
          </ul>
          <div className="chip-row">
            <span className="meta-chip">Core Audio Process Taps</span>
            <span className="meta-chip">0–150% volume</span>
            <span className="meta-chip">0 kernel extensions</span>
          </div>
        </Reveal>

        <Reveal className="split-visual" delay={120}>
          <div className="glass-card audio-routing-card">
            <div className="gc-head">
              <div>
                <span className="gc-kicker">SYSTEM · AUDIO</span>
                <strong>Audio Routing</strong>
              </div>
              <span className="live-pill">
                <i /> LIVE
              </span>
            </div>

            <div className="routing-diagram" aria-hidden="true">
              <div className="route-col">
                {routes.map((route) => (
                  <span key={route.app} className="route-pill">
                    <i className={`app-dot ${route.tone}`} />
                    {route.app}
                  </span>
                ))}
              </div>
              <ArrowRight size={18} className="route-arrow" />
              <div className="route-col">
                {routes.map((route) => (
                  <span key={route.device} className="route-pill dest">
                    {route.device}
                  </span>
                ))}
              </div>
            </div>

            <div className="audio-rows">
              {routes.map((route, idx) => (
                <div key={route.app} className={`audio-row ${route.muted ? 'is-muted' : ''}`}>
                  <div className="audio-row-top">
                    <span className={`app-ico ${route.tone}`}>{route.icon}</span>
                    <div className="audio-app-meta">
                      <strong>{route.app}</strong>
                      <small>Core Audio · native tap</small>
                    </div>
                    <div className="audio-output-select">
                      {route.device.includes('Headphones') || route.device.includes('AirPods') ? (
                        <Headphones size={13} />
                      ) : (
                        <Monitor size={13} />
                      )}
                      <select
                        aria-label={`${route.app} output device`}
                        value={route.device}
                        onChange={(e) => updateRoute(idx, { device: e.target.value })}
                      >
                        {DEVICES.map((device) => (
                          <option key={device}>{device}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div className="audio-row-bottom">
                    <button
                      type="button"
                      className="audio-mute"
                      onClick={() => updateRoute(idx, { muted: !route.muted })}
                      aria-label={route.muted ? `Unmute ${route.app}` : `Mute ${route.app}`}
                    >
                      {route.muted ? <VolumeX size={14} /> : <Volume2 size={14} />}
                    </button>
                    <div className="audio-slider-wrap">
                      <div className="audio-meter-track">
                        <i
                          style={{
                            width: `${route.muted ? 0 : route.volume}%`,
                          }}
                        />
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="150"
                        value={route.volume}
                        onChange={(e) => updateRoute(idx, { volume: Number(e.target.value), muted: false })}
                        aria-label={`${route.app} volume`}
                      />
                    </div>
                    <span className="audio-vol">{route.muted ? 'Muted' : `${route.volume}%`}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="gc-foot">
              <span>
                <Check size={13} /> Two apps. Two outputs. At the same time.
              </span>
              <span className="gc-foot-muted">No drivers. No upload.</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const TRAY_FILES = [
  { name: 'lidZen-notes.pdf', meta: '2.4 MB · Pinned just now', type: 'PDF', tone: 'red', icon: FileText },
  { name: 'landing-hero.png', meta: '1.8 MB · Drag to any app', type: 'PNG', tone: 'blue', icon: ImageIcon },
  { name: 'release-notes.zip', meta: '2.4 MB · Packed locally', type: 'ZIP', tone: 'amber', icon: FileArchive },
];

const CLIP_ITEMS = [
  { title: 'Image · 2920 × 1462', meta: 'Google Chrome · 21m ago', kind: 'image' },
  { title: 'lidzen.app — Dynamic Notch for every Mac', meta: '12 words · Notes · 24m ago', kind: 'text' },
  { title: 'hosts', meta: 'FILE · Claude · 29m ago', kind: 'file' },
  { title: 'https://developer.apple.com/documentation/coreaudio', meta: 'Link · Safari · 41m ago', kind: 'link' },
  { title: 'Two apps. Two outputs. At the same time.', meta: '9 words · 52m ago', kind: 'text' },
];

export function TraySection() {
  const [format, setFormat] = useState('JPEG');
  const [quality, setQuality] = useState(88);
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return CLIP_ITEMS;
    return CLIP_ITEMS.filter(
      (item) => item.title.toLowerCase().includes(q) || item.meta.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <section className="section split-section" id="tray">
      <div className="container split-grid reverse">
        <Reveal className="split-copy">
          <span className="eyebrow">
            <FileBox size={14} /> FILE TRAY · CLIPBOARD · CONVERT
          </span>
          <h2>
            Drop it. Find it.
            <br />
            <span className="grad-blue">Send it anywhere.</span>
          </h2>
          <p>
            Hold files in the notch or drag them straight into another app. Search everything
            you&apos;ve copied, convert images locally, and AirDrop or zip without opening Finder.
          </p>
          <ul className="check-list">
            <li>
              <span className="check-dot" aria-hidden="true">
                <Check size={11} />
              </span>
              Drop, pin and drag files out to any app
            </li>
            <li>
              <span className="check-dot" aria-hidden="true">
                <Check size={11} />
              </span>
              Clipboard history with search across text, links and files
            </li>
            <li>
              <span className="check-dot" aria-hidden="true">
                <Check size={11} />
              </span>
              Convert to JPEG, PNG, HEIC or PDF — pack and unpack .zip locally
            </li>
            <li>
              <span className="check-dot" aria-hidden="true">
                <Check size={11} />
              </span>
              Everything stays on your Mac
            </li>
          </ul>
        </Reveal>

        <Reveal className="split-visual tray-visual" delay={120}>
          <div className="glass-card tray-card">
            <div className="gc-head">
              <div>
                <span className="gc-kicker">NOTCH · FILE TRAY</span>
                <strong>Pinned for later</strong>
              </div>
              <span className="count-pill">
                <Pin size={12} /> 3 items
              </span>
            </div>

            <div className="drop-zone">
              <FileBox size={22} />
              <div>
                <strong>Drop files here</strong>
                <small>or drag them out to any app</small>
              </div>
            </div>

            <div className="tray-list">
              {TRAY_FILES.map((file) => {
                const Icon = file.icon;
                return (
                  <div key={file.name} className="tray-row">
                    <span className={`file-badge ${file.tone}`}>
                      <Icon size={15} />
                    </span>
                    <div className="tray-meta">
                      <strong>{file.name}</strong>
                      <small>{file.meta}</small>
                    </div>
                    <span className="file-type">{file.type}</span>
                  </div>
                );
              })}
            </div>

            <div className="tray-actions">
              <span className="tray-action">
                <Send size={12} /> AirDrop
              </span>
              <span className="tray-action">
                <FileArchive size={12} /> Pack .zip
              </span>
              <span className="tray-action">
                <FileArchive size={12} /> Unpack
              </span>
            </div>
          </div>

          <div className="glass-card convert-card">
            <div className="gc-head compact">
              <div>
                <span className="gc-kicker">LOCAL CONVERT</span>
                <strong>Image → {format}</strong>
              </div>
              <span className="count-pill soft">100% local</span>
            </div>
            <div className="format-pills" role="group" aria-label="Output format">
              {['JPEG', 'PNG', 'HEIC', 'PDF'].map((item) => (
                <button
                  key={item}
                  type="button"
                  className={format === item ? 'active' : ''}
                  onClick={() => setFormat(item)}
                >
                  {item}
                </button>
              ))}
            </div>
            <div className="quality-row">
              <span>Quality</span>
              <input
                type="range"
                min="40"
                max="100"
                value={quality}
                onChange={(e) => setQuality(Number(e.target.value))}
                aria-label="Image quality"
              />
              <b>{quality}%</b>
            </div>
            <div className="convert-result">
              <span>landing-hero.{format.toLowerCase()}</span>
              <small>
                {Math.round(1.8 * (quality / 100) * 10) / 10} MB · done in 0.2s
              </small>
            </div>
          </div>
        </Reveal>
      </div>

      <div className="container">
        <Reveal className="clipboard-strip">
          <div className="clipboard-head">
            <div>
              <span className="eyebrow">
                <Clipboard size={14} /> CLIPBOARD HISTORY
              </span>
              <h3>Everything you copied, one search away.</h3>
            </div>
            <label className="clip-search">
              <Search size={15} />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search clipboard…"
                aria-label="Search clipboard history"
              />
            </label>
          </div>
          <div className="clip-list">
            {filtered.length === 0 ? (
              <p className="clip-empty">No matches. Try “image”, “link” or “hosts”.</p>
            ) : (
              filtered.map((item) => (
                <div key={item.title} className="clip-item">
                  <span className={`clip-kind ${item.kind}`}>{item.kind}</span>
                  <strong>{item.title}</strong>
                  <small>{item.meta}</small>
                </div>
              ))
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
