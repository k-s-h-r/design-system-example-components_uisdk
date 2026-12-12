import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  NoticeBlock,
  NoticeBlockTitle,
  type NoticeBlockTitleProps,
} from '@/components/NoticeBlock';

const meta = {
  title: 'Component/NoticeBlock',
  component: NoticeBlock,
  tags: ['autodocs'],
} satisfies Meta<typeof NoticeBlock>;

export default meta;

type Story = StoryObj<typeof meta>;

type PlaygroundArgs = {
  headingLevel: NoticeBlockTitleProps['headingLevel'];
  showTitle: boolean;
};

export const Playground: StoryObj<PlaygroundArgs> = {
  args: { headingLevel: 'h2', showTitle: true },
  argTypes: {
    headingLevel: {
      control: 'select',
      options: ['h2', 'h3', 'h4', 'h5', 'h6'],
      if: { arg: 'showTitle' },
    },
    showTitle: { control: 'boolean' },
  },
  parameters: { controls: { include: ['showTitle', 'headingLevel'] } },
  render: ({ headingLevel, showTitle }) => (
    <NoticeBlock>
      {showTitle && (
        <NoticeBlockTitle headingLevel={headingLevel}>本人確認書類について</NoticeBlockTitle>
      )}
      <p>住所変更の手続きには、現住所が記載された本人確認書類が必要です。</p>
    </NoticeBlock>
  ),
};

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
