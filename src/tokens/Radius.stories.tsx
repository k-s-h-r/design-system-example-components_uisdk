import type { Meta, StoryObj } from '@storybook/react-vite';
import { Radius } from '@/tokens/Radius';

const meta = {
  title: 'Tokens/Radius',
  component: Radius,
} satisfies Meta<typeof Radius>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Example: Story = {
  render: () => {
    return <Radius />;
  },
};
