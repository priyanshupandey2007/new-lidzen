import { useEffect, useRef, useState } from 'react';
import {
  Activity,
  BatteryCharging,
  Compass,
  Cpu,
  FileBox,
  FileText,
  Folder,
  Gauge,
  Headphones,
  Maximize2,
  Minimize2,
  Monitor,
  Music2,
  Pause,
  Play,
  Settings,
  SkipBack,
  SkipForward,
  Sparkles,
  Terminal,
  Trash2,
  Volume2,
  X,
} from 'lucide-react';
import { AppleIcon, Reveal, Ring, SectionHead, Sparkline, Waveform } from './ui';

const TRACKS = [
  { title: 'Midnight City', artist: 'M83', duration: '4:03', art: 'art-blue' },
  { title: 'Intro', artist: 'The xx', duration: '2:07', art: 'art-amber' },
  { title: 'A New Error', artist: 'Moderate', duration: '5:19', art: 'art-green' },
];

const DEMO_ROUTES = [
  { app: 'Google Chrome', icon: 'C', tone: 'blue', device: 'Bluetooth Headphones', level: 74 },
  { app: 'Spotify', icon: 'S', tone: 'green', device: 'MacBook Speakers', level: 46 },
  { app: 'Zoom', icon: 'Z', tone: 'violet', device: 'AirPods Pro', level: 62 },
];

const DEMO_QUOTAS = [
  { name: 'Claude Code', value: 68, note: 'Resets in 2h 14m' },
  { name: 'Codex CLI', value: 38, note: 'Resets in 4h 02m', warn: true },
  { name: 'Gemini CLI', value: 82, note: 'Resets in 5h 20m' },
  { name: 'Cursor', value: 82, note: '410 / 500 requests' },
  { name: 'Ollama', value: 100, note: 'Running locally' },
];

const DEMO_TRAY = [
  { name: 'lidZen-notes.pdf', meta: '2.4 MB · pinned', type: 'PDF', tone: 'red' },
  { name: 'landing-hero.png', meta: '1.8 MB · drop ready', type: 'PNG', tone: 'blue' },
  { name: 'release-notes.zip', meta: '2.4 MB · packed', type: 'ZIP', tone: 'amber' },
];

const MENU_TABS = ['System', 'Power', 'Audio', 'AI Agents'];

