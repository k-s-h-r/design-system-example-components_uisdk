import type { Meta, StoryObj } from '@storybook/react';
import {
  AlertDialog as SdkAlertDialog,
  AlertDialogBackdrop,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@ui-sdk/react/alert-dialog';
import type { ComponentProps } from 'react';
import { Button } from '@/components/Button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogTitle,
  DialogTrigger,
} from '@/components/Dialog';

const meta = {
  title: 'Component/DADS v1/Dialog',
  component: Dialog,
  tags: ['autodocs'],
} satisfies Meta<typeof Dialog>;

export default meta;

type PlaygroundArgs = {
  placement: 'center' | NonNullable<ComponentProps<typeof DialogContent>['side']>;
  closeButton: boolean;
  closeOnOutsidePress: boolean;
  title: string;
};

export const Playground: StoryObj<PlaygroundArgs> = {
  args: {
    placement: 'center',
    closeButton: true,
    closeOnOutsidePress: true,
    title: 'ダイアログタイトル',
  },
  argTypes: {
    placement: { control: 'select', options: ['center', 'top', 'bottom', 'left', 'right'] },
    closeButton: { control: 'boolean' },
    closeOnOutsidePress: { control: 'boolean' },
    title: { control: 'text' },
  },
  parameters: {
    controls: { include: ['placement', 'closeButton', 'closeOnOutsidePress', 'title'] },
  },
  render: ({ placement, closeButton, closeOnOutsidePress, title }) => (
    <Dialog closeOnOutsidePress={closeOnOutsidePress}>
      <DialogTrigger render={<Button size='lg' />}>ダイアログを開く</DialogTrigger>
      <DialogOverlay>
        <DialogContent
          closeButton={closeButton}
          side={placement === 'center' ? undefined : placement}
        >
          <DialogHeader>
            <DialogTitle>{title}</DialogTitle>
            <p className='text-std-16N-170'>選択した設定でダイアログを表示します。</p>
          </DialogHeader>
          <DialogFooter>
            <DialogClose render={<Button size='lg' />}>確認しました</DialogClose>
          </DialogFooter>
        </DialogContent>
      </DialogOverlay>
    </Dialog>
  ),
};

export const Example = (_args) => (
  <Dialog>
    <DialogTrigger render={<Button size='lg' variant='primary' />}>ダイアログ表示</DialogTrigger>
    <DialogOverlay>
      <DialogContent className='max-w-[35rem]'>
        {({ close }) => (
          <>
            <DialogHeader>
              <DialogTitle>ダイアログタイトル</DialogTitle>
              <p className='text-std-16N-7'>
                ダイアログの補助テキストが入ります。ダイアログの補助テキストが入ります。
              </p>
            </DialogHeader>
            <DialogFooter className='w-full !max-w-xs !flex-col m-auto'>
              <Button onPress={close} size='lg' variant='primary'>
                中断する
              </Button>
              <Button onPress={close} size='lg' variant='tertiary'>
                キャンセル
              </Button>
            </DialogFooter>
          </>
        )}
      </DialogContent>
    </DialogOverlay>
  </Dialog>
);

export const DialogWithHorizontalActions = (_args) => (
  <Dialog>
    <DialogTrigger render={<Button size='lg' variant='primary' />}>ダイアログ表示</DialogTrigger>
    <DialogOverlay>
      <DialogContent className='max-w-[35rem]'>
        {({ close }) => (
          <>
            <DialogHeader>
              <DialogTitle>ダイアログタイトル</DialogTitle>
              <p className='text-std-16N-7'>
                ダイアログの補助テキストが入ります。ダイアログの補助テキストが入ります。ダイアログの補助テキストが入ります。ダイアログの補助テキストが入ります。ダイアログの補助テキストが入ります。ダイアログの補助テキストが入ります。
              </p>
            </DialogHeader>
            <DialogFooter>
              <Button onPress={() => {}} size='lg' variant='primary'>
                確定する
              </Button>
              <Button onPress={() => {}} size='lg' variant='secondary'>
                前の画面に戻る
              </Button>
              <Button className='sm:mr-auto' onPress={close} size='lg' variant='tertiary'>
                キャンセル
              </Button>
            </DialogFooter>
          </>
        )}
      </DialogContent>
    </DialogOverlay>
  </Dialog>
);

export const AlertDialog = () => (
  <SdkAlertDialog>
    <AlertDialogTrigger render={<Button size='lg' variant='primary' />}>
      入力内容を破棄する
    </AlertDialogTrigger>
    <AlertDialogBackdrop className='fixed inset-0 bg-black/45 motion-safe:transition-opacity data-starting-style:opacity-0 data-ending-style:opacity-0' />
    <AlertDialogContent className='fixed top-1/2 left-1/2 grid max-h-dvh w-full max-w-[35rem] -translate-1/2 gap-4 overflow-y-auto rounded-xl border border-solid-gray-200 bg-white p-6 shadow-lg desktop:p-10 motion-safe:transition-[opacity,scale] data-starting-style:scale-95 data-starting-style:opacity-0 data-ending-style:scale-95 data-ending-style:opacity-0'>
      <DialogHeader>
        <AlertDialogTitle className='text-std-24B-150 desktop:text-std-28B-150'>
          入力内容を破棄しますか？
        </AlertDialogTitle>
        <AlertDialogDescription>保存していない入力内容が失われます。</AlertDialogDescription>
      </DialogHeader>
      <DialogFooter>
        <AlertDialogClose render={<Button size='lg' variant='tertiary' />}>
          キャンセル
        </AlertDialogClose>
        <AlertDialogClose render={<Button size='lg' variant='primary' />} value='confirm'>
          破棄する
        </AlertDialogClose>
      </DialogFooter>
    </AlertDialogContent>
  </SdkAlertDialog>
);
