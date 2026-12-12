import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { ChipLabel } from '../ChipLabel';
import { Heading, HeadingTitle } from '../Heading';
import { Link } from '../Link';
import { Radio, RadioGroup } from '../Radio';
import { ResourceList, ResourceListItem, type ResourceListProps } from './ResourceList';

const meta = {
  id: 'Component/ResourceList',
  title: 'Component/ResourceList',
  component: ResourceList,
  tags: ['autodocs'],
} satisfies Meta<typeof ResourceList>;

export default meta;
type Story = StoryObj<typeof meta>;

const files = [
  {
    name: '中央図書館の開館時間',
    download: 'library-hours.csv',
    csv: '曜日,開館時間\n火曜〜日曜,9:00〜19:00\n月曜,休館\n',
    updated: '2026年4月1日',
  },
  {
    name: '中央図書館の所蔵資料数',
    download: 'library-collection.csv',
    csv: '資料種別,所蔵数\n一般書,12500\n児童書,4200\n',
    updated: '2026年5月1日',
  },
];

type PlaygroundArgs = Pick<ResourceListProps, 'variant'> & {
  showActions: boolean;
  showFileType: boolean;
};

function FileList({ showActions = true, showFileType = false, variant }: Partial<PlaygroundArgs>) {
  return (
    <ResourceList className='max-w-2xl' aria-label='公開データ' variant={variant}>
      {files.map(({ name, download, csv, updated }) => (
        <ResourceListItem
          key={download}
          leading={showFileType ? <ChipLabel variant='outline'>CSV</ChipLabel> : undefined}
          actions={
            showActions ? (
              <Link
                download={download}
                href={`data:text/csv;charset=utf-8,${encodeURIComponent(csv)}`}
              >
                <span className='sr-only'>{name}の</span>CSVを保存
              </Link>
            ) : undefined
          }
        >
          <Heading size='18'>
            <HeadingTitle level='h2'>{name}</HeadingTitle>
          </Heading>
          <p>更新日 {updated}</p>
        </ResourceListItem>
      ))}
    </ResourceList>
  );
}

export const Playground: StoryObj<PlaygroundArgs> = {
  args: { showActions: true, showFileType: false, variant: 'divided' },
  argTypes: {
    showActions: { control: 'boolean' },
    showFileType: { control: 'boolean' },
    variant: { control: 'radio', options: ['divided', 'outlined'] },
  },
  parameters: { controls: { include: ['variant', 'showFileType', 'showActions'] } },
  render: (args) => <FileList {...args} />,
};

export const Default: Story = { name: 'ファイル一覧', render: () => <FileList /> };

const rooms = [
  { value: 'a', name: '会議室A', capacity: '定員6名', unavailable: false },
  { value: 'b', name: '会議室B', capacity: '定員12名', unavailable: true },
  { value: 'c', name: '会議室C', capacity: '定員8名', unavailable: false },
];

function RoomSelection() {
  const [selected, setSelected] = useState<string | null>('a');

  return (
    <RadioGroup
      label='予約する会議室'
      value={selected}
      onChange={setSelected}
      className='max-w-2xl'
    >
      <ResourceList variant='outlined'>
        {rooms.map(({ value, name, capacity, unavailable }) => (
          <ResourceListItem key={value} selected={selected === value}>
            <Radio value={value} disabled={unavailable}>
              <span className='block text-std-16B-170'>{name}</span>
              <span className='block text-std-16N-170'>{capacity}</span>
            </Radio>
            {unavailable && (
              <ChipLabel variant='outline' className='w-fit'>
                予約済み
              </ChipLabel>
            )}
          </ResourceListItem>
        ))}
      </ResourceList>
    </RadioGroup>
  );
}

export const Selectable: Story = { name: '会議室の選択', render: () => <RoomSelection /> };
