import { useState } from 'react';
import {
  BatteryCharging,
  CalendarDays,
  Check,
  CloudSun,
  Gauge,
  Laptop,
  Monitor,
  Music2,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  StickyNote,
  Terminal,
  Timer,
} from 'lucide-react';
import { Reveal, SectionHead } from './ui';

const FREEZER_APPS = ['Chrome Helper', 'Docker Desktop', 'Spotify'];

const MORE_CARDS = [
  {
    id: 'agents',
    icon: Terminal,
    title: 'Coding agents',
    text: 'Watch Claude Code, Codex and Cursor move through a task, step by step — without switching windows.',
    foot: 'Works with 13 AI tools',
  },
  {
    id: 'playing',
    icon: Music2,
    title: 'Now Playing',
    text: 'The cover comes alive and every control is one click away, right inside the notch.',
    foot: 'Works with Spotify & Apple Music',
  },
  {
    id: 'timer',
    icon: Timer,
    title: 'Wheel Timer',
    text: 'Spin the dial, start a focus session, and keep the countdown in view until the break arrives.',
    foot: 'Also on the closed notch',
  },
  {
    id: 'calendar',
    icon: CalendarDays,
    title: 'Calendar',
    text: 'Today’s events and holidays beside the notch, with the whole week one glance away.',
    foot: 'Week view & holiday markers',
  },
  {
    id: 'weather',
    icon: CloudSun,
    title: 'Weather',
    text: 'The temperature now and the hours ahead, sitting quietly at the top of your screen.',
    foot: 'Conditions & hourly outlook',
  },
  {
    id: 'stats',
    icon: Gauge,
    title: 'System Stats',
    text: 'Watch CPU history, GPU load and memory pressure without opening Activity Monitor.',
    foot: 'Also tracks temp, disk, fan & battery',
  },
  {
    id: 'notes',
    icon: StickyNote,
    title: 'Quick Notes',
    text: 'Jot something down the moment it crosses your mind, one hover away in the notch.',
    foot: 'Stored locally on your Mac',
  },
  {
    id: 'menubar',
    icon: Monitor,
    title: 'Menu Bar Monitor',
    text: 'Every vital, quota and audio route lives one click away in the lidZen menu bar panel.',
    foot: 'System · Power · Audio · AI tabs',
  },
];

function MoreVisual({ id }) {
  if (id === 'agents') {
    return (
      <div className="mv mv-agents" aria-hidden="true">
        <div className="mv-agent-row">
          <span className="mv-dot green" />
          <strong>Claude Code</strong>
          <em>Editing AudioTaps.swift</em>
        </div>
        <div className="mv-agent-row active">
          <span className="mv-dot blue" />
          <strong>Codex CLI</strong>
          <em>Running tests · 42% left</em>
        </div>
        <div className="mv-agent-row">
          <span className="mv-dot amber" />
          <strong>Cursor</strong>
          <em>Idle · 410 / 500</em>
        </div>
      </div>
    );
  }
  if (id === 'playing') {
    return (
      <div className="mv mv-playing" aria-hidden="true">
        <div className="mv-album">
          <Music2 size={20} />
        </div>
        <div className="mv-playing-info">
          <strong>Midnight City</strong>
          <span>M83</span>
          <div className="mv-bar">
            <i style={{ width: '46%' }} />
          </div>
        </div>
        <div className="mv-playing-controls">
          <SkipBack size={13} fill="currentColor" />
          <span className="mv-play">
            <Pause size={13} fill="currentColor" />
          </span>
          <SkipForward size={13} fill="currentColor" />
        </div>
      </div>
    );
  }
  if (id === 'timer') {
    return (
      <div className="mv mv-timer" aria-hidden="true">
        <div className="mv-timer-dial">
          <span className="mv-timer-hand" />
          <span className="mv-timer-dot" />
        </div>
        <div>
          <strong>14:32</strong>
          <span>Focus session</span>
        </div>
      </div>
    );
  }
  if (id === 'calendar') {
    return (
      <div className="mv mv-calendar" aria-hidden="true">
        <div className="mv-cal-head">
          <strong>December 2026</strong>
          <span>Week 49</span>
        </div>
        <div className="mv-cal-grid">
          {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
            <small key={`${d}-${i}`}>{d}</small>
          ))}
          {Array.from({ length: 14 }, (_, i) => {
            const n = i - 1;
            return (
              <span key={i} className={i === 8 ? 'today' : i === 10 ? 'holiday' : ''}>
                {n > 0 && n <= 12 ? n : ''}
              </span>
            );
          })}
        </div>
      </div>
    );
  }
  if (id === 'weather') {
    return (
      <div className="mv mv-weather" aria-hidden="true">
        <div className="mv-weather-main">
          <CloudSun size={30} />
          <div>
            <strong>14°</strong>
            <span>Seattle · Clear skies</span>
          </div>
        </div>
        <div className="mv-weather-hours">
          {[
            ['Now', '14°'],
            ['1PM', '15°'],
            ['2PM', '16°'],
            ['3PM', '16°'],
            ['4PM', '15°'],
          ].map(([time, deg]) => (
            <span key={time}>
              <small>{time}</small>
              <b>{deg}</b>
            </span>
          ))}
        </div>
      </div>
    );
  }
  if (id === 'stats') {
    return (
      <div className="mv mv-stats" aria-hidden="true">
        <div className="mv-stat">
          <div className="mv-stat-ring">
            <b>42%</b>
          </div>
          <span>CPU</span>
        </div>
        <div className="mv-stat">
          <div className="mv-stat-ring green">
            <b>70%</b>
          </div>
          <span>RAM</span>
        </div>
        <div className="mv-stat">
          <div className="mv-stat-ring amber">
            <b>48°</b>
          </div>
          <span>TEMP</span>
        </div>
      </div>
    );
  }
  if (id === 'notes') {
    return (
      <div className="mv mv-notes" aria-hidden="true">
        <div className="mv-notes-head">
          <span>Quick Notes</span>
          <em>Saved locally</em>
        </div>
        <p>Call design review at 2 · Ship the notch update · Check AI quotas</p>
        <div className="mv-notes-lines">
          <i />
          <i />
          <i />
        </div>
      </div>
    );
  }
  return (
    <div className="mv mv-menubar" aria-hidden="true">
      <div className="mv-menubar-strip">
        <span className="mv-menubar-brand">
          <img src="/lidzen-logo.png" alt="" />
        </span>
        <span>Wi-Fi</span>
        <span className="mv-menubar-active">
          <img src="/lidzen-logo.png" alt="" />
        </span>
        <span>86%</span>
        <span>9:41</span>
      </div>
      <div className="mv-menubar-panel">
        <div className="mv-menubar-rows">
          <span>
            <i className="mv-dot amber" /> CPU TEMP <b>48°C</b>
          </span>
          <span>
            <i className="mv-dot blue" /> CPU USAGE <b>42%</b>
          </span>
          <span>
            <i className="mv-dot green" /> MEMORY <b>70%</b>
          </span>
        </div>
      </div>
    </div>
  );
}

