import type { Meta, StoryObj } from '@storybook/react';
import { Field } from '@ui-sdk/react/field';
import { useState } from 'react';
import { Button } from '@/components/Button';
import { Description, Label } from '@/components/FormControl';
import { ModeSwitch, type ModeSwitchProps, Switch, type SwitchProps } from '@/components/Switch';

const meta = {
  title: 'Component/Switch',
  component: Switch,
  tags: ['autodocs'],
  args: { defaultChecked: false, disabled: false, readOnly: false },
} satisfies Meta<typeof Switch>;

export default meta;
type Story = StoryObj<typeof meta>;
type PlaygroundProps = Pick<SwitchProps, 'defaultChecked' | 'disabled' | 'readOnly'>;

const switchControls = ['defaultChecked', 'disabled', 'readOnly'];

export const Playground: StoryObj<PlaygroundProps & { label: string }> = {
  name: 'On/Off Playground',
  args: { label: '更新通知' },
  argTypes: { label: { control: 'text' } },
  parameters: { controls: { include: [...switchControls, 'label'] } },
  render: ({ defaultChecked, disabled, readOnly, label }) => (
    <label className='flex w-fit items-center gap-2'>
      <Switch
        key={String(defaultChecked)}
        defaultChecked={defaultChecked}
        disabled={disabled}
        readOnly={readOnly}
      />
      {label}
    </label>
  ),
};

export const Mode: StoryObj<PlaygroundProps & Pick<ModeSwitchProps, 'leftLabel' | 'rightLabel'>> = {
  name: 'Mode Playground',
  args: { leftLabel: 'リスト表示', rightLabel: 'カレンダー表示' },
  argTypes: { leftLabel: { control: 'text' }, rightLabel: { control: 'text' } },
  parameters: { controls: { include: [...switchControls, 'leftLabel', 'rightLabel'] } },
  render: ({ defaultChecked, disabled, readOnly, leftLabel, rightLabel }) => (
    <ModeSwitch
      key={String(defaultChecked)}
      defaultChecked={defaultChecked}
      disabled={disabled}
      readOnly={readOnly}
      leftLabel={leftLabel}
      rightLabel={rightLabel}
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
  parameters: { controls: { disable: true } },
  render: () => <CompactListExample />,
};

export const Form: Story = {
  name: 'フォームに組み込む',
  parameters: { controls: { disable: true } },
  render: () => (
    <form
      aria-label='表示設定'
      className='grid w-fit max-w-full gap-6'
      onSubmit={(event) => {
        event.preventDefault();
        const form = event.currentTarget;
        const result = form.elements.namedItem('result');
        if (result instanceof HTMLOutputElement) {
          result.value = JSON.stringify(Object.fromEntries(new FormData(form)), null, 2);
        }
      }}
    >
      <Field className='grid justify-items-start gap-2'>
        <Label bold>更新通知を受け取る</Label>
        <Description>申請書類が更新されたときに通知します。</Description>
        <Switch name='notifications' />
      </Field>
      <Field className='grid justify-items-start gap-2'>
        <Label bold>表示形式</Label>
        <Description>申請をリストまたはカレンダーで表示します。</Description>
        <ModeSwitch
          name='view'
          value='calendar'
          leftLabel='リスト表示'
          rightLabel='カレンダー表示'
        />
      </Field>
      <div className='flex flex-wrap gap-2'>
        <Button type='submit'>送信値を確認</Button>
        <Button type='reset' variant='tertiary'>
          リセット
        </Button>
      </div>
      <output
        name='result'
        aria-label='送信値'
        className='block whitespace-pre-wrap rounded-8 bg-solid-gray-50 p-4 font-mono empty:p-0'
      />
    </form>
  ),
};
