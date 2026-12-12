import type { Meta, StoryObj } from '@storybook/react-vite';
import { DatePicker, type DatePickerPrecision } from '@/components/DatePicker';
import {
  SeparatedDatePicker,
  type SeparatedDatePickerProps,
} from '@/components/SeparatedDatePicker';

const meta = {
  title: 'Component/DatePicker/Separated',
  component: DatePicker,
  tags: ['autodocs'],
} satisfies Meta<typeof DatePicker>;

export default meta;
type Story = StoryObj<typeof meta>;

type PlaygroundArgs = Pick<
  SeparatedDatePickerProps,
  'size' | 'required' | 'disabled' | 'readOnly' | 'withCalendar'
> & {
  label: string;
  precision: DatePickerPrecision;
};

const datesByPrecision: Record<DatePickerPrecision, string> = {
  date: '2026-04-01',
  'year-month': '2026-04',
  'month-day': '--04-01',
};

export const Playground: StoryObj<PlaygroundArgs> = {
  args: {
    label: '対象日',
    precision: 'date',
    size: 'lg',
    required: false,
    disabled: false,
    readOnly: false,
    withCalendar: true,
  },
  argTypes: {
    label: { control: 'text' },
    precision: { control: 'inline-radio', options: ['date', 'year-month', 'month-day'] },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    required: { control: 'boolean' },
    disabled: { control: 'boolean' },
    readOnly: { control: 'boolean' },
    withCalendar: { control: 'boolean', if: { arg: 'precision', eq: 'date' } },
  },
  parameters: {
    controls: {
      include: ['label', 'precision', 'size', 'required', 'disabled', 'readOnly', 'withCalendar'],
    },
  },
  render: ({ precision, withCalendar, ...args }) => {
    const dateOptions: SeparatedDatePickerProps =
      precision === 'date' ? { precision, withCalendar } : { precision };

    return (
      <SeparatedDatePicker
        {...args}
        {...dateOptions}
        key={precision}
        defaultValue={datesByPrecision[precision]}
        name='date'
      />
    );
  },
};

export const Basic: Story = {
  render: () => (
    <DatePicker
      defaultValue='2026-04-01'
      description='例：2026年4月1日'
      label='希望日'
      layout='separated'
      name='date'
      required
      withCalendar
    />
  ),
};

export const ReadOnly: Story = {
  render: () => (
    <DatePicker
      defaultValue='2026-04-01'
      label='確定日'
      layout='separated'
      name='date'
      readOnly
      requirement='readonly'
    />
  ),
};

export const YearMonth: Story = {
  render: () => (
    <DatePicker
      defaultValue='2026-04'
      description='例：2026年4月'
      label='対象年月'
      layout='separated'
      name='yearMonth'
      precision='year-month'
    />
  ),
};

export const MonthDay: Story = {
  render: () => (
    <DatePicker
      defaultValue='--02-29'
      description='例：2月29日'
      label='記念日'
      layout='separated'
      name='monthDay'
      precision='month-day'
    />
  ),
};
