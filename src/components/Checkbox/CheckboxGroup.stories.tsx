import type { Meta, StoryObj } from '@storybook/react';
import { Button } from '@/components/Button';
import { Checkbox, CheckboxGroup } from '@/components/Checkbox';
import { Description, FieldError, Label, Requirements } from '@/components/FormControl';
import type { CheckboxGroupProps } from './CheckboxGroup';

const meta = {
  title: 'Component/CheckboxGroup',
  component: CheckboxGroup,
  tags: ['autodocs'],
  args: {
    label: 'ラベル',
    description: 'サポートテキスト',
    orientation: 'vertical',
  },
  parameters: {
    docs: {
      description: {
        component:
          '`label` / `description` / `errorMessage` / `requirement` の convenience props と、`<Label />` / `<Description />` / `<FieldError />` を children に置く composition の両方をサポートします。',
      },
    },
  },
  argTypes: {
    orientation: {
      options: ['vertical', 'horizontal'],
      control: { type: 'radio' },
    },
  },
} satisfies Meta<typeof CheckboxGroup>;

export default meta;

type PlaygroundArgs = Pick<
  CheckboxGroupProps,
  'orientation' | 'isRequired' | 'isDisabled' | 'isInvalid' | 'isReadOnly'
> & { label: string; description: string };

export const Playground: StoryObj<PlaygroundArgs> = {
  args: {
    label: '通知の種類',
    description: '受け取りたい通知を選択してください。',
    orientation: 'vertical',
    isRequired: false,
    isDisabled: false,
    isInvalid: false,
    isReadOnly: false,
  },
  argTypes: {
    label: { control: 'text' },
    description: { control: 'text' },
    orientation: { control: 'inline-radio', options: ['vertical', 'horizontal'] },
    isRequired: { control: 'boolean' },
    isDisabled: { control: 'boolean' },
    isInvalid: { control: 'boolean' },
    isReadOnly: { control: 'boolean' },
  },
  parameters: {
    controls: {
      include: [
        'label',
        'description',
        'orientation',
        'isRequired',
        'isDisabled',
        'isInvalid',
        'isReadOnly',
      ],
    },
  },
  render: (args) => (
    <CheckboxGroup {...args} errorMessage='1つ以上選択してください。'>
      <Checkbox value='applications'>申請の進捗</Checkbox>
      <Checkbox value='announcements'>システムからのお知らせ</Checkbox>
    </CheckboxGroup>
  ),
};

export const Example = (args) => (
  <CheckboxGroup {...args}>
    <Checkbox name='x' value='1'>
      選択肢1
    </Checkbox>
    <Checkbox name='x' value='2'>
      選択肢2
    </Checkbox>
    <Checkbox name='x' value='3'>
      選択肢3
    </Checkbox>
    <Checkbox name='x' value='4'>
      選択肢4
    </Checkbox>
  </CheckboxGroup>
);

export const Disabeld = (args) => <Example {...args} />;

Disabeld.args = {
  isDisabled: true,
};

export const AriaDisabled = (args) => (
  <CheckboxGroup {...args}>
    <Checkbox name='x' value='1' aria-disabled>
      選択肢1
    </Checkbox>
    <Checkbox name='x' value='2' aria-disabled>
      選択肢2
    </Checkbox>
    <Checkbox name='x' value='3'>
      選択肢3
    </Checkbox>
    <Checkbox name='x' value='4'>
      選択肢4
    </Checkbox>
  </CheckboxGroup>
);

export const Horizontal = (args) => <Example {...args} />;

Horizontal.args = {
  orientation: 'horizontal',
};

export const Composition = (args) => (
  <CheckboxGroup {...args} description={undefined} errorMessage={undefined} label={undefined}>
    <Label>
      ラベル<Requirements variant='required'>※必須</Requirements>
    </Label>
    <Description>サポートテキスト</Description>
    <Checkbox name='x' value='1'>
      選択肢1
    </Checkbox>
    <Checkbox name='x' value='2'>
      選択肢2
    </Checkbox>
    <Checkbox name='x' value='3'>
      選択肢3
    </Checkbox>
    <Checkbox name='x' value='4'>
      選択肢4
    </Checkbox>
    <FieldError>1つ以上選択してください。</FieldError>
  </CheckboxGroup>
);

Composition.args = {
  isRequired: true,
};

export const Validation = (args) => (
  <form className='flex flex-col gap-2 items-start'>
    <Example {...args} />
    <Button type='submit' variant='secondary'>
      Submit
    </Button>
  </form>
);

Validation.args = {
  isRequired: true,
  errorMessage: '1つ以上選択してください。',
};
