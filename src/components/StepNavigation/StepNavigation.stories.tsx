import type { Meta, StoryObj } from '@storybook/react-vite';
import { StepNavigation } from '@/components/StepNavigation';

const meta = {
  title: 'Component/StepNavigation',
  component: StepNavigation,
  tags: ['autodocs'],
} satisfies Meta<typeof StepNavigation>;

export default meta;

type Story = StoryObj<typeof meta>;

export const ApplicationProgress: Story = {
  args: {
    'aria-label': '住所変更の手続き',
    currentStep: 'review',
    steps: [
      { id: 'details', label: '申請内容の入力', description: '新しい住所と転居日を入力します。' },
      { id: 'review', label: '申請内容の確認', description: '入力内容に誤りがないか確認します。' },
      { id: 'complete', label: '申請完了' },
    ],
  },
};
