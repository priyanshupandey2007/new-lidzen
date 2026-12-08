import { useEffect, useRef, useState } from 'react';
import { LANGUAGES, TRANSLATIONS } from './i18n';
import {
  Activity,
  ArrowDownRight,
  ArrowRight,
  BatteryCharging,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  CircleHelp,
  CloudSun,
  Cpu,
  Download,
  FileBox,
  Gauge,
  Headphones,
  Infinity as InfinityIcon,
  Laptop,
  LayoutGrid,
  Maximize2,
  Menu,
  Minimize2,
  Monitor,
  Moon,
  Music2,
  Pause,
  Pin,
  Play,
  RefreshCw,
  RotateCcw,
  Settings2,
  ShieldCheck,
  SkipBack,
  SkipForward,
  SlidersHorizontal,
  Sparkles,
  Sun,
  Volume2,
  Zap,
} from 'lucide-react';

const TRACKS = [
  {
    title: 'Midnight City',
    artist: 'M83',
    color: 'from-blue-500 via-cyan-400 to-slate-950',
    duration: '4:03',
  },
  {
    title: 'Intro',
    artist: 'The xx',
    color: 'from-amber-200 via-orange-500 to-slate-950',
    duration: '2:07',
  },
  {
    title: 'A New Error',
    artist: 'Moderate',
    color: 'from-emerald-400 via-blue-500 to-slate-950',
    duration: '5:19',
  },
];

const FEATURES = [
  {
    id: 'notch',
    label: 'Dynamic Notch',
    kicker: '01',
    title: 'A calmer way to keep up.',
    body: 'Now Playing, a hardware ring, a wheel-dialer timer, quick notes, weather, and your file tray — always one gesture away.',
    points: [
      'Now Playing for Spotify and Apple Music',
      'Wheel timer with live notch countdown',
      'Five switchable widgets, zero clutter',
    ],
  },
  {
    id: 'audio',
    label: 'Per-App Audio',
    kicker: '02',
    title: 'Every app. Its own lane.',
    body: 'Send Chrome to headphones and Spotify to speakers at once. Tune every app from 0–150% without virtual audio drivers.',
    points: [
      'Native Core Audio Process Taps',
      'Smart browser grouping per browser',
      'Hot-plug fallback and automatic restore',
    ],
  },
  {
    id: 'vitals',
    label: 'Live Hardware',
    kicker: '03',
    title: 'Know what your Mac knows.',
    body: 'See the quiet signals that matter: CPU and GPU temperature, fan speed, disk activity, power, and memory pressure.',
    points: [
      'IOKit / Metal / SMC telemetry',
      'Real fan RPM and disk read/write',
      'Two-by-two vitals rings',
    ],
  },
  {
    id: 'ai',
    label: 'AI Quotas',
    kicker: '04',
    title: 'Your limits, in view.',
    body: 'Keep a clean read on the AI tools you use. Remaining quotas, reset timers, and exhausted alerts live alongside your workflow.',
    points: [
      'Claude Code, Codex CLI, Gemini CLI, Cursor',
      'Remaining percentage and reset countdowns',
      'Standby visibility when the notch is closed',
    ],
  },
  {
    id: 'lid',
    label: 'Lid Closed',
    kicker: '05',
    title: 'Close the lid. Keep going.',
    body: 'Keep audio playing with the lid closed, while battery safeguards stay in place. Freeze heavy background apps when you need the headroom.',
    points: [
      '0W display power in lid-closed mode',
      'SIGSTOP / SIGCONT app freezer',
      'macOS system-app protection',
    ],
  },
];

const AI_AGENTS = ['Claude Code', 'Codex CLI', 'Gemini CLI', 'Cursor', 'Ollama'];

const SITE_CONFIG = {
  priceLabel: 'Buy lidZen · $XX',
  downloadUrl: 'lidZen.dmg',
};

const NAV_LINKS = ['Features', 'Demo', 'Pricing', 'Privacy', 'FAQ', 'Download'];

const HARDWARE_STATS = [
  { label: 'RAM', value: '70%', detail: '13.8 / 23.5 GB' },
  { label: 'CPU', value: '42%', detail: '8 active cores' },
  { label: 'GPU', value: '38%', detail: 'Metal activity' },
  { label: 'TEMP', value: '48°', detail: 'CPU temperature' },
  { label: 'DISK', value: '18%', detail: 'Read / write' },
  { label: 'BAT', value: '86%', detail: 'Battery health' },
];

const FAQ_ITEMS = [
  [
    'Why is routing per browser and not per tab?',
    'Browsers expose audio at the application level, so lidZen routes each browser as one clean source rather than pretending every tab is a separate app.',
  ],
  [
    'How do I grant Screen & System Audio Recording?',
    'When you turn on Per-App Audio, lidZen asks for the macOS permission it needs. It never requests that permission before you enable the module.',
  ],
  [
    'What does lid-closed mode do?',
    'It keeps audio playing while the display is closed, with battery safeguards and no display power draw.',
  ],
  [
    'Does any data leave my Mac?',
    'No. lidZen is designed around zero telemetry collection and local-only processing.',
  ],
  [
    'Which AI tools are supported?',
    'Claude Code, Claude Desktop, OpenAI Codex CLI, ChatGPT, Gemini CLI, Antigravity, Cursor, Windsurf, GitHub Copilot, OpenCode, Ollama, LM Studio, and Perplexity.',
  ],
];

function formatTime(seconds) {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  return hours > 0
    ? `${hours}:${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
    : `${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

const CALENDAR_HOLIDAYS = {
  '2026-11-26': { label: 'Thanksgiving Day', type: 'holiday' },
  '2026-12-06': { label: 'lidZen 1.4 Release', type: 'event' },
  '2026-12-07': { label: 'Today · No holidays', type: 'info' },
  '2026-12-10': { label: 'Human Rights Day', type: 'holiday' },
  '2026-12-21': { label: 'Winter Solstice', type: 'event' },
  '2026-12-24': { label: 'Christmas Eve', type: 'holiday' },
  '2026-12-25': { label: 'Christmas Day', type: 'holiday' },
  '2026-12-31': { label: "New Year's Eve", type: 'holiday' },
  '2027-01-01': { label: "New Year's Day", type: 'holiday' },
};

function CalendarWidget() {
  const [selectedIso, setSelectedIso] = useState('2026-12-07');
  const [weekOffset, setWeekOffset] = useState(0);

  const baseSunday = new Date(2026, 11, 6 + weekOffset * 7);
  const weekDays = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(baseSunday);
    d.setDate(baseSunday.getDate() + i);
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    const iso = `${yyyy}-${mm}-${dd}`;
    return {
      iso,
      dayNum: d.getDate(),
      monthShort: d.toLocaleString('en-US', { month: 'short' }),
      year: yyyy,
      entry: CALENDAR_HOLIDAYS[iso] || null,
    };
  });

  const headerDate = weekDays[3];
  const activeEntry = CALENDAR_HOLIDAYS[selectedIso];

  return (
    <div className="mini-calendar">
      <div className="cal-header">
        <div className="cal-month">
          {headerDate.monthShort} {headerDate.year}
        </div>
        <div className="cal-nav">
          <button
            type="button"
            onClick={() => setWeekOffset((w) => w - 1)}
            aria-label="Previous week"
          >
            <ChevronLeft size={12} />
          </button>
          <button
            type="button"
            onClick={() => {
              setWeekOffset(0);
              setSelectedIso('2026-12-07');
            }}
            className="cal-today-btn"
          >
            Today
          </button>
          <button
            type="button"
            onClick={() => setWeekOffset((w) => w + 1)}
            aria-label="Next week"
          >
            <ChevronRight size={12} />
          </button>
        </div>
      </div>

      <div className="cal-grid">
        {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, idx) => (
          <span key={idx} className="cal-day-name">
            {d}
          </span>
        ))}
        {weekDays.map((item) => (
          <button
            key={item.iso}
            type="button"
            onClick={() => setSelectedIso(item.iso)}
            className={`cal-date ${selectedIso === item.iso ? 'today' : ''} ${
              item.entry?.type === 'holiday' ? 'has-holiday' : ''
            }`}
            aria-label={`${item.monthShort} ${item.dayNum}`}
          >
            <span>{item.dayNum}</span>
            {item.entry && <i className={`cal-dot ${item.entry.type}`} />}
          </button>
        ))}
      </div>

      <div className="cal-status">
        {activeEntry?.type === 'holiday' && (
          <span className="cal-badge holiday">HOLIDAY</span>
        )}
        <span className="cal-link">
          {activeEntry ? activeEntry.label : `${selectedIso} · No holidays`}
        </span>
      </div>
    </div>
  );
}

