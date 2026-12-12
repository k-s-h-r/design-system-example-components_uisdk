import type { Meta, StoryObj } from '@storybook/react';
import { Ul } from '@/components/List';

const meta = {
  title: 'Component/List/Ul',
  component: Ul,
  tags: ['autodocs'],
  argTypes: {
    listStyle: {
      options: ['unset', 'none', 'disc', 'circle', 'square'],
      control: { type: 'radio' },
    },
    hierarchicalStyles: {
      control: 'boolean',
      description: 'trueの場合、自身のUL階層によってcircle（2階層目）, square（3階層目）で表示する',
    },
  },
} satisfies Meta<typeof Ul>;

export default meta;

type PlaygroundArgs = Pick<React.ComponentProps<typeof Ul>, 'hierarchicalStyles' | 'listStyle'>;

export const Playground: StoryObj<PlaygroundArgs> = {
  args: { hierarchicalStyles: true, listStyle: 'disc' },
  parameters: { controls: { include: ['listStyle', 'hierarchicalStyles'] } },
  render: ({ hierarchicalStyles, listStyle }) => (
    <Ul hierarchicalStyles={hierarchicalStyles} listStyle={listStyle}>
      <li>利用申込書</li>
      <li>
        本人確認書類
        <Ul hierarchicalStyles={hierarchicalStyles}>
          <li>運転免許証</li>
          <li>マイナンバーカード</li>
        </Ul>
      </li>
    </Ul>
  ),
};

export const Example = (args) => (
  <Ul {...args}>
    <li>サンプルサンプル</li>
    <li>サンプルサンプル</li>
    <li>サンプルサンプル</li>
    <li>
      サンプルサンプル
      <Ul {...{ hierarchicalStyles: args.hierarchicalStyles }}>
        <li>サンプルサンプル</li>
        <li>サンプルサンプル</li>
        <li>サンプルサンプル</li>
        <li>
          サンプルサンプル
          <Ul {...{ hierarchicalStyles: args.hierarchicalStyles }}>
            <li>サンプルサンプル</li>
            <li>サンプルサンプル</li>
            <li>サンプルサンプル</li>
            <li>サンプルサンプル</li>
          </Ul>
        </li>
      </Ul>
    </li>
  </Ul>
);

export const ListStyleDisc = (args) => (
  <Ul {...args}>
    <li>サンプルサンプル</li>
    <li>サンプルサンプル</li>
    <li>サンプルサンプル</li>
    <li>サンプルサンプル</li>
  </Ul>
);
ListStyleDisc.args = {
  listStyle: 'disc',
};

export const ListStyleCircle = (args) => (
  <Ul {...args}>
    <li>サンプルサンプル</li>
    <li>サンプルサンプル</li>
    <li>サンプルサンプル</li>
    <li>サンプルサンプル</li>
  </Ul>
);
ListStyleCircle.args = {
  listStyle: 'circle',
};

export const ListStyleSquere = (args) => (
  <Ul {...args}>
    <li>サンプルサンプル</li>
    <li>サンプルサンプル</li>
    <li>サンプルサンプル</li>
    <li>サンプルサンプル</li>
  </Ul>
);
ListStyleSquere.args = {
  listStyle: 'square',
};
