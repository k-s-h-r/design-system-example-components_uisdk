import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { ModeSwitch, Switch } from '@/components/Switch';

const meta = {
  title: 'Component/Switch',
  component: Switch,
  tags: ['autodocs'],
  args: { defaultChecked: false, disabled: false },
} satisfies Meta<typeof Switch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: (args) => (
    <label className='flex w-fit items-center gap-2'>
      <Switch key={String(args.defaultChecked)} {...args} />
      更新通知
    </label>
  ),
};

export const Mode: Story = {
  render: (args) => (
    <ModeSwitch
      key={String(args.defaultChecked)}
      {...args}
      leftLabel='リスト表示'
      rightLabel='カレンダー表示'
    />
  ),
};

const notices = ['受付時間のお知らせ', '申請書類の更新', 'システムメンテナンス'];

function CompactListExample() {
  const [compact, setCompact] = useState(false);

  return (
    <div className='grid max-w-sm gap-3'>
      <label className='flex w-fit items-center gap-2'>
        <Switch checked={compact} onCheckedChange={setCompact} />
        一覧をコンパクト表示
      </label>
      <ul className='divide-y divide-solid-gray-200 rounded-8 border border-solid-gray-200'>
        {notices.map((notice) => (
          <li key={notice} className={compact ? 'px-4 py-1' : 'px-4 py-4'}>
            {notice}
          </li>
        ))}
      </ul>
    </div>
  );
}

export const CompactList: Story = {
  name: '一覧の表示密度を切り替える',
  render: () => <CompactListExample />,
};
