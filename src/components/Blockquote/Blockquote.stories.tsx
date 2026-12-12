import type { Meta, StoryObj } from '@storybook/react-vite';
import { Blockquote } from '@/components/Blockquote';
import { Ul } from '@/components/List';

const meta = {
  title: 'Component/Blockquote',
  component: Blockquote,
  tags: ['autodocs'],
} satisfies Meta<typeof Blockquote>;

export default meta;

type Story = StoryObj<typeof meta>;

export const SingleParagraph: Story = {
  args: {
    children: <p>図書館の資料は、1人につき10冊まで、2週間借りられます。</p>,
  },
};

export const MultipleParagraphs: Story = {
  args: {
    children: (
      <>
        <p>図書館の資料は、貸出期間内に図書館のカウンターへ返却してください。</p>
        <p className='mt-[1rem]'>閉館中は、正面入口の横にある返却ポストをご利用ください。</p>
      </>
    ),
  },
};

export const WithList: Story = {
  args: {
    cite: 'https://example.com/library/registration',
    children: (
      <>
        <p>利用カードを作るときは、次の書類をカウンターにお持ちください。</p>
        <Ul className='mt-[1rem]'>
          <li>利用申込書</li>
          <li>氏名と現住所を確認できる書類</li>
        </Ul>
      </>
    ),
  },
};
