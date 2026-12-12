import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, waitFor, within } from 'storybook/test';
import { Button } from '../Button';
import {
  ModalDialog,
  ModalDialogAction,
  ModalDialogActions,
  ModalDialogBody,
  ModalDialogClose,
  ModalDialogContent,
  ModalDialogDescription,
  ModalDialogHeader,
  ModalDialogHeading,
  ModalDialogScrollArea,
  ModalDialogTrigger,
} from './ModalDialog';

const meta = {
  title: 'Component/ModalDialog',
  component: ModalDialog,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          '[モーダルダイアログのガイドライン](https://design.digital.go.jp/dads/components/modal-dialog/)。閉じるボタンはアクションがない場合に使います。短い説明には `ModalDialogDescription` を使います。',
      },
    },
  },
} satisfies Meta<typeof ModalDialog>;

export default meta;
type Story = StoryObj<typeof meta>;

type PlaygroundArgs = {
  width: 'fit-content' | '32rem' | '36rem';
  scroll: 'outer' | 'inner';
  heading: string;
  showActions: boolean;
};

export const Playground: StoryObj<PlaygroundArgs> = {
  args: { width: '32rem', scroll: 'outer', heading: '提出書類について', showActions: true },
  argTypes: {
    width: { control: 'select', options: ['fit-content', '32rem', '36rem'] },
    scroll: { control: 'radio', options: ['outer', 'inner'] },
    heading: { control: 'text' },
    showActions: { control: 'boolean' },
  },
  parameters: { controls: { include: ['width', 'scroll', 'heading', 'showActions'] } },
  render: ({ width, scroll, heading, showActions }) => (
    <ModalDialog>
      <ModalDialogTrigger render={<Button size='lg' />}>提出書類の詳細を表示</ModalDialogTrigger>
      <ModalDialogContent scroll={scroll} width={width}>
        <ModalDialogHeader>
          <ModalDialogHeading>{heading}</ModalDialogHeading>
          {!showActions && <ModalDialogClose />}
        </ModalDialogHeader>
        {scroll === 'inner' ? (
          <ModalDialogScrollArea aria-label='提出書類の詳細'>
            <LongBody />
          </ModalDialogScrollArea>
        ) : (
          <LongBody />
        )}
        {showActions && (
          <ModalDialogActions>
            <ModalDialogAction render={<Button size='lg' />}>確認しました</ModalDialogAction>
          </ModalDialogActions>
        )}
      </ModalDialogContent>
    </ModalDialog>
  ),
};

export const Confirmation: Story = {
  name: '操作の確認',
  render: () => (
    <ModalDialog>
      <ModalDialogTrigger render={<Button size='lg' />}>下書きの破棄を確認</ModalDialogTrigger>
      <ModalDialogContent>
        <ModalDialogHeader>
          <ModalDialogHeading>下書きを破棄しますか？</ModalDialogHeading>
        </ModalDialogHeader>
        <ModalDialogBody>
          <ModalDialogDescription>下書きに入力した内容が消去されます。</ModalDialogDescription>
        </ModalDialogBody>
        <ModalDialogActions className='md:flex-row-reverse md:justify-between'>
          <ModalDialogAction render={<Button size='lg' />} value='discard'>
            破棄する
          </ModalDialogAction>
          <ModalDialogAction render={<Button size='lg' variant='tertiary' />} value='cancel'>
            キャンセル
          </ModalDialogAction>
        </ModalDialogActions>
      </ModalDialogContent>
    </ModalDialog>
  ),
  play: async ({ canvas, canvasElement, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: '下書きの破棄を確認' });
    const documentCanvas = within(canvasElement.ownerDocument.body);
    await userEvent.click(trigger);
    const dialog = await documentCanvas.findByRole('dialog', { name: '下書きを破棄しますか？' });
    await expect(dialog).toHaveAccessibleDescription('下書きに入力した内容が消去されます。');
    await expect(within(dialog).getByRole('heading')).toHaveFocus();
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(documentCanvas.queryByRole('dialog')).not.toBeInTheDocument());
    await expect(trigger).toHaveFocus();
  },
};

