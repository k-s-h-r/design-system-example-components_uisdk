import type { Meta, StoryObj } from '@storybook/react';
import { useArgs } from 'storybook/preview-api';
import {
  Disclosure,
  DisclosureBackLink,
  DisclosureDefaultIcon,
  DisclosurePanel,
  DisclosureSummary,
} from '@/components/Disclosure';

const meta = {
  title: 'Component/Disclosure',
  component: Disclosure,
  tags: ['autodocs'],
} satisfies Meta<typeof Disclosure>;

export default meta;
type Story = StoryObj<typeof meta>;

type PlaygroundArgs = {
  isDisabled: boolean;
  isExpanded: boolean;
  summary: string;
};

export const Playground: StoryObj<PlaygroundArgs> = {
  args: { isDisabled: false, isExpanded: false, summary: '開示情報とは何ですか？' },
  argTypes: {
    isDisabled: { control: 'boolean' },
    isExpanded: { control: 'boolean' },
    summary: { control: 'text' },
  },
  parameters: { controls: { include: ['isExpanded', 'isDisabled', 'summary'] } },
  render: ({ isDisabled, isExpanded, summary }) => {
    const [, updateArgs] = useArgs<PlaygroundArgs>();

    return (
      <Disclosure
        isDisabled={isDisabled}
        isExpanded={isExpanded}
        onExpandedChange={(expanded) => updateArgs({ isExpanded: expanded })}
      >
        <DisclosureSummary>{summary}</DisclosureSummary>
        <DisclosurePanel className='pt-4'>必要に応じて展開して読む補足情報です。</DisclosurePanel>
      </Disclosure>
    );
  },
};

export const Example: Story = {
  render: () => {
    return (
      <div className='flex flex-col gap-6'>
        <Disclosure defaultExpanded>
          <DisclosureSummary id='disclosure-example-trigger'>
            開示情報とは何ですか？
          </DisclosureSummary>
          <DisclosurePanel className='pt-4'>
            <p className='mb-4'>開示情報は、必要に応じてユーザーが展開して読む補足情報です。</p>
            <DisclosureBackLink href='#disclosure-example-trigger'>
              「開示情報とは何ですか？」の先頭に戻る
            </DisclosureBackLink>
          </DisclosurePanel>
        </Disclosure>

        <Disclosure>
          <DisclosureSummary>いつ Disclosure を使いますか？</DisclosureSummary>
          <DisclosurePanel className='pt-4'>
            常時表示しなくてよい補足説明や、段階的に読ませたい内容に使います。
          </DisclosurePanel>
        </Disclosure>
      </div>
    );
  },
};

export const CustomIcon: Story = {
  render: () => {
    return (
      <Disclosure defaultExpanded>
        <DisclosureSummary
          icon={({ isExpanded, isDisabled }) => (
            <span className='inline-flex items-center gap-2'>
              <DisclosureDefaultIcon
                isDisabled={isDisabled}
                isExpanded={isExpanded}
                className={isExpanded ? 'text-orange-800' : 'text-blue-1000'}
              />
            </span>
          )}
        >
          カスタムアイコン
        </DisclosureSummary>
        <DisclosurePanel className='pt-4'>
          Accordion と同じように render props でアイコン差し替えができます。
        </DisclosurePanel>
      </Disclosure>
    );
  },
};
