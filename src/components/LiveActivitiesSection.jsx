import { useState } from 'react';
import { ChevronUp, Gauge, MessageSquare, Monitor, Sparkles, Timer } from 'lucide-react';
import { Reveal, SectionHead, Waveform } from './ui';

const MARQUEE_PRESETS = [
  'Heads down shipping · Back at 3:30 PM',
  'On a call · Mic muted',
  'Coffee break · 10 mins',
];

const RESTING_OPTIONS = [
  { id: 'cpu', label: 'CPU 48°', icon: Gauge },
  { id: 'timer', label: 'Timer 15:00', icon: Timer },
  { id: 'focus', label: 'Deep focus', icon: Sparkles },
];

export default function LiveActivitiesSection() {
  const [shape, setShape] = useState('island');
  const [resting, setResting] = useState('cpu');
  const [marquee, setMarquee] = useState(MARQUEE_PRESETS[0]);
  const [capsOn, setCapsOn] = useState(false);
  const [playing, setPlaying] = useState(true);

  const activeResting = RESTING_OPTIONS.find((item) => item.id === resting) || RESTING_OPTIONS[0];
  const RestingIcon = activeResting.icon;

  return (
    <section className="section live-section" id="live">
      <div className="container">
        <SectionHead
          eyebrow="LIVE ACTIVITIES & RESTING STATE"
          title={
            <>
              Your notch, <span className="grad-blue">alive.</span>
            </>
          }
          sub="Closed, lidZen is just the notch that was already there. Pin one number to it, let any tool own the resting state, and shape it to fit your Mac."
        />

        <Reveal className="la-stage">
          <div className="la-menubar" aria-hidden="true">
            <div>
              <strong>lidZen</strong>
              <span>File</span>
              <span>View</span>
            </div>
            <div>
              <span>86%</span>
              <span>Tue 9:41 AM</span>
            </div>
          </div>
          <div className="la-orb la-orb-a" aria-hidden="true" />
          <div className="la-orb la-orb-b" aria-hidden="true" />

          <div className="la-notch-zone">
            <div
              className={[
                'la-notch',
                shape === 'notch' ? 'is-big-notch' : 'is-island',
                capsOn ? 'is-caps' : '',
              ].join(' ')}
            >
              <span className="la-resting">
                <RestingIcon size={12} />
                {capsOn ? 'Caps On' : activeResting.label}
              </span>
              <div className="la-marquee">
                <div className="la-marquee-track">
                  <span>{marquee}</span>
                  <span aria-hidden="true">{marquee}</span>
                </div>
              </div>
              <Waveform bars={5} paused={!playing} />
            </div>
            {capsOn && (
              <span className="la-caps-banner">
                <ChevronUp size={12} /> Caps Lock On
              </span>
            )}
          </div>

          <div className="la-floating la-floating-left">
            <span className="la-float-ico">
              <Gauge size={14} />
            </span>
            <div>
              <strong>48°C</strong>
              <small>CPU temperature</small>
            </div>
          </div>
          <div className="la-floating la-floating-right">
            <span className="la-float-ico green">
              <Timer size={14} />
            </span>
            <div>
              <strong>15:00</strong>
              <small>Focus timer</small>
            </div>
          </div>

          <div className="la-controls">
            <div className="la-control-group">
              <small>SHAPE</small>
              <div className="segmented">
                <button
                  type="button"
                  className={shape === 'island' ? 'active' : ''}
                  onClick={() => setShape('island')}
                >
                  Floating Island
                </button>
                <button
                  type="button"
                  className={shape === 'notch' ? 'active' : ''}
                  onClick={() => setShape('notch')}
                >
                  Big Notch
                </button>
              </div>
            </div>
            <div className="la-control-group">
              <small>RESTING STATE</small>
              <div className="segmented">
                {RESTING_OPTIONS.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    className={resting === option.id ? 'active' : ''}
                    onClick={() => {
                      setResting(option.id);
                      setCapsOn(false);
                    }}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="la-control-group">
              <small>MESSAGE MARQUEE</small>
              <div className="segmented wrap">
                {MARQUEE_PRESETS.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    className={marquee === preset ? 'active' : ''}
                    onClick={() => setMarquee(preset)}
                  >
                    {preset.split(' · ')[0]}
                  </button>
                ))}
              </div>
            </div>
            <div className="la-control-group toggles">
              <button
                type="button"
                className={`toggle-pill ${capsOn ? 'active' : ''}`}
                onClick={() => setCapsOn((v) => !v)}
              >
                <ChevronUp size={13} /> Caps Lock banner
              </button>
              <button
                type="button"
                className={`toggle-pill ${playing ? 'active' : ''}`}
                onClick={() => setPlaying((v) => !v)}
              >
                {playing ? 'Pause motion' : 'Play motion'}
              </button>
            </div>
          </div>
        </Reveal>

        <div className="la-cards">
          {[
            {
              icon: Monitor,
              title: 'Big Notch or Floating Island',
              text: 'Hug the MacBook notch edge-to-edge, or float cleanly below the menu bar like a Dynamic Island. Switch anytime.',
            },
            {
              icon: Gauge,
              title: 'One number on the closed notch',
              text: 'Pin CPU temperature, a timer, or any tool to the resting state — visible even when the notch is collapsed.',
            },
            {
              icon: MessageSquare,
              title: 'Message marquee',
              text: 'Run your own status or reminder across the notch with smooth, calm scrolling motion.',
            },
            {
              icon: ChevronUp,
              title: 'Caps Lock, in the notch',
              text: 'The notch flares out wider the moment Caps Lock turns on, then folds back when it is off.',
            },
          ].map((card, idx) => {
            const Icon = card.icon;
            return (
              <Reveal key={card.title} className="la-card" delay={idx * 80}>
                <span className="la-card-ico">
                  <Icon size={16} />
                </span>
                <h3>{card.title}</h3>
                <p>{card.text}</p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
