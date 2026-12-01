export const ADDON_ID = 'devstory-toolkit';
export const PANEL_ID = `${ADDON_ID}/panel`;

export const EVENTS = {
  SNAPSHOT: `${ADDON_ID}/snapshot`,
  SCAN_REQUEST: `${ADDON_ID}/scan-request`,
  SCAN_RESULT: `${ADDON_ID}/scan-result`,
  VIEWPORT_CHANGE: `${ADDON_ID}/viewport-change`,
} as const;

export type AuditIssue = {
  id: string;
  category: 'accessibility' | 'content' | 'design';
  severity: 'critical' | 'serious' | 'moderate' | 'minor';
  message: string;
  selector?: string;
  help?: string;
};

export type PageSnapshot = {
  storyId: string;
  title: string;
  url: string;
  links: Array<{ text: string; href: string; external: boolean }>;
  headings: Array<{ level: number; text: string }>;
  images: Array<{ src: string; alt: string }>;
  buttons: string[];
  issues: AuditIssue[];
  scannedAt: number;
};

export type ViewportConfig = {
  width: number;
  height: number;
  device: string;
  orientation: 'portrait' | 'landscape';
  browserChrome: boolean;
  keyboard: boolean;
};
