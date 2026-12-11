import { useState } from 'react'
import { SegmentedControl, SegmentedControlItem } from '@ui-sdk/react/segmented-control'
import { Tabs, TabsList, TabsPanel, TabsTab } from '@ui-sdk/react/tabs'
import { EvaShell } from '@/components/evangelion/shell'
import { EvaCountdownDigits } from '@/components/evangelion/seven-seg'
import { EvaHexField } from '@/components/evangelion/hex-field'
import { EvaStatTile } from '@/components/evangelion/sync/stat-tile'
import { EvaStatusPlate } from '@/components/evangelion/sync/status-plate'
import { capabilities, contacts, modes, phases, profile, record, tiles, type Mode } from './content'
import { Portrait } from './Portrait'
import { useSessionClock } from './useSessionClock'
import './site.css'

const PHASE_SECONDS = 4

export default function App() {
  const [mode, setMode] = useState<Mode>('standby')
  const [pinnedPhase, setPinnedPhase] = useState<string | null>(null)
  const clock = useSessionClock()

  const active = modes[mode]
  const phase = pinnedPhase ?? phases[Math.floor(clock.elapsed / PHASE_SECONDS) % phases.length]

  return (
    <EvaShell theme="original">
      <a className="site-skip" href="#main">Skip to content</a>

      <header className="site-topbar">
        <a className="site-brand" href="#top" aria-label={`${profile.name}, home`}>
          <span className="site-brand__jp" aria-hidden="true">{profile.brandJp}</span>
          <span className="site-brand__name">{profile.handle}</span>
        </a>
        <nav className="site-nav" aria-label="Sections">
          <a className="eu-top-nav-btn" href="#profile">Profile</a>
          <a className="eu-top-nav-btn" href="#skills">Skills</a>
          <a className="eu-top-nav-btn" href="#record">Record</a>
          <a className="eu-top-nav-btn" href="#contact">Contact</a>
        </nav>
        <EvaStatusPlate className="site-topbar__status" tone="ok" label="ONLINE" labelJp="稼働中" live={false} />
      </header>

      <main id="main" className="site-main">
        <section className="site-hero" id="top">
          <div className="site-hero__text">
            <p className="site-hero__eyebrow">
              <span className="site-hero__jp" aria-hidden="true">{profile.heroJp}</span>
              <span>{profile.role}</span>
            </p>
            <h1 className="site-hero__name">{profile.name}</h1>
            <p className="site-hero__ru" lang="ru">{profile.nameRu}</p>
            <p className="site-hero__lede">{profile.lede}</p>
            <div className="site-hero__actions">
              <a className="eu-btn" data-variant="primary" href="#profile">PROFILE →</a>
              <a className="eu-btn" href={profile.github} rel="noopener noreferrer">GITHUB</a>
            </div>
          </div>
          <Portrait mode={mode} status={active.unit} />
        </section>

        <section className="site-dash" id="profile" aria-label="Operator dashboard">
          <div className="site-bar">
            <div className="site-bar__left">
              <span className="site-bar__jp" aria-hidden="true">作戦状態</span>
              <span className="site-bar__unit">OPERATOR {profile.handle} · {active.unit}</span>
            </div>
            <SegmentedControl
              value={mode}
              onValueChange={(v) => v && setMode(v as Mode)}
              className="eu-seg"
              aria-label="Operating mode"
            >
              <SegmentedControlItem value="standby" className="eu-seg-item">STANDBY</SegmentedControlItem>
              <SegmentedControlItem value="red" className="eu-seg-item" data-tone="alert">RED TEAM</SegmentedControlItem>
              <SegmentedControlItem value="blue" className="eu-seg-item" data-tone="mint">BLUE TEAM</SegmentedControlItem>
            </SegmentedControl>
          </div>

          <div className="eu-countdown-chassis site-cd" data-power={mode === 'blue' ? 'external' : 'internal'}>
            <div className="eu-cd-beam-top" aria-hidden="true" />
            <div className="eu-cd-grid">
              <div className="eu-cd-left">
                <div className="eu-cd-head">
                  <span className="eu-cd-jp" aria-hidden="true">経過時間</span>
                  <span className="eu-cd-en">SESSION UPTIME</span>
                </div>
                <EvaCountdownDigits mins={clock.mins} secs={clock.secs} centis={clock.centis} className="eu-cd-svg" />
                <SegmentedControl
                  value={phase}
                  onValueChange={(v) => setPinnedPhase(v)}
                  className="eu-cd-lamps"
                  aria-label="Operation phase"
                >
                  {phases.map((p) => (
                    <SegmentedControlItem key={p} value={p} className="eu-cd-lamp">
                      <span>{p.toUpperCase()}</span>
                      <i className="eu-cd-lamp-bar" aria-hidden="true" />
                    </SegmentedControlItem>
                  ))}
                </SegmentedControl>
              </div>
              <div className="eu-cd-right">
                <button type="button" className="eu-cd-power-box" data-lit={mode !== 'blue'} onClick={() => setMode('red')}>
                  <span><strong>攻撃</strong><small>OFFENSIVE</small></span>
                  <i className="eu-cd-stripes" aria-hidden="true" />
                </button>
                <div className="eu-cd-mid-plate">
                  <strong>監視体制</strong>
                  <small>MONITORING POSTURE</small>
                </div>
                <button type="button" className="eu-cd-power-box" data-lit={mode === 'blue'} onClick={() => setMode('blue')}>
                  <span><strong>防御</strong><small>DEFENSIVE</small></span>
                  <i className="eu-cd-stripes" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          <div className="site-tiles">
            {tiles.map((t) => (
              <EvaStatTile key={t.label} className="site-tile" {...t} />
            ))}
          </div>

          <article className="site-card" id="skills">
            <header className="site-card__head">
              <h2>CAPABILITIES // <span aria-hidden="true">技能</span></h2>
              <span>{capabilities.length} DOMAINS</span>
            </header>
            <div className="eu-table-wrap">
              <table className="eu-table">
                <thead>
                  <tr><th scope="col">CODE</th><th scope="col">DOMAIN</th><th scope="col">TOOLING / FOCUS</th><th scope="col">STATUS</th></tr>
                </thead>
                <tbody>
                  {capabilities.map((c) => (
                    <tr key={c.code}>
                      <td className="eu-td-mono">{c.code}</td>
                      <td>{c.domain.toUpperCase()}</td>
                      <td>{c.tooling}</td>
                      <td><span className="eu-badge" data-variant={c.variant}>{c.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </article>

          <article className="site-card site-card--field">
            <header className="site-card__head">
              <h2>PERIMETER MONITOR // <span aria-hidden="true">防御領域</span></h2>
              <span>FIELD {active.intensity}%</span>
            </header>
            <div className="site-card__body">
              <EvaHexField
                mode={active.fieldMode}
                intensity={active.intensity}
                eyebrow={profile.handle}
                title={active.fieldTitle}
                subtitle={active.fieldSubtitle}
                nameplate="警告"
              />
            </div>
          </article>

          <article className="site-card" id="record">
            <header className="site-card__head">
              <h2>SERVICE RECORD // <span aria-hidden="true">経歴</span></h2>
              <span>SUMMARY</span>
            </header>
            <div className="site-card__body">
              <Tabs defaultValue={record[0].id} className="eu-tabs">
                <TabsList className="eu-tablist">
                  {record.map((r) => (
                    <TabsTab key={r.id} value={r.id} className="eu-tab">{r.tab}</TabsTab>
                  ))}
                </TabsList>
                {record.map((r) => (
                  <TabsPanel key={r.id} value={r.id} className="eu-tabpanel site-record">
                    <span className="site-record__jp" aria-hidden="true">{r.jp}</span>
                    <h3>{r.title}</h3>
                    <p>{r.body}</p>
                  </TabsPanel>
                ))}
              </Tabs>
            </div>
          </article>

          <article className="site-card site-card--wide" id="contact">
            <header className="site-card__head">
              <h2>CONTACT // <span aria-hidden="true">連絡</span></h2>
              <span>CHANNELS</span>
            </header>
            <ul className="site-links">
              {contacts.map((c) => (
                <li key={c.key}>
                  <span className="site-links__key">{c.key}</span>
                  {c.href ? (
                    <a href={c.href} rel="noopener noreferrer">{c.text}</a>
                  ) : (
                    <span className="site-links__off">{c.text}</span>
                  )}
                  <EvaStatusPlate
                    tone={c.href ? 'ok' : 'neutral'}
                    label={c.href ? 'OPEN' : 'STANDBY'}
                    labelJp={c.href ? undefined : '未設定'}
                    live={false}
                  />
                </li>
              ))}
            </ul>
          </article>
        </section>
      </main>

      <footer className="site-footer">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span>No trackers · no third-party requests · built with Evangelion UI (MIT)</span>
      </footer>
    </EvaShell>
  )
}
