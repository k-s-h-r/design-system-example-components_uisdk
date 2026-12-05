import type { Meta, StoryObj } from '@storybook/react-vite';
import { AspectRatio } from '@/tokens/AspectRatio';

const meta = {
  title: 'Tokens/AspectRatio',
  component: AspectRatio,
} satisfies Meta<typeof AspectRatio>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Example: Story = {
  render: () => {
    return <AspectRatio />;
  },
};
