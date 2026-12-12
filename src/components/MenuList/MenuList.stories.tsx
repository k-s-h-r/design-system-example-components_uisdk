import type { Meta, StoryObj } from '@storybook/react';
import { MenuList, MenuListItem, MenuListLink } from '.';

const meta = {
  title: 'Component/MenuList',
  component: MenuList,
  tags: ['autodocs'],
} satisfies Meta<typeof MenuList>;

export default meta;
type Story = StoryObj<typeof meta>;

const chevron = (
  <svg aria-hidden='true' width='16' height='16' viewBox='0 0 16 16'>
    <path d='m6 3 5 5-5 5' fill='none' stroke='currentColor' strokeWidth='1.5' />
  </svg>
);

const links = [
  { href: 'https://design.digital.go.jp/dads/', label: 'ホーム', section: 'home' },
  {
    href: 'https://design.digital.go.jp/dads/components/',
    label: 'コンポーネント',
    section: 'components',
  },
  { href: 'https://design.digital.go.jp/dads/resources/', label: 'リソース', section: 'resources' },
] as const;

type PlaygroundArgs = {
  currentPage: 'none' | (typeof links)[number]['section'];
  showEndIcon: boolean;
};

export const Playground: StoryObj<PlaygroundArgs> = {
  args: { currentPage: 'home', showEndIcon: true },
  argTypes: {
    currentPage: { control: 'select', options: ['none', ...links.map(({ section }) => section)] },
    showEndIcon: { control: 'boolean' },
  },
  parameters: { controls: { include: ['currentPage', 'showEndIcon'] } },
  render: ({ currentPage, showEndIcon }) => (
    <MenuList className='w-full max-w-72'>
      {links.map(({ href, label, section }) => (
        <MenuListItem key={href}>
          <MenuListLink
            href={href}
            aria-current={currentPage === section ? 'page' : undefined}
            endIcon={showEndIcon ? chevron : undefined}
          >
            {label}
          </MenuListLink>
        </MenuListItem>
      ))}
    </MenuList>
  ),
};

export const Example: Story = {
  args: {
    className: 'w-full max-w-72',
    children: (
      <>
        <MenuListItem>
          <MenuListLink
            href='https://design.digital.go.jp/dads/'
            aria-current='page'
            endIcon={chevron}
          >
            ホーム
          </MenuListLink>
        </MenuListItem>
        <MenuListItem>
          <MenuListLink href='https://design.digital.go.jp/dads/components/' endIcon={chevron}>
            コンポーネント
          </MenuListLink>
        </MenuListItem>
        <MenuListItem>
          <MenuListLink href='https://design.digital.go.jp/dads/resources/' endIcon={chevron}>
            リソース
          </MenuListLink>
        </MenuListItem>
      </>
    ),
  },
};
