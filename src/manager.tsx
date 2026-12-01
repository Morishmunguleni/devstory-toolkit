import React, { useEffect, useMemo, useState } from 'react';
import { addons, types, useStorybookApi, useStorybookState } from 'storybook/manager-api';
import { AddonPanel } from 'storybook/internal/components';
import { ADDON_ID, PANEL_ID, EVENTS, type PageSnapshot, type ViewportConfig } from './shared/events';

type StoryEntry = { id: string; title?: string; name?: string; type?: string };
type ManagerState = { storyId?: string; index?: { entries?: Record<string, StoryEntry> } };

const baseStyle: React.CSSProperties = {
  color: 'var(--dts-text, #e8edf5)', background: 'var(--dts-bg, #111827)',
  fontFamily: 'Inter, ui-sans-serif, system-ui, sans-serif', height: '100%',
  overflow: 'auto', padding: 16, boxSizing: 'border-box', fontSize: 13,
};
const buttonStyle: React.CSSProperties = {
  border: '1px solid #334155', background: '#1e293b', color: '#e2e8f0',
  borderRadius: 7, padding: '7px 10px', cursor: 'pointer', fontSize: 12,
};
const cardStyle: React.CSSProperties = {
  background: '#172033', border: '1px solid #29364b', borderRadius: 10,
  padding: 12, marginBottom: 10,
};

