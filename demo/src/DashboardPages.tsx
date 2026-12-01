import React, { useMemo, useState } from 'react';

type DashboardPagesProps = {
  active: string;
};

const components = [
  { name: 'PrimaryButton', group: 'Actions', variants: 6, status: 'Healthy', updated: 'Today' },
  { name: 'TextField', group: 'Forms', variants: 4, status: 'Review', updated: 'Today' },
  { name: 'NavigationMenu', group: 'Navigation', variants: 3, status: 'Healthy', updated: 'Yesterday' },
  { name: 'StatusBadge', group: 'Feedback', variants: 5, status: 'Healthy', updated: 'Yesterday' },
  { name: 'ModalDialog', group: 'Overlays', variants: 2, status: 'Needs audit', updated: 'Nov 28' },
  { name: 'Card', group: 'Layout', variants: 4, status: 'Healthy', updated: 'Nov 27' },
];

const accessibilityIssues = [
  { impact: 'Critical', rule: 'color-contrast', target: 'Muted text on white', location: 'Dashboard / Activity' },
  { impact: 'Serious', rule: 'label', target: 'Email address field', location: 'Forms / Sign up' },
  { impact: 'Serious', rule: 'button-name', target: 'Icon-only close button', location: 'Overlays / Modal' },
  { impact: 'Moderate', rule: 'heading-order', target: 'Section heading skips level', location: 'Dashboard / Reports' },
  { impact: 'Minor', rule: 'link-name', target: 'Decorative navigation link', location: 'Navigation / Footer' },
];

const contentIssues = [
  { type: 'Placeholder', item: 'Lorem ipsum dolor sit amet…', location: 'Dashboard / Welcome card', status: 'Replace copy' },
  { type: 'Image', item: 'team-photo.webp has no alt text', location: 'About / Team', status: 'Add description' },
  { type: 'Heading', item: 'Heading level jumps from H2 to H4', location: 'Reports / Summary', status: 'Review structure' },
  { type: 'Link', item: '“Click here” link text', location: 'Help / Getting started', status: 'Use descriptive text' },
];

const journeys = [
  {
    name: 'New customer onboarding',
    completion: '68%',
    steps: ['Landing page', 'Create account', 'Verify email', 'Welcome screen'],
    detail: 'A new visitor creates an account and confirms their email address.',
  },
  {
    name: 'Purchase checkout',
    completion: '42%',
    steps: ['Product page', 'Shopping cart', 'Shipping details', 'Payment'],
    detail: 'A shopper selects a product, provides delivery details and completes payment.',
  },
  {
    name: 'Password recovery',
    completion: '81%',
    steps: ['Sign in', 'Request reset', 'Check inbox', 'Set new password'],
    detail: 'A returning customer securely regains access to their account.',
  },
];

const designSignals = [
  { category: 'Color', name: 'Brand blue', value: '#1769AA', usage: '24 elements' },
  { category: 'Color', name: 'Accent orange', value: '#ED8B2C', usage: '11 elements' },
  { category: 'Color', name: 'Muted text', value: '#8290A0', usage: '38 elements' },
  { category: 'Typography', name: 'Display / 28px', value: 'Inter · 700', usage: '3 elements' },
  { category: 'Typography', name: 'Body / 14px', value: 'Inter · 400', usage: '52 elements' },
  { category: 'Spacing', name: 'Space / 16px', value: '16px', usage: '31 elements' },
  { category: 'Spacing', name: 'Space / 24px', value: '24px', usage: '14 elements' },
];

