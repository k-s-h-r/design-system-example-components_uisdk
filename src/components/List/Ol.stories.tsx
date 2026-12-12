import type { Meta, StoryObj } from '@storybook/react';
import { Ol } from '@/components/List';

const meta = {
  title: 'Component/List/Ol',
  component: Ol,
  tags: ['autodocs'],
  argTypes: {
    listStyle: {
      options: ['unset', 'none', 'decimal', 'lower-latin'],
      control: { type: 'radio' },
    },
    hierarchicalStyles: {
      control: 'boolean',
      description: 'trueの場合、自身のOL階層によってlower-latin（2階層目）で表示する',
    },
  },
} satisfies Meta<typeof Ol>;

export default meta;

type PlaygroundArgs = Pick<React.ComponentProps<typeof Ol>, 'hierarchicalStyles' | 'listStyle'>;

export const Playground: StoryObj<PlaygroundArgs> = {
  args: { hierarchicalStyles: true, listStyle: 'decimal' },
  parameters: { controls: { include: ['listStyle', 'hierarchicalStyles'] } },
  render: ({ hierarchicalStyles, listStyle }) => (
    <Ol hierarchicalStyles={hierarchicalStyles} listStyle={listStyle}>
      <li>必要書類を用意する</li>
      <li>
        申請書を記入する
        <Ol hierarchicalStyles={hierarchicalStyles}>
          <li>氏名と住所を入力する</li>
          <li>連絡先を入力する</li>
        </Ol>
      </li>
      <li>窓口に提出する</li>
    </Ol>
  ),
};

export const Example = (args) => (
  <Ol {...args}>
    <li>サンプルサンプル</li>
    <li>サンプルサンプル</li>
    <li>サンプルサンプル</li>
    <li>
      サンプルサンプル
      <Ol {...{ hierarchicalStyles: args.hierarchicalStyles }}>
        <li>サンプルサンプル</li>
        <li>サンプルサンプル</li>
        <li>サンプルサンプル</li>
        <li>
          サンプルサンプル
          <Ol {...{ hierarchicalStyles: args.hierarchicalStyles }}>
            <li>サンプルサンプル</li>
            <li>サンプルサンプル</li>
            <li>サンプルサンプル</li>
            <li>サンプルサンプル</li>
          </Ol>
        </li>
      </Ol>
    </li>
  </Ol>
);

export const ListStyleDecimal = (args) => (
  <Ol {...args}>
    <li>サンプルサンプル</li>
    <li>サンプルサンプル</li>
    <li>サンプルサンプル</li>
    <li>サンプルサンプル</li>
  </Ol>
);
ListStyleDecimal.args = {
  listStyle: 'decimal',
};

export const ListStyleLowerLatin = (args) => (
  <Ol {...args}>
    <li>サンプルサンプル</li>
    <li>サンプルサンプル</li>
    <li>サンプルサンプル</li>
    <li>サンプルサンプル</li>
  </Ol>
);
ListStyleLowerLatin.args = {
  listStyle: 'lower-latin',
};
