import { defineConfig } from 'tsup';

export default defineConfig({
  entry: {
    index: 'src/index.ts',
    manager: 'src/manager.tsx',
    preview: 'src/preview.tsx',
    preset: 'src/preset.ts',
  },
  format: ['esm'],
  target: 'es2022',
  platform: 'browser',
  dts: true,
  splitting: false,
  sourcemap: true,
  clean: true,
  external: ['react', 'react-dom', 'storybook', 'axe-core'],
  treeshake: true,
});
