import { useEffect, useRef, useState } from 'react';
import { LANGUAGES, TRANSLATIONS } from './i18n';
import ProductScreen from './components/ProductScreen';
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

const AI_AGENTS = ['Claude Code', 'Codex CLI', 'Gemini CLI', 'Cursor', 'Ollama'];

const SITE_CONFIG = {
  downloadUrl: 'lidZen.dmg',
};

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

const NAV_LINKS = ['Features', 'Demo', 'Pricing', 'Privacy', 'FAQ', 'Download'];

const HARDWARE_STATS = [
  { label: 'RAM', value: '70%', detail: '13.8 / 23.5 GB' },
  { label: 'CPU', value: '42%', detail: '8 active cores' },
  { label: 'GPU', value: '38%', detail: 'Metal activity' },
  { label: 'TEMP', value: '48°', detail: 'CPU temperature' },
  { label: 'DISK', value: '18%', detail: 'Read / write' },
  { label: 'BAT', value: '86%', detail: 'Battery health' },
];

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

function formatTime(seconds) {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  return hours > 0
    ? `${hours}:${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
    : `${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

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
                {activeWidget === 'Tasks' ? '3 tasks remaining' : '68% remaining'}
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

const SUITE_DOCK_TOOLS = [
  { id: 'home', label: 'Home & Live Notch' },
  { id: 'stats', label: 'Claude & AI Usage' },
  { id: 'notes', label: 'Quick Notes' },
  { id: 'shelf', label: 'Shelf · AirDrop & Zip' },
  { id: 'clipboard', label: 'Clipboard History' },
  { id: 'timer', label: 'Timer & Resting State' },
];

const SUITE_HEATMAP_HOT = new Set([10, 11, 22, 23, 33, 34, 35, 44, 45, 46, 47]);
const SUITE_HEATMAP_MID = new Set([8, 9, 20, 21, 31, 32, 42, 43]);

const CINEMA_FEATURES = [
  {
    id: 'ai-usage',
    label: 'AI Usage',
    metric: '655.2M tokens · 13 AI agents',
    detail: 'Claude, Gemini, Cursor, ChatGPT, DeepSeek & Ollama',
  },
  {
    id: 'screentime',
    label: 'Screen Time',
    metric: '5h 3m today · 17 apps',
    detail: 'Most used: Claude · 7-day breakdown live',
  },
  {
    id: 'clipboard',
    label: 'Clipboard',
    metric: 'Image 2920×1462 · Chrome · 21m',
    detail: 'Full-text search across text, links & files',
  },
  {
    id: 'convert',
    label: 'Convert',
    metric: 'JPEG · 88% quality',
    detail: 'Convert images locally without uploading',
  },
  {
    id: 'shelf',
    label: 'Shelf',
    metric: 'Drop files · Drag anywhere',
    detail: 'Pin files, AirDrop, or drag out to another app',
  },
  {
    id: 'mirror',
    label: 'Mirror',
    metric: 'Ring light on · 1.0× framing grid',
    detail: 'Quick camera check before calls — auto-off on exit',
  },
  {
    id: 'prompter',
    label: 'Teleprompter',
    metric: 'Scrolling under camera lens',
    detail: 'Click to pause mid-sentence & resume anytime',
  },
];

const FINALE_TILES = [
  { kind: 'logo', label: 'lidZen', x: -12, y: -92, rot: -4, delay: '0.78s' },
  { kind: 'claude', label: 'Claude Usage', x: -245, y: 12, rot: -14, delay: '0.02s' },
  { kind: 'audio', label: 'Audio Routing', x: -158, y: 6, rot: 9, delay: '0.08s' },
  { kind: 'music', label: 'Now Playing', x: -72, y: 14, rot: -8, delay: '0.14s' },
  { kind: 'cpu', label: 'CPU 42%', x: 16, y: 4, rot: 7, delay: '0.20s' },
  { kind: 'screentime', label: 'Screen Time', x: 104, y: 12, rot: -11, delay: '0.26s' },
  { kind: 'clipboard', label: 'Clipboard', x: 192, y: 8, rot: 13, delay: '0.32s' },
  { kind: 'caps', label: 'Caps Lock', x: -204, y: -48, rot: 11, delay: '0.38s' },
  { kind: 'airdrop', label: 'AirDrop Shelf', x: -112, y: -54, rot: -10, delay: '0.44s' },
  { kind: 'mirror', label: 'Mirror', x: 78, y: -52, rot: 9, delay: '0.50s' },
  { kind: 'prompter', label: 'Teleprompter', x: 168, y: -46, rot: -13, delay: '0.56s' },
  { kind: 'battery', label: '86% Battery', x: -22, y: -44, rot: 5, delay: '0.62s' },
];

function FinaleTileArt({ kind }) {
  if (kind === 'logo') {
    return <img src="/lidzen-logo.png" alt="" className="finale-logo-art" />;
  }
  if (kind === 'claude') {
    return (
      <div className="ft-inner ft-claude">
        <b>&lt;/&gt;</b>
        <span>655M</span>
      </div>
    );
  }
  if (kind === 'audio') {
    return (
      <div className="ft-inner ft-audio">
        <Volume2 size={22} />
        <div className="ft-bars">
          <i />
          <i />
          <i />
          <i />
        </div>
      </div>
    );
  }
  if (kind === 'music') {
    return (
      <div className="ft-inner ft-music">
        <span className="ft-art-disc" />
        <small>Midnight</small>
      </div>
    );
  }
  if (kind === 'cpu') {
    return (
      <div className="ft-inner ft-cpu">
        <span className="ft-ring" />
        <b>42%</b>
      </div>
    );
  }
  if (kind === 'screentime') {
    return (
      <div className="ft-inner ft-st">
        <i style={{ height: '38%' }} />
        <i style={{ height: '62%' }} />
        <i style={{ height: '48%' }} />
        <i className="hi" style={{ height: '88%' }} />
      </div>
    );
  }
  if (kind === 'clipboard') {
    return (
      <div className="ft-inner ft-clip">
        <span className="ft-clip-line long" />
        <span className="ft-clip-line" />
        <span className="ft-clip-line short" />
      </div>
    );
  }
  if (kind === 'caps') {
    return (
      <div className="ft-inner ft-caps">
        <span className="ft-keycap">⇪</span>
        <small>ON</small>
      </div>
    );
  }
  if (kind === 'airdrop') {
    return (
      <div className="ft-inner ft-airdrop">
        <span className="ft-radar r1" />
        <span className="ft-radar r2" />
        <Pin size={18} />
      </div>
    );
  }
  if (kind === 'mirror') {
    return (
      <div className="ft-inner ft-mirror">
        <img src="/mirror-preview.jpg" alt="" />
      </div>
    );
  }
  if (kind === 'prompter') {
    return (
      <div className="ft-inner ft-prompter">
        <i className="ft-lens" />
        <span />
        <span className="mid" />
        <span />
      </div>
    );
  }
  return (
    <div className="ft-inner ft-battery">
      <BatteryCharging size={22} />
      <small>86%</small>
    </div>
  );
}

function FinaleDropSection({ priceOne, priceTwo, purchaseCtaLabel, onPurchaseClick }) {
  const sectionRef = useRef(null);
  const tileRefs = useRef([]);
  const [dropped, setDropped] = useState(false);
  const [dropKey, setDropKey] = useState(0);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return undefined;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDropped(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setDropped(true);
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const setTileTransform = (el, x, y, rot, scale, opacity) => {
      if (!el) return;
      el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
      el.style.opacity = String(opacity);
    };

    if (!dropped || reducedMotion) {
      FINALE_TILES.forEach((tile, idx) => {
        const el = tileRefs.current[idx];
        if (!el) return;
        el.style.willChange = 'auto';
        if (reducedMotion) {
          setTileTransform(el, tile.x, tile.y, tile.rot, 1, 1);
        } else {
          setTileTransform(el, tile.x, -420, tile.rot * 1.8, 0.92, 0);
        }
      });
      return undefined;
    }

    const GRAVITY = 2500;
    const DAMPING = 0.34;
    const MIN_BOUNCE_VY = 90;

    const bodies = FINALE_TILES.map((tile, idx) => {
      const spawnDelay = parseFloat(tile.delay) || idx * 0.06;
      const dir = idx % 2 === 0 ? -1 : 1;
      return {
        spawnAt: spawnDelay,
        active: false,
        settled: false,
        bounces: 0,
        x: tile.x + dir * 16,
        y: -430 - (idx % 3) * 30,
        vy: 60,
        rot: tile.rot + dir * 24,
        vrot: -dir * 45,
        targetX: tile.x,
        targetY: tile.y,
        targetRot: tile.rot,
        opacity: 0,
      };
    });

    tileRefs.current.forEach((el, idx) => {
      if (!el) return;
      el.style.willChange = 'transform, opacity';
      const b = bodies[idx];
      setTileTransform(el, b.x, b.y, b.rot, 0.92, 0);
    });

    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;

    const onVisibility = () => {
      if (!document.hidden) {
        lastTime = performance.now();
      }
    };
    document.addEventListener('visibilitychange', onVisibility);

    const step = (now) => {
      const dt = Math.min(Math.max((now - lastTime) / 1000, 0), 1 / 30);
      lastTime = now;
      elapsed += dt;

      let allSettled = true;

      for (let i = 0; i < bodies.length; i += 1) {
        const b = bodies[i];
        const el = tileRefs.current[i];

        if (b.settled) continue;
        allSettled = false;

        if (!b.active) {
          if (elapsed < b.spawnAt) continue;
          b.active = true;
        }

        const prevVy = b.vy;
        b.vy += GRAVITY * dt;
        b.y += 0.5 * (prevVy + b.vy) * dt;

        // Smooth fade-in over first 140ms of fall
        const fallTime = elapsed - b.spawnAt;
        b.opacity = Math.min(1, fallTime / 0.14);

        // Smoothly steer x and rotation toward resting slot
        const steer = 1 - Math.exp(-6.5 * dt);
        b.x += (b.targetX - b.x) * steer;
        b.rot += b.vrot * dt;
        b.rot += (b.targetRot - b.rot) * steer;
        b.vrot *= Math.exp(-5 * dt);

        if (b.y >= b.targetY) {
          b.y = b.targetY;
          if (b.bounces < 2 && Math.abs(b.vy) > MIN_BOUNCE_VY) {
            b.vy = -b.vy * DAMPING;
            b.vrot += (i % 2 === 0 ? 1 : -1) * Math.min(40, Math.abs(b.vy) * 0.08);
            b.bounces += 1;
          } else {
            b.vy = 0;
            b.x = b.targetX;
            b.y = b.targetY;
            b.rot = b.targetRot;
            b.opacity = 1;
            b.settled = true;
            if (el) el.style.willChange = 'auto';
          }
        }

        const scale = b.settled ? 1 : 0.94 + 0.06 * b.opacity;
        setTileTransform(el, b.x, b.y, b.rot, scale, b.opacity);
      }

      if (!allSettled) {
        rafId = window.requestAnimationFrame(step);
      }
    };

    rafId = window.requestAnimationFrame(step);

    return () => {
      window.cancelAnimationFrame(rafId);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [dropped, dropKey]);

  return (
    <section
      ref={sectionRef}
      className={dropped ? 'finale-section section is-dropped' : 'finale-section section'}
    >
      <div className="finale-copy">
        <h2>Meet your new Mac notch.</h2>
        <p>One 18 MB native app — {priceOne} One Mac · {priceTwo} Two Macs. No subscriptions.</p>
        <div className="finale-actions">
          <a
            className="button button-obsidian"
            href={isMacDevice() ? SITE_CONFIG.downloadUrl : '#download'}
            onClick={onPurchaseClick}
          >
            {purchaseCtaLabel} · {priceOne}
          </a>
          <button
            type="button"
            className="cinema-btn"
            onClick={() => {
              setDropped(true);
              setDropKey((prev) => prev + 1);
            }}
          >
            Drop again
          </button>
        </div>
      </div>

      <div className="finale-stage" aria-hidden="true">
        <div className="finale-floor-glow" />
        <div className="finale-pile">
          {FINALE_TILES.map((tile, idx) => (
            <div
              key={tile.kind}
              ref={(el) => {
                tileRefs.current[idx] = el;
              }}
              className={`finale-tile finale-kind-${tile.kind}`}
              style={{
                '--tx': `${tile.x}px`,
                '--ty': `${tile.y}px`,
                '--trot': `${tile.rot}deg`,
              }}
              title={tile.label}
            >
              <FinaleTileArt kind={tile.kind} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const DOCS_GUIDES = [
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
      'Open the Claude Usage tab to view today’s token count, streak, and 48-day consistency heatmap.',
      'Monitor remaining limits for Claude Code, Codex CLI, ChatGPT, Gemini CLI, Cursor, Ollama, and more.',
      'Everything is read locally on your Mac with zero telemetry.',
    ],
  },
  {
    id: 'notch-styles',
    group: 'Guides',
    title: 'Big Notch, Floating Island & Live Activities',
    subtitle: 'Pin any metric to the closed notch or run custom dot-matrix messages across it.',
    steps: [
      'Switch between Big Notch (flush to the top bezel) and Floating Dynamic Island.',
      'Pick any tool to own the resting state (timer, CPU, or Caps Lock flare).',
      'Use Message Marquee for reminders with Bounce, Wave, Sparkle, Pulse, or Rainbow animations.',
    ],
  },
  {
    id: 'mirror-prompter',
    group: 'Guides',
    title: 'Mirror, Teleprompter & Local Utilities',
    subtitle: 'Pre-call camera check with ring light, lens-aligned teleprompter, Clipboard search, and Convert & Shelf.',
    steps: [
      'Open Mirror for a quick ring-light + rule-of-thirds check; the camera turns off the moment you leave.',
      'Run Teleprompter right under the camera lens and click anywhere to pause or resume mid-sentence.',
      'Search Clipboard history, convert images to JPEG/PNG/HEIC/PDF, or AirDrop and .zip from the Shelf.',
    ],
  },
];

function DocsPage({ activeDocId, onSelectDoc, onBackHome, theme, onToggleTheme, priceOne, priceTwo, purchaseCtaLabel, onPurchaseClick, shareNotice }) {
  const currentIdx = Math.max(0, DOCS_GUIDES.findIndex((d) => d.id === activeDocId));
  const doc = DOCS_GUIDES[currentIdx];
  const nextDoc = DOCS_GUIDES[(currentIdx + 1) % DOCS_GUIDES.length];

  return (
    <div className="site-shell docs-shell" data-theme={theme}>
      <header className="topbar docs-topbar">
        <button type="button" className="brand docs-brand-btn" onClick={onBackHome}>
          <img src="/lidzen-logo.png" alt="lidZen logo" className="brand-logo" />
          <span>lidZen Docs</span>
        </button>
        <div className="docs-top-actions">
          <button type="button" className="cinema-btn" onClick={onBackHome}>
            ← Back to lidZen
          </button>
          <button
            type="button"
            className="theme-toggle"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
          </button>
          <a
            className="button button-obsidian button-small"
            href={isMacDevice() ? SITE_CONFIG.downloadUrl : '#download'}
            onClick={(event) => {
              if (isMacDevice()) onBackHome();
              onPurchaseClick(event);
            }}
          >
            {purchaseCtaLabel} · {priceOne}
          </a>
        </div>
      </header>

      {shareNotice && <div className="share-notice" role="status">{shareNotice}</div>}

      <div className="docs-layout section">
        <aside className="docs-sidebar">
          {['Learn', 'Features', 'Guides'].map((group) => (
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

        <article className="docs-content">
          <span className="suite-eyebrow">{doc.group.toUpperCase()}</span>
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
            <button type="button" className="cinema-btn" onClick={onBackHome}>
              ← Back to homepage
            </button>
            <button
              type="button"
              className="button button-obsidian"
              onClick={() => onSelectDoc(nextDoc.id)}
            >
              Next: {nextDoc.title} →
            </button>
          </div>
        </article>
      </div>
    </div>
  );
}

function NotchCinemaDemo() {
  const [phase, setPhase] = useState('full'); // 'full' | 'zoom' | 'open'
  const [activeIdx, setActiveIdx] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [cursorPos, setCursorPos] = useState({ x: 64, y: 66 });
  const [clicking, setClicking] = useState(false);

  const cameraRef = useRef(null);
  const notchRef = useRef(null);
  const btnRefs = useRef([]);

  const moveCursorToElement = (el) => {
    const cam = cameraRef.current;
    if (!cam || !el) return;
    const camRect = cam.getBoundingClientRect();
    const elRect = el.getBoundingClientRect();
    if (!camRect.width || !camRect.height) return;
    const xPct = ((elRect.left - camRect.left + elRect.width * 0.55) / camRect.width) * 100;
    const yPct = ((elRect.top - camRect.top + elRect.height * 0.6) / camRect.height) * 100;
    setCursorPos({ x: xPct, y: yPct });
  };

  useEffect(() => {
    if (!autoPlay) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setPhase('open');
      return;
    }

    let step = 0;
    let clickTimeout = null;
    let openTimeout = null;

    const runTick = () => {
      step = (step + 1) % (CINEMA_FEATURES.length + 2);
      if (step === 0) {
        setPhase('full');
        setActiveIdx(0);
        setClicking(false);
        setCursorPos({ x: 64, y: 66 });
      } else if (step === 1) {
        setPhase('zoom');
        setActiveIdx(0);
        window.requestAnimationFrame(() => moveCursorToElement(notchRef.current));
      } else if (step === 2) {
        setPhase('open');
        setActiveIdx(0);
        window.requestAnimationFrame(() => moveCursorToElement(btnRefs.current[0]));
      } else {
        const nextIdx = (step - 2) % CINEMA_FEATURES.length;
        setPhase('open');
        window.requestAnimationFrame(() => {
          moveCursorToElement(btnRefs.current[nextIdx]);
          clickTimeout = window.setTimeout(() => {
            setClicking(true);
            openTimeout = window.setTimeout(() => {
              setActiveIdx(nextIdx);
              setClicking(false);
            }, 180);
          }, 520);
        });
      }
    };

    const timer = window.setInterval(runTick, 1900);
    return () => {
      window.clearInterval(timer);
      if (clickTimeout) window.clearTimeout(clickTimeout);
      if (openTimeout) window.clearTimeout(openTimeout);
    };
  }, [autoPlay]);

  const current = CINEMA_FEATURES[activeIdx];

  return (
    <div className="cinema-wrap">
      <div className="cinema-header">
        <span className="suite-eyebrow">LIVE NOTCH WALKTHROUGH</span>
        <div className="cinema-controls">
          <button
            type="button"
            className="cinema-btn"
            onClick={() => {
              setAutoPlay((prev) => !prev);
              if (autoPlay) setPhase('open');
            }}
          >
            {autoPlay ? 'Pause tour' : 'Resume tour'}
          </button>
          <button
            type="button"
            className="cinema-btn"
            onClick={() => {
              setAutoPlay(true);
              setPhase('full');
              setActiveIdx(0);
              setCursorPos({ x: 64, y: 66 });
            }}
          >
            Replay
          </button>
        </div>
      </div>

      <div className="cinema-screen">
        <div ref={cameraRef} className={`cinema-camera phase-${phase}`}>
          {/* Full Mac Desktop Menu Bar */}
          <div className="cinema-menubar">
            <div className="cinema-menu-left">
              <span>Finder</span>
              <span>File</span>
              <span>Edit</span>
              <span>View</span>
            </div>
            <div className="cinema-menu-right">
              <span>Wi-Fi</span>
              <span>86%</span>
              <span>Tue 9:41 AM</span>
            </div>
          </div>

          {/* Interactive / Animated Notch */}
          <div
            ref={notchRef}
            className={[
              'cinema-notch',
              phase === 'open' ? 'is-open' : '',
              phase === 'open' && current.id === 'mirror' ? 'is-mirror' : '',
            ]
              .filter(Boolean)
              .join(' ')}
          >
            <div className="cinema-notch-top">
              <span className="cinema-cam-dot" />
              <span className="cinema-notch-title">lidZen</span>
              <span className="cinema-notch-badge">
                {phase === 'open' ? current.label : 'Ready'}
              </span>
            </div>

            {phase === 'open' && (
              <div className="cinema-notch-body">
                <div className="cinema-feature-bar">
                  {CINEMA_FEATURES.map((item, idx) => (
                    <button
                      key={item.id}
                      ref={(el) => {
                        btnRefs.current[idx] = el;
                      }}
                      type="button"
                      className={activeIdx === idx ? 'active' : ''}
                      onClick={() => {
                        setAutoPlay(false);
                        setPhase('open');
                        setActiveIdx(idx);
                        moveCursorToElement(btnRefs.current[idx]);
                      }}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
                <div className="cinema-feature-panel">
                  {current.id === 'ai-usage' && (
                    <div className="cinema-live-claude">
                      <div className="cinema-ai-agents-strip">
                        <span>Claude</span>
                        <span>Gemini</span>
                        <span>Cursor</span>
                        <span>ChatGPT</span>
                        <span>DeepSeek</span>
                        <span>+8 more</span>
                      </div>
                      <div className="cinema-claude-top">
                        <div>
                          <small>STREAK</small>
                          <b className="amber">15 days</b>
                        </div>
                        <div>
                          <small>TOKENS TODAY</small>
                          <b>655.2M</b>
                        </div>
                      </div>
                      <div className="cinema-mini-stats">
                        <div>
                          <small>CLAUDE</small>
                          <b>68% left</b>
                        </div>
                        <div>
                          <small>GEMINI</small>
                          <b>82% left</b>
                        </div>
                        <div>
                          <small>CURSOR</small>
                          <b>410 / 500</b>
                        </div>
                        <div>
                          <small>DEEPSEEK</small>
                          <b>Active</b>
                        </div>
                      </div>
                      <div className="cinema-mini-heatmap">
                        {Array.from({ length: 48 }).map((_, i) => (
                          <i
                            key={i}
                            className={
                              SUITE_HEATMAP_HOT.has(i)
                                ? 'hot'
                                : SUITE_HEATMAP_MID.has(i)
                                  ? 'mid'
                                  : ''
                            }
                          />
                        ))}
                      </div>
                    </div>
                  )}

                  {current.id === 'screentime' && (
                    <div className="cinema-live-st">
                      <div className="cinema-st-head">
                        <span>Today: <b>5h 3m</b></span>
                        <span>Most used: <b>Claude</b></span>
                        <span>Apps: <b>17</b></span>
                      </div>
                      <div className="cinema-st-grid">
                        <div className="cinema-st-chart">
                          <i style={{ height: '28%' }} />
                          <i style={{ height: '42%' }} />
                          <i style={{ height: '34%' }} />
                          <i style={{ height: '56%' }} />
                          <i style={{ height: '46%' }} />
                          <i style={{ height: '72%' }} />
                          <i className="hi" style={{ height: '94%' }} />
                        </div>
                        <div className="cinema-st-apps">
                          <span><b>Claude</b><em>1h 48m</em></span>
                          <span><b>Chrome</b><em>1h 10m</em></span>
                          <span><b>Finder</b><em>1h 01m</em></span>
                        </div>
                      </div>
                    </div>
                  )}

                  {current.id === 'clipboard' && (
                    <div className="cinema-live-clip">
                      <div className="cinema-clip-bar">Search clipboard…</div>
                      <div className="cinema-clip-row">
                        <b>Image · 2920×1462</b>
                        <span>Google Chrome · 21m</span>
                      </div>
                      <div className="cinema-clip-row">
                        <b>lidzen.app — Dynamic Notch</b>
                        <span>12 words · Notes · 24m</span>
                      </div>
                    </div>
                  )}

                  {current.id === 'convert' && (
                    <div className="cinema-live-convert">
                      <div className="cinema-conv-pills">
                        <span className="on">JPEG</span>
                        <span>PNG</span>
                        <span>HEIC</span>
                        <span>PDF</span>
                      </div>
                      <div className="cinema-conv-dial">
                        <span>Quality</span>
                        <div><i style={{ width: '88%' }} /></div>
                        <b>88%</b>
                      </div>
                      <div className="cinema-conv-actions">
                        <span>Max 1920px</span>
                        <span>Save locally</span>
                      </div>
                    </div>
                  )}

                  {current.id === 'shelf' && (
                    <div className="cinema-live-shelf">
                      <div className="cinema-shelf-drop">
                        <span>Drop files here — drag out to Slack, Mail, or Finder</span>
                      </div>
                      <div className="cinema-shelf-files">
                        <div className="cinema-shelf-file">
                          <b>Deck_Final.pdf</b>
                          <span>2.4 MB · Drag or Paste</span>
                        </div>
                        <div className="cinema-shelf-file">
                          <b>Hero_Shot.png</b>
                          <span>840 KB · AirDrop / .zip</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {current.id === 'mirror' && (
                    <div className="cinema-live-mirror">
                      <div className="suite-thirds-grid" aria-hidden="true">
                        <i className="grid-v1" />
                        <i className="grid-v2" />
                        <i className="grid-h1" />
                        <i className="grid-h2" />
                      </div>
                      <img src="/mirror-preview.jpg" alt="" />
                      <span className="cinema-mirror-badge">Ring light on</span>
                      <span className="cinema-mirror-zoom">1.0×</span>
                    </div>
                  )}

                  {current.id === 'prompter' && (
                    <div className="cinema-live-prompter">
                      <span className="dim">Welcome everyone to the Q4 demo.</span>
                      <span className="focus">Today we&apos;re shipping lidZen 1.4,</span>
                      <span className="dim">so your eyes stay right on the lens.</span>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Background Mac Desktop Windows (visible in full-screen home view) */}
          <div className="cinema-desktop">
            <div className="cinema-win cinema-win-a">
              <div className="cinema-win-dots">
                <i />
                <i />
                <i />
              </div>
              <span>Xcode — lidZen.xcodeproj</span>
            </div>
            <div className="cinema-win cinema-win-b">
              <div className="cinema-win-dots">
                <i />
                <i />
                <i />
              </div>
              <span>Notes — Release 1.4</span>
            </div>
            <div className="cinema-dock">
              <i />
              <i />
              <i />
              <i />
              <i />
            </div>
          </div>

          {/* Tracked macOS Cursor */}
          <div
            className={clicking ? 'cinema-cursor is-clicking' : 'cinema-cursor'}
            style={{ left: `${cursorPos.x}%`, top: `${cursorPos.y}%` }}
            aria-hidden="true"
          >
            <svg width="18" height="22" viewBox="0 0 18 22" fill="none">
              <path
                d="M2 2v15.5l4.2-4 2.8 6 2.3-1-2.8-6 5.5-.4L2 2Z"
                fill="#ffffff"
                stroke="#0b0e14"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function NotchSuiteSection() {
  const [activeDockTool, setActiveDockTool] = useState(4);
  const [capsOn, setCapsOn] = useState(true);
  const [capsManual, setCapsManual] = useState(false);

  useEffect(() => {
    const syncCapsKey = (event) => {
      if (typeof event.getModifierState === 'function') {
        const nextCaps = event.getModifierState('CapsLock');
        if (event.key === 'CapsLock') {
          setCapsManual(true);
          setCapsOn(nextCaps);
        }
      }
    };
    window.addEventListener('keydown', syncCapsKey);
    window.addEventListener('keyup', syncCapsKey);
    return () => {
      window.removeEventListener('keydown', syncCapsKey);
      window.removeEventListener('keyup', syncCapsKey);
    };
  }, []);

  useEffect(() => {
    if (capsManual) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const timer = window.setInterval(() => {
      setCapsOn((prev) => !prev);
    }, 2400);
    return () => window.clearInterval(timer);
  }, [capsManual]);
  const [marqueeText, setMarqueeText] = useState('Heads down shipping · Back at 3:30 PM');
  const [ringLightOn, setRingLightOn] = useState(true);
  const [mirrorZoom, setMirrorZoom] = useState(false);
  const [prompterPlaying, setPrompterPlaying] = useState(true);
  const [notchStyle, setNotchStyle] = useState('island');

  return (
    <section className="suite-section section" id="suite">
      <div className="section-heading centered">
        <div className="eyebrow blue">
          <Sparkles size={14} /> BUILT-IN NOTCH SUITE
        </div>
        <h2>
          Everything your Mac needs,
          <br />
          <span className="muted-heading">living inside the notch.</span>
        </h2>
        <p>
          Claude Code analytics, screen time, clipboard history, local file conversion, AirDrop
          shelf, live notch alerts, mirror, and teleprompter — all 100% local.
        </p>
      </div>

      <NotchCinemaDemo />

      {/* 1. All AI Agents Usage (Full-width featured card) */}
      <div className="suite-featured-card">
        <div className="suite-featured-copy">
          <span className="suite-eyebrow">AI AGENTS &amp; USAGE</span>
          <h3>All your AI agents, at a glance</h3>
          <p>
            Track tokens today, active streaks, tool calls, and remaining limits across Claude,
            Gemini, Cursor, ChatGPT, DeepSeek, Codex, and Ollama — all in one place.
          </p>
          <div className="suite-pill-row">
            <span>Claude</span>
            <span>Gemini</span>
            <span>Cursor</span>
            <span>ChatGPT</span>
            <span>DeepSeek</span>
            <span>Tokens &amp; Streaks</span>
          </div>
        </div>

        <div className="suite-ui-frame suite-claude-ui" aria-hidden="true">
          <div className="suite-ui-top">
            <span>&lt;/&gt; AI Agents · 13 Connected</span>
            <span className="suite-top-battery">
              53% <BatteryCharging size={11} />
            </span>
          </div>
          <div className="suite-claude-stats">
            <div className="suite-mini-stat">
              <small>STREAK</small>
              <strong className="accent-amber">15 days</strong>
            </div>
            <div className="suite-mini-stat">
              <small>TOKENS TODAY</small>
              <strong>655.2M</strong>
            </div>
          </div>
          <div className="suite-claude-meta">
            <span>
              <small>CLAUDE</small>
              <b>68% left</b>
            </span>
            <span>
              <small>GEMINI</small>
              <b>82% left</b>
            </span>
            <span>
              <small>CURSOR</small>
              <b>410 / 500</b>
            </span>
            <span>
              <small>DEEPSEEK</small>
              <b>Active</b>
            </span>
          </div>
          <div className="suite-heatmap">
            {Array.from({ length: 48 }).map((_, idx) => (
              <i
                key={idx}
                className={
                  SUITE_HEATMAP_HOT.has(idx)
                    ? 'heat-hot'
                    : SUITE_HEATMAP_MID.has(idx)
                      ? 'heat-mid'
                      : ''
                }
              />
            ))}
          </div>
        </div>
      </div>

      {/* 2. Bento Grid of New Capabilities */}
      <div className="suite-bento-grid">
        {/* Screen Time */}
        <article className="suite-card">
          <div className="suite-ui-frame suite-screentime-ui" aria-hidden="true">
            <div className="suite-ui-top">
              <span>Screen Time</span>
              <span>Today</span>
            </div>
            <div className="suite-st-summary">
              <div>
                <small>TODAY</small>
                <strong>5h 3m</strong>
              </div>
              <div>
                <small>MOST USED</small>
                <strong>Claude</strong>
              </div>
              <div>
                <small>APPS</small>
                <strong>17</strong>
              </div>
            </div>
            <div className="suite-st-bars">
              <i style={{ height: '24%' }} />
              <i style={{ height: '38%' }} />
              <i style={{ height: '30%' }} />
              <i style={{ height: '52%' }} />
              <i style={{ height: '42%' }} />
              <i style={{ height: '66%' }} />
              <i className="active" style={{ height: '92%' }} />
            </div>
          </div>
          <h4>Where the day actually went</h4>
          <p>
            Today&apos;s total, your most-used app, and a seven-day chart with the per-app breakdown
            beside it.
          </p>
        </article>

        {/* Clipboard History */}
        <article className="suite-card">
          <div className="suite-ui-frame suite-clipboard-ui" aria-hidden="true">
            <div className="suite-clip-search">Search clipboard…</div>
            <div className="suite-clip-item">
              <b>Image</b>
              <span>2920 × 1462 · Google Chrome · 21m</span>
            </div>
            <div className="suite-clip-item">
              <b>lidzen.app — Dynamic Notch</b>
              <span>12 words · Notes · 24m</span>
            </div>
            <div className="suite-clip-item">
              <b>hosts</b>
              <span>FILE · Claude · 29m</span>
            </div>
          </div>
          <h4>Everything you copied, one search away</h4>
          <p>
            Text, links, images, and files tagged with source app, word or size count, and time
            copied. Search, click, paste.
          </p>
        </article>

        {/* Convert & Shrink + Shelf AirDrop & Zip */}
        <article className="suite-card">
          <div className="suite-ui-frame suite-convert-ui" aria-hidden="true">
            <div className="suite-ui-top">
              <span>Convert &amp; Shelf</span>
              <span>100% Local</span>
            </div>
            <div className="suite-format-pills">
              <span className="active">JPEG</span>
              <span>PNG</span>
              <span>HEIC</span>
              <span>PDF</span>
            </div>
            <div className="suite-quality-row">
              <span>Quality</span>
              <div className="suite-quality-bar">
                <i style={{ width: '88%' }} />
              </div>
              <b>88%</b>
            </div>
            <div className="suite-shelf-actions">
              <span>AirDrop</span>
              <span>Pack .zip</span>
              <span>Unpack</span>
            </div>
          </div>
          <h4>Convert, shrink, AirDrop &amp; zip</h4>
          <p>
            Convert images to JPEG, PNG, HEIC, or PDF with a quality dial — plus send Shelf items
            via AirDrop or pack and unpack .zip files locally.
          </p>
        </article>

        {/* Live Activities & Resting State */}
        <article className="suite-card">
          <div className="suite-notch-stage" aria-hidden="true">
            <div className="suite-closed-notch">
              <span className="suite-notch-timer">
                <Gauge size={12} />
              </span>
              <span className="suite-notch-clock">9:46</span>
            </div>
          </div>
          <h4>Live Activities &amp; resting state</h4>
          <p>
            Closed, lidZen is just the notch that&apos;s already there. Put one number on it and any
            tool can own the resting state.
          </p>
        </article>

        {/* Big Notch or Floating Dynamic Island */}
        <article className="suite-card">
          <div className="suite-notch-stage suite-shape-stage">
            <div
              className={
                notchStyle === 'island'
                  ? 'suite-shape-pill is-island'
                  : 'suite-shape-pill is-notch'
              }
              aria-hidden="true"
            >
              <span className="suite-shape-dot" />
              <span className="suite-shape-label">
                {notchStyle === 'island' ? 'Floating Island' : 'Big Notch'}
              </span>
              <span className="suite-shape-wave">
                <i />
                <i />
                <i />
              </span>
            </div>
            <div className="suite-marquee-presets">
              <button
                type="button"
                className={notchStyle === 'notch' ? 'active' : ''}
                onClick={() => setNotchStyle('notch')}
              >
                Big Notch
              </button>
              <button
                type="button"
                className={notchStyle === 'island' ? 'active' : ''}
                onClick={() => setNotchStyle('island')}
              >
                Floating Island
              </button>
            </div>
          </div>
          <h4>Big Notch or Floating Island</h4>
          <p>
            Choose whether lidZen hugs your MacBook&apos;s notch edge-to-edge or floats cleanly
            below the menu bar like Dynamic Island.
          </p>
        </article>

        {/* Notch Message Marquee */}
        <article className="suite-card">
          <div className="suite-notch-stage">
            <div className="suite-marquee-notch" aria-hidden="true">
              <div className="suite-marquee-track">
                <span>{marqueeText}</span>
                <span>{marqueeText}</span>
              </div>
            </div>
            <div className="suite-marquee-presets">
              {[
                'Heads down shipping · Back at 3:30 PM',
                'On a call · Mic muted',
                'Coffee break · 10 mins',
              ].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  className={marqueeText === preset ? 'active' : ''}
                  onClick={() => setMarqueeText(preset)}
                >
                  {preset.split(' · ')[0]}
                </button>
              ))}
            </div>
          </div>
          <h4>Or make it say anything</h4>
          <p>
            Run your own status or reminder across the notch — pick a preset above to preview
            Wave, Pulse, or Rainbow alerts live.
          </p>
        </article>

        {/* Caps Lock Banner */}
        <article className="suite-card">
          <div className="suite-notch-stage">
            <button
              type="button"
              className={capsOn ? 'suite-caps-notch is-on' : 'suite-caps-notch is-off'}
              onClick={() => {
                setCapsManual(true);
                setCapsOn((prev) => !prev);
              }}
            >
              <span className={capsOn ? 'caps-badge on' : 'caps-badge'}>
                <span className={capsOn ? 'caps-icon on' : 'caps-icon'}>
                  <ChevronUp size={11} />
                </span>
                Caps Lock
              </span>
              <b className={capsOn ? 'caps-state on' : 'caps-state'}>
                {capsOn ? 'Caps On' : 'Caps Off'}
              </b>
            </button>
          </div>
          <h4>Caps Lock, in the notch</h4>
          <p>
            Flares out wider when Caps Lock turns on and shrinks back when turned off — press Caps
            Lock or click above to test.
          </p>
        </article>

        {/* Mirror */}
        <article className="suite-card">
          <div className="suite-ui-frame suite-mirror-ui">
            <div className={ringLightOn ? 'suite-mirror-ring is-lit' : 'suite-mirror-ring'}>
              <div className="suite-mirror-controls">
                <button
                  type="button"
                  className="suite-ring-tag"
                  onClick={() => setRingLightOn((prev) => !prev)}
                >
                  {ringLightOn ? 'Ring light on' : 'Ring light off'}
                </button>
                <button
                  type="button"
                  className="suite-ring-tag"
                  onClick={() => setMirrorZoom((prev) => !prev)}
                >
                  {mirrorZoom ? '1.5×' : '1.0×'}
                </button>
              </div>
              <div className="suite-thirds-grid" aria-hidden="true">
                <i className="grid-v1" />
                <i className="grid-v2" />
                <i className="grid-h1" />
                <i className="grid-h2" />
              </div>
              <img
                src="/mirror-preview.jpg"
                alt="Webcam preview showing a man framed inside the Mirror ring light"
                loading="lazy"
                className={
                  [
                    'suite-mirror-photo',
                    ringLightOn ? 'lit' : 'dim',
                    mirrorZoom ? 'zoomed' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')
                }
              />
            </div>
          </div>
          <h4>Mirror with ring light</h4>
          <p>
            Check your framing before joining a call — toggle the ring light or 1.5× zoom above.
            The camera switches off the moment you leave.
          </p>
        </article>

        {/* Teleprompter */}
        <article className="suite-card">
          <div
            className="suite-ui-frame suite-prompter-ui"
            role="button"
            tabIndex={0}
            aria-label={prompterPlaying ? 'Pause teleprompter preview' : 'Resume teleprompter preview'}
            onClick={() => setPrompterPlaying((prev) => !prev)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setPrompterPlaying((prev) => !prev);
              }
            }}
          >
            <div className="suite-prompter-notch" aria-hidden="true">
              <i className="suite-cam-lens" />
            </div>
            <div className="suite-prompter-hud" aria-hidden="true">
              <span className={prompterPlaying ? 'suite-prompter-status live' : 'suite-prompter-status'}>
                <i />
                {prompterPlaying ? 'Scrolling · Click to pause' : 'Paused · Click to resume'}
              </span>
            </div>
            <div className="suite-prompter-viewport" aria-hidden="true">
              <div className={prompterPlaying ? 'suite-prompter-track' : 'suite-prompter-track paused'}>
                <p>
                  <span>Welcome everyone to the Q4 demo.</span>
                  <span>Today we&apos;re shipping lidZen 1.4,</span>
                  <span>built natively for Apple Silicon</span>
                  <span>so your eyes stay right on the lens</span>
                  <span>while every line glides smoothly.</span>
                  <span>Click anytime to pause mid-sentence</span>
                  <span>and pick up right where you left off.</span>
                </p>
                <p>
                  <span>Welcome everyone to the Q4 demo.</span>
                  <span>Today we&apos;re shipping lidZen 1.4,</span>
                  <span>built natively for Apple Silicon</span>
                  <span>so your eyes stay right on the lens</span>
                  <span>while every line glides smoothly.</span>
                  <span>Click anytime to pause mid-sentence</span>
                  <span>and pick up right where you left off.</span>
                </p>
              </div>
            </div>
          </div>
          <h4>Teleprompter under the camera</h4>
          <p>
            Keep your eyes on the lens the whole time. Click the preview above to pause
            mid-sentence and resume right where you left off.
          </p>
        </article>

        {/* Interactive Quick Tool Switcher */}
        <article className="suite-card">
          <div className="suite-dock-stage">
            <small>{SUITE_DOCK_TOOLS[activeDockTool].label}</small>
            <div className="suite-tool-dock">
              {[
                { icon: Laptop, idx: 0 },
                { icon: Activity, idx: 1 },
                { icon: FileBox, idx: 2 },
                { icon: Pin, idx: 3 },
                { icon: LayoutGrid, idx: 4 },
                { icon: Gauge, idx: 5 },
              ].map(({ icon: Icon, idx }) => (
                <button
                  key={idx}
                  type="button"
                  aria-label={SUITE_DOCK_TOOLS[idx].label}
                  className={activeDockTool === idx ? 'active' : ''}
                  onMouseEnter={() => setActiveDockTool(idx)}
                  onClick={() => setActiveDockTool(idx)}
                >
                  <Icon size={14} />
                </button>
              ))}
            </div>
          </div>
          <h4>Instant tool switcher</h4>
          <p>
            Hover or click any icon in the notch dock to jump straight between Usage, Clipboard,
            Shelf, Notes, and Timer.
          </p>
        </article>
      </div>
    </section>
  );
}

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
  const [activeDocId, setActiveDocId] = useState(null);
  const [indiaRegion] = useState(isIndiaRegion);
  const [macDevice] = useState(isMacDevice);
  const [shareNotice, setShareNotice] = useState('');

  const openGuide = (docId) => {
    setActiveDocId(docId);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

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

  useEffect(() => {
    if (!shareNotice) return undefined;
    const timeout = window.setTimeout(() => setShareNotice(''), 6000);
    return () => window.clearTimeout(timeout);
  }, [shareNotice]);

  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;
  const activeLang = LANGUAGES.find((l) => l.code === lang) || LANGUAGES[0];
  const priceOne = indiaRegion ? '₹699' : '$6.99';
  const priceTwo = indiaRegion ? '₹999' : '$9.99';
  const priceText = licenseTier === 'one' ? priceOne : priceTwo;
  const purchaseCtaLabel = macDevice ? t.buyCta : 'Send to your Mac';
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

  const handlePurchaseClick = async (event) => {
    if (macDevice) return;
    event.preventDefault();

    const shareUrl = `${window.location.origin}/#download`;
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

  if (activeDocId) {
    return (
      <DocsPage
        activeDocId={activeDocId}
        onSelectDoc={(docId) => openGuide(docId)}
        onBackHome={() => {
          setActiveDocId(null);
          window.scrollTo({ top: 0, behavior: 'instant' });
        }}
        theme={theme}
        onToggleTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
        priceOne={priceOne}
        priceTwo={priceTwo}
        purchaseCtaLabel={purchaseCtaLabel}
        onPurchaseClick={handlePurchaseClick}
        shareNotice={shareNotice}
      />
    );
  }

  return (
    <main className="site-shell" data-theme={theme}>
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      {shareNotice && <div className="share-notice" role="status">{shareNotice}</div>}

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
        <a
          className="button button-small button-obsidian"
          href={macDevice ? '#pricing' : '#download'}
          onClick={handlePurchaseClick}
        >
          <AppleIcon size={12} /> {purchaseCtaLabel} · {priceText}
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
            <span className="hero-solid-accent hero-lidzen-word">lidZen.</span>
          </h1>
          <div className="rotating-label">
            <span className="label-line" /> {t.heroDynamicNotch}{' '}
            <ChevronDown size={15} />
          </div>
          <p className="hero-subtitle">{t.heroSubtitle}</p>
          <div className="hero-actions">
            <a
              className="button button-obsidian"
              href={macDevice ? SITE_CONFIG.downloadUrl : '#download'}
              onClick={handlePurchaseClick}
            >
              <AppleIcon size={15} /> {purchaseCtaLabel} · {priceOne}
            </a>
            <a className="button button-ghost" href="#demo">
              {t.demoBtn} <ArrowDownRight size={16} />
            </a>
            <a className="hero-two-macs-link" href="#pricing">
              Two Macs · {priceTwo}
            </a>
          </div>
          <div className="hero-note">
            <Check size={14} /> {t.heroNote[0]} <span>·</span> {t.heroNote[1]}{' '}
            <span>·</span> {t.heroNote[2]} <span>·</span> {t.heroNote[3]}
          </div>
        </div>

        <div className="hero-visual">
          <ProductScreen />
        </div>
      </section>

      <section className="stat-tiles-section section" aria-label="Key metrics">
        <div className="stat-tiles-grid">
          {[
            { value: '18 MB', label: 'App size' },
            { value: '0', label: 'Virtual audio drivers' },
            { value: '0', label: 'Electron overhead' },
            { value: '0', label: 'Telemetry' },
          ].map((tile) => (
            <div
              key={tile.label}
              className="stat-tile-card"
              onPointerMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
                const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
                e.currentTarget.style.setProperty('--ry', `${(nx * 6).toFixed(2)}deg`);
                e.currentTarget.style.setProperty('--rx', `${(-ny * 6).toFixed(2)}deg`);
              }}
              onPointerLeave={(e) => {
                e.currentTarget.style.setProperty('--rx', '0deg');
                e.currentTarget.style.setProperty('--ry', '0deg');
              }}
            >
              <strong className="stat-tile-value">{tile.value}</strong>
              <span className="stat-tile-label">{tile.label}</span>
            </div>
          ))}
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

        <div className="audio-3d-highlight">
          <div className="audio-3d-stage">
            <div className="audio-3d-col">
              <div className="audio-3d-card">Google Chrome</div>
              <div className="audio-3d-card">Spotify</div>
            </div>
            <div className="audio-3d-fallback-lines" aria-hidden="true">
              <ArrowRight size={18} />
              <ArrowRight size={18} />
            </div>
            <div className="audio-3d-col">
              <div className="audio-3d-card audio-3d-dest">Bluetooth Headphones</div>
              <div className="audio-3d-card audio-3d-dest">MacBook Speakers</div>
            </div>
          </div>
          <p className="audio-3d-caption">Two apps. Two outputs. At the same time.</p>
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

      <NotchSuiteSection />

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

          <div
            className={`pricing-right ${licenseTier === 'two' ? 'pricing-best-value' : 'pricing-best-hover'}`}
            onPointerMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
              const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
              e.currentTarget.style.setProperty('--pry', `${(nx * 4).toFixed(2)}deg`);
              e.currentTarget.style.setProperty('--prx', `${(-ny * 4).toFixed(2)}deg`);
            }}
            onPointerLeave={(e) => {
              e.currentTarget.style.setProperty('--prx', '0deg');
              e.currentTarget.style.setProperty('--pry', '0deg');
            }}
          >
            {licenseTier === 'two' && <span className="pricing-best-pill">Best value</span>}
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
            <a
              className="button button-obsidian pricing-cta"
              href={macDevice ? SITE_CONFIG.downloadUrl : '#download'}
              onClick={handlePurchaseClick}
            >
              <AppleIcon size={14} /> {purchaseCtaLabel} · {priceText}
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
        <a
          className="button button-blue final-cta"
          href={macDevice ? SITE_CONFIG.downloadUrl : '#download'}
          onClick={handlePurchaseClick}
        >
          <Download size={18} /> {macDevice ? `${t.downloadBtn} (lidZen.dmg)` : purchaseCtaLabel}{' '}
          <ArrowRight size={17} />
        </a>
      </section>

      <FinaleDropSection
        priceOne={priceOne}
        priceTwo={priceTwo}
        purchaseCtaLabel={purchaseCtaLabel}
        onPurchaseClick={handlePurchaseClick}
      />

      <footer className="footer footer-directory">
        <div className="footer-columns">
          <div className="footer-col">
            <h4>lidZen</h4>
            <a href="#how-it-works">How it works</a>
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
            <button type="button" onClick={() => openGuide('start')}>
              Learn lidZen in 5 minutes
            </button>
            <button type="button" onClick={() => openGuide('install')}>
              Install lidZen
            </button>
            <button type="button" onClick={() => openGuide('notch-styles')}>
              Big Notch &amp; Floating Island
            </button>
            <button type="button" onClick={() => openGuide('audio')}>
              Per-App Audio Routing
            </button>
            <button type="button" onClick={() => openGuide('claude')}>
              Claude Code &amp; AI Quota
            </button>
            <button type="button" onClick={() => openGuide('mirror-prompter')}>
              Mirror &amp; Teleprompter
            </button>
          </div>

          <div className="footer-col">
            <h4>Support</h4>
            <a href="#pricing">Buy &amp; License ({priceOne} / {priceTwo})</a>
            <a href="#download">Apple Silicon Requirements</a>
            <a href="#privacy">Zero Telemetry Policy</a>
            <a href="#faq">Troubleshooting &amp; FAQ</a>
            <a href="#privacy">Privacy Policy</a>
            <a href="mailto:support@lidzen.app">Email support</a>
          </div>
        </div>

        <div className="footer-bottom">
          <a className="brand" href="#top">
            <img src="/lidzen-logo.png" alt="lidZen logo" className="brand-logo" />
            <span>lidZen</span>
          </a>
          <span>{t.footerText}</span>
          <span>© 2026 lidZen</span>
        </div>
      </footer>
    </main>
  );
}