function StudioPanel({
  playing,
  setPlaying,
  track,
  progress,
  next,
  prev,
  timer,
  setTimer,
  timerRunning,
  setTimerRunning,
  activeWidget,
  setActiveWidget,
  hardwareIndex,
  setHardwareIndex,
}) {
  return (
    <div className="studio-panel">
      <div className="studio-now-playing-wrap">
        <div className="studio-now-playing">
          <div className={`album-large ${track.color}`}>
            <Music2 size={24} />
          </div>
          <div className="track-info">
            <div className="track-head-row">
              <div>
                <strong>{track.title}</strong>
                <span>{track.artist}</span>
              </div>
              <span className="waveform mini-inline-wave">
                <i />
                <i />
                <i />
                <i />
              </span>
            </div>
            <div className="player-controls">
              <button onClick={prev} aria-label="Previous track">
                <SkipBack size={13} fill="currentColor" />
              </button>
              <button
                className="play-button-plain"
                onClick={() => setPlaying(!playing)}
                aria-label={playing ? 'Pause' : 'Play'}
              >
                {playing ? (
                  <Pause size={15} fill="currentColor" />
                ) : (
                  <Play size={15} fill="currentColor" />
                )}
              </button>
              <button onClick={next} aria-label="Next track">
                <SkipForward size={13} fill="currentColor" />
              </button>
            </div>
          </div>
        </div>
        <div className="studio-progress-wrap">
          <div className="progress-line">
            <i style={{ width: `${progress}%` }} />
          </div>
          <div className="track-times">
            <span>1:42</span>
            <span>{track.duration}</span>
          </div>
        </div>
      </div>

      <HardwareGauge
        stat={HARDWARE_STATS[hardwareIndex]}
        onClick={() => setHardwareIndex((hardwareIndex + 1) % HARDWARE_STATS.length)}
      />

      <div className="studio-widget">
        <div className="widget-content">
          {activeWidget === 'Timer' ? (
            <TimerDial
              timer={timer}
              setTimer={setTimer}
              running={timerRunning}
              setRunning={setTimerRunning}
            />
          ) : activeWidget === 'Weather' ? (
            <>
              <small>SEATTLE · TODAY</small>
              <div className="weather">
                <CloudSun size={22} />
                <b>14°</b>
              </div>
              <span>Clear skies · H 18° / L 9°</span>
            </>
          ) : activeWidget === 'Quick Notes' ? (
            <>
              <small>QUICK NOTES</small>
              <textarea placeholder="Capture a thought..." />
            </>
          ) : activeWidget === 'Calendar' ? (
            <CalendarWidget />
          ) : (
            <>
              <small>{activeWidget.toUpperCase()}</small>
              <strong>
                {activeWidget === 'Tasks'
                  ? '3 tasks remaining'
                  : '68% remaining'}
              </strong>
              <span>
                {activeWidget === 'AI Quota'
                  ? 'Resets in 2h 14m'
                  : 'Everything is in view.'}
              </span>
            </>
          )}
        </div>
        <div className="widget-rail">
          {['Calendar', 'Weather', 'Quick Notes', 'Timer', 'Tasks', 'AI Quota'].map(
            (widget) => (
              <button
                key={widget}
                className={activeWidget === widget ? 'active' : ''}
                onClick={() => setActiveWidget(widget)}
                aria-label={widget}
                title={widget}
              >
                <span>
                  {widget === 'Calendar'
                    ? '▦'
                    : widget === 'Weather'
                      ? '☼'
                      : widget === 'Quick Notes'
                        ? '≡'
                        : widget === 'Timer'
                          ? '◷'
                          : widget === 'Tasks'
                            ? '✓'
                            : '✦'}
                </span>
                <em>{widget}</em>
              </button>
            )
          )}
        </div>
      </div>
    </div>
  );
}

function HardwareGauge({ stat, onClick }) {
  const numeric = parseInt(stat.value, 10) || 50;
  const clamped = Math.max(8, Math.min(100, numeric));
  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (clamped / 100) * circumference;

  return (
    <button
      className="hardware-gauge"
      onClick={onClick}
      aria-label={`Cycle hardware metric, currently ${stat.label}`}
    >
      <span className="gauge-ring gauge-ring-svg">
        <svg viewBox="0 0 82 82" aria-hidden="true">
          <defs>
            <linearGradient id="lidzenRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="55%" stopColor="#3b82f6" />
              <stop offset="100%" stopColor="#e6c994" />
            </linearGradient>
          </defs>
          <circle
            cx="41"
            cy="41"
            r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="6"
          />
          <circle
            cx="41"
            cy="41"
            r={radius}
            fill="none"
            stroke="url(#lidzenRingGrad)"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className="gauge-arc"
          />
        </svg>
        <span className="gauge-center-text">
          <b>{stat.value}</b>
          <small>{stat.label}</small>
        </span>
      </span>
      <strong>{stat.label === 'RAM' ? 'Memory pressure' : `${stat.label} telemetry`}</strong>
      <small>{stat.detail}</small>
      <span className="gauge-dots">
        <i />
        <i />
        <i />
        <i />
        <i />
        <i />
      </span>
    </button>
  );
}

