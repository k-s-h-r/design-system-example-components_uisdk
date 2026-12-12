import type { Meta, StoryObj } from '@storybook/react-vite';
import { Menu, MenuContent, MenuItem, MenuTrigger } from '@ui-sdk/react/menu';
import { useState } from 'react';
import { Button } from '../Button';
import { ChipLabel } from '../ChipLabel';
import { Select, SelectItem } from '../Select';
import {
  DataTable,
  type DataTableColumn,
  type DataTableProps,
  type DataTableSortState,
} from './DataTable';

type Application = {
  id: string;
  service: string;
  status: string;
  receivedAt: string;
};

const applications: readonly Application[] = [
  { id: 'A-104', service: '住民票の写し', status: '確認待ち', receivedAt: '2026-11-25' },
  { id: 'A-107', service: '印鑑登録', status: '対応中', receivedAt: '2026-11-27' },
  { id: 'A-109', service: 'パスポート', status: '完了', receivedAt: '2026-11-26' },
];

const columns: readonly DataTableColumn<Application>[] = [
  { id: 'id', header: '受付番号', renderCell: (row) => row.id, sortable: true, rowHeader: true },
  { id: 'service', header: '申請種別', renderCell: (row) => row.service },
  {
    id: 'receivedAt',
    header: '受付日',
    renderCell: (row) => row.receivedAt,
    sortable: true,
    align: 'end',
  },
  {
    id: 'status',
    header: '処理状況',
    renderCell: ({ status }) => (
      <ChipLabel color={status === '完了' ? 'green' : 'blue'} variant='filled-outline'>
        {status}
      </ChipLabel>
    ),
  },
];

function ReceivedAtActions({ setSort }: { setSort: (value: DataTableSortState | null) => void }) {
  const itemClass =
    'flex min-h-11 w-full cursor-pointer items-center px-3 py-1 data-highlighted:bg-solid-gray-100 data-highlighted:outline-2 data-highlighted:-outline-offset-2 data-highlighted:outline-black';

  return (
    <Menu
      onAction={(direction) => {
        setSort(
          direction === 'ascending' || direction === 'descending'
            ? { columnId: 'receivedAt', direction }
            : null,
        );
      }}
    >
      <MenuTrigger
        aria-label='受付日の列を操作'
        render={
          <Button className='size-11 min-h-11 min-w-11 p-0 no-underline' variant='tertiary' />
        }
      >
        <span aria-hidden='true' className='text-xl'>
          ⋮
        </span>
      </MenuTrigger>
      <MenuContent
        align='end'
        className='min-w-40 rounded-8 border border-solid-gray-420 bg-white p-1 text-solid-gray-900 shadow-1'
        sideOffset={4}
      >
        <MenuItem className={itemClass} value='ascending'>
          古い順
        </MenuItem>
        <MenuItem className={itemClass} value='descending'>
          新しい順
        </MenuItem>
        <MenuItem className={itemClass} value='reset'>
          並べ替えを解除
        </MenuItem>
      </MenuContent>
    </Menu>
  );
}

type PlaygroundArgs = Pick<DataTableProps<Application>, 'density'> & {
  hasRows: boolean;
  selectable: boolean;
  sortable: boolean;
};

function ApplicationsTable({
  density,
  columnActions = false,
  hasRows = true,
  selectable = true,
  sortable = true,
}: Partial<PlaygroundArgs> & { columnActions?: boolean }) {
  const [selectedIds, setSelectedIds] = useState<ReadonlySet<string>>(() => new Set());
  const [sort, setSort] = useState<DataTableSortState | null>(null);
  const ordered =
    sort && sortable
      ? applications.toSorted((a, b) => {
          const key = sort.columnId === 'receivedAt' ? 'receivedAt' : 'id';
          const comparison = a[key].localeCompare(b[key]);
          return sort.direction === 'ascending' ? comparison : -comparison;
        })
      : applications;
  const displayedColumns = columnActions
    ? columns.map((column) =>
        column.id === 'receivedAt'
          ? { ...column, headerActions: <ReceivedAtActions setSort={setSort} /> }
          : column,
      )
    : columns;

  return (
    <>
      <DataTable
        caption='申請受付一覧'
        columns={displayedColumns}
        density={density}
        getRowId={(row) => row.id}
        rows={hasRows ? ordered : []}
        selection={
          selectable
            ? {
                selectedIds,
                onChange: setSelectedIds,
                getRowLabel: (row) => row.id,
              }
            : undefined
        }
        sort={sortable ? { value: sort, onChange: setSort } : undefined}
      />
      {selectable && hasRows && (
        <output className='mt-3 block'>{selectedIds.size}件を選択中</output>
      )}
    </>
  );
}

function EditableApplicationsTable() {
  const [rows, setRows] = useState(applications);
  const editableColumns = columns.map((column) =>
    column.id === 'status'
      ? {
          ...column,
          renderCell: (row: Application) => (
            <Select
              aria-label={`${row.id}の処理状況`}
              blockSize='sm'
              value={row.status}
              onChange={(event) => {
                const status = event.currentTarget.value;
                setRows((previous) =>
                  previous.map((item) => (item.id === row.id ? { ...item, status } : item)),
                );
              }}
            >
              <SelectItem value='確認待ち'>確認待ち</SelectItem>
              <SelectItem value='対応中'>対応中</SelectItem>
              <SelectItem value='完了'>完了</SelectItem>
            </Select>
          ),
        }
      : column,
  );

  return (
    <DataTable
      caption='申請の処理状況'
      columns={editableColumns}
      getRowId={(row) => row.id}
      rows={rows}
    />
  );
}

const meta = {
  title: 'Component/DataTable',
  component: DataTable,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          '行の選択と列による並べ替えを備えたテーブルです。選択状態と並べ替え後の行順は利用側で管理します。ヘッダーのチェックボックスは表示中の選択可能な行を一括操作します。',
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj;

export const Playground: StoryObj<PlaygroundArgs> = {
  args: { density: 'default', hasRows: true, selectable: true, sortable: true },
  argTypes: {
    density: { control: 'radio', options: ['default', 'dense'] },
    hasRows: { control: 'boolean' },
    selectable: { control: 'boolean' },
    sortable: { control: 'boolean' },
  },
  parameters: { controls: { include: ['density', 'hasRows', 'selectable', 'sortable'] } },
  render: (args) => <ApplicationsTable {...args} />,
};

export const SortAndSelect: Story = {
  name: '並べ替えと行選択',
  render: () => <ApplicationsTable />,
};

export const Dense: Story = {
  name: '高密度表示',
  render: () => <ApplicationsTable density='dense' />,
};

export const Editable: Story = {
  name: 'セルの編集',
  render: () => <EditableApplicationsTable />,
};

export const HorizontalScroll: Story = {
  name: '横スクロールと列アクション',
  render: () => (
    <div className='max-w-xs'>
      <ApplicationsTable columnActions />
    </div>
  ),
};
