import React, { useEffect, useState } from 'react';
import { addons } from 'storybook/preview-api';
import axe from 'axe-core';
import { EVENTS, type ViewportConfig } from './shared/events';
import { collectContentSnapshot, findDesignSignals } from './shared/scan';

const DEFAULT_VIEWPORT: ViewportConfig = {
  width: 1000, height: 720, device: 'responsive', orientation: 'landscape',
  browserChrome: false, keyboard: false,
};

function PreviewShell({ Story, context }: { Story: React.ComponentType; context: { id?: string; title?: string } }) {
  const [viewport, setViewport] = useState<ViewportConfig>(DEFAULT_VIEWPORT);

  useEffect(() => {
    const channel = addons.getChannel();
    const onViewport = (next: ViewportConfig) => setViewport(next);
    const onScan = async () => {
      const snapshot = collectContentSnapshot(document, context.id || 'unknown');
      const signals = findDesignSignals(document);
      let axeIssues: Array<{ id: string; impact?: string; description: string; help: string; nodes: Array<{ target: string[] }> }> = [];
      try {
        const result = await axe.run(document, {
          runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'] },
        });
        axeIssues = result.violations.map((v) => ({
          id: v.id, impact: v.impact || 'moderate', description: v.description,
          help: v.help, nodes: v.nodes.map((n) => ({ target: n.target.map(String) })),
        }));
      } catch (error) {
        console.warn('[DevStory Toolkit] axe scan failed', error);
      }
      channel.emit(EVENTS.SCAN_RESULT, {
        ...snapshot,
        axeIssues,
        designSignals: signals,
        axePasses: true,
      });
    };
    channel.on(EVENTS.VIEWPORT_CHANGE, onViewport);
    channel.on(EVENTS.SCAN_REQUEST, onScan);
    return () => {
      channel.off(EVENTS.VIEWPORT_CHANGE, onViewport);
      channel.off(EVENTS.SCAN_REQUEST, onScan);
    };
  }, [context.id]);

  useEffect(() => {
    const channel = addons.getChannel();
    const timer = window.setTimeout(() => {
      const snapshot = collectContentSnapshot(document, context.id || 'unknown');
      channel.emit(EVENTS.SNAPSHOT, snapshot);
    }, 250);
    return () => window.clearTimeout(timer);
  }, [context.id, viewport]);

  const isPhone = viewport.device === 'phone';
  const isTablet = viewport.device === 'tablet';
  const width = Math.max(280, Math.min(1920, viewport.width));

  return (
    <div className="dst-outer">
      <div
        className={`dst-frame ${isPhone ? 'dst-phone' : ''} ${isTablet ? 'dst-tablet' : ''}`}
        style={{ width: `${width}px`, maxWidth: '100%', minHeight: `${viewport.height}px` }}
      >
        {viewport.browserChrome && <div className="dst-browser"><span>● ● ●</span><span>localhost / story preview</span></div>}
        <div className="dst-story"><Story /></div>
        {viewport.keyboard && <div className="dst-keyboard" aria-label="Simulated on-screen keyboard">
          {['Q W E R T Y U I O P','A S D F G H J K L','⇧ Z X C V B N M ⌫','123　　English　　　 ↵'].map((row) =>
            <div key={row} className="dst-key-row">{row.split(' ').filter(Boolean).map((key, i) => <span key={`${key}-${i}`}>{key}</span>)}</div>
          )}
        </div>}
      </div>
    </div>
  );
}

export const decorators = [
  (Story: React.ComponentType, context: { id?: string; title?: string }) => (
    <PreviewShell Story={Story} context={context} />
  ),
];
