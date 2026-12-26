import { Activity, Check, Flame, ShieldCheck, Sparkles, Terminal, Zap } from 'lucide-react';
import { Reveal } from './ui';

const AGENT_NAMES = [
  'Claude Code',
  'Claude Desktop',
  'Codex CLI',
  'ChatGPT',
  'Gemini CLI',
  'Cursor',
  'Antigravity',
  'Windsurf',
  'GitHub Copilot',
  'OpenCode',
  'Ollama',
  'LM Studio',
  'Perplexity',
];

const QUOTA_ROWS = [
  { name: 'Claude Code', value: 68, note: 'Resets in 2h 14m' },
  { name: 'Codex CLI', value: 38, note: 'Resets in 4h 02m', warn: true },
  { name: 'Gemini CLI', value: 82, note: 'Resets in 5h 20m' },
  { name: 'Cursor', value: 82, note: '410 / 500 requests' },
];

const HEAT_HOT = new Set([10, 11, 22, 23, 33, 34, 35, 44, 45, 46, 47]);
const HEAT_MID = new Set([8, 9, 20, 21, 31, 32, 42, 43]);

export default function AiSection({ t }) {
  const feature = t.features.find((f) => f.id === 'ai') || t.features[3];

  return (
    <section className="section ai-section" id="ai">
      <div className="container">
        <div className="ai-shell">
          <div className="ai-shell-glow" aria-hidden="true" />
          <div className="ai-layout">
            <Reveal className="ai-copy">
              <span className="eyebrow">
                <Sparkles size={14} /> AI AGENTS &amp; USAGE
              </span>
              <h2>
                All your AI agents.
                <br />
                <span className="grad-blue">One quiet rail.</span>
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
                  Streaks, token totals, tool calls and reset countdowns
                </li>
              </ul>
              <div className="agent-pills">
                {AGENT_NAMES.map((name) => (
                  <span key={name} className="agent-pill">
                    {name}
                  </span>
                ))}
              </div>
              <div className="ai-local-note">
                <ShieldCheck size={14} /> Read locally on your Mac · zero telemetry
              </div>
            </Reveal>

            <Reveal className="ai-dashboard" delay={120}>
              <div className="ai-dash-head">
                <div>
                  <span className="gc-kicker">AI AGENTS · 13 CONNECTED</span>
                  <strong>Usage overview</strong>
                </div>
                <span className="live-pill">
                  <i /> LIVE
                </span>
              </div>

              <div className="ai-stats">
                <div>
                  <span>
                    <Flame size={13} /> STREAK
                  </span>
                  <strong className="amber">15 days</strong>
                </div>
                <div>
                  <span>
                    <Zap size={13} /> TOKENS TODAY
                  </span>
                  <strong>655.2M</strong>
                </div>
                <div>
                  <span>
                    <Terminal size={13} /> TOOL CALLS
                  </span>
                  <strong>1,284</strong>
                </div>
                <div>
                  <span>
                    <Activity size={13} /> SESSIONS
                  </span>
                  <strong>42</strong>
                </div>
              </div>

              <div className="ai-heat-wrap">
                <div className="ai-heat-head">
                  <span>48-day consistency</span>
                  <small>Today</small>
                </div>
                <div className="ai-heatmap" aria-hidden="true">
                  {Array.from({ length: 48 }).map((_, i) => (
                    <i
                      key={i}
                      className={
                        HEAT_HOT.has(i) ? 'hot' : HEAT_MID.has(i) ? 'mid' : ''
                      }
                    />
                  ))}
                </div>
              </div>

              <div className="ai-quota-list">
                {QUOTA_ROWS.map((row) => (
                  <div key={row.name} className="ai-quota-row">
                    <div className="ai-quota-top">
                      <span>{row.name}</span>
                      <b className={row.warn ? 'warn' : ''}>{row.value}% left</b>
                    </div>
                    <div className="ai-quota-bar">
                      <i
                        className={row.warn ? 'warn' : ''}
                        style={{ width: `${row.value}%` }}
                      />
                    </div>
                    <small>{row.note}</small>
                  </div>
                ))}
              </div>

              <div className="ai-dash-foot">
                <span>Claude Code · Codex CLI · Cursor · +10 more</span>
                <span>Local only</span>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
