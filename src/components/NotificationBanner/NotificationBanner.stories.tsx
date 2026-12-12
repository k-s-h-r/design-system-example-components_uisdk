import type { Meta, StoryObj } from '@storybook/react-vite';
import { type ComponentProps, useState } from 'react';
import { Button } from '@/components/Button';
import {
  NotificationBanner,
  NotificationBannerBody,
  NotificationBannerClose,
  NotificationBannerMobileClose,
} from '@/components/NotificationBanner';

function ExampleBody() {
  return (
    <NotificationBannerBody>
      <p>
        <time dateTime='2024-07-01'>2024年7月1日</time>
      </p>
      <p>
        ダミーテキストは、デザインの作成時に使用される仮の文章です。ダミーテキストは、デザインの作成時に使用される仮の文章です。
      </p>
    </NotificationBannerBody>
  );
}

function DismissibleBanner({
  children,
  mobile = false,
  ...props
}: ComponentProps<typeof NotificationBanner> & { mobile?: boolean }) {
  const [dismissed, setDismissed] = useState(false);
  const Close = mobile ? NotificationBannerMobileClose : NotificationBannerClose;

  return dismissed ? null : (
    <NotificationBanner {...props}>
      <Close onPress={() => setDismissed(true)} />
      {children}
    </NotificationBanner>
  );
}

const meta = {
  title: 'Component/NotificationBanner',
  component: NotificationBanner,
  tags: ['autodocs'],
  args: {
    bannerStyle: 'standard',
    children: <ExampleBody />,
    headingLevel: 'h2',
    title: 'バナータイトル',
    type: 'info2',
  },
  argTypes: {
    bannerStyle: {
      control: 'inline-radio',
      options: ['standard', 'color-chip'],
    },
    type: {
      control: 'inline-radio',
      options: ['info1', 'info2', 'warning', 'error', 'success'],
    },
  },
} satisfies Meta<typeof NotificationBanner>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  argTypes: { title: { control: 'text' } },
  parameters: { controls: { include: ['bannerStyle', 'type', 'title'] } },
};

export const StandardWithClose: Story = {
  render: () => (
    <div className='flex flex-col gap-8'>
      {(['info1', 'info2', 'warning', 'error', 'success'] as const).map((type) => (
        <DismissibleBanner
          key={type}
          bannerStyle='standard'
          headingLevel='h2'
          title='登録期間が延長されました'
          type={type}
        >
          <ExampleBody />
        </DismissibleBanner>
      ))}
    </div>
  ),
};

export const ColorChipWithClose: Story = {
  render: () => (
    <div className='flex flex-col gap-8'>
      {(['info1', 'info2', 'warning', 'error', 'success'] as const).map((type) => (
        <DismissibleBanner
          key={type}
          bannerStyle='color-chip'
          headingLevel='h2'
          title='登録期間が延長されました'
          type={type}
        >
          <ExampleBody />
        </DismissibleBanner>
      ))}
    </div>
  ),
};

export const WithActions: Story = {
  render: () => (
    <NotificationBanner
      bannerStyle='standard'
      headingLevel='h2'
      title='偽SNSアカウントにご注意ください'
      type='warning'
    >
      <NotificationBannerBody>
        <p>
          ダミーテキストは、デザインの作成時に使用される仮の文章です。ダミーテキストは、デザインの作成時に使用される仮の文章です。
        </p>
        <div className='mt-2 grid gap-2 desktop:grid-flow-col desktop:justify-end desktop:gap-4'>
          <Button
            className='border-warning-yellow-2 text-warning-yellow-2 hover:bg-yellow-200 hover:text-yellow-1000 active:bg-yellow-300 active:text-yellow-1200'
            size='md'
            variant='secondary'
          >
            アクションボタン
          </Button>
          <Button
            className='bg-warning-yellow-2 hover:bg-yellow-1100 active:bg-yellow-1200'
            size='md'
            variant='primary'
          >
            アクションボタン
          </Button>
        </div>
      </NotificationBannerBody>
    </NotificationBanner>
  ),
};

export const MobileClose: Story = {
  render: () => (
    <DismissibleBanner
      bannerStyle='standard'
      headingLevel='h2'
      mobile
      title='登録期間が延長されました'
      type='info1'
    >
      <NotificationBannerBody>
        <p>
          モバイル向け close ボタンの利用例です。`desktop:hidden` なので小さい viewport
          で確認してください。
        </p>
      </NotificationBannerBody>
    </DismissibleBanner>
  ),
};