function MenuPopover({ tab, setTab, cpu, temp }) {
  const cpuSeries = [28, 34, 31, 42, 37, 45, 36, 41, Math.max(20, cpu - 4), cpu];
  const tempSeries = [44, 46, 45, 48, 47, 49, 46, 48, temp - 1, temp];

  return (
    <div className="ld-popover" role="dialog" aria-label="lidZen menu bar panel">
      <div className="ld-pop-head">
        <div className="ld-pop-brand">
          <img src="/lidzen-logo.png" alt="" />
          <div>
            <strong>lidZen</strong>
            <small>Local telemetry</small>
          </div>
        </div>
        <span className="live-pill">
          <i /> LIVE
        </span>
      </div>
      <div className="ld-pop-tabs" role="tablist" aria-label="Menu bar panel tabs">
        {MENU_TABS.map((item) => (
          <button
            key={item}
            type="button"
            role="tab"
            aria-selected={tab === item}
            className={tab === item ? 'active' : ''}
            onClick={() => setTab(item)}
          >
            {item}
          </button>
        ))}
      </div>

      {tab === 'System' && (
        <div className="ld-pop-pane">
          <div className="ld-mac-row">
            <span className="ld-mac-ico">
              <Monitor size={16} />
            </span>
            <div>
              <strong>MacBook Pro</strong>
              <small>macOS 14.4 · Apple M3 Pro</small>
            </div>
            <span className="ld-calm">CALM</span>
          </div>
          <div className="ld-pop-metrics">
            <div>
              <small>CPU TEMP</small>
              <strong>{temp}°C</strong>
              <Sparkline color="#f5b84b" data={tempSeries} height={26} />
            </div>
            <div>
              <small>CPU USAGE</small>
              <strong>{cpu}%</strong>
              <Sparkline color="#6f95ff" data={cpuSeries} height={26} />
            </div>
          </div>
          <div className="ld-mem">
            <div className="ld-mem-head">
              <span>Memory pressure</span>
              <strong>Low</strong>
            </div>
            <div className="ld-mem-bar">
              <i style={{ width: '34%' }} />
              <i style={{ width: '21%' }} />
              <i style={{ width: '24%' }} />
            </div>
            <div className="ld-mem-legend">
              <span>App 6.4 GB</span>
              <span>Wired 2.1 GB</span>
              <span>Cached 4.8 GB</span>
            </div>
          </div>
        </div>
      )}

      {tab === 'Power' && (
        <div className="ld-pop-pane">
          <div className="ld-power-hero">
            <BatteryCharging size={22} />
            <strong>86%</strong>
            <span>Power source: Battery</span>
          </div>
          <div className="ld-power-grid">
            <span>
              System wattage <b>12.4 W</b>
            </span>
            <span>
              Battery health <b>98%</b>
            </span>
            <span>
              Cycle count <b>42</b>
            </span>
            <span>
              Lid closed power <b>0 W display</b>
            </span>
          </div>
          <div className="ld-power-bars" aria-hidden="true">
            {[42, 54, 38, 62, 48, 70, 56, 66, 52, 74].map((h, i) => (
              <i key={i} style={{ height: `${h}%` }} />
            ))}
          </div>
        </div>
      )}

      {tab === 'Audio' && (
        <div className="ld-pop-pane">
          <div className="ld-pop-section-head">
            <div>
              <strong>Per-App Audio</strong>
              <small>Native Core Audio · no virtual drivers</small>
            </div>
            <Volume2 size={15} />
          </div>
          <div className="ld-audio-list">
            {DEMO_ROUTES.map((route) => (
              <div key={route.app} className="ld-audio-row">
                <span className={`app-ico small ${route.tone}`}>{route.icon}</span>
                <div>
                  <strong>{route.app}</strong>
                  <small>{route.device}</small>
                </div>
                <div className="ld-audio-meter">
                  <i style={{ width: `${route.level}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'AI Agents' && (
        <div className="ld-pop-pane">
          <div className="ld-pop-section-head">
            <div>
              <strong>AI Quotas</strong>
              <small>13 tools · local only</small>
            </div>
            <Sparkles size={15} />
          </div>
          <div className="ld-ai-list">
            {DEMO_QUOTAS.slice(0, 4).map((tool) => (
              <div key={tool.name} className="ld-ai-row">
                <div className="ld-ai-top">
                  <span>{tool.name}</span>
                  <b className={tool.warn ? 'warn' : ''}>{tool.value}%</b>
                </div>
                <div className="ld-ai-bar">
                  <i
                    className={tool.warn ? 'warn' : ''}
                    style={{ width: `${tool.value}%` }}
                  />
                </div>
                <small>{tool.note}</small>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function LiveDemo({ t }) {
  const [notchState, setNotchState] = useState('collapsed');
  const [studioTab, setStudioTab] = useState('playing');
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuTab, setMenuTab] = useState('System');
  const [playing, setPlaying] = useState(true);
  const [trackIdx, setTrackIdx] = useState(0);
  const [progress, setProgress] = useState(42);
  const [tick, setTick] = useState(0);

  const notchRef = useRef(null);
  const menuRef = useRef(null);

  useEffect(() => {
    const id = window.setInterval(() => {
      setTick((v) => v + 1);
      setProgress((p) => (playing ? (p >= 99 ? 0 : p + 0.4) : p));
    }, 1000);
    return () => window.clearInterval(id);
  }, [playing]);

  useEffect(() => {
    const handleDown = (e) => {
      if (notchRef.current && !notchRef.current.contains(e.target) && notchState !== 'collapsed') {
        setNotchState('collapsed');
      }
      if (menuRef.current && !menuRef.current.contains(e.target) && menuOpen) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('pointerdown', handleDown);
    return () => document.removeEventListener('pointerdown', handleDown);
  }, [notchState, menuOpen]);

  const track = TRACKS[trackIdx];
  const cpu = 42 + Math.round(Math.sin(tick / 3) * 4);
  const temp = 48 + Math.round(Math.sin(tick / 2) * 1);

  const openMenu = () => {
    setMenuOpen((v) => !v);
    setNotchState('collapsed');
  };

  return (
    <section className="section demo-section" id="demo">
      <div className="container">
        <SectionHead
          eyebrow={t.demoEyebrow}
          title={t.demoTitle}
          sub={t.demoSubtitle}
        />

        <div className="ld-hints">
          <span>
            <b>1</b> Hover the notch to peek
          </span>
          <span>
            <b>2</b> Click it to open the studio
          </span>
          <span>
            <b>3</b> Click the lidZen menu bar icon
          </span>
          <em>{t.simLabel}</em>
        </div>

        <Reveal className="ld-stage">
          <div className="ld-wallpaper" aria-hidden="true">
            <span className="ld-blob ld-blob-a" />
            <span className="ld-blob ld-blob-b" />
            <span className="ld-blob ld-blob-c" />
            <span className="ld-grid" />
          </div>

          <div className="ld-menubar">
            <div className="ld-menu-left">
              <AppleIcon size={12} />
              <strong>Finder</strong>
              <span>File</span>
              <span>Edit</span>
              <span>View</span>
              <span>Go</span>
              <span>Window</span>
              <span>Help</span>
            </div>
            <div className="ld-menu-right">
              <span className="ld-status-wifi" aria-hidden="true">
                <svg width="14" height="11" viewBox="0 0 16 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                  <path d="M1.5 4.2a10 10 0 0 1 13 0" />
                  <path d="M4.2 7a6 6 0 0 1 7.6 0" />
                  <circle cx="8" cy="10" r="1" fill="currentColor" stroke="none" />
                </svg>
              </span>
              <span className="ld-status-batt">
                86% <BatteryCharging size={12} />
              </span>
              <span ref={menuRef} className="ld-menu-holder">
                <button
                  type="button"
                  className={`ld-menu-btn ${menuOpen ? 'active' : ''}`}
                  onClick={openMenu}
                  aria-label="Open lidZen menu bar panel"
                  aria-expanded={menuOpen}
                >
                  <img src="/lidzen-logo.png" alt="" />
                </button>
                {menuOpen && (
                  <MenuPopover tab={menuTab} setTab={setMenuTab} cpu={cpu} temp={temp} />
                )}
              </span>
              <span className="ld-clock">Tue Dec 6 · 9:41 AM</span>
            </div>
          </div>

          <div className="ld-windows" aria-hidden="true">
            <div className="ld-win ld-win-audio">
              <div className="ld-win-bar">
                <span className="mac-traffic">
                  <i className="tl-red" />
                  <i className="tl-yellow" />
                  <i className="tl-green" />
                </span>
                <span>Audio Routing</span>
                <em>Live</em>
              </div>
              <div className="ld-win-body">
                {DEMO_ROUTES.map((route) => (
                  <div key={route.app} className="ld-win-route">
                    <div className="ld-win-route-top">
                      <span className={`app-ico small ${route.tone}`}>{route.icon}</span>
                      <strong>{route.app}</strong>
                      <span>{route.device}</span>
                    </div>
                    <div className="ld-win-meter">
                      <i style={{ width: `${route.level}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="ld-win ld-win-notes">
              <div className="ld-win-bar">
                <span className="mac-traffic">
                  <i className="tl-red" />
                  <i className="tl-yellow" />
                  <i className="tl-green" />
                </span>
                <span>Notes — Release 1.4</span>
              </div>
              <div className="ld-win-body">
                <strong>Ship checklist</strong>
                <span className="ld-check done">✓ Dynamic Notch peek &amp; studio states</span>
                <span className="ld-check done">✓ Wheel timer dial + countdown</span>
                <span className="ld-check">○ Verify M4 thermal sensor offsets</span>
              </div>
            </div>

            <div className="ld-win ld-win-term">
              <div className="ld-win-bar">
                <span className="mac-traffic">
                  <i className="tl-red" />
                  <i className="tl-yellow" />
                  <i className="tl-green" />
                </span>
                <span>priya@MacBook-Pro (zsh)</span>
              </div>
              <div className="ld-win-body ld-term-body">
                <span>
                  <b>~/code/lidZen</b> swift build -c release
                </span>
                <span className="muted">Building for production…</span>
                <span className="green">✓ Build complete! (1.42s)</span>
                <span>
                  <b>~/code/lidZen</b> open lidZen.app
                  <i className="ld-cursor" />
                </span>
              </div>
            </div>
          </div>

          <div
            ref={notchRef}
            className={`ld-notch is-${notchState}`}
            onMouseEnter={() => {
              if (notchState === 'collapsed' && !menuOpen) setNotchState('peek');
            }}
          >
            {notchState === 'collapsed' && (
              <button
                type="button"
                className="ld-notch-pill"
                onClick={() => setNotchState('peek')}
                aria-label="Open notch peek"
              >
                <span className={`ld-pill-art ${track.art}`}>
                  <Music2 size={11} />
                </span>
                <Waveform bars={5} paused={!playing} />
                <span className="ld-pill-temp">{temp}°</span>
              </button>
            )}

            {notchState === 'peek' && (
              <div className="ld-notch-panel ld-peek">
                <div className="ld-peek-top">
                  <div className="ld-peek-track">
                    <span className={`ld-peek-art ${track.art}`}>
                      <Music2 size={16} />
                    </span>
                    <div>
                      <strong>{track.title}</strong>
                      <span>{track.artist}</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="ld-notch-action"
                    onClick={() => setNotchState('studio')}
                    aria-label="Expand to studio"
                  >
                    <Maximize2 size={12} />
                  </button>
                </div>
                <div className="ld-peek-progress">
                  <div className="ld-progress">
                    <i style={{ width: `${progress}%` }} />
                  </div>
                  <div className="ld-times">
                    <span>1:42</span>
                    <span>{track.duration}</span>
                  </div>
                </div>
                <div className="ld-peek-controls">
                  <button
                    type="button"
                    aria-label="Previous track"
                    onClick={() => setTrackIdx((trackIdx - 1 + TRACKS.length) % TRACKS.length)}
                  >
                    <SkipBack size={14} fill="currentColor" />
                  </button>
                  <button
                    type="button"
                    className="ld-play-btn"
                    onClick={() => setPlaying((p) => !p)}
                    aria-label={playing ? 'Pause' : 'Play'}
                  >
                    {playing ? <Pause size={15} fill="currentColor" /> : <Play size={15} fill="currentColor" />}
                  </button>
                  <button
                    type="button"
                    aria-label="Next track"
                    onClick={() => setTrackIdx((trackIdx + 1) % TRACKS.length)}
                  >
                    <SkipForward size={14} fill="currentColor" />
                  </button>
                  <span className="ld-peek-device">
                    <Headphones size={12} /> AirPods Pro
                  </span>
                </div>
              </div>
            )}

            {notchState === 'studio' && (
              <div className="ld-notch-panel ld-studio">
                <div className="ld-studio-head">
                  <div className="ld-studio-tabs" role="tablist" aria-label="Notch studio tabs">
                    {[
                      { id: 'playing', label: 'Playing' },
                      { id: 'hardware', label: 'Hardware' },
                      { id: 'ai', label: 'AI' },
                      { id: 'tray', label: 'Tray' },
                    ].map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={studioTab === item.id}
                        className={studioTab === item.id ? 'active' : ''}
                        onClick={() => setStudioTab(item.id)}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                  <div className="ld-studio-actions">
                    <button
                      type="button"
                      onClick={() => setNotchState('peek')}
                      aria-label="Collapse to peek"
                      title="Back to peek"
                    >
                      <Minimize2 size={12} />
                    </button>
                    <button
                      type="button"
                      onClick={() => setNotchState('collapsed')}
                      aria-label="Close notch studio"
                      title="Close"
                    >
                      <X size={13} />
                    </button>
                  </div>
                </div>

                {studioTab === 'playing' && (
                  <div className="ld-studio-playing">
                    <div className="ld-studio-np">
                      <div className={`ld-studio-art ${track.art}`}>
                        <Music2 size={22} />
                      </div>
                      <div className="ld-studio-meta">
                        <strong>{track.title}</strong>
                        <span>{track.artist}</span>
                        <div className="ld-progress">
                          <i style={{ width: `${progress}%` }} />
                        </div>
                        <div className="ld-times">
                          <span>1:42</span>
                          <span>{track.duration}</span>
                        </div>
                      </div>
                      <Waveform bars={4} paused={!playing} />
                    </div>
                    <div className="ld-studio-controls">
                      <button
                        type="button"
                        aria-label="Previous track"
                        onClick={() => setTrackIdx((trackIdx - 1 + TRACKS.length) % TRACKS.length)}
                      >
                        <SkipBack size={14} fill="currentColor" />
                      </button>
                      <button
                        type="button"
                        className="ld-play-btn"
                        onClick={() => setPlaying((p) => !p)}
                        aria-label={playing ? 'Pause' : 'Play'}
                      >
                        {playing ? <Pause size={15} fill="currentColor" /> : <Play size={15} fill="currentColor" />}
                      </button>
                      <button
                        type="button"
                        aria-label="Next track"
                        onClick={() => setTrackIdx((trackIdx + 1) % TRACKS.length)}
                      >
                        <SkipForward size={14} fill="currentColor" />
                      </button>
                      <span className="ld-studio-output">
                        <Volume2 size={12} /> AirPods Pro
                      </span>
                    </div>
                  </div>
                )}

                {studioTab === 'hardware' && (
                  <div className="ld-studio-hardware">
                    <div className="ld-studio-rings">
                      <Ring value={cpu} label={`${cpu}%`} sub="CPU" size={78} color="#6f95ff" />
                      <Ring value={38} label="38%" sub="GPU" size={78} color="#a78bfa" />
                      <Ring value={70} label="70%" sub="RAM" size={78} color="#34d399" />
                      <Ring value={temp} label={`${temp}°`} sub="TEMP" size={78} color="#f5b84b" />
                    </div>
                    <div className="ld-studio-vitals">
                      <span>
                        <Cpu size={12} /> CPU load <b>{cpu}%</b>
                      </span>
                      <span>
                        <Gauge size={12} /> Fan <b>1,420 RPM</b>
                      </span>
                      <span>
                        <Activity size={12} /> Disk <b>18%</b>
                      </span>
                      <span>
                        <BatteryCharging size={12} /> Battery <b>86%</b>
                      </span>
                    </div>
                  </div>
                )}

                {studioTab === 'ai' && (
                  <div className="ld-studio-ai">
                    {DEMO_QUOTAS.slice(0, 4).map((tool) => (
                      <div key={tool.name} className="ld-ai-row">
                        <div className="ld-ai-top">
                          <span>{tool.name}</span>
                          <b className={tool.warn ? 'warn' : ''}>{tool.value}% left</b>
                        </div>
                        <div className="ld-ai-bar">
                          <i
                            className={tool.warn ? 'warn' : ''}
                            style={{ width: `${tool.value}%` }}
                          />
                        </div>
                        <small>{tool.note}</small>
                      </div>
                    ))}
                  </div>
                )}

                {studioTab === 'tray' && (
                  <div className="ld-studio-tray">
                    <div className="ld-tray-drop">
                      <FileBox size={18} />
                      <span>
                        <strong>Drop files here</strong>
                        <small>Pinned for later · nothing is uploaded</small>
                      </span>
                    </div>
                    {DEMO_TRAY.map((file) => (
                      <div key={file.name} className="ld-tray-row">
                        <span className={`file-dot ${file.tone}`} />
                        <div>
                          <strong>{file.name}</strong>
                          <small>{file.meta}</small>
                        </div>
                        <span className="file-type">{file.type}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="ld-dock" aria-hidden="true">
            <span className="ld-dock-ico blue">
              <Folder size={14} />
            </span>
            <span className="ld-dock-ico sky">
              <Compass size={14} />
            </span>
            <span className="ld-dock-ico amber">
              <FileText size={14} />
            </span>
            <span className="ld-dock-ico dark">
              <Terminal size={14} />
            </span>
            <span className="ld-dock-ico pink">
              <Music2 size={14} />
            </span>
            <span className="ld-dock-sep" />
            <span className="ld-dock-ico logo">
              <img src="/lidzen-logo.png" alt="" />
            </span>
            <span className="ld-dock-ico slate">
              <Settings size={14} />
            </span>
            <span className="ld-dock-ico slate">
              <Trash2 size={14} />
            </span>
          </div>
        </Reveal>

        <p className="ld-foot">
          <span className="pulse-dot" /> Interactive demo with simulated data. Everything stays in
          this page.
        </p>
      </div>
    </section>
  );
}
