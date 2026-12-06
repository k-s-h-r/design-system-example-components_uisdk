import type { Meta, StoryObj } from '@storybook/react';
import { type FormEvent, useState } from 'react';
import { Button } from '@/components/Button';
import { Checkbox, CheckboxGroup } from '@/components/Checkbox';
import { DatePicker } from '@/components/DatePicker';
import {
  FileUploadArea,
  FileUploadButtonGroup,
  FileUploadDescription,
  FileUploadDropHint,
  FileUploadErrorMessages,
  FileUploadExpandDropAreaToggle,
  FileUploadItems,
  FileUploadLabel,
  FileUploadOverlay,
  FileUploadRoot,
  FileUploadTriggerButton,
} from '@/components/FileUpload';
import { TextField } from '@/components/FormControl';
import { Input } from '@/components/InputText';
import { Radio, RadioGroup } from '@/components/Radio';
import { Select, SelectField, SelectItem } from '@/components/Select';
import { Textarea } from '@/components/TextArea';

const meta = {
  title: 'Component/FormControl/FormSample',
  parameters: { layout: 'padded' },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

function InquiryForm() {
  const [submitted, setSubmitted] = useState<Array<[string, string]>>([]);
  const [showResult, setShowResult] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setSubmitted(
      Array.from(new Set(data.keys()), (name): [string, string] => [
        name,
        data
          .getAll(name)
          .map((value) => (typeof value === 'string' ? value : value.name))
          .filter(Boolean)
          .join('、'),
      ]).filter(([, value]) => value),
    );
    setShowResult(true);
  }

  return (
    <section
      aria-labelledby='inquiry-heading'
      className='mx-auto max-w-2xl px-2 py-4 sm:px-6 sm:py-8'
    >
      <h1 id='inquiry-heading' className='mb-6 text-std-28B-150 text-solid-gray-900'>
        お問い合わせフォーム
      </h1>
      <form className='grid gap-7' onSubmit={submit} onReset={() => setShowResult(false)}>
        <TextField
          className='flex flex-col gap-2'
          description='例：デジタル 太郎'
          errorMessage='氏名を入力してください。'
          isRequired
          label='氏名'
          name='name'
        >
          <Input autoComplete='name' size='md' />
        </TextField>
        <TextField
          className='flex flex-col gap-2'
          description='返信先のメールアドレスを入力してください。'
          errorMessage='メールアドレスを確認してください。'
          isRequired
          label='メールアドレス'
          name='email'
        >
          <Input autoComplete='email' type='email' size='md' />
        </TextField>
        <SelectField
          description='お住まいの都道府県を選んでください。'
          errorMessage='都道府県を選んでください。'
          isRequired
          label='都道府県'
        >
          <Select name='prefecture' defaultValue='' blockSize='md'>
            <SelectItem value=''>選択してください</SelectItem>
            <SelectItem value='北海道'>北海道</SelectItem>
            <SelectItem value='東京都'>東京都</SelectItem>
            <SelectItem value='愛知県'>愛知県</SelectItem>
            <SelectItem value='大阪府'>大阪府</SelectItem>
            <SelectItem value='福岡県'>福岡県</SelectItem>
          </Select>
        </SelectField>

        <RadioGroup
          description='希望する返信方法を1つ選んでください。'
          errorMessage='返信方法を選んでください。'
          isRequired
          label='返信方法'
          name='reply'
        >
          <Radio value='メール'>メール</Radio>
          <Radio value='返信不要'>返信不要</Radio>
        </RadioGroup>
        <CheckboxGroup
          description='当てはまる項目をすべて選んでください。'
          label='関心のある分野'
          name='topics'
          requirement='optional'
        >
          <Checkbox value='デザインシステム'>デザインシステム</Checkbox>
          <Checkbox value='アクセシビリティ'>アクセシビリティ</Checkbox>
        </CheckboxGroup>

        <DatePicker
          label='希望日'
          description='例：2027年4月1日'
          errorMessage='希望日を確認してください。'
          layout='separated'
          requirement='optional'
          name='date'
          size='md'
          withCalendar
        />
        <TextField
          className='flex flex-col gap-2'
          description='お問い合わせの内容を入力してください。'
          label='お問い合わせ内容'
          name='message'
          requirement='optional'
        >
          <Textarea className='w-full' rows={4} />
        </TextField>

        <FileUploadRoot
          droppable
          dropAreaExpandable
          accept='.pdf,.png'
          inputName='attachment'
          maxFileSize='5MB'
        >
          <FileUploadLabel bold size='md'>
            添付ファイル
          </FileUploadLabel>
          <FileUploadArea>
            <FileUploadButtonGroup>
              <FileUploadTriggerButton size='md'>ファイルを選択</FileUploadTriggerButton>
              <FileUploadDropHint>または、このエリア内にドラッグ＆ドロップ</FileUploadDropHint>
            </FileUploadButtonGroup>
            <FileUploadDescription className='mt-2'>
              PDF または PNG、5 MB まで
            </FileUploadDescription>
            <FileUploadExpandDropAreaToggle>
              ドラッグ＆ドロップの範囲をこのブラウザウィンドウ全体に広げる
            </FileUploadExpandDropAreaToggle>
          </FileUploadArea>
          <FileUploadErrorMessages />
          <FileUploadItems />
          <FileUploadOverlay />
        </FileUploadRoot>

        <div className='flex flex-wrap gap-3'>
          <Button type='submit'>入力内容を確認</Button>
          <Button type='reset' variant='tertiary'>
            リセット
          </Button>
        </div>
      </form>
      <div role='status'>
        {showResult && (
          <div className='mt-6 rounded-8 border border-solid-gray-420 p-4'>
            <h2 className='text-std-18B-160'>フォームで受け取った値</h2>
            <ul className='list-disc ps-6'>
              {submitted.map(([name, value]) => (
                <li key={name}>{value}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}

export const Example: Story = {
  name: 'お問い合わせフォーム',
  render: () => <InquiryForm />,
};