const guides = [
  { title: 'Getting started', group: 'Basics', time: '4 min', description: 'Set up your workspace, connect a Storybook project and run your first audit.', body: 'Start by selecting a Storybook story in the preview. Use the sidebar to explore component inventory, journey maps and quality checks. Scan results in this demo are illustrative.' },
  { title: 'Reading accessibility findings', group: 'Audits', time: '6 min', description: 'Understand severity levels, affected elements and suggested remediation.', body: 'Prioritize critical and serious issues first. Review each affected target in context, then verify the fix with keyboard and assistive-technology testing. Automated checks are a useful signal, not a complete accessibility assessment.' },
  { title: 'Mapping a user journey', group: 'Workflows', time: '5 min', description: 'Organize screens into a clear sequence and identify important transitions.', body: 'A journey is a sequence of screens that supports a user goal. Keep steps focused, note potential drop-offs and validate the flow with real application behavior.' },
  { title: 'Reviewing design signals', group: 'Design system', time: '3 min', description: 'Use the inventory to spot repeated visual values and possible token drift.', body: 'Repeated colors, type sizes and spacing values can point to shared design tokens. Confirm any proposed token against your team’s source of truth before changing production styles.' },
  { title: 'Responsive inspection', group: 'Testing', time: '4 min', description: 'Check the same screen at common viewport widths and record layout changes.', body: 'Use the viewport controls to compare mobile, tablet and desktop layouts. Look for overflow, clipped controls and changes in reading order at each breakpoint.' },
];

function PageHeading({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow: string;
  title: string;
  description: string;
  action?: React.ReactNode;
}) {
  return (
    <header className="ds-page-heading">
      <div>
        <div className="ds-eyebrow">{eyebrow}</div>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      {action}
    </header>
  );
}

function Metrics({ items }: { items: Array<{ label: string; value: string; detail: string; tone?: string }> }) {
  return (
    <section className="ds-page-metrics" aria-label="Summary metrics">
      {items.map((item) => (
        <article className="ds-page-metric" key={item.label}>
          <div className="ds-page-metric-top">
            <span>{item.label}</span>
            <i className={item.tone || ''} />
          </div>
          <strong>{item.value}</strong>
          <small>{item.detail}</small>
        </article>
      ))}
    </section>
  );
}

function PanelHeading({ title, detail }: { title: string; detail?: string }) {
  return (
    <div className="ds-page-panel-heading">
      <h2>{title}</h2>
      {detail && <p>{detail}</p>}
    </div>
  );
}

function ComponentsPage() {
  const [query, setQuery] = useState('');
  const [group, setGroup] = useState('All components');
  const [selected, setSelected] = useState(components[0].name);
  const groups = ['All components', ...Array.from(new Set(components.map((item) => item.group)))];
  const filtered = components.filter((item) =>
    (group === 'All components' || item.group === group) &&
    `${item.name} ${item.group}`.toLowerCase().includes(query.toLowerCase()),
  );
  const selectedComponent = components.find((item) => item.name === selected);

  return (
    <>
      <PageHeading
        eyebrow="WORKSPACE / INVENTORY"
        title="Component library"
        description="Browse reusable UI components and review their current quality status."
        action={<button className="ds-page-primary" onClick={() => setSelected('PrimaryButton')}>＋ Scan components</button>}
      />
      <Metrics items={[
        { label: 'Components', value: '32', detail: 'Across 8 groups', tone: 'purple' },
        { label: 'Stories covered', value: '48', detail: '6 added this week', tone: 'blue' },
        { label: 'Healthy', value: '27', detail: '84% of inventory', tone: 'green' },
        { label: 'Need review', value: '5', detail: '2 high priority', tone: 'orange' },
      ]} />
      <section className="ds-page-panel">
        <div className="ds-page-toolbar">
          <PanelHeading title="Component inventory" detail={`${filtered.length} components shown`} />
          <label className="ds-page-search">
            <span aria-hidden="true">⌕</span>
            <input aria-label="Search components" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search components" />
          </label>
        </div>
        <div className="ds-page-filters" aria-label="Filter by group">
          {groups.map((item) => (
            <button key={item} className={group === item ? 'selected' : ''} onClick={() => setGroup(item)}>{item}</button>
          ))}
        </div>
        <div className="ds-page-table-wrap">
          <table className="ds-page-table">
            <thead><tr><th>Component</th><th>Group</th><th>Variants</th><th>Status</th><th>Updated</th></tr></thead>
            <tbody>
              {filtered.map((item) => (
                <tr key={item.name} className={selected === item.name ? 'selected' : ''}>
                  <td><button className="ds-page-table-link" onClick={() => setSelected(item.name)}>{item.name}</button></td>
                  <td>{item.group}</td><td>{item.variants}</td>
                  <td><span className={`ds-page-badge ${item.status === 'Healthy' ? 'good' : 'warn'}`}>{item.status}</span></td>
                  <td>{item.updated}</td>
                </tr>
              ))}
              {!filtered.length && <tr><td className="ds-page-empty" colSpan={5}>No components match your search.</td></tr>}
            </tbody>
          </table>
        </div>
      </section>
      {selectedComponent && (
        <section className="ds-page-panel ds-component-detail">
          <div>
            <span className="ds-page-kicker">SELECTED COMPONENT</span>
            <h2>{selectedComponent.name}</h2>
            <p>{selectedComponent.group} · {selectedComponent.variants} documented stories · Last reviewed {selectedComponent.updated.toLowerCase()}</p>
          </div>
          <span className={`ds-page-badge ${selectedComponent.status === 'Healthy' ? 'good' : 'warn'}`}>{selectedComponent.status}</span>
        </section>
      )}
    </>
  );
}

