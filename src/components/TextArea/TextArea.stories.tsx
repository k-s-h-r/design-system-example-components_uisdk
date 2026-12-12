import type { Meta, StoryObj } from '@storybook/react';
import { TextArea } from '@/components/TextArea';
import type { TextAreaProps } from './TextArea';

const meta = {
  title: 'Component/TextArea',
  component: TextArea,
  tags: ['autodocs'],
  args: {},
} satisfies Meta<typeof TextArea>;

export default meta;

type PlaygroundArgs = Pick<TextAreaProps, 'disabled' | 'readOnly' | 'isError' | 'placeholder'> & {
  defaultValue: string;
};

export const Playground: StoryObj<PlaygroundArgs> = {
  args: {
    disabled: false,
    readOnly: false,
    isError: false,
    placeholder: 'お問い合わせ内容を入力してください。',
    defaultValue: '',
  },
  argTypes: {
    disabled: { control: 'boolean' },
    readOnly: { control: 'boolean' },
    isError: { control: 'boolean' },
    placeholder: { control: 'text' },
    defaultValue: { control: 'text' },
  },
  parameters: {
    controls: { include: ['disabled', 'readOnly', 'isError', 'placeholder', 'defaultValue'] },
  },
  render: (args) => <TextArea key={args.defaultValue} {...args} aria-label='お問い合わせ内容' />,
};

export const Example = (args) => (
  <div className='flex flex-col gap-4'>
    <TextArea {...args} defaultValue='デフォルトテキスト' />
  </div>
);

export const Disabled = (args) => (
  <div className='flex flex-col gap-4'>
    <TextArea {...args} disabled defaultValue='編集不可テキスト' />
  </div>
);

export const AriaDisabled = (args) => (
  <div className='flex flex-col gap-4'>
    <TextArea {...args} aria-disabled defaultValue='デフォルトテキスト' />
  </div>
);

export const Invalid = (args) => (
  <div className='flex flex-col gap-4'>
    <TextArea {...args} aria-invalid defaultValue='デフォルトテキスト' />
  </div>
);

export const ReadOnly = (args) => (
  <div className='flex flex-col gap-4'>
    <TextArea {...args} readOnly defaultValue='デフォルトテキスト' />
  </div>
);
