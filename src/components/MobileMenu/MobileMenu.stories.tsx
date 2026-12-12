import type { Meta, StoryObj } from '@storybook/react';
import { type MouseEvent, useState } from 'react';
import { MobileMenu, type MobileMenuLink, type MobileMenuProps } from '.';
import { Drawer, DrawerPanel, DrawerTrigger } from '../Drawer';
import { HamburgerMenuButton } from '../HamburgerMenuButton';

function MenuExample({ items, ...args }: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const [page, setPage] = useState<Pick<MobileMenuLink, 'href' | 'label'>>({
    href: '#home',
    label: 'ホーム',
  });

  function link(item: MobileMenuLink): MobileMenuLink {
    return {
      ...item,
      'aria-current': page.href === item.href ? 'page' : undefined,
      onClick: (event: MouseEvent<HTMLAnchorElement>) => {
        if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
        event.preventDefault();
        setPage(item);
        setOpen(false);
      },
    };
  }

  return (
    <Drawer open={open} onOpenChange={setOpen}>
      <header className='flex items-center justify-between gap-4 border-b border-solid-gray-420 p-4'>
        <span className='text-std-20B-150'>サービス案内</span>
        <DrawerTrigger
          render={
            <HamburgerMenuButton
              className='shrink-0'
              orientation='horizontal'
              label={{ open: 'メニュー', close: '閉じる' }}
            />
          }
        />
      </header>
      <DrawerPanel title='メニュー'>
        <MobileMenu
          {...args}
          items={items.map((item) => {
            if (item.kind === 'link') return link(item);
            const [first, ...rest] = item.links;
            return { ...item, links: [link(first), ...rest.map(link)] };
          })}
        />
      </DrawerPanel>
      <main className='p-4'>
        <h1 className='text-std-24B-150'>{page.label}</h1>
      </main>
    </Drawer>
  );
}

const meta = {
  title: 'Component/MobileMenu',
  component: MobileMenu,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  args: {
    'aria-label': 'サービス案内',
    items: [
      { kind: 'link', href: '#home', label: 'ホーム' },
      {
        kind: 'group',
        id: 'procedures',
        label: '手続き',
        links: [
          { kind: 'link', href: '#applications', label: '申請する' },
          { kind: 'link', href: '#status', label: '申請状況を確認する' },
          { kind: 'link', href: '#documents', label: '必要書類を確認する' },
        ],
      },
      { kind: 'link', href: '#help', label: 'お問い合わせ' },
    ],
  },
  render: (args) => <MenuExample {...args} />,
} satisfies Meta<typeof MobileMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

type PlaygroundArgs = {
  variant: NonNullable<MobileMenuProps['variant']>;
  backLabel: string;
  groupLabel: string;
};

export const Playground: StoryObj<PlaygroundArgs> = {
  args: { variant: 'accordion', backLabel: '戻る', groupLabel: '手続き' },
  argTypes: {
    variant: { control: 'radio', options: ['accordion', 'slide'] },
    backLabel: { control: 'text', if: { arg: 'variant', eq: 'slide' } },
    groupLabel: { control: 'text' },
  },
  parameters: { controls: { include: ['variant', 'backLabel', 'groupLabel'] } },
  render: ({ variant, backLabel, groupLabel }) => (
    <MenuExample
      aria-label={meta.args['aria-label']}
      items={meta.args.items.map((item) =>
        item.kind === 'group' ? { ...item, label: groupLabel } : item,
      )}
      variant={variant}
      backLabel={backLabel}
    />
  ),
};

export const Accordion: Story = { args: { variant: 'accordion' } };
export const Slide: Story = { args: { variant: 'slide' } };