export const Information: Story = {
  name: '閉じるボタン付き',
  render: () => (
    <ModalDialog>
      <ModalDialogTrigger render={<Button size='lg' />}>窓口の受付時間を確認</ModalDialogTrigger>
      <ModalDialogContent>
        <ModalDialogHeader>
          <ModalDialogHeading>窓口の受付時間</ModalDialogHeading>
          <ModalDialogClose />
        </ModalDialogHeader>
        <ModalDialogBody>平日9時から17時まで受け付けています。</ModalDialogBody>
      </ModalDialogContent>
    </ModalDialog>
  ),
};

export const Warning: Story = {
  name: 'アイコン付き',
  render: () => (
    <ModalDialog>
      <ModalDialogTrigger render={<Button size='lg' />}>手続きの状況を確認</ModalDialogTrigger>
      <ModalDialogContent width='36rem'>
        <ModalDialogHeader>
          <ModalDialogHeading className='flex items-start gap-2'>
            <svg aria-hidden='true' className='mt-1 size-8 shrink-0' viewBox='0 0 32 32'>
              <path d='M16 2 31 28H1Z' className='fill-yellow-300 stroke-black stroke-2' />
              <path d='M16 11v8m0 2v2' className='stroke-black stroke-2' />
            </svg>
            期限までに確認が必要です
          </ModalDialogHeading>
        </ModalDialogHeader>
        <ModalDialogBody>
          <ModalDialogDescription>
            マイページのお知らせをご確認のうえ、必要な書類を提出してください。
          </ModalDialogDescription>
        </ModalDialogBody>
        <ModalDialogActions>
          <ModalDialogAction render={<Button size='lg' />}>OK</ModalDialogAction>
        </ModalDialogActions>
      </ModalDialogContent>
    </ModalDialog>
  ),
};

const sections = [
  ['本人確認書類', '運転免許証やマイナンバーカードなど、有効期限内の書類をご用意ください。'],
  ['添付ファイル', '添付できるファイルの種類と上限は、提出画面に表示されます。'],
  ['提出期限', '申請ごとに異なります。マイページに表示されている日付をご確認ください。'],
  ['代理で提出する場合', '申請者との関係に応じて、委任状などの書類が必要になる場合があります。'],
  ['提出後の確認', '書類の受領状況はマイページで確認できます。内容に不備があればお知らせします。'],
  ['お問い合わせ', 'お問い合わせの際は、マイページの受付番号をお伝えください。'],
];

const scrollExample = (scroll: 'outer' | 'inner') => (
  <ModalDialog>
    <ModalDialogTrigger render={<Button size='lg' />}>提出書類の詳細を表示</ModalDialogTrigger>
    <ModalDialogContent scroll={scroll} width='32rem'>
      <ModalDialogHeader>
        <ModalDialogHeading>提出書類について</ModalDialogHeading>
        <ModalDialogClose />
      </ModalDialogHeader>
      {scroll === 'inner' ? (
        <ModalDialogScrollArea aria-label='提出書類の詳細'>
          <LongBody />
        </ModalDialogScrollArea>
      ) : (
        <LongBody />
      )}
      <ModalDialogActions>
        <ModalDialogAction render={<Button size='lg' />}>確認しました</ModalDialogAction>
      </ModalDialogActions>
    </ModalDialogContent>
  </ModalDialog>
);

function LongBody() {
  return (
    <ModalDialogBody className='space-y-6'>
      {sections.map(([heading, description]) => (
        <section key={heading} className='space-y-2'>
          <h3 className='text-std-18B-160'>{heading}</h3>
          <p>{description}</p>
        </section>
      ))}
    </ModalDialogBody>
  );
}

export const OuterScroll: Story = {
  name: '外側スクロール',
  render: () => scrollExample('outer'),
};

export const InnerScroll: Story = {
  name: '内側スクロール・ヘッダー固定',
  render: () => scrollExample('inner'),
};