export default function MoreSection() {
  const [pausedApps, setPausedApps] = useState({ 'Chrome Helper': true, 'Docker Desktop': false, Spotify: false });

  return (
    <section className="section more-section" id="more">
      <div className="container">
        <SectionHead
          eyebrow="EVERYTHING ELSE"
          title={
            <>
              There&apos;s a lot more.{' '}
              <span className="grad-blue">A lot more.</span>
            </>
          }
          sub="Eight tiny tools that used to be eight separate apps — all sharing one quiet home at the top of your Mac."
        />

        <div className="more-grid">
          {MORE_CARDS.map((card, idx) => {
            const Icon = card.icon;
            return (
              <Reveal key={card.id} className="more-card" delay={(idx % 2) * 70}>
                <div className="more-visual">
                  <MoreVisual id={card.id} />
                </div>
                <div className="more-copy">
                  <h3>
                    <span className="more-ico">
                      <Icon size={15} />
                    </span>
                    {card.title}
                  </h3>
                  <p>{card.text}</p>
                  <span className="more-foot">{card.foot}</span>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="lidwide-card" delay={80}>
          <div className="lidwide-copy">
            <span className="eyebrow">
              <Laptop size={14} /> LID CLOSED MODE
            </span>
            <h3>
              Lid closed. <span className="grad-blue">Still playing.</span>
            </h3>
            <p>
              Keep audio going with the display shut and battery safeguards in place. Pause heavy
              background apps to free CPU while you listen, with macOS system apps protected.
            </p>
            <ul className="check-list compact">
              <li>
                <span className="check-dot" aria-hidden="true">
                  <Check size={11} />
                </span>
                0W display power in lid-closed mode
              </li>
              <li>
                <span className="check-dot" aria-hidden="true">
                  <Check size={11} />
                </span>
                SIGSTOP / SIGCONT app freezer
              </li>
              <li>
                <span className="check-dot" aria-hidden="true">
                  <Check size={11} />
                </span>
                macOS system-app protection &amp; battery safeguards
              </li>
            </ul>
          </div>

          <div className="lidwide-visual">
            <div className="closed-mac" aria-hidden="true">
              <div className="closed-mac-lid">
                <img src="/lidzen-logo.png" alt="" />
              </div>
              <div className="closed-mac-base" />
              <span className="closed-mac-glow" />
            </div>
            <div className="freezer-panel">
              <div className="freezer-head">
                <div>
                  <small>APP FREEZER · SIGSTOP / SIGCONT</small>
                  <strong>Pause what you don&apos;t need</strong>
                </div>
                <span className="closed-power">
                  <BatteryCharging size={12} /> 0W display
                </span>
              </div>
              {FREEZER_APPS.map((app) => {
                const paused = Boolean(pausedApps[app]);
                return (
                  <div key={app} className="freezer-row">
                    <span className={`freezer-dot ${paused ? 'paused' : 'running'}`} />
                    <span>{app}</span>
                    <em>{paused ? 'SIGSTOP · paused' : 'SIGCONT · running'}</em>
                    <button
                      type="button"
                      className={paused ? 'resume' : ''}
                      onClick={() =>
                        setPausedApps((prev) => ({ ...prev, [app]: !prev[app] }))
                      }
                    >
                      {paused ? <Play size={11} /> : <Pause size={11} />}
                      {paused ? 'Resume' : 'Pause'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
