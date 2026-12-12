import type { Meta, StoryObj } from '@storybook/react';
import { useId } from 'react';
import {
  Breadcrumb,
  type BreadcrumbItemData,
  Breadcrumbs,
  BreadcrumbsLabel,
} from '@/components/Breadcrumb';

const meta: Meta<typeof Breadcrumbs> = {
  title: 'Component/Breadcrumb',
  component: Breadcrumbs,
  args: {},
  tags: ['autodocs'],
  argTypes: {},
};

export default meta;

type Story = StoryObj<typeof Breadcrumbs>;

type PlaygroundArgs = {
  separator: 'chevron' | 'slash';
  showLabel: boolean;
  currentPage: string;
};

export const Playground: StoryObj<PlaygroundArgs> = {
  args: { separator: 'chevron', showLabel: false, currentPage: '採用情報' },
  argTypes: {
    separator: { control: 'radio', options: ['chevron', 'slash'] },
    showLabel: { control: 'boolean' },
    currentPage: { control: 'text' },
  },
  parameters: { controls: { include: ['separator', 'showLabel', 'currentPage'] } },
  render: function Render({ separator, showLabel, currentPage }) {
    const labelId = useId();
    const itemSeparator = separator === 'slash' ? '/' : undefined;

    return (
      <Breadcrumbs aria-labelledby={labelId}>
        <BreadcrumbsLabel id={labelId} className={showLabel ? undefined : 'sr-only'}>
          現在位置{showLabel && '：'}
        </BreadcrumbsLabel>
        <Breadcrumb href='https://www.digital.go.jp/' separator={itemSeparator}>
          ホーム
        </Breadcrumb>
        <Breadcrumb href='https://www.digital.go.jp/about' separator={itemSeparator}>
          組織情報
        </Breadcrumb>
        <Breadcrumb separator={itemSeparator}>{currentPage}</Breadcrumb>
      </Breadcrumbs>
    );
  },
};

export const Default: Story = {
  render: (args) => {
    const breadcrumbsId = useId();

    return (
      <Breadcrumbs {...args} aria-labelledby={`${breadcrumbsId}-label`}>
        <BreadcrumbsLabel className='sr-only' id={`${breadcrumbsId}-label`}>
          現在位置
        </BreadcrumbsLabel>
        <Breadcrumb href='/'>ホーム</Breadcrumb>
        <Breadcrumb href='/2'>組織情報</Breadcrumb>
        <Breadcrumb href='/3'>長いページタイトルが入ります長いページタイトルが入ります</Breadcrumb>
        <Breadcrumb>長いページタイトルが入ります長いページタイトルが入ります</Breadcrumb>
      </Breadcrumbs>
    );
  },
};

export const LongLabelExample: Story = {
  render: (args) => {
    const breadcrumbsId = useId();

    return (
      <Breadcrumbs {...args} aria-labelledby={`${breadcrumbsId}-label`}>
        <BreadcrumbsLabel className='sr-only' id={`${breadcrumbsId}-label`}>
          現在位置
        </BreadcrumbsLabel>
        <Breadcrumb href='/'>
          ホーム ホーム ホーム ホーム ホーム ホーム ホーム ホーム ホーム ホーム ホーム
        </Breadcrumb>
        <Breadcrumb href='/2'>
          組織情報 組織情報 組織情報 組織情報 組織情報 組織情報 組織情報 組織情報 組織情報 組織情報
        </Breadcrumb>
        <Breadcrumb href='/3'>長いページタイトルが入ります長いページタイトルが入ります</Breadcrumb>
        <Breadcrumb>長いページタイトルが入ります長いページタイトルが入ります</Breadcrumb>
      </Breadcrumbs>
    );
  },
};

export const Separator: Story = {
  render: (args) => {
    const breadcrumbsId = useId();

    return (
      <Breadcrumbs {...args} aria-labelledby={`${breadcrumbsId}-label`}>
        <BreadcrumbsLabel className='sr-only' id={`${breadcrumbsId}-label`}>
          現在位置
        </BreadcrumbsLabel>
        <Breadcrumb href='/' separator='/'>
          ホーム
        </Breadcrumb>
        <Breadcrumb href='/2' separator='/'>
          組織情報
        </Breadcrumb>
        <Breadcrumb href='/3' separator='/'>
          長いページタイトルが入ります長いページタイトルが入ります
        </Breadcrumb>
        <Breadcrumb separator='/'>
          長いページタイトルが入ります長いページタイトルが入ります
        </Breadcrumb>
      </Breadcrumbs>
    );
  },
};

export const PropItems: Story = {
  args: {
    items: [
      {
        id: 'home',
        label: 'ホーム',
        href: '/',
      },
      {
        id: 'organization',
        label: '組織情報',
        href: '/2',
      },
      {
        id: 'detail',
        label: '長いページタイトルが入ります長いページタイトルが入ります',
        onPress: () => {
          console.log('長いページタイトルが入ります長いページタイトルが入ります');
        },
      },
      {
        id: 'current',
        label: '長いページタイトルが入ります長いページタイトルが入ります',
      },
    ],
    onAction: (key) => {
      console.log(key);
    },
  },
  render: (args) => (
    <Breadcrumbs {...args} aria-label='現在位置'>
      {(item: BreadcrumbItemData) => {
        const { id: _id, label, ...rest } = item;
        return <Breadcrumb {...rest}>{label}</Breadcrumb>;
      }}
    </Breadcrumbs>
  ),
};

export const WithHomeIcon: Story = {
  render: (args) => {
    const breadcrumbsId = useId();

    return (
      <Breadcrumbs {...args} aria-labelledby={`${breadcrumbsId}-label`}>
        <BreadcrumbsLabel className='sr-only' id={`${breadcrumbsId}-label`}>
          現在位置
        </BreadcrumbsLabel>
        <Breadcrumb href='/'>
          <svg
            aria-hidden={true}
            className='mr-1 inline-block size-4 align-[-0.15em]'
            height='16'
            viewBox='0 0 16 16'
            width='16'
          >
            <path d='M3 13L3 6L8 2L13 6V13H9V9H7V13H3Z' fill='currentColor' />
          </svg>
          ホーム
        </Breadcrumb>
        <Breadcrumb href='/2'>組織情報</Breadcrumb>
        <Breadcrumb href='/3'>長いページタイトルが入ります長いページタイトルが入ります</Breadcrumb>
        <Breadcrumb>長いページタイトルが入ります長いページタイトルが入ります</Breadcrumb>
      </Breadcrumbs>
    );
  },
};

export const WithVisibleLabel: Story = {
  render: (args) => {
    const breadcrumbsId = useId();

    return (
      <Breadcrumbs {...args} aria-labelledby={`${breadcrumbsId}-label`}>
        <BreadcrumbsLabel id={`${breadcrumbsId}-label`}>現在位置：</BreadcrumbsLabel>
        <Breadcrumb href='/'>ホーム</Breadcrumb>
        <Breadcrumb href='/2'>組織情報</Breadcrumb>
        <Breadcrumb href='/3'>長いページタイトルが入ります長いページタイトルが入ります</Breadcrumb>
        <Breadcrumb>長いページタイトルが入ります長いページタイトルが入ります</Breadcrumb>
      </Breadcrumbs>
    );
  },
};
