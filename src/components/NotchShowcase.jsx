import { useEffect, useRef, useState } from 'react';
import {
  BatteryCharging,
  Cpu,
  Fan,
  Gauge,
  HardDrive,
  Headphones,
  MemoryStick,
  Music2,
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
  Sparkles,
  Thermometer,
  Timer,
  Volume2,
} from 'lucide-react';
import { Ring, SectionHead, Waveform, formatTime } from './ui';

const TRACKS = [
  { title: 'Midnight City', artist: 'M83', duration: '4:03', art: 'art-blue' },
  { title: 'Intro', artist: 'The xx', duration: '2:07', art: 'art-amber' },
  { title: 'A New Error', artist: 'Moderate', duration: '5:19', art: 'art-green' },
];

const TABS = [
  {
    id: 'now',
    label: 'Now Playing',
    icon: Music2,
    title: 'The cover comes alive.',
    body: 'Play, pause, skip and seek Spotify or Apple Music without leaving the notch. The waveform moves with the track.',
    points: ['Spotify & Apple Music controls', 'Live waveform and scrubbable progress', 'Output device one click away'],
  },
  {
    id: 'vitals',
    label: 'Live Hardware',
    icon: Gauge,
    title: 'Watch your Mac work.',
    body: 'CPU and GPU temperature, load, memory pressure, fan RPM, disk activity, and power draw — read natively and kept local.',
    points: ['IOKit, Metal and SMC telemetry', 'Real fan RPM and disk read / write', 'Vitals rings that stay in the notch'],
  },
  {
    id: 'ai',
    label: 'AI Quotas',
    icon: Sparkles,
    title: 'Every AI limit, in view.',
    body: 'Remaining quotas, reset timers, and exhausted alerts for the AI tools you actually run — no dashboard tab required.',
    points: ['Claude Code, Codex CLI, Gemini CLI, Cursor', 'Remaining percentage and reset countdowns', 'Standby visibility when the notch is closed'],
  },
  {
    id: 'timer',
    label: 'Wheel Timer',
    icon: Timer,
    title: 'A focus timer you spin.',
    body: 'Drag or scroll the wheel dial to set any session from one minute to two hours, then watch it count down in the notch.',
    points: ['Wheel dial with 1–120 minute range', 'Live countdown inside the closed notch', 'Presets for 1, 5 and 15 minutes'],
  },
];

const AI_TOOLS = [
  { name: 'Claude Code', value: 68, note: 'Resets in 2h 14m' },
  { name: 'Codex CLI', value: 38, note: 'Resets in 4h 02m' },
  { name: 'Gemini CLI', value: 82, note: 'Resets in 5h 20m' },
  { name: 'Cursor', value: 82, note: '410 / 500 requests' },
  { name: 'ChatGPT', value: 71, note: 'Resets in 1h 45m' },
  { name: 'Ollama', value: 100, note: 'Running locally' },
];

