import type { Meta, StoryObj } from '@storybook/react-vite';
import { StepNavigation } from '@/components/StepNavigation';

const meta = {
  title: 'Component/StepNavigation',
  component: StepNavigation,
  tags: ['autodocs'],
} satisfies Meta<typeof StepNavigation>;

export default meta;

type Story = StoryObj<typeof meta>;

export const ApplicationProgress: Story = {
  name: '横型・通常サイズ',
  args: {
    'aria-label': '住所変更の手続き',
    orientation: 'horizontal',
    currentStep: 'review',
    steps: [
      { id: 'details', label: '申請内容の入力', description: '新しい住所と転居日を入力します。' },
      { id: 'review', label: '申請内容の確認', description: '入力内容に誤りがないか確認します。' },
      { id: 'complete', label: '申請完了' },
    ],
  },
};

export const Playground: Story = {
  args: {
    ...ApplicationProgress.args,
    orientation: 'responsive',
    size: 'normal',
  },
  argTypes: {
    currentStep: { control: 'select', options: ['details', 'review', 'complete'] },
    orientation: { control: 'radio', options: ['responsive', 'horizontal', 'vertical'] },
    size: { control: 'radio', options: ['normal', 'small'] },
  },
  parameters: { controls: { include: ['currentStep', 'orientation', 'size'] } },
};

export const VerticalSmall: Story = {
  name: '縦型・小サイズ',
  args: {
    ...ApplicationProgress.args,
    orientation: 'vertical',
    size: 'small',
  },
};

export const States: Story = {
  name: 'ステップの状態',
  args: {
    'aria-label': 'カード交付申請の進行状況',
    orientation: 'horizontal',
    currentStep: 'application',
    steps: [
      { id: 'profile', label: '基本情報の入力', status: 'completed' },
      { id: 'identity', label: '本人確認', status: 'error' },
      { id: 'photo', label: '顔写真の登録', status: 'skipped' },
      { id: 'address', label: '住所の入力', status: 'editing' },
      { id: 'application', label: '申請内容の確認', status: 'reached' },
      { id: 'submit', label: '申請完了', status: 'upcoming' },
    ],
  },
};

export const NumbersOnly: Story = {
  name: '番号のみ',
  args: {
    'aria-label': 'カード交付申請の進行状況',
    orientation: 'horizontal',
    size: 'small',
    currentStep: 'photo',
    steps: [
      { id: 'profile' },
      { id: 'identity' },
      { id: 'photo' },
      { id: 'application' },
      { id: 'review' },
      { id: 'submit' },
    ],
  },
};

export const LinkedSteps: Story = {
  name: 'リンク付き',
  args: {
    currentStep: 'review',
    steps: [
      { id: 'details', label: '申請内容の入力', href: '#step-navigation-details' },
      { id: 'review', label: '申請内容の確認', href: '#step-navigation-review' },
      { id: 'complete', label: '申請完了' },
    ],
  },
  render: (args) => (
    <div className='grid gap-8'>
      <nav aria-label='住所変更の手続き'>
        <StepNavigation {...args} />
      </nav>
      <section id='step-navigation-details' tabIndex={-1}>
        <h2 className='text-std-18B-160'>申請内容の入力</h2>
        <p>新しい住所と転居日を入力します。</p>
      </section>
      <section id='step-navigation-review' tabIndex={-1}>
        <h2 className='text-std-18B-160'>申請内容の確認</h2>
        <p>入力内容に誤りがないか確認します。</p>
      </section>
    </div>
  ),
};
