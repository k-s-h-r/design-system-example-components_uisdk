import type { Meta, StoryObj } from '@storybook/react';
import { ButtonLink } from '@/components/ButtonLink';

const meta = {
  title: 'Component/ButtonLink',
  component: ButtonLink,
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
} satisfies Meta<typeof ButtonLink>;

export default meta;
type Story = StoryObj<typeof meta>;

type PlaygroundArgs = Pick<React.ComponentProps<typeof ButtonLink>, 'size' | 'variant'> & {
  isDisabled: boolean;
  text: string;
};

export const Playground: StoryObj<PlaygroundArgs> = {
  args: { isDisabled: false, size: 'md', text: 'ボタンリンク', variant: 'primary' },
  argTypes: {
    isDisabled: { control: 'boolean' },
    text: { control: 'text' },
  },
  parameters: { controls: { include: ['variant', 'size', 'isDisabled', 'text'] } },
  render: ({ isDisabled, size, text, variant }) => (
    <ButtonLink
      href='https://design.digital.go.jp/dads/'
      isDisabled={isDisabled}
      size={size}
      variant={variant}
    >
      {text}
    </ButtonLink>
  ),
};

export const PrimaryLG: Story = {
  args: {
    href: '#',
    variant: 'primary',
    size: 'lg',
    children: 'ボタンリンク',
    onClick: () => console.log('clicked'),
  },
};

export const PrimaryMD: Story = {
  args: {
    href: '#',
    variant: 'primary',
    size: 'md',
    children: 'ボタンリンク',
    onClick: () => console.log('clicked'),
  },
};

export const PrimarySM: Story = {
  args: {
    href: '#',
    variant: 'primary',
    size: 'sm',
    children: 'ボタンリンク',
    onClick: () => console.log('clicked'),
  },
};

export const PrimaryXS: Story = {
  args: {
    href: '#',
    variant: 'primary',
    size: 'xs',
    children: 'ボタンリンク',
    onClick: () => console.log('clicked'),
  },
};

export const SecondaryLG: Story = {
  args: {
    href: '#',
    variant: 'secondary',
    size: 'lg',
    children: 'ボタンリンク',
    onClick: () => console.log('clicked'),
  },
};

export const SecondaryMD: Story = {
  args: {
    href: '#',
    variant: 'secondary',
    size: 'md',
    children: 'ボタンリンク',
    onClick: () => console.log('clicked'),
  },
};

export const SecondarySM: Story = {
  args: {
    href: '#',
    variant: 'secondary',
    size: 'sm',
    children: 'ボタンリンク',
    onClick: () => console.log('clicked'),
  },
};

export const SecondaryXS: Story = {
  args: {
    href: '#',
    variant: 'secondary',
    size: 'xs',
    children: 'ボタンリンク',
    onClick: () => console.log('clicked'),
  },
};

export const TertiaryLG: Story = {
  args: {
    href: '#',
    variant: 'tertiary',
    size: 'lg',
    children: 'ボタンリンク',
    onClick: () => console.log('clicked'),
  },
};

export const TertiaryMD: Story = {
  args: {
    href: '#',
    variant: 'tertiary',
    size: 'md',
    children: 'ボタンリンク',
    onClick: () => console.log('clicked'),
  },
};

export const TertiarySM: Story = {
  args: {
    href: '#',
    variant: 'tertiary',
    size: 'sm',
    children: 'ボタンリンク',
    onClick: () => console.log('clicked'),
  },
};

export const TertiaryXS: Story = {
  args: {
    href: '#',
    variant: 'tertiary',
    size: 'xs',
    children: 'ボタンリンク',
    onClick: () => console.log('clicked'),
  },
};

export const PrimaryDisabled: Story = {
  args: {
    href: '#',
    variant: 'primary',
    size: 'lg',
    children: 'ボタンリンク',
    isDisabled: true,
    onClick: () => console.log('clicked'),
  },
};

export const SecondaryDisabled: Story = {
  args: {
    href: '#',
    variant: 'secondary',
    size: 'lg',
    children: 'ボタンリンク',
    isDisabled: true,
    onClick: () => console.log('clicked'),
  },
};

export const TertiaryDisabled: Story = {
  args: {
    href: '#',
    variant: 'tertiary',
    size: 'lg',
    children: 'ボタンリンクリンク',
    isDisabled: true,
    onClick: () => console.log('clicked'),
  },
};

export const WithIcon: Story = {
  render: () => (
    <ButtonLink href='https://design.digital.go.jp/dads/' target='_blank' rel='noopener noreferrer'>
      <svg aria-hidden={true} className='size-6 shrink-0' viewBox='0 0 24 24' fill='currentColor'>
        <path d='M4.6 20.5c-.5-.1-1-.6-1.1-1l16-16c.5.1.9.6 1 1l-16 16Zm-1.1-6.4v-2L12 3.4h2.1L3.5 14.1Zm0-7.4V5.3c0-1 .8-1.8 1.8-1.8h1.4L3.5 6.7Zm13.8 13.8 3.2-3.2v1.4c0 1-.8 1.8-1.8 1.8h-1.4Zm-7.4 0L20.5 9.9v2L12 20.6H9.9Z' />
      </svg>
      デジタル庁デザインシステム
      <svg
        aria-label='新規タブで開きます'
        role='img'
        className='size-4 shrink-0'
        viewBox='0 0 48 48'
        fill='currentColor'
      >
        <path d='M22 6V9H9V39H39V26H42V42H6V6H22ZM42 6V20H39V11.2L21 29L19 27L36.8 9H28V6H42Z' />
      </svg>
    </ButtonLink>
  ),
};
