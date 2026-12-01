
import { describe, expect, it } from 'vitest';
import { collectContentSnapshot } from '../src/shared/scan';

describe('collectContentSnapshot', () => {
  it('finds links, headings, images and missing alt text', () => {
    const doc = new DOMParser().parseFromString(
      `
        <html>
          <head>
            <title>Welcome</title>
          </head>
          <body>
            <h2>Welcome</h2>
            <a href="http://localhost:6006/next">Continue</a>
            <img src="http://localhost:6006/x.png">
          </body>
        </html>
      `,
      'text/html',
    );

    const result = collectContentSnapshot(doc, 'demo--welcome');

    expect(result.headings).toHaveLength(1);
    expect(result.headings[0].text).toBe('Welcome');

    expect(result.links).toHaveLength(1);
    expect(result.links[0].text).toBe('Continue');

    expect(
      result.issues.some((issue) => issue.id.startsWith('img-alt')),
    ).toBe(true);
  });
});
