import type { Meta, StoryObj } from '@storybook/react';
import { Label } from '@/components/FormControl';
import { InputText } from '@/components/InputText';
import type { LabelProps } from './Label';

const labelPatterns = [
  { children: 'ラベル', size: 'sm' as const, bold: false, isDisabled: false },
  { children: 'ラベル(size: medium)', size: 'md' as const, bold: false, isDisabled: false },
  { children: 'ラベル(size: large)', size: 'lg' as const, bold: false, isDisabled: false },
  {
    children: 'ラベル(size: small, bold: true)',
    size: 'sm' as const,
    bold: true,
    isDisabled: false,
  },
  {
    children: 'ラベル(size: medium, bold: true)',
    size: 'md' as const,
    bold: true,
    isDisabled: false,
  },
  {
    children: 'ラベル(size: large, bold: true)',
    size: 'lg' as const,
    bold: true,
    isDisabled: false,
  },
];

const meta = {
  title: 'Component/FormControl/Label',
  component: Label,
  tags: ['autodocs'],
} satisfies Meta<typeof Label>;

export default meta;
type Story = StoryObj<typeof meta>;

type PlaygroundArgs = Pick<LabelProps, 'size' | 'bold'> & { children: string };

export const Playground: StoryObj<PlaygroundArgs> = {
  args: { children: '氏名', size: 'sm', bold: false },
  argTypes: {
    children: { control: 'text' },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    bold: { control: 'boolean' },
  },
  parameters: { controls: { include: ['children', 'size', 'bold'] } },
  render: ({ children, ...args }) => (
    <Label {...args} className='grid w-fit gap-2'>
      {children}
      <InputText />
    </Label>
  ),
};

export const Example: Story = {
  render: () => (
    <div className='flex flex-col gap-8'>
      {labelPatterns.map(({ children, size, bold }) => (
        <Label key={`${size}-${bold}-${children}`} size={size} bold={bold}>
          {children}
        </Label>
      ))}
    </div>
  ),
};
