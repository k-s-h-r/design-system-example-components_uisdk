import type { Meta, StoryObj } from '@storybook/react';
import { Button } from '@/components/Button';

const variantSet = [
  { variant: 'primary' as const, label: 'solid-fill' },
  { variant: 'secondary' as const, label: 'outline' },
  { variant: 'tertiary' as const, label: 'text' },
];

const meta = {
  title: 'Component/Button',
  component: Button,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      options: ['primary', 'secondary', 'tertiary'],
      control: { type: 'radio' },
    },
    size: {
      options: ['lg', 'md', 'sm', 'xs'],
      control: { type: 'radio' },
    },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

type PlaygroundArgs = Pick<React.ComponentProps<typeof Button>, 'size' | 'variant'> & {
  state: 'enabled' | 'disabled' | 'focusable-disabled';
  text: string;
};

export const Playground: StoryObj<PlaygroundArgs> = {
  args: { size: 'md', state: 'enabled', text: 'ボタン', variant: 'primary' },
  argTypes: {
    state: {
      control: {
        type: 'radio',
        labels: {
          enabled: '有効',
          disabled: '無効',
          'focusable-disabled': '無効（フォーカス可能）',
        },
      },
      options: ['enabled', 'disabled', 'focusable-disabled'],
    },
    text: { control: 'text' },
  },
  parameters: { controls: { include: ['variant', 'size', 'state', 'text'] } },
  render: ({ size, state, text, variant }) => (
    <Button
      aria-disabled={state === 'focusable-disabled' || undefined}
      isDisabled={state === 'disabled'}
      size={size}
      variant={variant}
    >
      {text}
    </Button>
  ),
};

export const PrimaryLG: Story = {
  args: {
    variant: 'primary',
    size: 'lg',
    children: 'ボタン',
    onClick: () => console.log('clicked'),
  },
};

export const PrimaryMD: Story = {
  args: {
    variant: 'primary',
    size: 'md',
    children: 'ボタン',
    onClick: () => console.log('clicked'),
  },
};

export const PrimarySM: Story = {
  args: {
    variant: 'primary',
    size: 'sm',
    children: 'ボタン',
    onClick: () => console.log('clicked'),
  },
};

export const PrimaryXS: Story = {
  args: {
    variant: 'primary',
    size: 'xs',
    children: 'ボタン',
    onClick: () => console.log('clicked'),
  },
};

export const SecondaryLG: Story = {
  args: {
    variant: 'secondary',
    size: 'lg',
    children: 'ボタン',
    onClick: () => console.log('clicked'),
  },
};

export const SecondaryMD: Story = {
  args: {
    variant: 'secondary',
    size: 'md',
    children: 'ボタン',
    onClick: () => console.log('clicked'),
  },
};

export const SecondarySM: Story = {
  args: {
    variant: 'secondary',
    size: 'sm',
    children: 'ボタン',
    onClick: () => console.log('clicked'),
  },
};

export const SecondaryXS: Story = {
  args: {
    variant: 'secondary',
    size: 'xs',
    children: 'ボタン',
    onClick: () => console.log('clicked'),
  },
};

export const TertiaryLG: Story = {
  args: {
    variant: 'tertiary',
    size: 'lg',
    children: 'ボタン',
    onClick: () => console.log('clicked'),
  },
};

export const TertiaryMD: Story = {
  args: {
    variant: 'tertiary',
    size: 'md',
    children: 'ボタン',
    onClick: () => console.log('clicked'),
  },
};

export const TertiarySM: Story = {
  args: {
    variant: 'tertiary',
    size: 'sm',
    children: 'ボタン',
    onClick: () => console.log('clicked'),
  },
};

export const TertiaryXS: Story = {
  args: {
    variant: 'tertiary',
    size: 'xs',
    children: 'ボタン',
    onClick: () => console.log('clicked'),
  },
};

export const PrimaryDisabled: Story = {
  args: {
    variant: 'primary',
    size: 'lg',
    children: 'ボタン',
    isDisabled: true,
    onClick: () => console.log('clicked'),
  },
};

export const SecondaryDisabled: Story = {
  args: {
    variant: 'secondary',
    size: 'lg',
    children: 'ボタン',
    isDisabled: true,
    onClick: () => console.log('clicked'),
  },
};

export const TertiaryDisabled: Story = {
  args: {
    variant: 'tertiary',
    size: 'lg',
    children: 'ボタン',
    isDisabled: true,
    onClick: () => console.log('clicked'),
  },
};

export const VariantSet: Story = {
  render: () => (
    <div className='flex flex-wrap gap-4'>
      {variantSet.map(({ variant, label }) => (
        <Button key={variant} variant={variant} size='lg'>
          {label}
        </Button>
      ))}
    </div>
  ),
};

export const DisabledAttribute: Story = {
  render: () => (
    <div className='flex flex-wrap gap-4'>
      {variantSet.map(({ variant, label }) => (
        <Button key={variant} variant={variant} size='lg' isDisabled>
          {label}
        </Button>
      ))}
    </div>
  ),
};

export const AriaDisabledAttribute: Story = {
  render: () => (
    <div className='flex flex-wrap gap-4'>
      {variantSet.map(({ variant, label }) => (
        <Button key={variant} variant={variant} size='lg' aria-disabled>
          {label}
        </Button>
      ))}
    </div>
  ),
};

export const WithIcon: Story = {
  render: () => (
    <Button>
      <svg aria-hidden={true} className='size-6 shrink-0' viewBox='0 0 24 24' fill='currentColor'>
        <path d='M4.6 20.5c-.5-.1-1-.6-1.1-1l16-16c.5.1.9.6 1 1l-16 16Zm-1.1-6.4v-2L12 3.4h2.1L3.5 14.1Zm0-7.4V5.3c0-1 .8-1.8 1.8-1.8h1.4L3.5 6.7Zm13.8 13.8 3.2-3.2v1.4c0 1-.8 1.8-1.8 1.8h-1.4Zm-7.4 0L20.5 9.9v2L12 20.6H9.9Z' />
      </svg>
      ボタン
    </Button>
  ),
};
