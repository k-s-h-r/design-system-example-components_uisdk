import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ComponentProps } from 'react';
import { Tabs, TabsList, TabsPanel, TabsTab } from '@/components/Tabs';

const meta = {
  title: 'Component/Tabs',
  component: Tabs,
  tags: ['autodocs'],
  argTypes: {
    activation: { control: 'radio', options: ['automatic', 'manual'] },
    orientation: { control: 'radio', options: ['horizontal', 'vertical'] },
  },
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

function renderTabs(args: ComponentProps<typeof Tabs>) {
  return (
    <div className='max-w-[44rem]'>
      <Tabs key={args.defaultValue} {...args}>
        <TabsList aria-label='講座案内'>
          <TabsTab value='overview'>講座の概要</TabsTab>
          <TabsTab value='schedule'>開催日程</TabsTab>
          <TabsTab value='venue'>会場の案内</TabsTab>
          <TabsTab value='materials'>持ち物</TabsTab>
          <TabsTab value='application'>申込方法</TabsTab>
        </TabsList>
        <TabsPanel value='overview' className='min-h-50'>
          地域の防災について学ぶ講座です。
        </TabsPanel>
        <TabsPanel value='schedule' className='min-h-50'>
          毎月第2土曜日の午前10時から正午まで開催します。
        </TabsPanel>
        <TabsPanel value='venue' className='min-h-50'>
          中央公民館の第1会議室で開催します。
        </TabsPanel>
        <TabsPanel value='materials' className='min-h-50'>
          筆記用具をお持ちください。
        </TabsPanel>
        <TabsPanel value='application' className='min-h-50'>
          開催日の1週間前までに公民館の窓口でお申し込みください。
        </TabsPanel>
      </Tabs>
    </div>
  );
}

type PlaygroundArgs = {
  activation: NonNullable<ComponentProps<typeof Tabs>['activation']>;
  orientation: NonNullable<ComponentProps<typeof Tabs>['orientation']>;
  defaultValue: 'overview' | 'schedule' | 'venue' | 'materials' | 'application';
};

export const Playground: StoryObj<PlaygroundArgs> = {
  args: { activation: 'automatic', orientation: 'horizontal', defaultValue: 'overview' },
  argTypes: {
    activation: { control: 'radio', options: ['automatic', 'manual'] },
    orientation: { control: 'radio', options: ['horizontal', 'vertical'] },
    defaultValue: {
      control: 'select',
      options: ['overview', 'schedule', 'venue', 'materials', 'application'],
    },
  },
  parameters: { controls: { include: ['activation', 'orientation', 'defaultValue'] } },
  render: renderTabs,
};

export const Basic: Story = {
  args: { defaultValue: 'overview', activation: 'automatic', orientation: 'horizontal' },
  render: renderTabs,
};

export const Vertical: Story = {
  ...Basic,
  args: { ...Basic.args, orientation: 'vertical' },
};
