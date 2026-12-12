import type { Meta, StoryObj } from '@storybook/react-vite';
import { ProgressIndicator, type ProgressIndicatorProps } from '@/components/ProgressIndicator';

const meta = {
  title: 'Component/ProgressIndicator',
  component: ProgressIndicator,
  tags: ['autodocs'],
  argTypes: {
    label: { description: '進行中の処理を示すラベル。' },
    value: { description: '現在の進捗。省略すると進捗が不明な状態になります。' },
    max: { description: '進捗の最大値。既定値は 100 です。' },
    variant: {
      options: ['hourglass', 'linear', 'circle'],
      control: 'select',
      description:
        '画面の一部の処理には砂時計、画面全体の処理にはリニアまたはサークルを使います。省略時は進捗が不明の場合は砂時計、進捗がわかる場合はリニアが表示されます。',
    },
  },
} satisfies Meta<typeof ProgressIndicator>;

export default meta;
type Story = StoryObj<typeof meta>;

type PlaygroundArgs = Pick<ProgressIndicatorProps, 'label' | 'value'> & {
  determinate: boolean;
  variant: 'auto' | NonNullable<ProgressIndicatorProps['variant']>;
};

export const Playground: StoryObj<PlaygroundArgs> = {
  args: { determinate: true, label: 'ファイルをアップロード中', value: 40, variant: 'auto' },
  argTypes: {
    determinate: { control: 'boolean' },
    label: { control: 'text' },
    value: { control: { type: 'range', min: 0, max: 100, step: 1 }, if: { arg: 'determinate' } },
    variant: {
      control: { type: 'select', labels: { auto: '自動' } },
      options: ['auto', 'hourglass', 'linear', 'circle'],
    },
  },
  parameters: { controls: { include: ['variant', 'determinate', 'value', 'label'] } },
  render: ({ determinate, label, value, variant }) => (
    <ProgressIndicator
      label={label}
      value={determinate ? value : undefined}
      variant={variant === 'auto' ? undefined : variant}
    />
  ),
};

export const Indeterminate: Story = {
  name: '画面の一部を読み込み中',
  args: { label: '読み込み中' },
};

export const Determinate: Story = {
  name: '進捗率を表示',
  args: { label: 'ファイルをアップロード中', value: 3, max: 5 },
};

export const Circular: Story = {
  name: '画面全体を読み込み中',
  args: { label: '読み込み中', variant: 'circle' },
};

export const LinearIndeterminate: Story = {
  name: '進捗率が不明なリニア表示',
  args: { label: '読み込み中', variant: 'linear' },
};
