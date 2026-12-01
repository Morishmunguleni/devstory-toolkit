
import React, { useState } from 'react';
import './Dashboard.css';
import DashboardPages from './DashboardPages';

const navigation = [
  { section: 'WORKSPACE', items: [
    { name: 'Overview', icon: '◫' },
    { name: 'Components', icon: '▦' },
    { name: 'Journey Mapping', icon: '⌘' },
  ]},
  { section: 'ANALYSIS', items: [
    { name: 'Accessibility', icon: '◎' },
    { name: 'Responsive Testing', icon: '▣' },
    { name: 'Content Audit', icon: '☷' },
    { name: 'Design Signals', icon: '✳' },
  ]},
  { section: 'SYSTEM', items: [
    { name: 'Settings', icon: '⚙' },
    { name: 'Documentation', icon: '▤' },
  ]},
];

const activities = [
  { name: 'Button component scanned', detail: 'Accessibility audit completed', time: '2 minutes ago', status: 'Passed' },
  { name: 'Homepage responsiveness', detail: 'Mobile layout inspection', time: '18 minutes ago', status: 'Warning' },
  { name: 'Navigation component', detail: 'Content audit completed', time: '45 minutes ago', status: 'Passed' },
  { name: 'Login page', detail: 'Accessibility issues detected', time: '1 hour ago', status: 'Issues' },
];

