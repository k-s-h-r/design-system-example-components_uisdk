import type { Meta, StoryObj } from '@storybook/react';
import { type FormEvent, useEffect, useId, useRef, useState } from 'react';
import { Button } from '@/components/Button';
import { DescriptionDetails, DescriptionList, DescriptionTerm } from '@/components/DescriptionList';
import { TextField } from '@/components/FormControl';
import { Input } from '@/components/InputText';
import { NoticeBlock, NoticeBlockTitle } from '@/components/NoticeBlock';
import { ProgressIndicator } from '@/components/ProgressIndicator';
import { StepNavigation } from '@/components/StepNavigation';
import { Tabs, TabsList, TabsPanel, TabsTab } from '@/components/Tabs';
import { Textarea } from '@/components/TextArea';

interface InquiryDetails {
  name: string;
  email: string;
  message: string;
}

type InquiryState =
  | { phase: 'input' | 'review'; details: InquiryDetails }
  | { phase: 'sending' | 'done' };

const steps = [
  { id: 'input', label: '入力' },
  { id: 'review', label: '確認' },
  { id: 'done', label: '完了' },
] as const;

const phaseTitles = {
  input: 'お問い合わせ内容を入力',
  review: '入力内容を確認',
  sending: 'お問い合わせを送信中',
  done: '送信完了',
};

function InquiryWorkflow() {
  const [state, setState] = useState<InquiryState>({
    phase: 'input',
    details: { name: '', email: '', message: '' },
  });
  const { phase } = state;
  const titleId = useId();
  const phaseHeading = useRef<HTMLHeadingElement>(null);
  const previousPhase = useRef(phase);

  useEffect(() => {
    if (previousPhase.current !== phase) {
      phaseHeading.current?.focus();
      previousPhase.current = phase;
    }
  }, [phase]);

  useEffect(() => {
    if (phase !== 'sending') return;
    const timeout = window.setTimeout(() => setState({ phase: 'done' }), 1200);
    return () => window.clearTimeout(timeout);
  }, [phase]);

  function review(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setState({
      phase: 'review',
      details: {
        name: String(data.get('name') ?? ''),
        email: String(data.get('email') ?? ''),
        message: String(data.get('message') ?? ''),
      },
    });
  }

  return (
    <section aria-labelledby={titleId} className='mx-auto grid max-w-2xl gap-6 text-solid-gray-900'>
      <h1 id={titleId} className='text-std-28B-150'>
        お問い合わせ
      </h1>
      <StepNavigation steps={steps} currentStep={phase === 'sending' ? 'review' : phase} />
      <h2 ref={phaseHeading} tabIndex={-1} className='text-std-20B-150'>
        {phaseTitles[phase]}
      </h2>
      {state.phase === 'input' && (
        <>
          <NoticeBlock>
            <NoticeBlockTitle headingLevel='h3'>記入の前に</NoticeBlockTitle>
            <p>返信を受け取れるメールアドレスと、お困りの状況を具体的に入力してください。</p>
          </NoticeBlock>
          <form className='grid gap-6' onSubmit={review}>
            <TextField
              className='grid gap-2'
              defaultValue={state.details.name}
              errorMessage='氏名を入力してください。'
              isRequired
              label='氏名'
              name='name'
            >
              <Input autoComplete='name' />
            </TextField>
            <TextField
              className='grid gap-2'
              defaultValue={state.details.email}
              errorMessage='メールアドレスを確認してください。'
              isRequired
              label='メールアドレス'
              name='email'
            >
              <Input autoComplete='email' type='email' />
            </TextField>
            <TextField
              className='grid gap-2'
              defaultValue={state.details.message}
              errorMessage='お問い合わせ内容を入力してください。'
              isRequired
              label='お問い合わせ内容'
              name='message'
            >
              <Textarea rows={4} />
            </TextField>
            <div>
              <Button type='submit'>確認へ進む</Button>
            </div>
          </form>
        </>
      )}
      {state.phase === 'review' && (
        <>
          <Tabs defaultValue='inquiry'>
            <TabsList aria-label='確認する項目'>
              <TabsTab value='inquiry'>お問い合わせ内容</TabsTab>
              <TabsTab value='contact'>返信先</TabsTab>
            </TabsList>
            <TabsPanel value='inquiry' className='pt-4'>
              <DescriptionList>
                <DescriptionTerm>お問い合わせ内容</DescriptionTerm>
                <DescriptionDetails className='whitespace-pre-wrap [overflow-wrap:anywhere]'>
                  {state.details.message}
                </DescriptionDetails>
              </DescriptionList>
            </TabsPanel>
            <TabsPanel value='contact' className='pt-4'>
              <DescriptionList>
                <DescriptionTerm>氏名</DescriptionTerm>
                <DescriptionDetails className='[overflow-wrap:anywhere]'>
                  {state.details.name}
                </DescriptionDetails>
                <DescriptionTerm>メールアドレス</DescriptionTerm>
                <DescriptionDetails className='[overflow-wrap:anywhere]'>
                  {state.details.email}
                </DescriptionDetails>
              </DescriptionList>
            </TabsPanel>
          </Tabs>
          <div className='flex flex-wrap gap-3'>
            <Button
              onPress={() => setState({ phase: 'input', details: state.details })}
              variant='secondary'
            >
              入力に戻る
            </Button>
            <Button onPress={() => setState({ phase: 'sending' })}>送信する</Button>
          </div>
        </>
      )}
      {phase === 'sending' && <ProgressIndicator label='送信中' />}
      {phase === 'done' && <p>お問い合わせを受け付けました。</p>}
    </section>
  );
}

const meta = {
  title: 'Component/FormControl/InquiryWorkflow',
  parameters: { layout: 'padded' },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Example: Story = {
  name: 'お問い合わせの入力から送信まで',
  render: () => <InquiryWorkflow />,
  parameters: {
    docs: { description: { story: '送信は Storybook 内のデモです。' } },
  },
};
