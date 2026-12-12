import type { Meta, StoryObj } from '@storybook/react';
import { Label } from '@/components/FormControl';
import { InputText } from '@/components/InputText';
import type { InputProps } from './InputText';

const meta = {
  title: 'Component/InputText',
  component: InputText,
  tags: ['autodocs'],
  args: {
    className: 'flex gap-2 flex-col',
  },
} satisfies Meta<typeof InputText>;

export default meta;

type PlaygroundArgs = Pick<
  InputProps,
  'size' | 'disabled' | 'readOnly' | 'isError' | 'placeholder'
> & {
  defaultValue: string;
};

export const Playground: StoryObj<PlaygroundArgs> = {
  args: {
    size: 'lg',
    disabled: false,
    readOnly: false,
    isError: false,
    placeholder: '例：デジタル 太郎',
    defaultValue: '',
  },
  argTypes: {
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    disabled: { control: 'boolean' },
    readOnly: { control: 'boolean' },
    isError: { control: 'boolean' },
    placeholder: { control: 'text' },
    defaultValue: { control: 'text' },
  },
  parameters: {
    controls: {
      include: ['size', 'disabled', 'readOnly', 'isError', 'placeholder', 'defaultValue'],
    },
  },
  render: (args) => <InputText key={args.defaultValue} {...args} aria-label='氏名' />,
};

export const Example = (args) => (
  <div className='flex flex-col gap-4'>
    <InputText {...args} aria-label='テキスト入力' defaultValue='デフォルトテキスト' />
  </div>
);

export const Disabled = (args) => (
  <div className='flex flex-col gap-4'>
    <InputText {...args} aria-label='テキスト入力' disabled defaultValue='編集不可テキスト' />
  </div>
);

export const AriaDisabled = (args) => (
  <div className='flex flex-col gap-4'>
    <InputText
      {...args}
      aria-label='テキスト入力'
      aria-disabled
      defaultValue='デフォルトテキスト'
    />
  </div>
);

export const Invalid = (args) => (
  <div className='flex flex-col gap-4'>
    <InputText {...args} aria-label='テキスト入力' aria-invalid defaultValue='デフォルトテキスト' />
  </div>
);

export const ReadOnly = (args) => (
  <div className='flex flex-col gap-4'>
    <InputText {...args} aria-label='テキスト入力' readOnly defaultValue='デフォルトテキスト' />
  </div>
);

export const Size = (args) => (
  <div className='flex flex-col gap-8'>
    <div className='flex flex-col gap-2'>
      <Label htmlFor='input-text-size-sm'>サイズ: small</Label>
      <InputText {...args} id='input-text-size-sm' size='sm' />
    </div>
    <div className='flex flex-col gap-2'>
      <Label htmlFor='input-text-size-md'>サイズ: medium</Label>
      <InputText {...args} id='input-text-size-md' size='md' />
    </div>
    <div className='flex flex-col gap-2'>
      <Label htmlFor='input-text-size-lg'>サイズ: large</Label>
      <InputText {...args} id='input-text-size-lg' size='lg' />
    </div>
  </div>
);
