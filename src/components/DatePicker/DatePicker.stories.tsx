import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '@/components/Button';
import { DatePicker, type DatePickerProps } from '@/components/DatePicker';

const meta = {
  title: 'Component/DatePicker',
  component: DatePicker,
  tags: ['autodocs'],
} satisfies Meta<typeof DatePicker>;

export default meta;
type Story = StoryObj<typeof meta>;

type PlaygroundArgs = Pick<
  DatePickerProps,
  'size' | 'required' | 'disabled' | 'readOnly' | 'isInvalid' | 'withCalendar'
> & { label: string };

export const Playground: StoryObj<PlaygroundArgs> = {
  args: {
    label: '希望日',
    size: 'lg',
    required: false,
    disabled: false,
    readOnly: false,
    isInvalid: false,
    withCalendar: true,
  },
  argTypes: {
    label: { control: 'text' },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    required: { control: 'boolean' },
    disabled: { control: 'boolean' },
    readOnly: { control: 'boolean' },
    isInvalid: { control: 'boolean' },
    withCalendar: { control: 'boolean' },
  },
  parameters: {
    controls: {
      include: ['label', 'size', 'required', 'disabled', 'readOnly', 'isInvalid', 'withCalendar'],
    },
  },
  render: (args) => (
    <DatePicker
      {...args}
      defaultValue='2026-04-01'
      errorMessage='日付を確認してください。'
      name='date'
    />
  ),
};

export const Basic: Story = {
  render: () => (
    <DatePicker
      defaultValue='2026-04-01'
      description='例：2026年4月1日'
      label='日付'
      name='date'
      required
    />
  ),
};

export const WithCalendar: Story = {
  render: () => (
    <DatePicker
      defaultValue='2026-04-01'
      description='直接入力するか、カレンダーで日付を選んでください。'
      label='希望日'
      name='date'
      withCalendar
    />
  ),
};

export const Validation: Story = {
  render: () => (
    <form className='grid justify-items-start gap-4' onSubmit={(event) => event.preventDefault()}>
      <DatePicker errorMessage='日付を確認してください。' label='日付' name='date' required />
      <Button type='submit'>入力内容を確認</Button>
    </form>
  ),
};

export const ReadOnly: Story = {
  render: () => (
    <DatePicker
      defaultValue='2026-04-01'
      label='確定日'
      name='date'
      readOnly
      requirement='readonly'
    />
  ),
};