function ToolkitPanel() {
  const api = useStorybookApi();
  const state = useStorybookState() as unknown as ManagerState;
  const channel = addons.getChannel();
  const [tab, setTab] = useState('Overview');
  const [snapshot, setSnapshot] = useState<PageSnapshot | null>(null);
  const [scan, setScan] = useState<any>(null);
  const [width, setWidth] = useState(1000);
  const [height, setHeight] = useState(720);
  const [device, setDevice] = useState('responsive');
  const [orientation, setOrientation] = useState<'portrait' | 'landscape'>('landscape');
  const [browserChrome, setBrowserChrome] = useState(false);
  const [keyboard, setKeyboard] = useState(false);

  useEffect(() => {
    const onSnapshot = (value: PageSnapshot) => setSnapshot(value);
    const onScan = (value: any) => { setScan(value); setSnapshot(value); };
    channel.on(EVENTS.SNAPSHOT, onSnapshot);
    channel.on(EVENTS.SCAN_RESULT, onScan);
    return () => {
      channel.off(EVENTS.SNAPSHOT, onSnapshot);
      channel.off(EVENTS.SCAN_RESULT, onScan);
    };
  }, [channel]);

  const entries = useMemo(() => Object.values(state.index?.entries || {})
    .filter((entry) => entry.type === 'story' || !entry.type), [state.index]);
  const issueCount = (scan?.axeIssues?.length || 0) + (snapshot?.issues?.length || 0);
  const sendViewport = (overrides: Partial<ViewportConfig> = {}) => {
    channel.emit(EVENTS.VIEWPORT_CHANGE, {
      width, height, device, orientation, browserChrome, keyboard, ...overrides,
    } satisfies ViewportConfig);
  };
  const runScan = () => { setScan(null); channel.emit(EVENTS.SCAN_REQUEST); };
  const goToStory = (id: string) => {
    const entry = entries.find((item) => item.id === id);
    if (entry) api.selectStory(entry.title || '', entry.name || '');
  };

  const tabs = ['Overview', 'Journey Map', 'Device Studio', 'Responsive', 'Accessibility', 'Design System', 'Content Audit'];
  const heading = (title: string, subtitle?: string) => <div style={{ marginBottom: 14 }}>
    <div style={{ fontSize: 19, fontWeight: 750 }}>{title}</div>
    {subtitle && <div style={{ color: '#94a3b8', marginTop: 4 }}>{subtitle}</div>}
  </div>;
  const metric = (label: string, value: React.ReactNode) => <div style={{ ...cardStyle, flex: '1 1 120px', minWidth: 110 }}>
    <div style={{ color: '#94a3b8', fontSize: 11 }}>{label}</div><div style={{ fontSize: 23, fontWeight: 750, marginTop: 5 }}>{value}</div>
  </div>;
  const list = (items: string[]) => items.length ? items.map((item, i) => <div key={i} style={{ padding: '8px 0', borderBottom: '1px solid #29364b' }}>{item}</div>) : <div style={{ color: '#94a3b8' }}>No data collected yet. Select a story or run a scan.</div>;

  return <AddonPanel active={true}>
    <div style={baseStyle}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
        <div style={{ width: 30, height: 30, borderRadius: 8, background: '#6d5dfc', display: 'grid', placeItems: 'center', fontWeight: 800 }}>D</div>
        <div><div style={{ fontWeight: 800, fontSize: 15 }}>DevStory Toolkit</div><div style={{ color: '#94a3b8', fontSize: 11 }}>Map · Preview · Audit</div></div>
        <div style={{ marginLeft: 'auto', color: '#64748b', fontSize: 11 }}>v0.1.0</div>
      </div>
      <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap', marginBottom: 16 }}>
        {tabs.map((item) => <button key={item} onClick={() => setTab(item)} style={{ ...buttonStyle, background: tab === item ? '#5145cd' : '#1e293b', borderColor: tab === item ? '#766bf4' : '#334155' }}>{item}</button>)}
      </div>

      {tab === 'Overview' && <>
        {heading('Project overview', 'Live information from the currently selected story.')}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {metric('Registered stories', entries.length)}
          {metric('Links in current story', snapshot?.links?.length || 0)}
          {metric('Audit findings', issueCount)}
          {metric('Viewport width', `${width}px`)}
        </div>
        <div style={cardStyle}><div style={{ fontWeight: 700, marginBottom: 8 }}>Current story</div>{state.storyId || 'No story selected'}<div style={{ color: '#94a3b8', marginTop: 5 }}>{snapshot?.title || 'Waiting for preview snapshot'}</div></div>
        <button style={buttonStyle} onClick={runScan}>Run full audit</button>
      </>}

      {tab === 'Journey Map' && <>
        {heading('Journey map', 'Registered Storybook stories are shown as navigable screen nodes.')}
        <div style={{ ...cardStyle, color: '#94a3b8' }}>Storybook stories are not necessarily application routes. Add story parameters and application links to describe complete user journeys. This first version maps the registered story index and links found in the active preview.</div>
        <div style={{ display: 'grid', gap: 8 }}>
          {entries.map((entry) => <button key={entry.id} onClick={() => goToStory(entry.id)} style={{ ...cardStyle, textAlign: 'left', color: '#e2e8f0', cursor: 'pointer' }}>
            <div style={{ color: '#a5b4fc', fontSize: 10 }}>{entry.title || 'Screen'}</div><div style={{ fontWeight: 700 }}>{entry.name || entry.id}</div><div style={{ color: '#64748b', fontSize: 10 }}>{entry.id}</div>
          </button>)}
        </div>
        <div style={cardStyle}><b>Links discovered in selected story</b>{list((snapshot?.links || []).map((link) => `${link.text} → ${link.href}${link.external ? ' (external)' : ''}`))}</div>
      </>}

      {tab === 'Device Studio' && <>
        {heading('Device studio', 'Choose a simulated frame and apply it to the preview content.')}
        <div style={cardStyle}><label>Device preset</label><select value={device} onChange={(e) => { const value = e.target.value; setDevice(value); const presets: Record<string, [number, number]> = { phone: [390, 844], tablet: [820, 1180], desktop: [1440, 900], responsive: [1000, 720] }; const [w,h] = presets[value]; setWidth(w); setHeight(h); sendViewport({ device: value, width: w, height: h }); }} style={{ display: 'block', width: '100%', marginTop: 7, padding: 8, background: '#0f172a', color: 'white', border: '1px solid #475569', borderRadius: 6 }}>
          <option value="responsive">Responsive canvas</option><option value="phone">Phone</option><option value="tablet">Tablet</option><option value="desktop">Desktop</option>
        </select></div>
        <div style={cardStyle}><label>Orientation</label><div style={{ display: 'flex', gap: 8, marginTop: 8 }}><button style={buttonStyle} onClick={() => { setOrientation('portrait'); sendViewport({ orientation: 'portrait' }); }}>Portrait</button><button style={buttonStyle} onClick={() => { setOrientation('landscape'); sendViewport({ orientation: 'landscape' }); }}>Landscape</button></div></div>
        <div style={cardStyle}><label><input type="checkbox" checked={browserChrome} onChange={(e) => { setBrowserChrome(e.target.checked); sendViewport({ browserChrome: e.target.checked }); }}/> Simulate browser chrome</label><br/><label><input type="checkbox" checked={keyboard} onChange={(e) => { setKeyboard(e.target.checked); sendViewport({ keyboard: e.target.checked }); }}/> Show on-screen keyboard</label></div>
        <button style={buttonStyle} onClick={() => sendViewport()}>Apply device preview</button>
      </>}

      {tab === 'Responsive' && <>
        {heading('Responsive inspector', 'Drag the slider to test widths. Preview changes are applied live.')}
        <div style={cardStyle}><div style={{ display: 'flex', justifyContent: 'space-between' }}><b>Viewport width</b><b>{width}px</b></div><input aria-label="Viewport width" type="range" min="280" max="1920" step="1" value={width} onChange={(e) => { const w = Number(e.target.value); setWidth(w); sendViewport({ width: w, device: 'responsive' }); }} style={{ width: '100%', marginTop: 12 }}/><div style={{ display: 'flex', justifyContent: 'space-between', color: '#94a3b8', fontSize: 10 }}><span>280px</span><span>1920px</span></div></div>
        <div style={cardStyle}><label>Viewport height</label><input type="number" min="320" max="1600" value={height} onChange={(e) => { const h = Number(e.target.value); setHeight(h); sendViewport({ height: h }); }} style={{ display: 'block', marginTop: 7, padding: 7, width: '100%', boxSizing: 'border-box', background: '#0f172a', color: 'white', border: '1px solid #475569', borderRadius: 6 }}/></div>
        <div style={{ ...cardStyle, display: 'flex', gap: 10, flexWrap: 'wrap' }}>{[320, 375, 768, 1024, 1280, 1440].map((w) => <button key={w} style={buttonStyle} onClick={() => { setWidth(w); sendViewport({ width: w }); }}>{w}px</button>)}</div>
        <div style={cardStyle}><b>Breakpoint guide</b>{list(['Small mobile: 320–374px','Mobile: 375–767px','Tablet: 768–1023px','Laptop: 1024–1439px','Desktop: 1440px and above'])}</div>
      </>}

      {tab === 'Accessibility' && <>
        {heading('Accessibility audit', 'axe-core checks the active preview against WCAG rules and best practices.')}
        <button style={buttonStyle} onClick={runScan}>Run accessibility scan</button>
        <div style={{ ...cardStyle, marginTop: 12 }}><b>axe-core violations</b>{list((scan?.axeIssues || []).map((issue: any) => `[${issue.impact}] ${issue.id}: ${issue.help} (${issue.nodes?.length || 0} affected elements)`))}</div>
        <div style={cardStyle}><b>Additional heuristic checks</b>{list((snapshot?.issues || []).filter((i) => i.category === 'accessibility').map((i) => `${i.severity}: ${i.message}`))}</div>
      </>}

      {tab === 'Design System' && <>
        {heading('Design system checks', 'A first-pass computed-style inventory, not a replacement for your token source of truth.')}
        <button style={buttonStyle} onClick={runScan}>Refresh design signals</button>
        <div style={{ ...cardStyle, marginTop: 12 }}><b>Signals</b>{list(scan?.designSignals || ['Run an audit to collect computed-style signals.'])}</div>
        <div style={cardStyle}>To enforce your real design system, define approved color, spacing, typography and radius tokens in the project configuration. Token comparison is the next implementation layer.</div>
      </>}

      {tab === 'Content Audit' && <>
        {heading('Content audit', 'Inspect headings, links, images, buttons and common placeholder content.')}
        <button style={buttonStyle} onClick={runScan}>Run content audit</button>
        <div style={{ ...cardStyle, marginTop: 12 }}><b>Headings</b>{list((snapshot?.headings || []).map((h) => `H${h.level}: ${h.text || '(empty)'}`))}</div>
        <div style={cardStyle}><b>Images</b>{list((snapshot?.images || []).map((img) => `${img.alt ? `Alt: ${img.alt}` : 'MISSING ALT'} — ${img.src}`))}</div>
        <div style={cardStyle}><b>Content findings</b>{list((snapshot?.issues || []).filter((i) => i.category === 'content').map((i) => `${i.severity}: ${i.message}`))}</div>
        <div style={cardStyle}><b>Links</b>{list((snapshot?.links || []).map((link) => `${link.text} → ${link.href}`))}</div>
      </>}
      <div style={{ color: '#64748b', fontSize: 10, marginTop: 18 }}>DevStory Toolkit · Early access · Scan results are advisory; verify findings manually.</div>
    </div>
  </AddonPanel>;
}

addons.register(ADDON_ID, () => {
  addons.add(PANEL_ID, {
    type: types.PANEL,
    title: 'DevStory Toolkit',
    match: ({ viewMode }) => viewMode === 'story' || viewMode === 'docs',
    render: () => <ToolkitPanel />,
  });
});
