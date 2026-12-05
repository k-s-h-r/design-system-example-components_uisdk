import type { Meta, StoryObj } from '@storybook/react-vite';
import { Elevation } from '@/tokens/Elevation';

const meta = {
  title: 'Tokens/Elevation',
  component: Elevation,
} satisfies Meta<typeof Elevation>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Example: Story = {
  render: () => {
    return <Elevation />;
  },
};
