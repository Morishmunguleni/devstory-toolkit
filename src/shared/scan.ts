
import type { AuditIssue, PageSnapshot } from './events';

const text = (node: Element) =>
  (node.textContent || '').replace(/\s+/g, ' ').trim();

export function collectContentSnapshot(
  doc: Document,
  storyId: string,
): PageSnapshot {
  // DOMParser documents may have a null location.
  const pageUrl = doc.URL || doc.baseURI || 'http://localhost/';
  const baseUrl = new URL(pageUrl);
  const baseHost = baseUrl.host;

  const links = [
    ...doc.querySelectorAll<HTMLAnchorElement>('a[href]'),
  ].map((a) => {
    const href = a.getAttribute('href') || '';

    let external = false;

    try {
      const linkUrl = new URL(href, baseUrl);

      external =
        (linkUrl.protocol === 'http:' || linkUrl.protocol === 'https:') &&
        linkUrl.host !== baseHost;
    } catch {
      external = false;
    }

    return {
      text:
        text(a) ||
        a.getAttribute('aria-label') ||
        '(unlabelled link)',
      href: a.href,
      external,
    };
  });

  const headings = [
    ...doc.querySelectorAll('h1,h2,h3,h4,h5,h6'),
  ].map((h) => ({
    level: Number(h.tagName.slice(1)),
    text: text(h),
  }));

  const images = [
    ...doc.querySelectorAll<HTMLImageElement>('img'),
  ].map((img) => ({
    src: img.getAttribute('src') || img.src,
    alt: img.alt,
  }));

  const buttons = [
    ...doc.querySelectorAll(
      'button,[role="button"],input[type="submit"]',
    ),
  ].map(
    (b) =>
      text(b) ||
      b.getAttribute('aria-label') ||
      '(empty button)',
  );

  const issues: AuditIssue[] = [];

  // Check images for missing alt attributes.
  doc.querySelectorAll('img').forEach((img, i) => {
    if (!img.hasAttribute('alt')) {
      issues.push({
        id: `img-alt-${i}`,
        category: 'accessibility',
        severity: 'serious',
        message: 'Image is missing an alt attribute.',
        selector: 'img',
        help: 'Add meaningful alt text, or alt="" for decorative images.',
      });
    }
  });

  // Check buttons for accessible names.
  doc
    .querySelectorAll(
      'button,[role="button"],input[type="submit"]',
    )
    .forEach((button, i) => {
      if (
        !text(button) &&
        !button.getAttribute('aria-label') &&
        !button.getAttribute('aria-labelledby')
      ) {
        issues.push({
          id: `button-name-${i}`,
          category: 'accessibility',
          severity: 'serious',
          message: 'Interactive button has no accessible name.',
          selector: 'button',
          help: 'Add visible text or an aria-label.',
        });
      }
    });

  // Check links for accessible names.
  doc.querySelectorAll('a[href]').forEach((a, i) => {
    if (
      !text(a) &&
      !a.getAttribute('aria-label') &&
      !a.getAttribute('aria-labelledby')
    ) {
      issues.push({
        id: `link-name-${i}`,
        category: 'accessibility',
        severity: 'serious',
        message: 'Link has no accessible name.',
        selector: 'a',
        help: 'Provide descriptive link text or an aria-label.',
      });
    }
  });

  // Check form controls for labels.
  doc
    .querySelectorAll('input:not([type="hidden"]),select,textarea')
    .forEach((field, i) => {
      const id = field.id;

      const labelled =
        (id &&
          [...doc.querySelectorAll('label')].some(
            (label) => label.htmlFor === id,
          )) ||
        field.getAttribute('aria-label') ||
        field.getAttribute('aria-labelledby');

      if (!labelled) {
        issues.push({
          id: `field-label-${i}`,
          category: 'accessibility',
          severity: 'serious',
          message: 'Form control may be missing a label.',
          selector: 'input,select,textarea',
          help: 'Associate a label or add aria-label / aria-labelledby.',
        });
      }
    });

  // Check heading hierarchy.
  if (headings.length && headings[0].level !== 1) {
    issues.push({
      id: 'heading-start',
      category: 'content',
      severity: 'moderate',
      message: 'The first heading is not an H1.',
      selector: 'h1,h2,h3,h4,h5,h6',
      help: 'Use a clear page-level H1 where appropriate.',
    });
  }

  // Check for placeholder content.
  if ((doc.body?.textContent || '').includes('Lorem ipsum')) {
    issues.push({
      id: 'lorem-ipsum',
      category: 'content',
      severity: 'minor',
      message: 'Placeholder copy detected: Lorem ipsum.',
      help: 'Replace placeholder text before release.',
    });
  }

  // Check for empty buttons.
  if (buttons.includes('(empty button)')) {
    issues.push({
      id: 'empty-button',
      category: 'content',
      severity: 'moderate',
      message: 'One or more buttons have no visible text.',
      help: 'Confirm icon-only controls have accessible names.',
    });
  }

  return {
    storyId,
    title: doc.title || storyId,
    url: pageUrl,
    links,
    headings,
    images,
    buttons,
    issues,
    scannedAt: Date.now(),
  };
}

export function findDesignSignals(doc: Document): string[] {
  const colors = new Map<string, number>();
  const fontSizes = new Map<string, number>();

  [
    ...doc.querySelectorAll<HTMLElement>('body *'),
  ]
    .slice(0, 1500)
    .forEach((el) => {
      const style = doc.defaultView?.getComputedStyle(el);

      if (!style) return;

      if (style.color) {
        colors.set(
          style.color,
          (colors.get(style.color) || 0) + 1,
        );
      }

      if (style.fontSize) {
        fontSizes.set(
          style.fontSize,
          (fontSizes.get(style.fontSize) || 0) + 1,
        );
      }
    });

  return [
    `${colors.size} distinct computed text colors found`,
    `${fontSizes.size} distinct font sizes found`,
    'Review these values against your documented design tokens.',
  ];
}
