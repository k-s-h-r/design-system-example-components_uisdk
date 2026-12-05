import type { Meta, StoryObj } from '@storybook/react-vite';
import { Colors } from '@/tokens/Colors';

const meta = {
  title: 'Tokens/Color',
  component: Colors,
} satisfies Meta<typeof Colors>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Example: Story = {
  render: () => {
    return <Colors />;
  },
};