function JourneyPage() {
  const [selected, setSelected] = useState(journeys[0].name);
  const journey = journeys.find((item) => item.name === selected) || journeys[0];

  return (
    <>
      <PageHeading
        eyebrow="WORKSPACE / FLOWS"
        title="Journey mapping"
        description="Explore the screens and decisions that make up key user workflows."
        action={<button className="ds-page-primary" onClick={() => setSelected(journeys[(journeys.findIndex((item) => item.name === selected) + 1) % journeys.length].name)}>＋ Explore next journey</button>}
      />
      <div className="ds-page-two-column">
        <section className="ds-page-panel ds-journey-list">
          <PanelHeading title="Saved journeys" detail="Choose a flow to inspect" />
          {journeys.map((item, index) => (
            <button key={item.name} className={`ds-journey-option ${item.name === selected ? 'selected' : ''}`} onClick={() => setSelected(item.name)}>
              <span className="ds-journey-number">0{index + 1}</span>
              <span><strong>{item.name}</strong><small>{item.steps.length} screens · {item.completion} completion</small></span>
              <b>›</b>
            </button>
          ))}
          <div className="ds-page-note">Journey data is sample content for this dashboard preview.</div>
        </section>
        <section className="ds-page-panel">
          <PanelHeading title={journey.name} detail={journey.detail} />
          <div className="ds-journey-flow">
            {journey.steps.map((step, index) => (
              <React.Fragment key={step}>
                <article className="ds-journey-step">
                  <span>STEP {index + 1}</span>
                  <strong>{step}</strong>
                  <small>{index === journey.steps.length - 1 ? 'Goal reached' : 'Story screen'}</small>
                </article>
                {index < journey.steps.length - 1 && <i className="ds-journey-connector" aria-hidden="true">→</i>}
              </React.Fragment>
            ))}
          </div>
          <div className="ds-journey-summary">
            <div><span>Completion rate</span><strong>{journey.completion}</strong></div>
            <div><span>Mapped screens</span><strong>{journey.steps.length}</strong></div>
            <div><span>Potential drop-offs</span><strong>2</strong></div>
          </div>
        </section>
      </div>
      <section className="ds-page-panel">
        <PanelHeading title="Journey checkpoints" detail="Review the experience at each step of the selected flow." />
        <div className="ds-page-checkpoints">
          {journey.steps.map((step, index) => (
            <div key={step}><span className="ds-checkpoint-dot">{index + 1}</span><span><strong>{step}</strong><small>{index === 0 ? 'Entry point · Clear primary action' : index === journey.steps.length - 1 ? 'Outcome · Confirm success state' : 'Transition · Verify next step is clear'}</small></span></div>
          ))}
        </div>
      </section>
    </>
  );
}

