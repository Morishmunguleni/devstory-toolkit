
import React, { useState } from 'react';
import './Dashboard.css';

const menu = [
  {
    title: 'MAIN MENU',
    items: [
      { name: 'Dashboard', icon: '⌂' },
      { name: 'Projects', icon: '▦' },
      { name: 'Components', icon: '▣' },
      { name: 'Journey Mapping', icon: '⌘' },
    ],
  },
  {
    title: 'QUALITY & TESTING',
    items: [
      { name: 'Accessibility', icon: '◎' },
      { name: 'Responsive Testing', icon: '▤' },
      { name: 'Content Audit', icon: '☷' },
      { name: 'Design Signals', icon: '✳' },
    ],
  },
  {
    title: 'MANAGEMENT',
    items: [
      { name: 'Reports', icon: '▥' },
      { name: 'Settings', icon: '⚙' },
    ],
  },
];

const activities = [
  { name: 'Button component', task: 'Accessibility audit completed', date: 'Today, 10:42 AM', status: 'Completed' },
  { name: 'Homepage', task: 'Responsive inspection completed', date: 'Today, 9:30 AM', status: 'Review' },
  { name: 'Navigation component', task: 'Content audit completed', date: 'Yesterday', status: 'Completed' },
  { name: 'Login page', task: 'Accessibility issues detected', date: 'Yesterday', status: 'Issues' },
];