function TimerDial({ timer, setTimer, running, setRunning }) {
  const minutes = Math.max(1, Math.min(120, Math.round(timer / 60)));
  const dragRef = useRef(null);

  const updateFromClientX = (clientX) => {
    if (!dragRef.current) return;
    const delta = Math.round((dragRef.current.x - clientX) / 9);
    setTimer(Math.max(60, Math.min(7200, (dragRef.current.minutes + delta) * 60)));
  };

  const handlePointerDown = (e) => {
    e.currentTarget.setPointerCapture?.(e.pointerId);
    dragRef.current = { x: e.clientX, minutes };
    setRunning(false);
  };
  const handlePointerMove = (e) => {
    if (dragRef.current) updateFromClientX(e.clientX);
  };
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
      <div className="td-head">
        <div>
          <small>FOCUS SESSION</small>
          <strong>{formatTime(timer)}</strong>
        </div>
        <div className="td-actions">
          <button
            type="button"
            className="td-primary"
            onClick={() => setRunning((r) => !r)}
            disabled={timer <= 0}
          >
            {running ? <Pause size={13} fill="currentColor" /> : <Play size={13} fill="currentColor" />}
            {running ? 'Pause' : 'Start'}
          </button>
          <button
            type="button"
            className="td-ghost"
            onClick={() => {
              setTimer(900);
              setRunning(false);
            }}
            aria-label="Reset timer to 15 minutes"
          >
            <RotateCcw size={13} />
          </button>
        </div>
      </div>

      <div
        className="dial-scale"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onWheel={handleWheel}
        role="slider"
        tabIndex={0}
        aria-label="Focus timer minutes"
        aria-valuemin={1}
        aria-valuemax={120}
        aria-valuenow={minutes}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
            e.preventDefault();
            setRunning(false);
            setTimer(Math.max(60, timer - 60));
          }
          if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
            e.preventDefault();
            setRunning(false);
            setTimer(Math.min(7200, timer + 60));
          }
        }}
      >
        <div
          className="dial-ticks"
          style={{ transform: `translateX(-${minutes * 15 + 7}px)` }}
        >
          {Array.from({ length: 121 }, (_, idx) => (
            <i
              key={idx}
              className={[
                idx % 5 === 0 ? 'major' : '',
                idx === minutes ? 'selected' : '',
                idx > 0 && idx % 15 === 0 ? 'hour' : '',
              ]
                .filter(Boolean)
                .join(' ')}
            />
          ))}
        </div>
        <span className="dial-fade left" />
        <span className="dial-fade right" />
        <span className="dial-pointer" />
      </div>

      <div className="td-foot">
        <span>Drag, scroll or use arrow keys</span>
        <div className="td-presets">
          {[1, 5, 15, 25].map((preset) => (
            <button
              key={preset}
              type="button"
              className={minutes === preset ? 'active' : ''}
              onClick={() => {
                setTimer(preset * 60);
                setRunning(false);
              }}
            >
              {preset}m
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function NotchShowcase() {
  const [tab, setTab] = useState('now');
  const [playing, setPlaying] = useState(true);
  const [trackIdx, setTrackIdx] = useState(0);
  const [progress, setProgress] = useState(42);
  const [timer, setTimer] = useState(900);
  const [timerRunning, setTimerRunning] = useState(false);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setTick((t) => t + 1);
      setProgress((p) => (playing ? (p >= 99 ? 0 : p + 0.35) : p));
      setTimer((t) => (timerRunning && t > 0 ? t - 1 : t));
    }, 1000);
    return () => window.clearInterval(id);
  }, [playing, timerRunning]);

  useEffect(() => {
    if (timer <= 0) setTimerRunning(false);
  }, [timer]);

  const track = TRACKS[trackIdx];
  const activeTab = TABS.find((item) => item.id === tab) || TABS[0];
  const cpu = 42 + Math.round(Math.sin(tick / 3) * 3);
  const gpu = 38 + Math.round(Math.cos(tick / 4) * 2);
  const temp = 48 + Math.round(Math.sin(tick / 2) * 1);
  const fan = 1420 + Math.round(Math.sin(tick / 3) * 40);

  return (
    <section className="section showcase-section" id="features">
      <div className="container">
        <SectionHead
          eyebrow="THE LIVE SURFACE"
          title={
            <>
              Up top.{' '}
              <span className="grad-blue">Everything, one glance away.</span>
            </>
          }
          sub="Now Playing, live hardware, AI limits and a wheel timer live right under the notch — so you stop hunting through windows."
        />

        <div className="showcase-grid">
          <div className="showcase-side">
            <div className="showcase-tabs" role="tablist" aria-label="Notch features">
              {TABS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={tab === item.id}
                    className={`showcase-tab ${tab === item.id ? 'active' : ''}`}
                    onClick={() => setTab(item.id)}
                  >
                    <span className="st-index">0{idx + 1}</span>
                    <span className="st-icon">
                      <Icon size={16} />
                    </span>
                    <span className="st-label">{item.label}</span>
                    <span className="st-arrow" aria-hidden="true">
                      →
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="showcase-detail" key={activeTab.id}>
              <h3>{activeTab.title}</h3>
              <p>{activeTab.body}</p>
              <ul className="check-list">
                {activeTab.points.map((point) => (
                  <li key={point}>
                    <span className="check-dot" aria-hidden="true">
                      ✓
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="showcase-main">
            <div className="showcase-stage">
              <div className="ss-menubar">
                <span className="ss-brand">
                  <img src="/lidzen-logo.png" alt="" /> lidZen
                </span>
                <span className="ss-menubar-mid">File · Audio · Window</span>
                <span className="ss-menubar-right">
                  <span>86%</span>
                  <span>Tue 9:41 AM</span>
                </span>
              </div>

              <div className="ss-desktop">
                <div className="ss-orb ss-orb-a" aria-hidden="true" />
                <div className="ss-orb ss-orb-b" aria-hidden="true" />

                <div className={`ss-notch ss-tab-${tab}`}>
                  <div className="ss-notch-bar">
                    <span className="ss-cam" aria-hidden="true" />
                    <span className="ss-notch-title">
                      {tab === 'now' && track.title}
                      {tab === 'vitals' && 'Hardware'}
                      {tab === 'ai' && 'AI Quotas'}
                      {tab === 'timer' && formatTime(timer)}
                    </span>
                    <span className="ss-notch-meta">
                      {tab === 'now' && <Waveform bars={4} paused={!playing} />}
                      {tab === 'vitals' && `${temp}°`}
                      {tab === 'ai' && '68%'}
                      {tab === 'timer' && (timerRunning ? 'Focus' : 'Ready')}
                    </span>
                  </div>

                  <div className="ss-notch-body">
                    {tab === 'now' && (
                      <div className="np-panel">
                        <div className={`np-art ${track.art}`}>
                          <Music2 size={24} />
                          <Waveform bars={6} paused={!playing} />
                        </div>
                        <div className="np-info">
                          <strong>{track.title}</strong>
                          <span>{track.artist}</span>
                          <div className="np-progress">
                            <div className="np-bar">
                              <i style={{ width: `${progress}%` }} />
                            </div>
                            <div className="np-times">
                              <span>1:42</span>
                              <span>{track.duration}</span>
                            </div>
                          </div>
                          <div className="np-controls">
                            <button
                              type="button"
                              aria-label="Previous track"
                              onClick={() =>
                                setTrackIdx((trackIdx - 1 + TRACKS.length) % TRACKS.length)
                              }
                            >
                              <SkipBack size={15} fill="currentColor" />
                            </button>
                            <button
                              type="button"
                              className="np-play"
                              onClick={() => setPlaying((p) => !p)}
                              aria-label={playing ? 'Pause' : 'Play'}
                            >
                              {playing ? (
                                <Pause size={16} fill="currentColor" />
                              ) : (
                                <Play size={16} fill="currentColor" />
                              )}
                            </button>
                            <button
                              type="button"
                              aria-label="Next track"
                              onClick={() => setTrackIdx((trackIdx + 1) % TRACKS.length)}
                            >
                              <SkipForward size={15} fill="currentColor" />
                            </button>
                            <span className="np-output">
                              <Headphones size={13} /> AirPods Pro
                            </span>
                          </div>
                        </div>
                      </div>
                    )}

                    {tab === 'vitals' && (
                      <div className="vit-panel">
                        <div className="vit-rings">
                          <Ring value={cpu} label={`${cpu}%`} sub="CPU" color="#6f95ff" />
                          <Ring value={gpu} label={`${gpu}%`} sub="GPU" color="#a78bfa" />
                          <Ring value={70} label="70%" sub="RAM" color="#34d399" />
                          <Ring value={temp} label={`${temp}°`} sub="TEMP" color="#f5b84b" />
                        </div>
                        <div className="vit-list">
                          <div>
                            <span>
                              <Thermometer size={13} /> CPU temp <b>{temp}°C</b>
                            </span>
                            <span>
                              <Cpu size={13} /> CPU load <b>{cpu}%</b>
                            </span>
                            <span>
                              <MemoryStick size={13} /> Memory <b>13.8 / 23.5 GB</b>
                            </span>
                          </div>
                          <div>
                            <span>
                              <Fan size={13} /> Fan <b>{fan} RPM</b>
                            </span>
                            <span>
                              <HardDrive size={13} /> Disk <b>18%</b>
                            </span>
                            <span>
                              <BatteryCharging size={13} /> Battery <b>86%</b>
                            </span>
                          </div>
                        </div>
                      </div>
                    )}

                    {tab === 'ai' && (
                      <div className="ai-panel">
                        <div className="ai-panel-top">
                          <div>
                            <small>TOKENS TODAY</small>
                            <strong>655.2M</strong>
                          </div>
                          <div>
                            <small>STREAK</small>
                            <strong className="amber">15 days</strong>
                          </div>
                          <div>
                            <small>ACTIVE TOOLS</small>
                            <strong>13</strong>
                          </div>
                        </div>
                        <div className="ai-panel-bars">
                          {AI_TOOLS.map((tool) => (
                            <div key={tool.name} className="ai-tool-row">
                              <div className="ai-tool-top">
                                <span>{tool.name}</span>
                                <b>{tool.value}%</b>
                              </div>
                              <div className="ai-tool-bar">
                                <i
                                  className={tool.value <= 38 ? 'warn' : ''}
                                  style={{ width: `${tool.value}%` }}
                                />
                              </div>
                              <small>{tool.note}</small>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {tab === 'timer' && (
                      <TimerDial
                        timer={timer}
                        setTimer={setTimer}
                        running={timerRunning}
                        setRunning={setTimerRunning}
                      />
                    )}
                  </div>
                </div>

                <div className="ss-dock" aria-hidden="true">
                  <span className="ss-dock-ico blue">
                    <Gauge size={14} />
                  </span>
                  <span className="ss-dock-ico green">
                    <Volume2 size={14} />
                  </span>
                  <span className="ss-dock-ico violet">
                    <Music2 size={14} />
                  </span>
                  <span className="ss-dock-sep" />
                  <span className="ss-dock-ico logo">
                    <img src="/lidzen-logo.png" alt="" />
                  </span>
                </div>
              </div>
            </div>
            <p className="showcase-foot">
              <span className="pulse-dot" /> Interactive preview · simulated data
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