function QuickPeek({
  track,
  playing,
  setPlaying,
  progress,
  setProgress,
  next,
  prev,
  hardwareIndex,
  setHardwareIndex,
  cpu,
  liveTemp,
  timer,
  setTimer,
  timerRunning,
  setTimerRunning,
  onExpand,
}) {
  const [peekPage, setPeekPage] = useState(0);
  const [outputHeadphones, setOutputHeadphones] = useState(false);
  const stat = HARDWARE_STATS[hardwareIndex];

  const handleSeek = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const pct = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    setProgress(pct);
  };

  return (
    <div className="quick-peek-player">
      <div className="peek-top-row">
        <div className="peek-dots-nav" role="tablist" aria-label="Compact notch pages">
          {['Now Playing', 'Hardware', 'Timer'].map((label, idx) => (
            <button
              key={label}
              type="button"
              className={`peek-dot-btn ${peekPage === idx ? 'active' : ''}`}
              onClick={() => setPeekPage(idx)}
              aria-label={label}
              title={label}
            />
          ))}
        </div>
        <button
          type="button"
          className="peek-mode-btn"
          onClick={onExpand}
          aria-label="Switch to big notch"
          title="Expand notch"
        >
          <Maximize2 size={11} />
        </button>
      </div>

      {peekPage === 0 && (
        <div className="peek-page-anim" key="peek-0">
          <div className="peek-track-row">
            <div className={`peek-album ${track.color} ${playing ? 'is-playing' : ''}`}>
              <Music2 size={18} />
            </div>
            <div className="peek-track-meta">
              <strong>{track.title}</strong>
              <span>{track.artist}</span>
            </div>
            <span className="waveform peek-wave">
              <i />
              <i />
              <i />
              <i />
            </span>
          </div>
          <div className="peek-progress-wrap">
            <div
              className="progress-line clickable-progress"
              onClick={handleSeek}
              role="slider"
              aria-label="Track progress"
              aria-valuenow={Math.round(progress)}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <i style={{ width: `${progress}%` }} />
            </div>
            <div className="track-times">
              <span>1:42</span>
              <span>{track.duration}</span>
            </div>
          </div>
          <div className="peek-controls">
            <button onClick={prev} aria-label="Previous track">
              <SkipBack size={14} fill="currentColor" />
            </button>
            <button
              onClick={() => setPlaying(!playing)}
              aria-label={playing ? 'Pause' : 'Play'}
            >
              {playing ? (
                <Pause size={16} fill="currentColor" />
              ) : (
                <Play size={16} fill="currentColor" />
              )}
            </button>
            <button onClick={next} aria-label="Next track">
              <SkipForward size={14} fill="currentColor" />
            </button>
            <button
              type="button"
              className={`peek-output-icon ${outputHeadphones ? 'active' : ''}`}
              onClick={() => setOutputHeadphones(!outputHeadphones)}
              aria-label={outputHeadphones ? 'Bluetooth Headphones' : 'MacBook Speakers'}
              title={outputHeadphones ? 'Bluetooth Headphones' : 'MacBook Speakers'}
            >
              {outputHeadphones ? <Headphones size={13} /> : <Monitor size={13} />}
            </button>
          </div>
        </div>
      )}

      {peekPage === 1 && (
        <div className="peek-vitals-view">
          <button
            type="button"
            className="peek-vital-ring"
            onClick={() =>
              setHardwareIndex((hardwareIndex + 1) % HARDWARE_STATS.length)
            }
            aria-label="Cycle hardware metric"
          >
            <b>{stat.value}</b>
            <small>{stat.label}</small>
          </button>
          <div className="peek-vital-stats">
            <div>
              <small>CPU TEMP</small>
              <strong>{liveTemp}°C</strong>
            </div>
            <div>
              <small>CPU LOAD</small>
              <strong>{cpu}%</strong>
            </div>
            <span className="peek-vital-detail">{stat.detail}</span>
          </div>
        </div>
      )}

      {peekPage === 2 && (
        <div className="peek-timer-view">
          <div className="peek-timer-head">
            <small>FOCUS TIMER</small>
            <strong>{formatTime(timer)}</strong>
          </div>
          <div className="peek-timer-actions">
            <button
              type="button"
              onClick={() => setTimer(Math.max(60, timer - 60))}
              aria-label="Subtract 1 minute"
            >
              -1m
            </button>
            <button
              type="button"
              className="primary"
              onClick={() => setTimerRunning(!timerRunning)}
            >
              {timerRunning ? 'Pause' : 'Start'}
            </button>
            <button
              type="button"
              onClick={() => setTimer(Math.min(7200, timer + 60))}
              aria-label="Add 1 minute"
            >
              +1m
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function TimerDial({ timer, setTimer, running, setRunning }) {
  const presets = [1, 5, 15];
  const minutes = Math.max(1, Math.min(120, Math.round(timer / 60)));
  const dragRef = useRef(null);

  const updateFromClientX = (clientX) => {
    if (!dragRef.current) return;
    const delta = Math.round((dragRef.current.x - clientX) / 9);
    setTimer(Math.max(60, Math.min(7200, (dragRef.current.minutes + delta) * 60)));
  };

  const handlePointerDown = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = { x: e.clientX, minutes };
    setRunning(false);
  };

  const handlePointerMove = (e) => updateFromClientX(e.clientX);

  const handlePointerUp = () => {
    dragRef.current = null;
  };

  const handleWheel = (e) => {
    e.preventDefault();
    setRunning(false);
    setTimer(Math.max(60, Math.min(7200, timer + (e.deltaY > 0 ? 60 : -60))));
  };

  return (
    <div className="timer-dial">
      <small>WHEEL DIALER TIMER · DRAG OR SCROLL</small>
      <div
        className="dial-scale"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onWheel={handleWheel}
      >
        <div
          className="dial-ticks ruler-track"
          style={{ transform: `translateX(-${minutes * 13}px)` }}
        >
          {Array.from({ length: 121 }, (_, idx) => (
            <i
              key={idx}
              className={`${idx % 5 === 0 ? 'major ' : ''}${idx === minutes ? 'selected' : ''}`}
            />
          ))}
        </div>
        <span className="ruler-fade ruler-fade-left" />
        <span className="ruler-fade ruler-fade-right" />
        <span className="dial-pointer" />
      </div>
      <div className="dial-readout">
        <button onClick={() => setRunning(!running)}>
          {running ? 'Pause' : 'Start Timer'}
        </button>
        <strong>{formatTime(timer)}</strong>
      </div>
      <div className="timer-presets">
        {presets.map((preset) => (
          <button
            key={preset}
            onClick={() => {
              setTimer(preset * 60);
              setRunning(false);
            }}
          >
            {preset}m
          </button>
        ))}
        <button
          onClick={() => {
            setTimer(900);
            setRunning(false);
          }}
          aria-label="Reset timer"
        >
          <RotateCcw size={12} />
        </button>
      </div>
    </div>
  );
}

function TrayPanel() {
  return (
    <div className="tray-panel">
      <div className="drop-zone">
        <FileBox size={26} />
        <strong>Drop files here</strong>
        <span>Pin something for later · nothing is uploaded</span>
      </div>
      <div className="pinned-file">
        <span className="file-type">PDF</span>
        <div>
          <strong>lidZen-notes.pdf</strong>
          <small>Pinned just now</small>
        </div>
        <button>Open</button>
        <button>Reveal</button>
      </div>
    </div>
  );
}

function AudioPanel() {
  return (
    <div className="audio-panel">
      {['Google Chrome', 'Spotify', 'Safari'].map((app, idx) => (
        <div key={app} className="audio-row">
          <div className="audio-app">
            <span className={`app-badge badge-${idx}`}>
              <Volume2 size={14} />
            </span>
            <strong>{app}</strong>
          </div>
          <select
            aria-label={`${app} output device`}
            defaultValue={idx === 1 ? 'Bluetooth Headphones' : 'MacBook Speakers'}
          >
            <option>MacBook Speakers</option>
            <option>Bluetooth Headphones</option>
          </select>
          <div className="audio-meter">
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
          </div>
          <span className="volume-value">{idx === 1 ? '78%' : '100%'}</span>
          <button aria-label={`Mute ${app}`}>
            <Volume2 size={15} />
          </button>
        </div>
      ))}
    </div>
  );
}

function AiPanel() {
  return (
    <div className="ai-panel">
      {['Claude Code', 'Codex CLI'].map((tool, idx) => (
        <div key={tool} className="ai-card">
          <div className="ai-card-head">
            <span className="ai-dot">✦</span>
            <strong>{tool}</strong>
            <span className="running">RUNNING</span>
          </div>
          <div className="ai-amount">
            <b>{idx ? '38%' : '68%'}</b>
            <span>quota remaining</span>
          </div>
          <div className="quota-bar">
            <i style={{ width: idx ? '38%' : '68%' }} />
          </div>
          <small>Resets in 2h 14m 08s</small>
        </div>
      ))}
    </div>
  );
}

function Sparkline({ color = '#e6c994', data }) {
  const width = 160;
  const height = 28;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = Math.max(1, max - min);
  const points = data.map((val, idx) => {
    const x = (idx / (data.length - 1)) * width;
    const y = height - 4 - ((val - min) / range) * (height - 9);
    return [x, y];
  });

  const linePath = points
    .map(([x, y], i) => {
      if (i === 0) return `M ${x.toFixed(1)} ${y.toFixed(1)}`;
      const [px, py] = points[i - 1];
      const cx = ((px + x) / 2).toFixed(1);
      return `C ${cx} ${py.toFixed(1)}, ${cx} ${y.toFixed(1)}, ${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(' ');

  const areaPath = `${linePath} L ${width} ${height} L 0 ${height} Z`;
  const [lastX, lastY] = points[points.length - 1];
  const gradId = `spark-${color.replace('#', '')}`;

  return (
    <div className="sparkline-chart">
      <svg viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.32" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={areaPath} fill={`url(#${gradId})`} />
        <path
          d={linePath}
          fill="none"
          stroke={color}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <circle cx={lastX} cy={lastY} r="2.2" fill={color} />
      </svg>
    </div>
  );
}

function MenuPopover({ activeTab, setActiveTab, cpu, temp }) {
  const tempSeries = [44, 46, 45, 48, 47, 49, 46, 48, temp - 1, temp];
  const cpuSeries = [28, 34, 31, 42, 37, 45, 36, 41, Math.max(20, cpu - 4), cpu];

  return (
    <div className="menu-popover">
      <div className="popover-brand-head">
        <img src="/lidzen-logo.png" alt="lidZen" className="popover-brand-logo" />
        <div>
          <strong>lidZen</strong>
          <small>Local Telemetry</small>
        </div>
        <span className="popover-live-pill">
          <i /> LIVE
        </span>
      </div>
      <div className="popover-tabs">
        {['System', 'Power', 'Audio Routing', 'AI Agents'].map((tab) => (
          <button
            key={tab}
            className={activeTab === tab ? 'active' : ''}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>
      {activeTab === 'System' && (
        <div className="system-pane popover-pane-anim">
          <div className="about-mac">
            <div className="mac-mini">
              <Laptop size={18} />
            </div>
            <div>
              <strong>MacBook Pro</strong>
              <span>macOS 14.4 · Apple M3 Pro</span>
            </div>
            <span className="mac-calm-badge">CALM</span>
          </div>
          <div className="telemetry-grid">
            <div className="tel-card tel-amber">
              <small>CPU TEMP</small>
              <strong>{temp}°C</strong>
              <Sparkline color="#f59e0b" data={tempSeries} />
            </div>
            <div className="tel-card tel-blue">
              <small>CPU USAGE</small>
              <strong>{cpu}%</strong>
              <Sparkline color="#3b82f6" data={cpuSeries} />
            </div>
          </div>
          <div className="usage-row">
            <span>Memory Pressure</span>
            <strong>Low</strong>
            <div className="pressure pressure-stacked">
              <i className="seg-app" />
              <i className="seg-wired" />
              <i className="seg-cached" />
            </div>
          </div>
          <div className="memory-breakdown">
            <span>
              <em className="mem-dot app" /> App Memory <b>6.4 GB</b>
            </span>
            <span>
              <em className="mem-dot wired" /> Wired <b>2.1 GB</b>
            </span>
            <span>
              <em className="mem-dot cached" /> Cached <b>4.8 GB</b>
            </span>
          </div>
        </div>
      )}
      {activeTab === 'Power' && (
        <div className="power-pane">
          <div className="battery-big">
            <BatteryCharging size={22} />
            <strong>86%</strong>
            <span>Power source: Battery</span>
          </div>
          <div className="power-stats">
            <span>
              System wattage <b>12.4 W</b>
            </span>
            <span>
              Battery health <b>98%</b>
            </span>
            <span>
              Cycle count <b>42</b>
            </span>
          </div>
          <div className="power-chart">
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
          </div>
        </div>
      )}
      {activeTab === 'Audio Routing' && (
        <div className="audio-routing-pane">
          <div className="routing-heading">
            <div>
              <strong>Per-App Audio Routing</strong>
              <small>Native Core Audio · no virtual drivers</small>
            </div>
            <SlidersHorizontal size={16} />
          </div>
          <AudioPanel />
        </div>
      )}
      {activeTab === 'AI Agents' && (
        <div className="agents-pane">
          {AI_AGENTS.map((agent, idx) => (
            <div key={agent} className="agent-row">
              <span className="ai-dot">✦</span>
              <div>
                <strong>{agent}</strong>
                <small>{idx === 2 ? 'EXHAUSTED' : 'Resets in 2h 14m 08s'}</small>
              </div>
              <b>{idx === 2 ? '0%' : `${68 - idx * 9}%`}</b>
            </div>
          ))}
        </div>
      )}
      <div className="popover-vitals">
        <span>
          <Cpu size={13} /> CPU <b>{cpu}%</b>
        </span>
        <span>
          <Activity size={13} /> Memory <b>42%</b>
        </span>
        <span>
          <Gauge size={13} /> Disk <b>18%</b>
        </span>
        <span>
          <BatteryCharging size={13} /> Battery <b>86%</b>
        </span>
      </div>
    </div>
  );
}

function ChromeIcon() {
  return <span className="chrome-icon">●</span>;
}

const WALKTHROUGH_STEPS = [
  {
    badge: 'STEP 01 · BEFORE LIDZEN',
    title: 'An empty Mac notch.',
    detail:
      'You get no media controls, no system stats, no per-app audio, and no AI quota view.',
  },
  {
    badge: 'STEP 02 · ACTIVATE LIDZEN',
    title: 'Open lidZen once.',
    detail:
      'The notch picks up music and CPU temperature, and the lidZen icon shows up in your menu bar.',
  },
  {
    badge: 'STEP 03 · THE DYNAMIC NOTCH',
    title: 'Hover or click the notch.',
    detail:
      'Play or pause Spotify and Apple Music, check RAM, spin the timer, and view calendar holidays.',
  },
  {
    badge: 'STEP 04 · MENU BAR & BEYOND',
    title: 'Everything in your menu bar.',
    detail:
      'CPU graphs, per-app audio routing, AI agent quotas, and 0W lid-closed playback.',
  },
];

function HowItWorksVideo({ t }) {
  const [{ scene, progress: sceneProgress }, setPlayback] = useState({
    scene: 0,
    progress: 0,
  });
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = window.setInterval(() => {
      setPlayback((prev) => {
        if (prev.progress >= 100) {
          return { scene: (prev.scene + 1) % 4, progress: 0 };
        }
        return { ...prev, progress: prev.progress + 2.2 };
      });
    }, 100);
    return () => window.clearInterval(interval);
  }, [isPlaying]);

  const selectScene = (idx) => {
    setPlayback({ scene: idx, progress: 0 });
  };

  const stepInfo = WALKTHROUGH_STEPS[scene];
  const isActivated = scene >= 1;

  return (
    <section className="walkthrough-section section" id="how-it-works">
      <div className="section-heading centered">
        <div className="eyebrow blue">
          <span className="section-number">▶</span> {t.howEyebrow}
        </div>
        <h2>{t.howTitle}</h2>
        <p>{t.howSub}</p>
      </div>

      <div className="walkthrough-player">
        <div className={`wt-mac-screen scene-${scene} ${isActivated ? 'is-active' : 'is-boring'}`}>
          <div className="wt-wallpaper-waves" aria-hidden="true">
            <span className="wt-wave-blob blob-a" />
            <span className="wt-wave-blob blob-b" />
            <span className="wt-wave-blob blob-c" />
          </div>

          {/* Animated macOS Menu Bar */}
            <div className="wt-mac-menubar">
              <div className="wt-menu-left">
                <AppleIcon size={10} />
                <strong>Finder</strong>
                <span>File</span>
                <span>Edit</span>
                <span>View</span>
                <span>Go</span>
                <span>Window</span>
                <span>Help</span>
              </div>

              {/* Dynamic Notch inside the video */}
              <div className={`wt-video-notch ${scene === 2 ? 'expanded' : ''} ${isActivated ? 'alive' : 'dead'}`}>
                {!isActivated && <span className="wt-dead-cam" />}
                {isActivated && scene !== 2 && (
                  <div className="wt-notch-mini-bar">
                    <span className="wt-mini-art">
                      <Music2 size={10} />
                    </span>
                    <span className="waveform wt-wave-sm">
                      <i />
                      <i />
                      <i />
                      <i />
                    </span>
                    <span className="wt-mini-temp">48°</span>
                  </div>
                )}
                {scene === 2 && (
                  <div className="wt-notch-studio-preview">
                    <div className="wt-nsp-left">
                      <div className="wt-nsp-art">
                        <Music2 size={16} />
                      </div>
                      <div>
                        <strong>Midnight City</strong>
                        <small>M83 · 1:42 / 4:03</small>
                      </div>
                    </div>
                    <div className="wt-nsp-ring">
                      <b>70%</b>
                      <small>RAM</small>
                    </div>
                    <div className="wt-nsp-cal">
                      <strong>Dec 2026</strong>
                      <small>10 · Holiday</small>
                    </div>
                  </div>
                )}
              </div>

              <div className="wt-menu-right">
                <span>86%</span>
                <span className="wt-menu-icon-txt">◔</span>
                {isActivated && (
                  <span className={`wt-menu-lidzen ${scene === 3 ? 'highlighted' : ''}`}>
                    <img src="/lidzen-logo.png" alt="lidZen" />
                  </span>
                )}
                <span>Tue Dec 6 · 9:41 AM</span>
              </div>
            </div>

            {/* Realistic Multi-Window macOS Desktop */}
            <div className="wt-mac-body">
              <div className="wt-windows-grid">
                <div className="wt-mac-win wt-win-safari">
                  <div className="wt-win-head">
                    <div className="mac-traffic">
                      <i className="tl-red" />
                      <i className="tl-yellow" />
                      <i className="tl-green" />
                    </div>
                    <span className="wt-url-pill">
                      {isActivated ? 'lidzen.app/workspace' : 'apple.com/macos'}
                    </span>
                  </div>
                  <div className="wt-safari-layout">
                    <div className="wt-safari-side">
                      <small>WORKSPACE</small>
                      <span className="active">Overview</span>
                      <span>Audio Taps</span>
                      <span>IOKit Vitals</span>
                      <span>AI Quotas</span>
                    </div>
                    <div className="wt-safari-main">
                      {!isActivated ? (
                        <div className="wt-boring-state">
                          <span className="wt-boring-tag">WITHOUT LIDZEN</span>
                          <strong>Dead notch. Scattered windows.</strong>
                          <p>
                            Checking CPU temp, switching speaker output, or tracking AI limits means juggling extra apps.
                          </p>
                        </div>
                      ) : (
                        <div className="wt-glow-state">
                          <span className="wt-glow-tag">LIDZEN ACTIVE</span>
                          <strong>Zero-driver per-app audio &amp; live notch.</strong>
                          <p>
                            Every Mac vital, media control, timer, and AI quota lives quietly in your notch and menu bar.
                          </p>
                          <div className="wt-glow-pills">
                            <span>♪ Spotify → Headphones</span>
                            <span>48°C · 35% CPU</span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="wt-mac-win wt-win-notes">
                  <div className="wt-win-head">
                    <div className="mac-traffic">
                      <i className="tl-red" />
                      <i className="tl-yellow" />
                      <i className="tl-green" />
                    </div>
                    <span>Notes (Today)</span>
                  </div>
                  <div className="wt-notes-list">
                    <strong>Daily Flow</strong>
                    <span>✓ Finish Core Audio taps</span>
                    <span>✓ Check Claude Code quota</span>
                    <span>○ Focus sprint (15:00)</span>
                  </div>
                </div>

                <div className="wt-mac-win wt-win-term">
                  <div className="wt-win-head">
                    <div className="mac-traffic">
                      <i className="tl-red" />
                      <i className="tl-yellow" />
                      <i className="tl-green" />
                    </div>
                    <span>priya@MacBook-Pro (zsh)</span>
                  </div>
                  <div className="wt-term-lines">
                    <div>
                      <b>~/lidzen</b> swift build -c release
                    </div>
                    <div className="muted">✓ Build complete! (1.42s)</div>
                    <div>
                      <b>~/lidzen</b> {isActivated ? 'lidZen running · 0W lid-closed' : 'waiting for lidZen...'}
                    </div>
                  </div>
                </div>
              </div>

              {/* Menu Bar Popover in Scene 3 */}
              {scene === 3 && (
                <div className="wt-video-popover">
                  <div className="wt-pop-tabs">
                    <span className="active">System</span>
                    <span>Power</span>
                    <span>Audio</span>
                    <span>AI</span>
                  </div>
                  <div className="wt-pop-metrics">
                    <div>
                      <small>CPU TEMP</small>
                      <strong>48°C</strong>
                      <Sparkline color="#e6c994" data={[44, 46, 45, 48, 47, 49, 48]} />
                    </div>
                    <div>
                      <small>CPU USAGE</small>
                      <strong>35%</strong>
                      <Sparkline color="#5f96ff" data={[28, 34, 31, 40, 36, 38, 35]} />
                    </div>
                  </div>
                  <div className="wt-pop-foot">
                    <span>✓ Per-App Audio Active</span>
                    <span>68% AI Quota</span>
                  </div>
                </div>
              )}

              {/* Realistic macOS Dock */}
              <div className="wt-mac-dock">
                <span className="wt-dock-app finder">◠‿◠</span>
                <span className="wt-dock-app safari">🧭</span>
                <span className="wt-dock-app notes">📝</span>
                <span className="wt-dock-app term">&gt;_</span>
                <span className="wt-dock-app music">♫</span>
                <span className={`wt-dock-app lidzen ${scene === 1 ? 'launching' : ''}`}>
                  <img src="/lidzen-logo.png" alt="lidZen" />
                  {isActivated && <i />}
                </span>
              </div>

              {/* Animated Cursor */}
              <div className={`wt-cursor pos-${scene}`} aria-hidden="true">
                <svg width="18" height="22" viewBox="0 0 18 22" fill="none">
                  <path
                    d="M1 1L7 19L10.2 11.8L17 9L1 1Z"
                    fill="#ffffff"
                    stroke="#0f172a"
                    strokeWidth="1.6"
                    strokeLinejoin="round"
                  />
                </svg>
                {scene > 0 && <span className="wt-cursor-ring" />}
              </div>
            </div>
          </div>

        <div className="walkthrough-hud">
          {/* Step-by-Step Narrator Callout */}
          <div className="wt-narrator" key={`nar-${scene}`}>
            <span className="wt-narrator-badge">{stepInfo.badge}</span>
            <div className="wt-narrator-text">
              <strong>{stepInfo.title}</strong>
              <span>{stepInfo.detail}</span>
            </div>
          </div>

          <div className="walkthrough-controls">
            <button
              type="button"
              className="wt-play-btn"
              onClick={() => setIsPlaying(!isPlaying)}
              aria-label={isPlaying ? 'Pause video' : 'Play video'}
            >
              {isPlaying ? <Pause size={15} /> : <Play size={15} />}
            </button>
            <div className="wt-chapters">
              {t.howChapters.map((label, idx) => (
                <button
                  key={label}
                  type="button"
                  className={`wt-chapter ${scene === idx ? 'active' : ''}`}
                  onClick={() => selectScene(idx)}
                >
                  <span>{label}</span>
                  <div className="wt-chapter-bar">
                    <i
                      style={{
                        width:
                          scene === idx
                            ? `${sceneProgress}%`
                            : scene > idx
                              ? '100%'
                              : '0%',
                      }}
                    />
                  </div>
                </button>
              ))}
            </div>
            <button
              type="button"
              className="wt-restart-btn"
              onClick={() => {
                selectScene(0);
                setIsPlaying(true);
              }}
              aria-label="Restart walkthrough"
              title="Restart"
            >
              <RotateCcw size={14} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function AppleIcon({ size = 14 }) {
  return (
    <svg
      width={Math.round(size * (17 / 21))}
      height={size}
      viewBox="19 15 17 21"
      fill="currentColor"
      aria-hidden="true"
      style={{ flexShrink: 0, marginTop: '-1px' }}
    >
      <path
        d="M28.2226562,20.3846154 C29.0546875,20.3846154 30.0976562,19.8048315 30.71875,19.0317864 C31.28125,18.3312142 31.6914062,17.352829 31.6914062,16.3744437 C31.6914062,16.2415766 31.6796875,16.1087095 31.65625,16 C30.7304687,16.0362365 29.6171875,16.640178 28.9492187,17.4494596 C28.421875,18.06548 27.9414062,19.0317864 27.9414062,20.0222505 C27.9414062,20.1671964 27.9648438,20.3121424 27.9765625,20.3604577 C28.0351562,20.3725366 28.1289062,20.3846154 28.2226562,20.3846154 Z M25.2929688,35 C26.4296875,35 26.9335938,34.214876 28.3515625,34.214876 C29.7929688,34.214876 30.109375,34.9758423 31.375,34.9758423 C32.6171875,34.9758423 33.4492188,33.792117 34.234375,32.6325493 C35.1132812,31.3038779 35.4765625,29.9993643 35.5,29.9389701 C35.4179688,29.9148125 33.0390625,28.9122695 33.0390625,26.0979021 C33.0390625,23.6579784 34.9140625,22.5588048 35.0195312,22.474253 C33.7773438,20.6382708 31.890625,20.5899555 31.375,20.5899555 C29.9804688,20.5899555 28.84375,21.4596313 28.1289062,21.4596313 C27.3554688,21.4596313 26.3359375,20.6382708 25.1289062,20.6382708 C22.8320312,20.6382708 20.5,22.5950413 20.5,26.2911634 C20.5,28.5861411 21.3671875,31.013986 22.4335938,32.5842339 C23.3476562,33.9129053 24.1445312,35 25.2929688,35 Z"
        fillRule="nonzero"
      />
    </svg>
  );
}

export default function App() {
  const [theme, setTheme] = useState('light');
  const [licenseTier, setLicenseTier] = useState('one');
  const [lang, setLang] = useState('en');
  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef(null);
  const [notchState, setNotchState] = useState('collapsed');
  const [notchOpenMode, setNotchOpenMode] = useState('peek');
  const [notchPinned, setNotchPinned] = useState(false);
  const notchRef = useRef(null);
  const [notchTab, setNotchTab] = useState('Need');
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuTab, setMenuTab] = useState('System');
  const [playing, setPlaying] = useState(true);
  const [trackIndex, setTrackIndex] = useState(0);
  const [progress, setProgress] = useState(42);
  const [featureIndex, setFeatureIndex] = useState(0);
  const [activeWidget, setActiveWidget] = useState('Calendar');
  const [hardwareIndex, setHardwareIndex] = useState(0);
  const [timer, setTimer] = useState(900);
  const [timerRunning, setTimerRunning] = useState(false);
  const [modules, setModules] = useState({
    Notch: true,
    'Menu Bar Monitor': true,
    'Per-App Audio': false,
    'AI Agents Monitor': true,
  });
  const [openFaq, setOpenFaq] = useState(0);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setTick((prev) => prev + 1);
      setProgress((prev) => (playing ? (prev >= 99 ? 0 : prev + 0.4) : prev));
      setTimer((prev) => (timerRunning && prev > 0 ? prev - 1 : prev));
    }, 1000);
    return () => window.clearInterval(id);
  }, [playing, timerRunning]);

  useEffect(() => {
    if (notchState === 'collapsed') return;
    const handlePointerDown = (e) => {
      if (notchRef.current && !notchRef.current.contains(e.target) && !notchPinned) {
        setNotchState('collapsed');
      }
    };
    document.addEventListener('pointerdown', handlePointerDown);
    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, [notchState, notchPinned]);

  useEffect(() => {
    if (!langOpen) return;
    const handleOutside = (e) => {
      if (langRef.current && !langRef.current.contains(e.target)) {
        setLangOpen(false);
      }
    };
    document.addEventListener('pointerdown', handleOutside);
    return () => document.removeEventListener('pointerdown', handleOutside);
  }, [langOpen]);

  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;
  const activeLang = LANGUAGES.find((l) => l.code === lang) || LANGUAGES[0];
  const priceText = licenseTier === 'one' ? '₹699' : '₹999';
  const currentTrack = TRACKS[trackIndex];
  const cpu = 38 + Math.round(Math.sin(tick / 4) * 8);
  const temp = 48 + Math.round(Math.sin(tick / 3) * 2);

  const toggleModule = (name) =>
    setModules((prev) => ({ ...prev, [name]: !prev[name] }));

  const handleNotchEnter = () => {
    if (notchState === 'collapsed') {
      setNotchState(notchOpenMode);
    }
  };

  return (
    <main className="site-shell" data-theme={theme}>
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <header className="topbar">
        <a className="brand" href="#top" aria-label="lidZen home">
          <img src="/lidzen-logo.png" alt="lidZen logo" className="brand-logo" />
          <span>lidZen</span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {NAV_LINKS.map((item, idx) => (
            <a key={item} href={`#${item.toLowerCase().replace(' ', '-')}`}>
              {t.nav[idx]}
            </a>
          ))}
        </nav>
        <div className="lang-switcher" ref={langRef}>
          <button
            type="button"
            className={`lang-trigger ${langOpen ? 'open' : ''}`}
            onClick={() => setLangOpen(!langOpen)}
            aria-expanded={langOpen}
            aria-label="Select language"
          >
            <span className="lang-code">{activeLang.short}</span>
            <span>{activeLang.label}</span>
            {langOpen ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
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
        <button
          type="button"
          className="theme-toggle"
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
        >
          {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
        </button>
        <a className="button button-small button-obsidian" href="#pricing">
          <AppleIcon size={12} /> {t.buyCta} · {priceText}
        </a>
        <button className="mobile-menu" aria-label="Open navigation">
          <Menu size={20} />
        </button>
      </header>

      <section className="hero section" id="top">
        <div className="hero-copy reveal-in">
          <div className="eyebrow">
            <span className="status-dot" /> {t.heroEyebrow[0]} <span>•</span>{' '}
            {t.heroEyebrow[1]} <span>•</span> {t.heroEyebrow[2]}
          </div>
          <h1 className="hero-animated-title">
            <span className="hero-intro-line">{t.heroLine1}</span>
            <br />
            <span className="dead-notch">{t.heroDeadNotch}</span>{' '}
            <span className="hero-icon">
              <img src="/lidzen-logo.png" alt="lidZen" className="hero-logo-img" />
            </span>{' '}
            <span className="gradient-text hero-lidzen-word">lidZen.</span>
          </h1>
          <div className="rotating-label">
            <span className="label-line" /> {t.heroDynamicNotch}{' '}
            <ChevronDown size={15} />
          </div>
          <p className="hero-subtitle">{t.heroSubtitle}</p>
          <div className="hero-actions">
            <a className="button button-obsidian" href={SITE_CONFIG.downloadUrl}>
              <AppleIcon size={15} /> {t.buyCta} · {priceText}
            </a>
            <a className="button button-ghost" href="#demo">
              {t.demoBtn} <ArrowDownRight size={16} />
            </a>
          </div>
          <div className="hero-note">
            <Check size={14} /> {t.heroNote[0]} <span>·</span> {t.heroNote[1]}{' '}
            <span>·</span> {t.heroNote[2]} <span>·</span> {t.heroNote[3]}
          </div>
        </div>

        <div className="hero-visual" aria-label="A floating MacBook with the lidZen notch">
          <div className="orbit orbit-a" />
          <div className="orbit orbit-b" />
          <div className="macbook-hero">
            <div className="mac-screen">
              <div className="screen-top">
                <span>9:41</span>
                <span>••• ◉</span>
              </div>
              <div className="screen-wallpaper">
                <div className="desktop-card">
                  <Activity size={16} />
                  <span>{t.systemCalm}</span>
                  <strong>42%</strong>
                </div>
              </div>
              <div className="screen-notch">
                <span className="mini-wave">
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                </span>
                <span>{formatTime(timer)}</span>
              </div>
            </div>
            <div className="mac-base">
              <div className="keyboard" />
              <div className="trackpad" />
            </div>
          </div>
          <div className="float-chip chip-temp">
            <span className="chip-icon amber">
              <Zap size={13} />
            </span>
            <div>
              <small>{t.chipTemp}</small>
              <strong>{temp}°C</strong>
            </div>
          </div>
          <div className="float-chip chip-audio">
            <span className="chip-icon blue">
              <Volume2 size={13} />
            </span>
            <div>
              <small>{t.chipAudio}</small>
              <strong>{currentTrack.title}</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="demo-section section" id="demo">
        <div className="section-heading centered">
          <div className="eyebrow gold">
            <span className="section-number">01</span> {t.demoEyebrow}
          </div>
          <h2>{t.demoTitle}</h2>
          <p>{t.demoSubtitle}</p>
        </div>
        <div className="demo-hints">
          <span>{t.demoHints[0]}</span>
          <span>{t.demoHints[1]}</span>
          <span>{t.demoHints[2]}</span>
          <span className="sim-label">{t.simLabel}</span>
        </div>
        <div className="desktop-demo">
          <div className="fake-menu">
            <span className="apple-dot" aria-hidden="true">
              <svg width="11" height="13" viewBox="0 0 170 170" fill="currentColor">
                <path d="M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.19-2.12-9.97-3.17-14.34-3.17-4.58 0-9.49 1.05-14.75 3.17-5.26 2.13-9.5 3.24-12.74 3.35-4.35.13-9.13-1.9-14.34-6.08-3.69-3.03-7.61-7.82-11.77-14.37-5.05-7.88-9.16-16.82-12.33-26.82-3.17-10-4.76-19.69-4.76-29.07 0-10.75 2.34-19.99 7.03-27.71 4.69-7.72 10.95-13.56 18.78-17.52 7.83-3.96 15.93-6.01 24.31-6.15 4.74 0 10.33 1.37 16.77 4.12 6.44 2.75 10.58 4.18 12.42 4.3 1.48 0 6.13-1.66 13.94-4.97 7.81-3.31 14.37-4.71 19.68-4.2 14.56 1.18 25.51 6.91 32.85 17.2-13 7.88-19.38 18.92-19.14 33.12.24 11.07 4.28 20.31 12.11 27.72 5.41 5.14 11.79 8.51 19.14 10.11-.97 2.95-2.06 5.95-3.3 9.01zM119.22 31.01c0 8.59-3.14 16.61-9.41 24.06-7.55 8.83-16.67 13.93-26.58 13.13-.13-1.01-.2-2.07-.2-3.18 0-8.24 3.59-17.06 10.02-24.33 3.22-3.69 7.31-6.75 12.28-9.18 4.97-2.43 9.67-3.77 14.1-4.01.13 1.18.2 2.35.2 3.51z" />
              </svg>
            </span>
            <span className="menu-app-name">Finder</span>
            <span>File</span>
            <span>Edit</span>
            <span>View</span>
            <span>Go</span>
            <span>Window</span>
            <span>Help</span>
            <span className="menu-spacer" />
            <span className="menu-status-item">86%</span>
            <span className="menu-status-icon" aria-hidden="true">
              <svg width="13" height="10" viewBox="0 0 16 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                <path d="M1.5 4.2a10 10 0 0 1 13 0" />
                <path d="M4.2 7a6 6 0 0 1 7.6 0" />
                <circle cx="8" cy="10" r="1" fill="currentColor" stroke="none" />
              </svg>
            </span>
            <span className="menu-status-icon" aria-hidden="true">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
            </span>
            <button
              className={`menu-trigger ${menuOpen ? 'active' : ''}`}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Open lidZen menu"
            >
              <img src="/lidzen-logo.png" alt="" className="menu-logo-img" />
            </button>
            <span className="menu-clock">Tue Dec 6 &nbsp;9:41 AM</span>
          </div>

          {menuOpen && (
            <MenuPopover
              activeTab={menuTab}
              setActiveTab={setMenuTab}
              cpu={cpu}
              temp={temp}
            />
          )}

          <div className="fake-desktop">
            <div className="wallpaper-orb orb-one" />
            <div className="wallpaper-orb orb-two" />

            <div className="mac-desktop-windows" aria-hidden="true">
              <div className="mac-win mac-win-browser">
                <div className="mac-win-bar">
                  <div className="mac-traffic">
                    <i className="tl-red" />
                    <i className="tl-yellow" />
                    <i className="tl-green" />
                  </div>
                  <div className="mac-url-bar">lidzen.app/docs/core-audio</div>
                </div>
                <div className="mac-win-body mac-browser-body">
                  <div className="mac-browser-sidebar">
                    <span className="sidebar-label">WORKSPACE</span>
                    <div className="sidebar-item active">Overview</div>
                    <div className="sidebar-item">Audio Taps</div>
                    <div className="sidebar-item">IOKit Vitals</div>
                    <div className="sidebar-item">Lid-Closed</div>
                  </div>
                  <div className="mac-browser-content">
                    <div className="browser-kicker">NATIVE ARCHITECTURE</div>
                    <h4>Zero-driver per-app audio routing</h4>
                    <p>
                      macOS 14.4 introduced Core Audio Process Taps, allowing native
                      per-application audio capture and output routing without kernel
                      extensions or virtual devices.
                    </p>
                    <div className="browser-card-preview">
                      <div>
                        <small>ACTIVE TAP</small>
                        <strong>Spotify → Bluetooth Headphones</strong>
                      </div>
                      <span className="preview-pill">1.2 ms</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mac-win mac-win-notes">
                <div className="mac-win-bar">
                  <div className="mac-traffic">
                    <i className="tl-red" />
                    <i className="tl-yellow" />
                    <i className="tl-green" />
                  </div>
                  <span className="mac-win-title">Notes (Release 1.4)</span>
                </div>
                <div className="mac-notes-body">
                  <strong>Ship checklist</strong>
                  <div className="note-line done">
                    <span>✓</span> Dynamic Notch peek &amp; studio states
                  </div>
                  <div className="note-line done">
                    <span>✓</span> Wheel timer dialer + countdown
                  </div>
                  <div className="note-line">
                    <span>○</span> Verify M4 thermal sensor offsets
                  </div>
                </div>
              </div>

              <div className="mac-win mac-win-terminal">
                <div className="mac-win-bar">
                  <div className="mac-traffic">
                    <i className="tl-red" />
                    <i className="tl-yellow" />
                    <i className="tl-green" />
                  </div>
                  <span className="mac-win-title">priya@MacBook-Pro (zsh)</span>
                </div>
                <div className="mac-term-body">
                  <div>
                    <span className="term-prompt">~/code/lidzen</span> swift build -c release
                  </div>
                  <div className="term-muted">Building for production...</div>
                  <div className="term-green">✓ Build complete! (1.42s)</div>
                  <div>
                    <span className="term-prompt">~/code/lidzen</span> open lidZen.app
                    <span className="term-cursor" />
                  </div>
                </div>
              </div>
            </div>

            <div className="dock">
              <div className="dock-icon dock-finder" title="Finder">
                <span className="finder-face">◠‿◠</span>
                <i className="dock-dot" />
              </div>
              <div className="dock-icon dock-safari" title="Safari">
                <span>🧭</span>
                <i className="dock-dot" />
              </div>
              <div className="dock-icon dock-notes" title="Notes">
                <span>📝</span>
                <i className="dock-dot" />
              </div>
              <div className="dock-icon dock-terminal" title="Terminal">
                <span>&gt;_</span>
                <i className="dock-dot" />
              </div>
              <div className="dock-icon dock-music" title="Music">
                <span>♫</span>
                <i className="dock-dot" />
              </div>
              <div className="dock-icon dock-lidzen" title="lidZen">
                <img src="/lidzen-logo.png" alt="lidZen" />
                <i className="dock-dot" />
              </div>
              <div className="dock-divider" />
              <div className="dock-icon dock-settings" title="Settings">
                <span>⚙</span>
              </div>
              <div className="dock-icon dock-trash" title="Trash">
                <span>🗑</span>
              </div>
            </div>
          </div>

          <div
            ref={notchRef}
            className={`notch-demo notch-${notchState} ${notchPinned ? 'is-pinned' : ''} ${playing ? 'is-playing' : ''}`}
            onMouseEnter={handleNotchEnter}
          >
            <span className="notch-ear notch-ear-left" aria-hidden="true" />
            <span className="notch-ear notch-ear-right" aria-hidden="true" />
            <button
              className="notch-collapsed"
              onClick={() =>
                setNotchState(notchState === 'collapsed' ? notchOpenMode : 'collapsed')
              }
              aria-expanded={notchState !== 'collapsed'}
              aria-label="Toggle interactive notch"
            >
              <span className="album-art">
                {timerRunning ? <Sparkles size={12} /> : <Music2 size={12} />}
              </span>
              <span className="waveform">
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
              </span>
              <span className="timer-badge">
                {timerRunning ? formatTime(timer) : '60°'}
              </span>
            </button>

            <div
              className={`notch-panel ${notchState} ${
                notchState !== 'collapsed' ? 'open' : ''
              }`}
            >
              {notchState === 'peek' && (
                <QuickPeek
                  track={currentTrack}
                  playing={playing}
                  setPlaying={setPlaying}
                  progress={progress}
                  setProgress={setProgress}
                  next={() => setTrackIndex((trackIndex + 1) % TRACKS.length)}
                  prev={() =>
                    setTrackIndex((trackIndex - 1 + TRACKS.length) % TRACKS.length)
                  }
                  hardwareIndex={hardwareIndex}
                  setHardwareIndex={setHardwareIndex}
                  cpu={cpu}
                  liveTemp={temp}
                  timer={timer}
                  setTimer={setTimer}
                  timerRunning={timerRunning}
                  setTimerRunning={setTimerRunning}
                  onExpand={() => {
                    setNotchOpenMode('studio');
                    setNotchState('studio');
                  }}
                />
              )}
              {notchState === 'studio' && (
                <>
                  <div className="studio-head">
                    <div className="notch-tabs">
                      <span className="notch-brand-pill" aria-hidden="true">
                        <img src="/lidzen-logo.png" alt="" />
                      </span>
                      {['Need', 'Tray', 'AI'].map((tab) => (
                        <button
                          key={tab}
                          className={notchTab === tab ? 'active' : ''}
                          onClick={() => setNotchTab(tab)}
                        >
                          {tab}
                        </button>
                      ))}
                    </div>
                    <div className="studio-controls">
                      <button
                        onClick={() => {
                          setNotchOpenMode('peek');
                          setNotchState('peek');
                        }}
                        aria-label="Collapse to compact notch"
                        title="Compact view"
                      >
                        <Minimize2 size={12} />
                      </button>
                      <button
                        onClick={() => setNotchPinned(!notchPinned)}
                        className={notchPinned ? 'active' : ''}
                        aria-label={notchPinned ? 'Unpin notch' : 'Pin notch'}
                      >
                        <Pin size={12} /> {notchPinned ? 'Pinned' : 'Pin'}
                      </button>
                      <button
                        onClick={() => setActiveWidget('Quick Notes')}
                        aria-label="Open notch settings"
                      >
                        <Settings2 size={13} />
                      </button>
                    </div>
                  </div>

                  {notchTab === 'Need' && (
                    <StudioPanel
                      playing={playing}
                      setPlaying={setPlaying}
                      track={currentTrack}
                      progress={progress}
                      next={() => setTrackIndex((trackIndex + 1) % TRACKS.length)}
                      prev={() =>
                        setTrackIndex((trackIndex - 1 + TRACKS.length) % TRACKS.length)
                      }
                      timer={timer}
                      setTimer={setTimer}
                      timerRunning={timerRunning}
                      setTimerRunning={setTimerRunning}
                      activeWidget={activeWidget}
                      setActiveWidget={setActiveWidget}
                      hardwareIndex={hardwareIndex}
                      setHardwareIndex={setHardwareIndex}
                    />
                  )}
                  {notchTab === 'Tray' && <TrayPanel />}
                  {notchTab === 'AI' && <AiPanel />}
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      <HowItWorksVideo t={t} />

      <section className="feature-section section" id="features">
        <div className="section-heading">
          <div className="eyebrow blue">
            <span className="section-number">02</span> {t.featuresEyebrow}
          </div>
          <h2>
            {t.featuresTitle1}
            <br />
            <span className="muted-heading">{t.featuresTitle2}</span>
          </h2>
        </div>

        <div className="feature-layout">
          <div className="feature-tabs">
            {t.features.map((feature, idx) => (
              <button
                key={feature.id}
                className={featureIndex === idx ? 'feature-tab active' : 'feature-tab'}
                onClick={() => setFeatureIndex(idx)}
              >
                <span>{feature.kicker}</span>
                <strong>{feature.label}</strong>
                <ChevronRight size={17} />
              </button>
            ))}
          </div>

          <div className="feature-card">
            <div className="feature-card-top">
              <span className="eyebrow blue">
                {t.features[featureIndex].kicker} / {t.features[featureIndex].label}
              </span>
              <span className="feature-counter">
                0{featureIndex + 1} <span>/ 05</span>
              </span>
            </div>
            <h3>{t.features[featureIndex].title}</h3>
            <p>{t.features[featureIndex].body}</p>
            <ul>
              {t.features[featureIndex].points.map((point) => (
                <li key={point}>
                  <Check size={15} /> {point}
                </li>
              ))}
            </ul>
            <div className={`feature-visual visual-${t.features[featureIndex].id}`}>
              <div className="visual-glow" />
              {featureIndex === 0 && (
                <>
                  <div className="visual-ring">
                    <span>42%</span>
                    <small>CPU</small>
                  </div>
                  <div className="visual-pill">
                    <Music2 size={14} /> Midnight City <span>0:23</span>
                  </div>
                </>
              )}
              {featureIndex === 1 && (
                <>
                  <div className="route-row">
                    <span>
                      <ChromeIcon /> Chrome
                    </span>
                    <strong>Headphones</strong>
                    <div className="mini-meter">
                      <i />
                      <i />
                      <i />
                      <i />
                      <i />
                    </div>
                  </div>
                  <div className="route-row">
                    <span>
                      <Music2 size={16} /> Spotify
                    </span>
                    <strong>MacBook Speakers</strong>
                    <div className="mini-meter green">
                      <i />
                      <i />
                      <i />
                      <i />
                      <i />
                    </div>
                  </div>
                </>
              )}
              {featureIndex > 1 && (
                <div className="large-stat">
                  <span>
                    {featureIndex === 2 ? '48°C' : featureIndex === 3 ? '68%' : '0W'}
                  </span>
                  <small>
                    {featureIndex === 2
                      ? 'GPU temperature'
                      : featureIndex === 3
                        ? 'quota remaining'
                        : 'display power'}
                  </small>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="pricing-section section" id="pricing">
        <div className="pricing-card">
          <div className="pricing-left">
            <span className="pricing-eyebrow">PRICING</span>
            <h2>
              Pay once.
              <br />
              Keep it.
            </h2>
            <p className="pricing-sub">
              No subscriptions or tiers. Every feature works on one Mac or two.
            </p>
            <div className="pricing-grid">
              <div className="pricing-mini-card">
                <span className="pricing-mini-icon">
                  <LayoutGrid size={14} />
                </span>
                <strong>Every feature</strong>
                <p>
                  Includes Dynamic Notch, Per-App Audio, Live Hardware, and AI Quotas.
                </p>
              </div>
              <div className="pricing-mini-card">
                <span className="pricing-mini-icon">
                  <InfinityIcon size={14} />
                </span>
                <strong>Yours to keep</strong>
                <p>One payment. No subscription, no renewals.</p>
              </div>
              <div className="pricing-mini-card">
                <span className="pricing-mini-icon">
                  <RefreshCw size={14} />
                </span>
                <strong>Free updates</strong>
                <p>Every lidZen 1.x update, installed when you choose.</p>
              </div>
              <div className="pricing-mini-card">
                <span className="pricing-mini-icon">
                  <Laptop size={14} />
                </span>
                <strong>{licenseTier === 'one' ? 'One Mac' : 'Two Macs'}</strong>
                <p>Moving to a new Mac? Move the license in seconds.</p>
              </div>
            </div>
            <div className="pricing-trust">
              <span>
                <ShieldCheck size={13} /> Gatekeeper Ready
              </span>
              <span>
                <Download size={13} /> 18 MB download
              </span>
              <span>
                <AppleIcon size={12} /> macOS 14.4 or later
              </span>
            </div>
          </div>

          <div className="pricing-right">
            <img src="/lidzen-logo.png" alt="lidZen" className="pricing-logo" />
            <div className="pricing-toggle" role="group" aria-label="License count">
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
              </button>
            </div>
            <div className="pricing-amount">{priceText}</div>
            <span className="pricing-note">
              one-time purchase, plus tax where it applies
            </span>
            <a className="button button-obsidian pricing-cta" href={SITE_CONFIG.downloadUrl}>
              <AppleIcon size={14} /> {t.buyCta} · {priceText}
              <span className="cta-arrow-circle">
                <ArrowRight size={12} />
              </span>
            </a>
          </div>
        </div>
      </section>

      <section className="privacy-section section" id="privacy">
        <div className="privacy-copy">
          <div className="eyebrow gold">
            <ShieldCheck size={15} /> {t.privacyEyebrow}
          </div>
          <h2>
            {t.privacyTitle1}
            <br />
            {t.privacyTitle2}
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
        </div>

        <div className="module-card">
          <div className="module-card-heading">
            <span>{t.modulesHeading}</span>
            <small>{t.modulesSub}</small>
          </div>
          {Object.entries(modules).map(([name, enabled]) => (
            <button
              key={name}
              className="module-row"
              onClick={() => toggleModule(name)}
            >
              <span className={`module-icon ${enabled ? 'enabled' : ''}`}>
                {name === 'Notch' ? (
                  <Sparkles size={15} />
                ) : name === 'Menu Bar Monitor' ? (
                  <Monitor size={15} />
                ) : name === 'Per-App Audio' ? (
                  <Headphones size={15} />
                ) : (
                  <Activity size={15} />
                )}
              </span>
              <span>{name}</span>
              <span className={`toggle ${enabled ? 'on' : ''}`}>
                <i />
              </span>
            </button>
          ))}
          <div className="module-foot">
            <Check size={14} /> {t.modulesFoot}
          </div>
        </div>
      </section>

      <section className="requirements section">
        <div className="requirement-card">
          <div className="requirement-icon">
            <Laptop size={24} />
          </div>
          <div>
            <span className="eyebrow blue">{t.reqEyebrow}</span>
            <h3>{t.reqTitle}</h3>
            <p>{t.reqBody}</p>
          </div>
          <ArrowRight size={22} />
        </div>
      </section>

      <section className="faq-section section" id="faq">
        <div className="section-heading">
          <div className="eyebrow blue">
            <CircleHelp size={15} /> {t.faqEyebrow}
          </div>
          <h2>{t.faqTitle}</h2>
        </div>
        <div className="faq-list">
          {t.faqs.map(([question, answer], idx) => (
            <div
              key={question}
              className={`faq-item ${openFaq === idx ? 'open' : ''}`}
            >
              <button onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}>
                <span>0{idx + 1}</span>
                <strong>{question}</strong>
                <ChevronDown size={18} />
              </button>
              {openFaq === idx && <p>{answer}</p>}
            </div>
          ))}
        </div>
      </section>

      <section className="install-section section" id="download">
        <div className="section-heading centered">
          <div className="eyebrow gold">
            <Download size={15} /> {t.installEyebrow}
          </div>
          <h2>{t.installTitle}</h2>
          <p>{t.installSub}</p>
        </div>
        <div className="install-steps">
          <div>
            <span>01</span>
            <div className="step-icon">
              <Download size={20} />
            </div>
            <h3>{t.installSteps[0][0]}</h3>
            <p>{t.installSteps[0][1]}</p>
          </div>
          <div>
            <span>02</span>
            <div className="step-icon">
              <ArrowRight size={20} />
            </div>
            <h3>{t.installSteps[1][0]}</h3>
            <p>{t.installSteps[1][1]}</p>
          </div>
          <div>
            <span>03</span>
            <div className="step-icon step-icon-logo">
              <img src="/lidzen-logo.png" alt="lidZen" className="step-logo-img" />
            </div>
            <h3>{t.installSteps[2][0]}</h3>
            <p>{t.installSteps[2][1]}</p>
          </div>
        </div>
        <a className="button button-blue final-cta" href={SITE_CONFIG.downloadUrl}>
          <Download size={18} /> {t.downloadBtn} (lidZen.dmg){' '}
          <ArrowRight size={17} />
        </a>
      </section>

      <footer className="footer">
        <a className="brand" href="#top">
          <img src="/lidzen-logo.png" alt="lidZen logo" className="brand-logo" />
          <span>lidZen</span>
        </a>
        <span>{t.footerText}</span>
        <span>© 2026 lidZen</span>
      </footer>
    </main>
  );
}
