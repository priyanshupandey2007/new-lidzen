import { useState } from 'react';
import {
  BarChart3,
  CalendarDays,
  Camera,
  CloudSun,
  Maximize2,
  Presentation,
  StickyNote,
} from 'lucide-react';
import { Reveal, SectionHead } from './ui';

const CAL_DAYS = [
  { d: 'Mon', n: 7, label: 'Today · No holidays' },
  { d: 'Tue', n: 8, label: 'No holidays' },
  { d: 'Wed', n: 9, label: 'No holidays' },
  { d: 'Thu', n: 10, label: 'Human Rights Day' },
  { d: 'Fri', n: 11, label: 'No holidays' },
  { d: 'Sat', n: 12, label: 'No holidays' },
  { d: 'Sun', n: 13, label: 'No holidays' },
];

const ST_BARS = [52, 70, 44, 82, 64, 36, 92];

export default function SuiteSection() {
  const [ringOn, setRingOn] = useState(true);
  const [zoomed, setZoomed] = useState(false);
  const [prompterPlaying, setPrompterPlaying] = useState(true);
  const [dayIdx, setDayIdx] = useState(0);
  const [note, setNote] = useState(
    'Ship the release notes\nCheck Claude Code quota\nFocus sprint at 3:30'
  );

  return (
    <section className="section suite-section" id="suite">
      <div className="container">
        <SectionHead
          eyebrow="BUILT-IN NOTCH SUITE"
          title={
            <>
              Ready on day one.{' '}
              <span className="grad-blue">Built into the notch.</span>
            </>
          }
          sub="A mirror, teleprompter, screen time, calendar, weather, and notes — hidden inside the same tiny native app. Nothing to install, nothing uploaded."
        />

        <div className="bento-grid">
          <Reveal className="bento-card bento-mirror">
            <div className={`mirror-preview ${ringOn ? 'ring-on' : 'ring-off'}`}>
              <div className="mirror-ring" aria-hidden="true" />
              <img
                src="/mirror-preview.jpg"
                alt="Mirror preview of a person framed inside the ring light"
                loading="lazy"
                className={zoomed ? 'is-zoomed' : ''}
              />
              <div className="mirror-thirds" aria-hidden="true">
                <i />
                <i />
                <i />
                <i />
              </div>
              <div className="mirror-overlay">
                <button
                  type="button"
                  className={ringOn ? 'active' : ''}
                  onClick={() => setRingOn((v) => !v)}
                >
                  {ringOn ? 'Ring light on' : 'Ring light off'}
                </button>
                <button
                  type="button"
                  className={zoomed ? 'active' : ''}
                  onClick={() => setZoomed((v) => !v)}
                >
                  <Maximize2 size={11} /> {zoomed ? '1.5×' : '1.0×'}
                </button>
              </div>
              <span className="mirror-live">
                <i /> Camera preview
              </span>
            </div>
            <div className="bento-copy">
              <span className="bento-kicker">
                <Camera size={13} /> MIRROR
              </span>
              <h3>Check your framing before the call.</h3>
              <p>
                A quick camera check with a ring light and rule-of-thirds grid. Toggle the light or
                zoom above — the camera switches off the moment you leave.
              </p>
            </div>
          </Reveal>

          <Reveal className="bento-card bento-prompter" delay={80}>
            <button
              type="button"
              className="prompter-preview"
              onClick={() => setPrompterPlaying((v) => !v)}
              aria-label={prompterPlaying ? 'Pause teleprompter preview' : 'Resume teleprompter preview'}
            >
              <span className="prompter-notch" aria-hidden="true">
                <i />
              </span>
              <span className="prompter-hud">
                <i className={prompterPlaying ? 'live' : ''} />
                {prompterPlaying ? 'Scrolling · Click to pause' : 'Paused · Click to resume'}
              </span>
              <div className="prompter-viewport" aria-hidden="true">
                <div className={`prompter-track ${prompterPlaying ? '' : 'paused'}`}>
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
            </button>
            <div className="bento-copy">
              <span className="bento-kicker">
                <Presentation size={13} /> TELEPROMPTER
              </span>
              <h3>Keep your eyes on the lens.</h3>
              <p>
                A teleprompter that sits right under the camera. Click the preview to pause
                mid-sentence and resume exactly where you left off.
              </p>
            </div>
          </Reveal>

          <Reveal className="bento-card bento-st" delay={40}>
            <div className="st-preview">
              <div className="st-top">
                <span>Screen Time</span>
                <span>Today</span>
              </div>
              <div className="st-summary">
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
              <div className="st-bars" aria-hidden="true">
                {ST_BARS.map((height, idx) => (
                  <span key={idx}>
                    <i
                      className={idx === ST_BARS.length - 1 ? 'active' : ''}
                      style={{ height: `${height}%` }}
                    />
                  </span>
                ))}
              </div>
              <div className="st-days" aria-hidden="true">
                {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
                  <span key={`${d}-${i}`}>{d}</span>
                ))}
              </div>
            </div>
            <div className="bento-copy">
              <span className="bento-kicker">
                <BarChart3 size={13} /> SCREEN TIME
              </span>
              <h3>Where the day actually went.</h3>
              <p>Today&apos;s total, your most-used app, and a seven-day chart — all local.</p>
            </div>
          </Reveal>

          <Reveal className="bento-card bento-cal" delay={120}>
            <div className="cal-preview">
              <div className="cal-weather">
                <div>
                  <small>SEATTLE · TODAY</small>
                  <strong>14°</strong>
                  <span>Clear skies · H 18° / L 9°</span>
                </div>
                <CloudSun size={30} />
              </div>
              <div className="cal-strip" role="group" aria-label="Week preview">
                {CAL_DAYS.map((day, idx) => (
                  <button
                    key={day.d}
                    type="button"
                    className={dayIdx === idx ? 'active' : ''}
                    onClick={() => setDayIdx(idx)}
                  >
                    <small>{day.d}</small>
                    <strong>{day.n}</strong>
                    {day.label.includes('Day') && <i />}
                  </button>
                ))}
              </div>
              <div className="cal-status">
                <CalendarDays size={12} /> {CAL_DAYS[dayIdx].label}
              </div>
            </div>
            <div className="bento-copy">
              <span className="bento-kicker">
                <CalendarDays size={13} /> CALENDAR &amp; WEATHER
              </span>
              <h3>The week and the weather, up top.</h3>
              <p>Spot holidays and events at a glance, with the temperature and hours ahead beside them.</p>
            </div>
          </Reveal>

          <Reveal className="bento-card bento-notes" delay={160}>
            <div className="notes-preview">
              <div className="notes-head">
                <span>
                  <StickyNote size={13} /> QUICK NOTES
                </span>
                <em>{note.trim() ? `${note.trim().split(/\s+/).length} words` : 'Empty'}</em>
              </div>
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                aria-label="Quick note preview"
                spellCheck="false"
              />
            </div>
            <div className="bento-copy">
              <span className="bento-kicker">
                <StickyNote size={13} /> QUICK NOTES
              </span>
              <h3>Jot it down before it escapes.</h3>
              <p>One hover away inside the notch, stored locally on your Mac.</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
