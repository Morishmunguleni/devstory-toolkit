git add README.md
git commit -m "Merge GitHub and local project"
# DevStory Toolkit

A React-first Storybook 10 addon that brings screen mapping, device previews, responsive inspection, accessibility checks, design signals and content auditing into one panel.

> **Status:** starter implementation / early access. The first release intentionally targets React-based Storybook projects. Some checks are heuristic and should be treated as advisory.

## Included in this starter

- **Journey Map:** lists registered Storybook stories as selectable screen nodes and displays links discovered in the active story.
- **Device Studio:** applies phone, tablet, desktop and responsive canvas presets; supports portrait/landscape, browser chrome and a simulated keyboard.
- **Responsive Inspector:** draggable viewport width from 280px to 1920px, editable height and common width presets.
- **Accessibility:** runs axe-core in the preview iframe and includes additional checks for image alt attributes, accessible names and form labels.
- **Design System:** inventories computed text colors and font sizes as a first-pass signal.
- **Content Audit:** inventories headings, images, buttons and links, and flags common placeholder content.

## Requirements

- Node.js 20.19 or newer (recommended for Storybook 10)
- React 18 or 19
- Storybook 10
- npm 10+

## Install into a React Storybook project

```bash
npm install -D devstory-toolkit
```

Add it to `.storybook/main.ts`:

```ts
import type { StorybookConfig } from '@storybook/react-vite';

const config: StorybookConfig = {
  framework: '@storybook/react-vite',
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(js|jsx|ts|tsx)'],
  addons: ['devstory-toolkit'],
};

export default config;
```

Restart Storybook. Open a story and select the **DevStory Toolkit** panel.

## Develop this repository locally

```bash
npm install
npm run typecheck
npm run build
npm test
```

The `demo/.storybook/local-preset.ts` file shows the Storybook 10 local-development wiring used to load the manager and preview entries from this repository. Build the addon first with `npm run build`, then run Storybook from the demo host (or adapt that local preset to your own test host).

To test the package in another project before publishing:

```bash
npm pack
# In the consuming Storybook project:
npm install /absolute/path/to/devstory-toolkit-0.1.0.tgz
```

## Suggested story parameters for future journey metadata

Storybook's story index is used to create the initial screen map. A later iteration can use explicit metadata to model route transitions and user actions:

```ts
const meta = {
  title: 'Checkout/Payment',
  component: PaymentForm,
  parameters: {
    devstory: {
      screen: '/checkout/payment',
      journey: 'Purchase',
      connectsTo: ['/checkout/review', '/checkout/cancelled'],
    },
  },
};
export default meta;
```

This metadata is a proposed extension point; the starter currently maps the Storybook story index and actual links found in the preview.

## Important implementation notes

1. The preview decorator wraps story content in an adjustable canvas **inside the Storybook preview iframe**. It does not resize the outer browser window or emulate native hardware.
2. The keyboard and browser chrome are visual simulations, not real operating-system input or browser emulation.
3. The current journey map discovers registered Storybook stories and links in the selected story. It cannot infer every route, authenticated flow, dynamically generated link or intended transition. Add explicit journey metadata as the next feature.
4. axe-core checks are run against the rendered preview document. They are not a substitute for keyboard-only testing, screen-reader testing or manual review.
5. Design-system analysis currently reports computed-style diversity. To enforce a team's actual tokens, configure approved tokens and compare elements against them in a future iteration.
6. The content scanner checks the currently rendered story, not every story in the project simultaneously. Visit stories and run audits to collect their results.

## Architecture

```text
src/
  manager.tsx       Storybook manager panel and controls
  preview.tsx       Preview decorator, responsive shell and scan runner
  preset.ts         Small ESM preset entry
  index.ts          Public package exports
  shared/
    events.ts       Manager/preview channel contracts
    scan.ts         DOM content and heuristic scan functions
```

## Roadmap

- Persist scan results across stories and export JSON/CSV/PDF reports.
- Add route/journey metadata and a graph view with transitions.
- Add element-level issue overlays and click-to-highlight selectors.
- Add configurable design tokens (colors, spacing, typography, radii).
- Add overflow, touch-target and breakpoint regression checks.
- Add browser/device presets and Playwright-based screenshot testing.
- Expand beyond React to Vue and Angular Storybook renderers.

## License

MIT
# devstory-toolkit
The platform integrates with Storybook to provide a centralized environment where developers can preview UI components, inspect their behaviour, identify design and accessibility problems, and evaluate the quality of their interfaces during development.