export default function Dashboard() {
  const [active, setActive] = useState('Overview');
  const [period, setPeriod] = useState('7 days');
  const [scanning, setScanning] = useState(false);

  return (
    <div className="ds-dashboard">
      <aside className="ds-sidebar">
        <div className="ds-brand">
          <div className="ds-brand-icon">D</div>
          <div>
            <strong>DevStory</strong>
            <span>TOOLKIT</span>
          </div>
        </div>

        <div className="ds-workspace">
          <div className="ds-project-avatar">D</div>
          <div>
            <strong>Demo Project</strong>
            <span>React workspace</span>
          </div>
          <span className="ds-chevron">⌄</span>
        </div>

        {navigation.map(group => (
          <div className="ds-nav-group" key={group.section}>
            <div className="ds-nav-label">{group.section}</div>
            {group.items.map(item => (
              <button
                key={item.name}
                className={`ds-nav-item ${active === item.name ? 'active' : ''}`}
                aria-current={active === item.name ? 'page' : undefined}
                onClick={() => setActive(item.name)}
              >
                <span className="ds-nav-icon">{item.icon}</span>
                {item.name}
                {item.name === 'Accessibility' && <span className="ds-nav-count">3</span>}
              </button>
            ))}
          </div>
        ))}

        <div className="ds-sidebar-bottom">
          <div className="ds-plan-card">
            <div className="ds-plan-icon">✦</div>
            <strong>Developer workspace</strong>
            <p>Your component quality center.</p>
            <div className="ds-plan-line"><span /></div>
            <small>Development mode</small>
          </div>
          <div className="ds-user">
            <div className="ds-user-avatar">MM</div>
            <div><strong>Developer</strong><span>Administrator</span></div>
            <span className="ds-more">•••</span>
          </div>
        </div>
      </aside>

      <main className="ds-main">
        <header className="ds-topbar">
          <div className="ds-breadcrumb">Workspace <span>/</span> {active}</div>
          <div className="ds-top-actions">
            <span className="ds-live"><i /> System operational</span>
            <button className="ds-icon-button" title="Notifications">♧</button>
            <button className="ds-help">? Help</button>
          </div>
        </header>

        <div className="ds-content">
          {active === 'Overview' && <section className="ds-welcome">
            <div>
              <div className="ds-eyebrow">DEVELOPER WORKSPACE</div>
              <h1>{active === 'Overview' ? 'Good day, Developer' : active}</h1>
              <p>Monitor, test and improve the quality of your UI components.</p>
            </div>
            <button
              className="ds-primary-button"
              disabled={scanning}
              onClick={() => {
                setScanning(true);
                window.setTimeout(() => setScanning(false), 1800);
              }}
            >
              {scanning ? '◌ Scanning...' : '+ Run new audit'}
            </button>
          </section>}

          {active === 'Overview' ? (
            <>
          <section className="ds-project-banner">
            <div className="ds-project-symbol">D</div>
            <div className="ds-project-info">
              <span>ACTIVE PROJECT</span>
              <strong>DevStory Toolkit Demo</strong>
              <small>React · TypeScript · Storybook 10</small>
            </div>
            <div className="ds-project-health">
              <span>PROJECT STATUS</span>
              <strong><i /> All systems ready</strong>
            </div>
            <div className="ds-project-date">
              <span>LAST SCAN</span>
              <strong>Today, 10:42 PM</strong>
            </div>
          </section>

          <section className="ds-section-heading">
            <div><h2>Quality overview</h2><p>Your project performance at a glance</p></div>
            <div className="ds-period">
              {['24 hours', '7 days', '30 days'].map(value => (
                <button
                  key={value}
                  className={period === value ? 'selected' : ''}
                  onClick={() => setPeriod(value)}
                >{value}</button>
              ))}
            </div>
          </section>

          <section className="ds-stats">
            <article className="ds-stat-card">
              <div className="ds-stat-top"><span>Stories discovered</span><span className="ds-stat-icon purple">▦</span></div>
              <strong>48</strong>
              <div className="ds-stat-foot"><span className="ds-positive">↑ 12%</span> <span>from last scan</span></div>
              <div className="ds-mini-bars">{[35,55,42,70,48,80,65,95,72,88,100,78].map((n,i)=><i key={i} style={{height:`${n}%`}} />)}</div>
            </article>

            <article className="ds-stat-card">
              <div className="ds-stat-top"><span>Components analyzed</span><span className="ds-stat-icon blue">◈</span></div>
              <strong>32</strong>
              <div className="ds-stat-foot"><span className="ds-positive">↑ 8%</span> <span>from last scan</span></div>
              <div className="ds-mini-bars blue-bars">{[45,65,50,80,60,90,72,100,75,88,65,95].map((n,i)=><i key={i} style={{height:`${n}%`}} />)}</div>
            </article>

            <article className="ds-stat-card">
              <div className="ds-stat-top"><span>Accessibility score</span><span className="ds-stat-icon green">◎</span></div>
              <strong>92<span className="ds-percent">/100</span></strong>
              <div className="ds-stat-foot"><span className="ds-positive">↑ 5 points</span> <span>from last scan</span></div>
              <div className="ds-progress"><span style={{width:'92%'}} /></div>
            </article>

            <article className="ds-stat-card">
              <div className="ds-stat-top"><span>Issues detected</span><span className="ds-stat-icon orange">⚑</span></div>
              <strong>07</strong>
              <div className="ds-stat-foot"><span className="ds-warning">3 high priority</span></div>
              <div className="ds-issue-dots"><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/></div>
            </article>
          </section>

          <section className="ds-middle-grid">
            <article className="ds-panel ds-chart-panel">
              <div className="ds-panel-heading">
                <div><h3>Project quality activity</h3><p>Audit performance over time</p></div>
                <button className="ds-small-select">{period}⌄</button>
              </div>
              <div className="ds-chart-legend">
                <span><i className="legend-purple"/> Successful audits</span>
                <span><i className="legend-blue"/> Issues found</span>
              </div>
              <div className="ds-chart">
                <div className="ds-chart-y">
                  <span>100</span><span>75</span><span>50</span><span>25</span><span>0</span>
                </div>
                <div className="ds-chart-graph">
                  {[1,2,3,4,5].map(n=><i className="ds-gridline" key={n}/>)}
                  <svg viewBox="0 0 600 180" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="dsArea" x1="0" x2="0" y1="0" y2="1">
                        <stop offset="0%" stopColor="#7965ee" stopOpacity=".25"/>
                        <stop offset="100%" stopColor="#7965ee" stopOpacity="0"/>
                      </linearGradient>
                    </defs>
                    <path d="M0 125 C55 110 65 80 115 95 S190 45 240 72 S320 28 365 52 S430 18 480 42 S545 12 600 22 L600 180 L0 180 Z" fill="url(#dsArea)"/>
                    <path d="M0 125 C55 110 65 80 115 95 S190 45 240 72 S320 28 365 52 S430 18 480 42 S545 12 600 22" fill="none" stroke="#7965ee" strokeWidth="3" vectorEffect="non-scaling-stroke"/>
                    <path d="M0 155 C55 140 65 150 115 135 S190 145 240 125 S320 145 365 115 S430 135 480 105 S545 130 600 110" fill="none" stroke="#36a4df" strokeWidth="2.5" vectorEffect="non-scaling-stroke"/>
                  </svg>
                  <div className="ds-chart-x"><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span></div>
                </div>
              </div>
            </article>

            <article className="ds-panel ds-audit-panel">
              <div className="ds-panel-heading"><div><h3>Audit breakdown</h3><p>Current issue distribution</p></div><span className="ds-dots">•••</span></div>
              <div className="ds-donut-area">
                <div className="ds-donut"><div><strong>07</strong><span>Total issues</span></div></div>
              </div>
              <div className="ds-audit-legend">
                <div><i className="dot-red"/><span>Accessibility</span><strong>03</strong></div>
                <div><i className="dot-orange"/><span>Responsive</span><strong>02</strong></div>
                <div><i className="dot-blue"/><span>Content</span><strong>01</strong></div>
                <div><i className="dot-purple"/><span>Design signals</span><strong>01</strong></div>
              </div>
            </article>
          </section>

          <section className="ds-bottom-grid">
            <article className="ds-panel ds-activity-panel">
              <div className="ds-panel-heading">
                <div><h3>Recent activity</h3><p>Latest project scans and results</p></div>
                <button className="ds-view-all">View all →</button>
              </div>
              <div className="ds-activity-list">
                {activities.map((activity,i)=>(
                  <div className="ds-activity-row" key={activity.name}>
                    <div className={`ds-activity-icon activity-${i}`}>{['✓','◫','✓','!'][i]}</div>
                    <div className="ds-activity-text"><strong>{activity.name}</strong><span>{activity.detail}</span></div>
                    <span className={`ds-status ${activity.status.toLowerCase()}`}>{activity.status}</span>
                    <time>{activity.time}</time>
                  </div>
                ))}
              </div>
            </article>

            <article className="ds-panel ds-quick-panel">
              <div className="ds-panel-heading"><div><h3>Quick tools</h3><p>Jump into your workflow</p></div></div>
              <button onClick={()=>setActive('Accessibility')}><span className="quick-icon purple">◎</span><span><strong>Accessibility audit</strong><small>Find usability barriers</small></span><b>→</b></button>
              <button onClick={()=>setActive('Responsive Testing')}><span className="quick-icon blue">▣</span><span><strong>Responsive inspector</strong><small>Test different screen sizes</small></span><b>→</b></button>
              <button onClick={()=>setActive('Journey Mapping')}><span className="quick-icon orange">⌘</span><span><strong>Journey mapping</strong><small>Explore user journeys</small></span><b>→</b></button>
            </article>
          </section>
            </>
          ) : <DashboardPages active={active} />}

          <footer className="ds-footer">
            <span>© 2026 DevStory Toolkit</span>
            <span>Built for better components <b>✦</b></span>
            <span>Version 0.1.0</span>
          </footer>
        </div>
      </main>
    </div>
  );
}
