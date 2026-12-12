import { parseDate } from '@internationalized/date';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import {
  Calendar,
  CalendarCell,
  CalendarGrid,
  CalendarWithMonthYearNavigation,
} from '@/components/Calendar';
import type { DateValue } from '@/components/Calendar/Calendar';

const meta = {
  title: 'Component/Calendar',
  component: Calendar,
  tags: ['autodocs'],
} satisfies Meta<typeof Calendar>;

export default meta;

type Story = StoryObj<typeof meta>;

type PlaygroundArgs = {
  defaultValue: string;
  weekStartsOn: 0 | 1;
  isDisabled: boolean;
  isReadOnly: boolean;
};

export const Playground: StoryObj<PlaygroundArgs> = {
  args: {
    defaultValue: '2026-04-01',
    weekStartsOn: 0,
    isDisabled: false,
    isReadOnly: false,
  },
  argTypes: {
    defaultValue: { control: 'select', options: ['2026-04-01', '2026-05-01', '2026-06-01'] },
    weekStartsOn: {
      control: { type: 'inline-radio', labels: { 0: '日曜日', 1: '月曜日' } },
      options: [0, 1],
    },
    isDisabled: { control: 'boolean' },
    isReadOnly: { control: 'boolean' },
  },
  parameters: {
    controls: { include: ['defaultValue', 'weekStartsOn', 'isDisabled', 'isReadOnly'] },
  },
  render: (args) => <CalendarWithMonthYearNavigation key={args.defaultValue} {...args} />,
};

export const Basic: Story = {
  args: {
    'aria-label': '日付を選択',
    defaultValue: parseDate('2025-02-18'),
  },
  render: (args) => (
    <Calendar {...args}>
      <CalendarGrid>{(date) => <CalendarCell date={date} />}</CalendarGrid>
    </Calendar>
  ),
};

export const WithMonthYearNavigation: Story = {
  render: function Render() {
    const [value, setValue] = useState<DateValue | null>(parseDate('2025-02-18'));

    return (
      <>
        <p className='mb-6'>
          選択中の日付：<output>{value?.toString() ?? '未選択'}</output>
        </p>
        <CalendarWithMonthYearNavigation
          aria-label='日付を選択'
          defaultValue={parseDate('2025-02-18')}
          onChange={setValue}
          value={value}
        />
      </>
    );
  },
};

export const RestrictedRange: Story = {
  render: () => (
    <CalendarWithMonthYearNavigation
      aria-label='選択できる期間が限られたカレンダー'
      defaultValue={parseDate('2025-02-18')}
      minValue={parseDate('2025-02-10')}
      maxValue={parseDate('2025-03-04')}
    />
  ),
};
