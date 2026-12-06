import type { Meta, StoryObj } from '@storybook/react-vite';
import { useId } from 'react';
import { Heading, HeadingTitle } from '../Heading';
import { TableOfContents } from './TableOfContents';

const meta = {
  id: 'Component/TableOfContents',
  title: 'Component/TableOfContents',
  component: TableOfContents,
  tags: ['autodocs'],
  args: { items: [] },
} satisfies Meta<typeof TableOfContents>;

export default meta;
type Story = StoryObj<typeof meta>;

const sections = [
  {
    id: 'registration',
    label: '利用登録',
    text: '図書館の窓口で利用カードを発行します。登録は無料です。',
    children: [
      {
        id: 'documents',
        label: '登録に必要なもの',
        text: '住所と氏名を確認できる書類をお持ちください。',
      },
    ],
  },
  {
    id: 'borrowing',
    label: '資料の貸出と返却',
    text: '本は1人10冊まで、2週間借りられます。',
    children: [
      { id: 'returns', label: '閉館中の返却', text: '本は正面玄関の返却ポストに入れてください。' },
    ],
  },
];

function LibraryGuide({ nested }: { nested: boolean }) {
  const prefix = useId();
  const items = sections.map(({ id, label, children }) => ({
    id: `${prefix}-${id}`,
    label,
    children: nested
      ? children.map(({ id, label }) => ({ id: `${prefix}-${id}`, label }))
      : undefined,
  }));

  return (
    <article className='grid max-w-2xl gap-8 text-std-16N-170'>
      <Heading size='28'>
        <HeadingTitle level='h1'>中央図書館の利用案内</HeadingTitle>
      </Heading>
      <TableOfContents items={items} />
      {sections.map(({ id, label, text, children }) => (
        <section key={id} className='grid gap-4'>
          <Heading size='24'>
            <HeadingTitle level='h2' id={`${prefix}-${id}`} tabIndex={-1}>
              {label}
            </HeadingTitle>
          </Heading>
          <p>{text}</p>
          {children.map((child) => (
            <div key={child.id} className='grid gap-2'>
              <Heading size='18'>
                <HeadingTitle level='h3' id={`${prefix}-${child.id}`} tabIndex={-1}>
                  {child.label}
                </HeadingTitle>
              </Heading>
              <p>{child.text}</p>
            </div>
          ))}
        </section>
      ))}
    </article>
  );
}

export const Default: Story = {
  name: '1階層の目次',
  render: () => <LibraryGuide nested={false} />,
};
export const Nested: Story = { name: '2階層の目次', render: () => <LibraryGuide nested /> };
