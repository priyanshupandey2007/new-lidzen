import { useState } from 'react';
import {
  BatteryCharging,
  CalendarDays,
  Headphones,
  Maximize2,
  Minimize2,
  Monitor,
  Music2,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { AppleIcon, Waveform } from './ui';

const HERO_AGENTS = [
  { name: 'Claude Code', value: 68, note: '2h 14m' },
  { name: 'Codex CLI', value: 38, note: '4h 02m' },
  { name: 'Gemini CLI', value: 82, note: '5h 20m' },
  { name: 'Cursor', value: 82, note: '410 / 500' },
];

const HERO_ROUTES = [
  { app: 'Google Chrome', device: 'Bluetooth Headphones', level: 72, tone: 'blue', icon: 'C' },
  { app: 'Spotify', device: 'MacBook Speakers', level: 46, tone: 'green', icon: 'S' },
  { app: 'Zoom', device: 'AirPods Pro', level: 60, tone: 'violet', icon: 'Z' },
];

export default function HeroVisual() {
  const [notchOpen, setNotchOpen] = useState(true);
  const [playing, setPlaying] = useState(true);

  return (
    <div className="hero-visual">
      <div className="hv-glow hv-glow-a" aria-hidden="true" />
      <div className="hv-glow hv-glow-b" aria-hidden="true" />

      <aside className="hv-card hv-card-left" aria-label="AI agents usage preview">
        <div className="hv-card-head">
          <span className="hv-card-icon blue">
            <Sparkles size={13} />
          </span>
          <div>
            <strong>AI Agents</strong>
            <small>13 connected</small>
          </div>
          <span className="hv-live">
            <i /> LIVE
          </span>
        </div>
        <div className="hv-agent-list">
          {HERO_AGENTS.map((agent) => (
            <div key={agent.name} className="hv-agent-row">
              <div className="hv-agent-top">
                <span>{agent.name}</span>
                <b>{agent.value}%</b>
              </div>
              <div className="hv-bar">
                <i style={{ width: `${agent.value}%` }} />
              </div>
              <small>{agent.note}</small>
            </div>
          ))}
        </div>
        <div className="hv-heat" aria-hidden="true">
          {Array.from({ length: 28 }).map((_, i) => (
            <i key={i} className={i % 7 === 3 || i === 19 ? 'hot' : i % 4 === 1 ? 'mid' : ''} />
          ))}
        </div>
        <div className="hv-card-foot">
          <strong>655.2M</strong>
          <span>tokens today · 15 day streak</span>
        </div>
      </aside>

      <div className="hv-mac">
        <div className="hv-screen">
          <div className="hv-wallpaper" aria-hidden="true">
            <span className="hv-blob hv-blob-1" />
            <span className="hv-blob hv-blob-2" />
            <span className="hv-blob hv-blob-3" />
            <span className="hv-grid" />
          </div>

          <div className="hv-menubar">
            <div className="hv-menu-left">
              <AppleIcon size={11} />
              <strong>lidZen</strong>
              <span>File</span>
              <span>Audio</span>
              <span>Window</span>
            </div>
            <div className="hv-menu-right">
              <span className="hv-menu-ico">
                <svg width="13" height="10" viewBox="0 0 16 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                  <path d="M1.5 4.2a10 10 0 0 1 13 0" />
                  <path d="M4.2 7a6 6 0 0 1 7.6 0" />
                  <circle cx="8" cy="10" r="1" fill="currentColor" stroke="none" />
                </svg>
              </span>
              <span className="hv-menu-batt">
                86% <BatteryCharging size={12} />
              </span>
              <span>Tue 9:41 AM</span>
            </div>
          </div>

          <div className={`hv-notch ${notchOpen ? 'is-open' : ''}`}>
            {notchOpen ? (
              <div className="hv-notch-inner">
                <div className="hv-notch-head">
                  <span className="hv-notch-brand">
                    <img src="/lidzen-logo.png" alt="" />
                    lidZen
                  </span>
                  <span className="hv-notch-tag">Now Playing</span>
                  <button
                    type="button"
                    className="hv-notch-toggle"
                    onClick={() => setNotchOpen(false)}
                    aria-label="Collapse notch preview"
                  >
                    <Minimize2 size={12} />
                  </button>
                </div>
                <div className="hv-notch-grid">
                  <div className="hv-np">
                    <div className="hv-album">
                      <Music2 size={20} />
                    </div>
                    <div className="hv-np-meta">
                      <strong>Midnight City</strong>
                      <span>M83 · Hurry Up, We&apos;re Dreaming</span>
                    </div>
                    <div className="hv-np-actions">
                      <button type="button" aria-label="Previous track">
                        <SkipBack size={14} fill="currentColor" />
                      </button>
                      <button
                        type="button"
                        className="hv-play"
                        onClick={() => setPlaying((p) => !p)}
                        aria-label={playing ? 'Pause' : 'Play'}
                      >
                        {playing ? <Pause size={15} fill="currentColor" /> : <Play size={15} fill="currentColor" />}
                      </button>
                      <button type="button" aria-label="Next track">
                        <SkipForward size={14} fill="currentColor" />
                      </button>
                    </div>
                  </div>
                  <div className="hv-progress">
                    <span>1:42</span>
                    <div className="hv-progress-bar">
                      <i style={{ width: playing ? '44%' : '38%' }} />
                    </div>
                    <span>4:03</span>
                  </div>
                  <div className="hv-wave-row">
                    <Waveform bars={24} className="hv-big-wave" paused={!playing} />
                  </div>
                </div>
              </div>
            ) : (
              <button
                type="button"
                className="hv-notch-pill"
                onClick={() => setNotchOpen(true)}
                aria-label="Expand notch preview"
              >
                <span className="hv-album mini">
                  <Music2 size={11} />
                </span>
                <Waveform bars={5} paused={!playing} />
                <span className="hv-pill-temp">48°</span>
                <Maximize2 size={11} />
              </button>
            )}
          </div>

          <div className="hv-window hv-window-audio">
            <div className="hv-win-head">
              <span className="hv-traffic">
                <i />
                <i />
                <i />
              </span>
              <span>Audio Routing</span>
              <em>Core Audio · Live</em>
            </div>
            <div className="hv-routes">
              {HERO_ROUTES.map((route) => (
                <div key={route.app} className="hv-route">
                  <span className={`hv-app-ico ${route.tone}`}>{route.icon}</span>
                  <div className="hv-route-main">
                    <div className="hv-route-top">
                      <strong>{route.app}</strong>
                      <span>{route.device}</span>
                    </div>
                    <div className="hv-route-meter">
                      <i style={{ width: `${route.level}%` }} />
                    </div>
                  </div>
                  <Volume2 size={13} />
                </div>
              ))}
            </div>
          </div>

          <div className="hv-widget">
            <div className="hv-widget-head">
              <span>Hardware</span>
              <em>live</em>
            </div>
            <div className="hv-widget-rings">
              <div className="hv-mini-ring">
                <b>42%</b>
                <small>CPU</small>
              </div>
              <div className="hv-mini-ring warm">
                <b>48°</b>
                <small>TEMP</small>
              </div>
            </div>
            <div className="hv-widget-foot">
              <CalendarDays size={12} /> Dec 7 · No holidays
            </div>
          </div>

          <div className="hv-dock" aria-hidden="true">
            <span className="hv-dock-ico blue">
              <Monitor size={13} />
            </span>
            <span className="hv-dock-ico green">
              <Headphones size={13} />
            </span>
            <span className="hv-dock-ico violet">
              <Music2 size={13} />
            </span>
            <span className="hv-dock-sep" />
            <span className="hv-dock-ico logo">
              <img src="/lidzen-logo.png" alt="" />
            </span>
          </div>
        </div>
        <div className="hv-base">
          <span className="hv-base-notch" />
        </div>
      </div>

      <aside className="hv-card hv-card-right" aria-label="Per-app audio preview">
        <div className="hv-card-head">
          <span className="hv-card-icon green">
            <Headphones size={13} />
          </span>
          <div>
            <strong>Per-App Audio</strong>
            <small>0 virtual drivers</small>
          </div>
        </div>
        <div className="hv-now-mini">
          <div className="hv-now-art">
            <Music2 size={18} />
            <span className="hv-now-waves">
              <i />
              <i />
              <i />
              <i />
            </span>
          </div>
          <div>
            <strong>Midnight City</strong>
            <span>Spotify → MacBook Speakers</span>
          </div>
        </div>
        <div className="hv-mix">
          <div>
            <span>Chrome</span>
            <b>Headphones</b>
            <div className="hv-mix-bar">
              <i style={{ width: '72%' }} />
            </div>
          </div>
          <div>
            <span>Spotify</span>
            <b>Speakers</b>
            <div className="hv-mix-bar green">
              <i style={{ width: '46%' }} />
            </div>
          </div>
          <div>
            <span>Zoom</span>
            <b>AirPods Pro</b>
            <div className="hv-mix-bar violet">
              <i style={{ width: '60%' }} />
            </div>
          </div>
        </div>
        <div className="hv-card-foot split">
          <span>0–150%</span>
          <span>per-app volume</span>
        </div>
      </aside>
    </div>
  );
}
