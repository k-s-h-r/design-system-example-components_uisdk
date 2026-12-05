import type { Meta, StoryObj } from '@storybook/react-vite';
import { NoticeBlock, NoticeBlockTitle } from '@/components/NoticeBlock';

const meta = {
  title: 'Component/NoticeBlock',
  component: NoticeBlock,
  tags: ['autodocs'],
} satisfies Meta<typeof NoticeBlock>;

export default meta;

type Story = StoryObj<typeof meta>;

export const RequiredDocuments: Story = {
  args: {
    children: (
      <>
        <NoticeBlockTitle>本人確認書類について</NoticeBlockTitle>
        <p>住所変更の手続きには、現住所が記載された本人確認書類が必要です。</p>
      </>
    ),
  },
};
