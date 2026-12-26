import { useEffect, useState } from 'react';
import {
  Activity,
  BatteryCharging,
  Check,
  Cpu,
  Fan,
  Gauge,
  HardDrive,
  MemoryStick,
  Thermometer,
} from 'lucide-react';
import { Reveal, Sparkline } from './ui';

function waveSeries(base, amp, phase, length = 14) {
  return Array.from({ length }, (_, i) => base + Math.sin(i * 0.8 + phase) * amp + Math.cos(i * 0.37) * amp * 0.4);
}

export default function HardwareSection({ t }) {
  const [tick, setTick] = useState(0);
  const feature = t.features.find((f) => f.id === 'vitals') || t.features[2];

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }
    const id = window.setInterval(() => setTick((v) => v + 1), 1600);
    return () => window.clearInterval(id);
  }, []);

  const cpu = 42 + Math.round(Math.sin(tick / 2) * 4);
  const temp = 48 + Math.round(Math.sin(tick / 1.7) * 1);
  const gpu = 38 + Math.round(Math.cos(tick / 2.4) * 3);
  const fan = 1420 + Math.round(Math.sin(tick / 2.2) * 55);

  return (
    <section className="section hardware-section" id="hardware">
      <div className="container">
        <div className="hardware-shell">
          <div className="hardware-glow" aria-hidden="true" />
          <Reveal className="hardware-copy">
            <span className="eyebrow">
              <Activity size={14} /> LIVE HARDWARE
            </span>
            <h2>
              Watch your Mac work.
              <br />
              <span className="grad-blue">Every vital, live.</span>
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
            </ul>
            <div className="chip-row">
              <span className="meta-chip">IOKit</span>
              <span className="meta-chip">Metal</span>
              <span className="meta-chip">SMC</span>
              <span className="meta-chip">0 cloud calls</span>
            </div>
          </Reveal>

          <Reveal className="hardware-visual" delay={120}>
            <div className="hw-panel">
              <div className="hw-panel-head">
                <div>
                  <small>MACBOOK PRO · M3 PRO</small>
                  <strong>System vitals</strong>
                </div>
                <span className="live-pill">
                  <i /> LIVE
                </span>
              </div>

              <div className="hw-grid">
                <div className="hw-card amber">
                  <div className="hw-card-head">
                    <span>
                      <Thermometer size={13} /> CPU TEMP
                    </span>
                    <em>now</em>
                  </div>
                  <strong className="hw-value">{temp}°C</strong>
                  <small>Package temperature</small>
                  <Sparkline color="#f5b84b" data={waveSeries(48, 1.6, tick / 3)} height={32} />
                </div>

                <div className="hw-card blue">
                  <div className="hw-card-head">
                    <span>
                      <Cpu size={13} /> CPU LOAD
                    </span>
                    <em>8 cores</em>
                  </div>
                  <strong className="hw-value">{cpu}%</strong>
                  <small>Active across performance cores</small>
                  <Sparkline color="#6f95ff" data={waveSeries(42, 5, tick / 2)} height={32} />
                </div>

                <div className="hw-card violet">
                  <div className="hw-card-head">
                    <span>
                      <Gauge size={13} /> GPU
                    </span>
                    <em>Metal</em>
                  </div>
                  <strong className="hw-value">{gpu}%</strong>
                  <small>GPU activity right now</small>
                  <Sparkline color="#a78bfa" data={waveSeries(38, 4, tick / 2.6)} height={32} />
                </div>

                <div className="hw-card green">
                  <div className="hw-card-head">
                    <span>
                      <MemoryStick size={13} /> MEMORY
                    </span>
                    <em>pressure low</em>
                  </div>
                  <strong className="hw-value">70%</strong>
                  <small>13.8 / 23.5 GB in use</small>
                  <div className="hw-segments" aria-hidden="true">
                    <i style={{ width: '27%' }} />
                    <i style={{ width: '24%' }} />
                    <i style={{ width: '19%' }} />
                    <i className="free" style={{ width: '30%' }} />
                  </div>
                </div>

                <div className="hw-card cyan">
                  <div className="hw-card-head">
                    <span>
                      <Fan size={13} /> FAN
                    </span>
                    <em>SMC</em>
                  </div>
                  <strong className="hw-value">{fan.toLocaleString()}</strong>
                  <small>RPM · whisper quiet</small>
                  <div className="hw-bars" aria-hidden="true">
                    {Array.from({ length: 12 }).map((_, i) => (
                      <i
                        key={i}
                        style={{
                          height: `${30 + Math.abs(Math.sin(i * 0.9 + tick / 2)) * 60}%`,
                        }}
                      />
                    ))}
                  </div>
                </div>

                <div className="hw-card pink">
                  <div className="hw-card-head">
                    <span>
                      <BatteryCharging size={13} /> POWER
                    </span>
                    <em>on battery</em>
                  </div>
                  <strong className="hw-value">86%</strong>
                  <small>12.4 W system draw</small>
                  <div className="hw-power-row">
                    <span>
                      <HardDrive size={12} /> Disk 18%
                    </span>
                    <div className="hw-power-bar">
                      <i style={{ width: '86%' }} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
