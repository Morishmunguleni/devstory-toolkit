
import type { Meta, StoryObj } from '@storybook/react-vite';
import Dashboard from './Dashboard';

const meta = {
  title: 'DevStory Toolkit/Dashboard',
  component: Dashboard,
  parameters: {
    layout: 'fullscreen',
    controls: {
      disable: true,
    },
  },
} satisfies Meta<typeof Dashboard>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Overview: Story = {};
