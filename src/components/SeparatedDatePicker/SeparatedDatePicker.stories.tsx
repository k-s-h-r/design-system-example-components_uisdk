import type { Meta, StoryObj } from '@storybook/react-vite';
import { DatePicker } from '@/components/DatePicker';

const meta = {
  title: 'Component/DatePicker/Separated',
  component: DatePicker,
  tags: ['autodocs'],
} satisfies Meta<typeof DatePicker>;

export default meta;
type Story = StoryObj<typeof meta>;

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
