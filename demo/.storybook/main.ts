import type { StorybookConfig } from '@storybook/react-vite';

const config: StorybookConfig = {
  stories: [
    '../src/**/*.stories.@(ts|tsx)',
    '../demo/src/**/*.stories.@(ts|tsx)',
  ],
  addons: [
    import.meta.resolve('./local-preset.ts'),
  ],
  framework: {
    name: '@storybook/react-vite',
    options: {},
  },
};

export default config;