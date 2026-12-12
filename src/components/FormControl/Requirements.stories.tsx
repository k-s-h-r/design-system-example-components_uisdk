import type { Meta, StoryObj } from '@storybook/react';
import { Requirements } from '@/components/FormControl';
import type { RequirementsProps } from './Requirements';

const meta = {
  title: 'Component/FormControl/Requirements',
  component: Requirements,
  tags: ['autodocs'],
} satisfies Meta<typeof Requirements>;

export default meta;

type PlaygroundArgs = {
  variant: NonNullable<RequirementsProps['variant']>;
  children: string;
};

const requirementLabels: Record<PlaygroundArgs['variant'], string> = {
  required: '※必須',
  optional: '※任意',
  readonly: '変更不可',
  disabled: '無効',
};

export const Playground: StoryObj<PlaygroundArgs> = {
  args: { variant: 'required', children: '' },
  argTypes: {
    variant: {
      control: 'inline-radio',
      options: ['required', 'optional', 'readonly', 'disabled'],
    },
    children: { control: 'text' },
  },
  parameters: { controls: { include: ['variant', 'children'] } },
  render: ({ variant, children }) => (
    <Requirements variant={variant}>{children || requirementLabels[variant]}</Requirements>
  ),
};

export const Required = (args) => (
  <div>
    <Requirements {...args}>※必須</Requirements>
  </div>
);

Required.args = {
  variant: 'required',
};

export const Optional = (args) => (
  <div>
    <Requirements {...args}>※任意</Requirements>
  </div>
);

Optional.args = {
  variant: 'optional',
};

export const Readonly = (args) => (
  <div>
    <Requirements {...args}>変更不可</Requirements>
  </div>
);

Readonly.args = {
  variant: 'readonly',
};

export const Disabled = (args) => (
  <div>
    <Requirements {...args}>無効</Requirements>
  </div>
);

Disabled.args = {
  variant: 'disabled',
};
