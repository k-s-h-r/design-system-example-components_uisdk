import type { Meta, StoryObj } from '@storybook/react-vite';
import { DescriptionDetails, DescriptionList, DescriptionTerm } from '@/components/DescriptionList';

const meta = {
  title: 'Component/DescriptionList',
  component: DescriptionList,
  tags: ['autodocs'],
} satisfies Meta<typeof DescriptionList>;

export default meta;

type Story = StoryObj<typeof meta>;

export const OfficeHours: Story = {
  args: {
    children: (
      <>
        <DescriptionTerm>受付時間</DescriptionTerm>
        <DescriptionDetails>平日 午前8時30分から午後5時まで</DescriptionDetails>
        <DescriptionTerm>休業日</DescriptionTerm>
        <DescriptionDetails>土曜日、日曜日、祝日、年末年始</DescriptionDetails>
        <DescriptionTerm>受付窓口</DescriptionTerm>
        <DescriptionDetails>市役所1階 市民課</DescriptionDetails>
      </>
    ),
  },
};