export default function Dashboard() {
  const [active, setActive] = useState('Dashboard');
  const [period, setPeriod] = useState('Last 7 days');

  return (
    <div className="td-dashboard">

      <aside className="td-sidebar">
        <div className="td-brand">
          <div className="td-logo">T<span>D</span></div>
          <div className="td-brand-name">
            <strong>TECHDOM</strong>
            <span>DIGITAL SOLUTIONS</span>
          </div>
        </div>

        <div className="td-workspace">
          <div className="td-workspace-icon">D</div>
          <div>
            <strong>DevStory Toolkit</strong>
            <span>Development workspace</span>
          </div>
          <span className="td-arrow">⌄</span>
        </div>

        <nav className="td-navigation">
          {menu.map((group) => (
            <div className="td-menu-group" key={group.title}>
              <p className="td-menu-title">{group.title}</p>
              {group.items.map((item) => (
                <button
                  key={item.name}
                  className={`td-menu-item ${active === item.name ? 'active' : ''}`}
                  onClick={() => setActive(item.name)}
                >
                  <span className="td-menu-icon">{item.icon}</span>
                  <span>{item.name}</span>
                  {item.name === 'Accessibility' && (
                    <span className="td-menu-badge">3</span>
                  )}
                </button>
              ))}
            </div>
          ))}
        </nav>

        <div className="td-sidebar-bottom">
          <div className="td-support">
            <div className="td-support-icon">?</div>
            <strong>Need assistance?</strong>
            <p>Our team is here to help you.</p>
            <button onClick={() => setActive('Support')}>Contact support →</button>
          </div>

          <div className="td-profile">
            <div className="td-avatar">MM</div>
            <div>
              <strong>Administrator</strong>
              <span>Techdom Team</span>
            </div>
            <span className="td-profile-more">•••</span>
          </div>
        </div>
      </aside>

      <main className="td-main">
        <header className="td-header">
          <div className="td-breadcrumb">
            Workspace <span>/</span> <strong>{active}</strong>
          </div>

          <div className="td-header-actions">
            <div className="td-system-status">
              <i /> All systems operational
            </div>
            <button className="td-notification" aria-label="Notifications">♧</button>
            <div className="td-header-avatar">MM</div>
          </div>
        </header>

        <div className="td-content">

          <section className="td-welcome">
            <div>
              <div className="td-overline">TECHDOM DIGITAL SOLUTIONS</div>
              <h1>{active === 'Dashboard' ? 'Welcome to your workspace' : active}</h1>
              <p>Manage your components, monitor quality and improve your development workflow.</p>
            </div>

            <button className="td-primary-button" onClick={() => setActive('Accessibility')}>
              <span>+</span> Start a new audit
            </button>
          </section>

          <section className="td-project">
            <div className="td-project-logo">D</div>
            <div className="td-project-details">
              <span>ACTIVE WORKSPACE</span>
              <h3>DevStory Toolkit</h3>
              <p>React · TypeScript · Storybook 10</p>
            </div>
            <div className="td-project-divider" />
            <div className="td-project-status">
              <span>WORKSPACE STATUS</span>
              <strong><i /> Active</strong>
            </div>
            <div className="td-project-divider" />
            <div className="td-project-scan">
              <span>LAST SCAN</span>
              <strong>Today, 10:42 AM</strong>
            </div>
            <button className="td-outline-button" onClick={() => setActive('Projects')}>
              View project →
            </button>
          </section>

          <section className="td-section-heading">
            <div>
              <h2>Performance overview</h2>
              <p>Track your development and quality metrics.</p>
            </div>
            <select value={period} onChange={(e) => setPeriod(e.target.value)}>
              <option>Last 7 days</option>
              <option>Last 30 days</option>
              <option>Last 90 days</option>
            </select>
          </section>

          <section className="td-stats">
            <article className="td-stat-card">
              <div className="td-stat-heading">
                <span>Total stories</span>
                <div className="td-stat-icon blue">▦</div>
              </div>
              <strong>48</strong>
              <div className="td-stat-footer">
                <span className="td-up">↑ 12%</span> compared to previous period
              </div>
              <div className="td-stat-decoration blue-decoration" />
            </article>

            <article className="td-stat-card">
              <div className="td-stat-heading">
                <span>Components analyzed</span>
                <div className="td-stat-icon orange">▣</div>
              </div>
              <strong>32</strong>
              <div className="td-stat-footer">
                <span className="td-up">↑ 8%</span> compared to previous period
              </div>
              <div className="td-stat-decoration orange-decoration" />
            </article>

            <article className="td-stat-card">
              <div className="td-stat-heading">
                <span>Quality score</span>
                <div className="td-stat-icon blue">◎</div>
              </div>
              <strong>92<span className="td-stat-unit">/100</span></strong>
              <div className="td-stat-footer">
                <span className="td-up">↑ 5 points</span> compared to previous period
              </div>
              <div className="td-progress"><span /></div>
            </article>

            <article className="td-stat-card">
              <div className="td-stat-heading">
                <span>Issues detected</span>
                <div className="td-stat-icon orange">⚑</div>
              </div>
              <strong>07</strong>
              <div className="td-stat-footer">
                <span className="td-issue">3 require attention</span>
              </div>
              <div className="td-issue-bars">
                {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
                  <i key={item} className={item <= 3 ? 'filled' : ''} />
                ))}
              </div>
            </article>
          </section>

          <section className="td-analysis-grid">
            <article className="td-card td-chart-card">
              <div className="td-card-heading">
                <div>
                  <h3>Quality performance</h3>
                  <p>Overview of audit activity</p>
                </div>
                <button className="td-more-button">•••</button>
              </div>

              <div className="td-legend">
                <span><i className="td-legend-blue" /> Successful audits</span>
                <span><i className="td-legend-orange" /> Issues found</span>
              </div>

              <div className="td-chart">
                <div className="td-y-axis">
                  <span>100</span><span>75</span><span>50</span><span>25</span><span>0</span>
                </div>
                <div className="td-chart-area">
                  {[1, 2, 3, 4, 5].map((n) => <i className="td-grid-line" key={n} />)}
                  <svg viewBox="0 0 600 180" preserveAspectRatio="none">
                    <path d="M0 125 C55 110 65 80 115 95 S190 45 240 72 S320 28 365 52 S430 18 480 42 S545 12 600 22"
                      fill="none" stroke="#1769aa" strokeWidth="3" vectorEffect="non-scaling-stroke" />
                    <path d="M0 155 C55 140 65 150 115 135 S190 145 240 125 S320 145 365 115 S430 135 480 105 S545 130 600 110"
                      fill="none" stroke="#ed8b2c" strokeWidth="3" vectorEffect="non-scaling-stroke" />
                  </svg>
                  <div className="td-x-axis">
                    <span>Mon</span><span>Tue</span><span>Wed</span>
                    <span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
                  </div>
                </div>
              </div>
            </article>

            <article className="td-card td-breakdown-card">
              <div className="td-card-heading">
                <div>
                  <h3>Issue breakdown</h3>
                  <p>Distribution of detected issues</p>
                </div>
                <button className="td-more-button">•••</button>
              </div>

              <div className="td-breakdown">
                <div className="td-donut">
                  <div><strong>07</strong><span>Total issues</span></div>
                </div>
              </div>

              <div className="td-breakdown-list">
                <div><i className="td-break-blue" /><span>Accessibility</span><strong>03</strong></div>
                <div><i className="td-break-orange" /><span>Responsive</span><strong>02</strong></div>
                <div><i className="td-break-blue-light" /><span>Content</span><strong>01</strong></div>
                <div><i className="td-break-orange-light" /><span>Design signals</span><strong>01</strong></div>
              </div>
            </article>
          </section>

          <section className="td-bottom-grid">
            <article className="td-card td-activity-card">
              <div className="td-card-heading">
                <div>
                  <h3>Recent activities</h3>
                  <p>Latest updates from your workspace</p>
                </div>
                <button className="td-text-button" onClick={() => setActive('Reports')}>View all →</button>
              </div>

              <div className="td-activity-table">
                {activities.map((activity, index) => (
                  <div className="td-activity-row" key={activity.name}>
                    <div className={`td-activity-symbol symbol-${index}`}>
                      {index === 3 ? '!' : '✓'}
                    </div>
                    <div className="td-activity-name">
                      <strong>{activity.name}</strong>
                      <span>{activity.task}</span>
                    </div>
                    <span className={`td-activity-status ${activity.status.toLowerCase()}`}>
                      {activity.status}
                    </span>
                    <time>{activity.date}</time>
                  </div>
                ))}
              </div>
            </article>

            <article className="td-card td-tools-card">
              <div className="td-card-heading">
                <div>
                  <h3>Quick access</h3>
                  <p>Tools for your workflow</p>
                </div>
              </div>

              {[
                { name: 'Accessibility audit', description: 'Check accessibility standards', icon: '◎', color: 'blue', target: 'Accessibility' },
                { name: 'Responsive testing', description: 'Inspect screen responsiveness', icon: '▤', color: 'orange', target: 'Responsive Testing' },
                { name: 'Journey mapping', description: 'Explore user navigation flows', icon: '⌘', color: 'blue', target: 'Journey Mapping' },
                { name: 'Content audit', description: 'Review page content', icon: '☷', color: 'orange', target: 'Content Audit' },
              ].map((tool) => (
                <button className="td-tool-row" key={tool.name} onClick={() => setActive(tool.target)}>
                  <span className={`td-tool-icon ${tool.color}`}>{tool.icon}</span>
                  <span className="td-tool-text">
                    <strong>{tool.name}</strong>
                    <small>{tool.description}</small>
                  </span>
                  <b>→</b>
                </button>
              ))}
            </article>
          </section>

          <footer className="td-footer">
            <span>© 2026 TECHDOM DIGITAL SOLUTIONS. All rights reserved.</span>
            <span>Powered by <strong>DevStory Toolkit</strong></span>
          </footer>
        </div>
      </main>
    </div>
  );
}