function AccessibilityPage() {
  const [filter, setFilter] = useState('All issues');
  const [scanning, setScanning] = useState(false);
  const filtered = accessibilityIssues.filter((issue) => filter === 'All issues' || issue.impact === filter);
  const runScan = () => {
    setScanning(true);
    window.setTimeout(() => setScanning(false), 900);
  };

  return (
    <>
      <PageHeading
        eyebrow="ANALYSIS / ACCESSIBILITY"
        title="Accessibility"
        description="Review sample audit findings and focus remediation on the highest-impact barriers."
        action={<button className="ds-page-primary" disabled={scanning} onClick={runScan}>{scanning ? '◌ Checking…' : '↻ Run sample scan'}</button>}
      />
      <Metrics items={[
        { label: 'Accessibility score', value: '92', detail: 'Good · sample score', tone: 'green' },
        { label: 'Critical', value: '1', detail: 'Address first', tone: 'red' },
        { label: 'Serious', value: '2', detail: 'Needs attention', tone: 'orange' },
        { label: 'Checks passed', value: '38', detail: 'Of 41 sample checks', tone: 'blue' },
      ]} />
      <section className="ds-page-panel">
        <div className="ds-page-toolbar">
          <PanelHeading title="Audit findings" detail={`${filtered.length} sample findings`} />
          <div className="ds-page-filters" aria-label="Filter accessibility issues">
            {['All issues', 'Critical', 'Serious', 'Moderate'].map((item) => (
              <button key={item} className={filter === item ? 'selected' : ''} onClick={() => setFilter(item)}>{item}</button>
            ))}
          </div>
        </div>
        <div className="ds-page-table-wrap">
          <table className="ds-page-table">
            <thead><tr><th>Impact</th><th>Rule</th><th>Affected element</th><th>Location</th><th /></tr></thead>
            <tbody>
              {filtered.map((issue) => (
                <tr key={issue.rule}>
                  <td><span className={`ds-page-badge ${issue.impact.toLowerCase()}`}>{issue.impact}</span></td>
                  <td><code>{issue.rule}</code></td><td>{issue.target}</td><td>{issue.location}</td>
                  <td><button className="ds-page-text-button" onClick={() => setFilter(issue.impact)}>View details</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="ds-page-note">Illustrative findings only. Run an audit in a connected Storybook preview to inspect real issues.</div>
      </section>
    </>
  );
}

function ResponsivePage() {
  const [width, setWidth] = useState(390);
  const [device, setDevice] = useState('Phone');
  const breakpoint = width < 600 ? 'Mobile' : width < 1024 ? 'Tablet' : 'Desktop';
  const presets = [
    { name: 'Phone', width: 390, icon: '▯' },
    { name: 'Tablet', width: 820, icon: '▭' },
    { name: 'Desktop', width: 1440, icon: '▱' },
  ];

  return (
    <>
      <PageHeading
        eyebrow="ANALYSIS / VIEWPORTS"
        title="Responsive testing"
        description="Compare layout behavior at common screen sizes and breakpoint boundaries."
      />
      <Metrics items={[
        { label: 'Breakpoints checked', value: '6', detail: 'Across 3 device classes', tone: 'blue' },
        { label: 'Overflow warnings', value: '2', detail: 'Sample findings', tone: 'orange' },
        { label: 'Smallest viewport', value: '320px', detail: 'Minimum supported width', tone: 'purple' },
        { label: 'Last comparison', value: 'Today', detail: 'Demo session', tone: 'green' },
      ]} />
      <section className="ds-page-panel">
        <div className="ds-page-toolbar">
          <PanelHeading title="Viewport inspector" detail={`Current preview: ${width}px · ${breakpoint}`} />
          <div className="ds-page-device-buttons">
            {presets.map((preset) => (
              <button key={preset.name} className={device === preset.name ? 'selected' : ''} onClick={() => { setDevice(preset.name); setWidth(preset.width); }}>
                <span aria-hidden="true">{preset.icon}</span>{preset.name}
              </button>
            ))}
          </div>
        </div>
        <div className="ds-responsive-controls">
          <label htmlFor="ds-viewport-width">Viewport width <strong>{width}px</strong></label>
          <input id="ds-viewport-width" type="range" min="320" max="1600" step="1" value={width} onChange={(event) => { setWidth(Number(event.target.value)); setDevice('Custom'); }} />
          <div className="ds-responsive-range"><span>320px</span><span>1600px</span></div>
        </div>
        <div className="ds-responsive-stage">
          <div className="ds-responsive-preview" style={{ width: `${Math.min(100, Math.max(52, width / 15))}%` }}>
            <div className="ds-responsive-preview-head"><b>DevStory</b><span>☰</span></div>
            <div className="ds-responsive-preview-content">
              <div><small>WELCOME BACK</small><strong>Build better experiences</strong><span>Preview how content reflows at different widths.</span><button>Get started</button></div>
              <div className="ds-responsive-preview-cards"><i /><i /><i /></div>
            </div>
          </div>
        </div>
      </section>
      <section className="ds-page-panel">
        <PanelHeading title="Breakpoint checks" detail="Sample review points for the current layout." />
        <div className="ds-breakpoint-list">
          {[320, 375, 600, 768, 1024, 1440].map((point) => (
            <button key={point} className={width === point ? 'selected' : ''} onClick={() => { setWidth(point); setDevice('Custom'); }}>
              <span>{point}px</span><strong>{point < 600 ? 'Mobile' : point < 1024 ? 'Tablet' : 'Desktop'}</strong><small>{point === 320 ? 'Minimum width' : point === 768 ? 'Tablet portrait' : point === 1440 ? 'Wide desktop' : 'Review layout'}</small>
            </button>
          ))}
        </div>
      </section>
    </>
  );
}

function ContentAuditPage() {
  const [filter, setFilter] = useState('All findings');
  const filtered = contentIssues.filter((issue) => filter === 'All findings' || issue.type === filter);

  return (
    <>
      <PageHeading
        eyebrow="ANALYSIS / CONTENT"
        title="Content audit"
        description="Find sample content quality issues across headings, links, images and placeholder copy."
        action={<button className="ds-page-primary" onClick={() => setFilter('All findings')}>↻ Refresh audit</button>}
      />
      <Metrics items={[
        { label: 'Content score', value: '86%', detail: 'Sample quality score', tone: 'green' },
        { label: 'Pages reviewed', value: '24', detail: 'Across 6 sections', tone: 'blue' },
        { label: 'Needs attention', value: '4', detail: 'Sample findings', tone: 'orange' },
        { label: 'Placeholder copy', value: '1', detail: 'Replace before launch', tone: 'red' },
      ]} />
      <section className="ds-page-panel">
        <div className="ds-page-toolbar">
          <PanelHeading title="Content findings" detail="Illustrative results for this workspace" />
          <div className="ds-page-filters" aria-label="Filter content findings">
            {['All findings', 'Placeholder', 'Image', 'Heading', 'Link'].map((item) => (
              <button key={item} className={filter === item ? 'selected' : ''} onClick={() => setFilter(item)}>{item}</button>
            ))}
          </div>
        </div>
        <div className="ds-page-table-wrap">
          <table className="ds-page-table">
            <thead><tr><th>Type</th><th>Finding</th><th>Location</th><th>Suggested action</th></tr></thead>
            <tbody>
              {filtered.map((issue) => (
                <tr key={issue.item}><td><span className={`ds-page-badge ${issue.type.toLowerCase()}`}>{issue.type}</span></td><td>{issue.item}</td><td>{issue.location}</td><td>{issue.status}</td></tr>
              ))}
              {!filtered.length && <tr><td className="ds-page-empty" colSpan={4}>No findings match this category.</td></tr>}
            </tbody>
          </table>
        </div>
      </section>
      <section className="ds-page-panel ds-content-guidance">
        <div><span className="ds-page-kicker">EDITORIAL CHECKLIST</span><h2>Make content easier to use</h2><p>Keep headings descriptive, write link text that makes sense out of context, and provide useful alternatives for meaningful images.</p></div>
        <div className="ds-content-checks"><span>✓ Clear headings</span><span>✓ Descriptive links</span><span>○ No placeholder copy</span></div>
      </section>
    </>
  );
}

function DesignSignalsPage() {
  const [category, setCategory] = useState('All signals');
  const [query, setQuery] = useState('');
  const categories = ['All signals', 'Color', 'Typography', 'Spacing'];
  const filtered = designSignals.filter((signal) =>
    (category === 'All signals' || signal.category === category) &&
    `${signal.name} ${signal.value}`.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <>
      <PageHeading
        eyebrow="ANALYSIS / VISUAL SYSTEM"
        title="Design signals"
        description="Review repeated visual values and identify candidates for shared design tokens."
        action={<button className="ds-page-primary" onClick={() => { setCategory('All signals'); setQuery(''); }}>↻ Refresh signals</button>}
      />
      <Metrics items={[
        { label: 'Color values', value: '12', detail: '3 recurring frequently', tone: 'purple' },
        { label: 'Type styles', value: '8', detail: '2 font families found', tone: 'blue' },
        { label: 'Spacing values', value: '9', detail: '16px appears most often', tone: 'green' },
        { label: 'Token candidates', value: '7', detail: 'Review with your team', tone: 'orange' },
      ]} />
      <section className="ds-page-panel">
        <div className="ds-page-toolbar">
          <PanelHeading title="Detected design signals" detail={`${filtered.length} sample values`} />
          <label className="ds-page-search"><span aria-hidden="true">⌕</span><input aria-label="Search design signals" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search signals" /></label>
        </div>
        <div className="ds-page-filters" aria-label="Filter design signals">
          {categories.map((item) => <button key={item} className={category === item ? 'selected' : ''} onClick={() => setCategory(item)}>{item}</button>)}
        </div>
        <div className="ds-signal-grid">
          {filtered.map((signal) => (
            <article className="ds-signal-card" key={`${signal.category}-${signal.name}`}>
              <div className="ds-signal-card-top">
                <span className="ds-page-badge">{signal.category}</span>
                {signal.category === 'Color' && <i className="ds-signal-swatch" style={{ backgroundColor: signal.value }} aria-label={`${signal.name} swatch`} />}
              </div>
              <strong>{signal.name}</strong>
              <code>{signal.value}</code>
              <small>Found in {signal.usage}</small>
            </article>
          ))}
          {!filtered.length && <p className="ds-page-empty">No signals match your search.</p>}
        </div>
        <div className="ds-page-note">Computed values are sample data. Compare candidates with your documented token source before making changes.</div>
      </section>
    </>
  );
}

function SettingsPage() {
  const [projectName, setProjectName] = useState('DevStory Toolkit Demo');
  const [emailReports, setEmailReports] = useState(true);
  const [includeBestPractices, setIncludeBestPractices] = useState(true);
  const [saved, setSaved] = useState(false);

  return (
    <>
      <PageHeading
        eyebrow="SYSTEM / PREFERENCES"
        title="Workspace settings"
        description="Manage local dashboard preferences for this demo workspace."
      />
      <div className="ds-settings-layout">
        <nav className="ds-settings-nav" aria-label="Settings sections">
          <a className="selected" href="#workspace-settings">Workspace</a>
          <a href="#audit-settings">Audit preferences</a>
          <a href="#notification-settings">Notifications</a>
        </nav>
        <div className="ds-settings-sections">
          <section className="ds-page-panel" id="workspace-settings">
            <PanelHeading title="Workspace profile" detail="These details are stored only in this page session." />
            <label className="ds-settings-field">Workspace name<input value={projectName} onChange={(event) => { setProjectName(event.target.value); setSaved(false); }} /></label>
            <label className="ds-settings-field">Project type<select defaultValue="React + Storybook"><option>React + Storybook</option><option>Vue + Storybook</option><option>Angular + Storybook</option><option>Other</option></select></label>
          </section>
          <section className="ds-page-panel" id="audit-settings">
            <PanelHeading title="Audit preferences" detail="Choose the checks to include in a sample audit." />
            <label className="ds-settings-toggle"><span><strong>Include best-practice checks</strong><small>Show helpful recommendations alongside standards-based findings.</small></span><input type="checkbox" checked={includeBestPractices} onChange={(event) => { setIncludeBestPractices(event.target.checked); setSaved(false); }} /></label>
            <label className="ds-settings-toggle"><span><strong>Review placeholder content</strong><small>Flag sample copy and unfinished labels during content checks.</small></span><input type="checkbox" defaultChecked /></label>
          </section>
          <section className="ds-page-panel" id="notification-settings">
            <PanelHeading title="Notifications" detail="Control optional workspace updates." />
            <label className="ds-settings-toggle"><span><strong>Email summaries</strong><small>Receive a weekly digest of workspace activity.</small></span><input type="checkbox" checked={emailReports} onChange={(event) => { setEmailReports(event.target.checked); setSaved(false); }} /></label>
          </section>
          <div className="ds-settings-save">
            {saved && <span role="status">Preferences saved for this session.</span>}
            <button className="ds-page-primary" onClick={() => setSaved(true)}>Save preferences</button>
          </div>
        </div>
      </div>
    </>
  );
}

function DocumentationPage() {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(guides[0].title);
  const filtered = useMemo(() => guides.filter((guide) =>
    `${guide.title} ${guide.group} ${guide.description}`.toLowerCase().includes(query.toLowerCase()),
  ), [query]);
  const current = filtered.find((guide) => guide.title === selected) || filtered[0];

  return (
    <>
      <PageHeading
        eyebrow="SYSTEM / HELP CENTER"
        title="Documentation"
        description="Browse practical guides for exploring the toolkit and reviewing sample results."
      />
      <label className="ds-page-search ds-doc-search">
        <span aria-hidden="true">⌕</span>
        <input aria-label="Search documentation" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search guides and topics" />
      </label>
      <div className="ds-doc-layout">
        <nav className="ds-page-panel ds-doc-list" aria-label="Documentation guides">
          <PanelHeading title="Guides" detail={`${filtered.length} articles`} />
          {filtered.map((guide) => (
            <button key={guide.title} className={current?.title === guide.title ? 'selected' : ''} onClick={() => setSelected(guide.title)}>
              <span>{guide.group}</span><strong>{guide.title}</strong><small>{guide.time} read</small>
            </button>
          ))}
          {!filtered.length && <p className="ds-page-empty">No guides match your search.</p>}
        </nav>
        {current ? (
          <article className="ds-page-panel ds-doc-article">
            <span className="ds-page-kicker">{current.group.toUpperCase()} · {current.time.toUpperCase()} READ</span>
            <h2>{current.title}</h2>
            <p className="ds-doc-lede">{current.description}</p>
            <div className="ds-doc-callout"><strong>In this guide</strong><p>{current.body}</p></div>
            <h3>Recommended next step</h3>
            <p>Use the sidebar to open the related workspace and explore the sample controls. For production workflows, verify results against your connected Storybook project.</p>
            <button className="ds-page-text-button" onClick={() => setSelected(guides[(guides.findIndex((guide) => guide.title === current.title) + 1) % guides.length].title)}>Read next guide →</button>
          </article>
        ) : (
          <section className="ds-page-panel ds-doc-article"><p className="ds-page-empty">No guide selected.</p></section>
        )}
      </div>
    </>
  );
}

export default function DashboardPages({ active }: DashboardPagesProps) {
  switch (active) {
    case 'Components': return <ComponentsPage />;
    case 'Journey Mapping': return <JourneyPage />;
    case 'Accessibility': return <AccessibilityPage />;
    case 'Responsive Testing': return <ResponsivePage />;
    case 'Content Audit': return <ContentAuditPage />;
    case 'Design Signals': return <DesignSignalsPage />;
    case 'Settings': return <SettingsPage />;
    case 'Documentation': return <DocumentationPage />;
    default: return <ComponentsPage />;
  }
}
