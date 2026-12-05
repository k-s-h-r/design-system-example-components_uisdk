import type { Meta } from '@storybook/react';
import { FieldError, TextField } from '@/components/FormControl';

const meta = {
  title: 'Component/FormControl/FieldError',
  component: FieldError,
  tags: ['autodocs'],
} satisfies Meta<typeof FieldError>;

export default meta;

export const Example = (_args) => (
  <div className='flex f_argscol gap-8'>
    <TextField isInvalid>
      <FieldError>＊エラーテキスト</FieldError>
    </TextField>
  </div>
);
