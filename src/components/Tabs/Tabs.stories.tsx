import type { Meta, StoryObj } from '@storybook/react-vite';
import { Tabs, TabsList, TabsPanel, TabsTab } from '.';

const meta = {
  title: 'Component/Tabs',
  component: Tabs,
  tags: ['autodocs'],
  argTypes: {
    activation: { control: 'radio', options: ['automatic', 'manual'] },
  },
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Basic: Story = {
  args: { defaultValue: 'overview', activation: 'automatic' },
  render: (args) => (
    <Tabs {...args}>
      <TabsList aria-label='講座案内'>
        <TabsTab value='overview'>概要</TabsTab>
        <TabsTab value='schedule'>日程</TabsTab>
        <TabsTab value='application'>申込方法</TabsTab>
      </TabsList>
      <TabsPanel value='overview'>地域の防災について学ぶ講座です。</TabsPanel>
      <TabsPanel value='schedule'>毎月第2土曜日の午前10時から正午まで開催します。</TabsPanel>
      <TabsPanel value='application'>
        開催日の1週間前までに公民館の窓口でお申し込みください。
      </TabsPanel>
    </Tabs>
  ),
};
