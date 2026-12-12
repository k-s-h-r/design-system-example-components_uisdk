import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Button } from '@/components/Button';
import { ChipLabel } from '@/components/ChipLabel';
import { DataTable, type DataTableColumn, type DataTableSortState } from '@/components/DataTable';
import { PageNavigation } from '@/components/PageNavigation';
import { TableControl, TableControlPageSize, TableControlSearch } from '@/components/TableControl';

const meta = {
  title: 'Component/TableControl',
  component: TableControl,
  tags: ['autodocs'],
} satisfies Meta<typeof TableControl>;

export default meta;
type Story = StoryObj<typeof meta>;

const statuses = [
  { label: '進行中', color: 'blue' },
  { label: '完了', color: 'green' },
  { label: '要連絡', color: 'orange' },
] as const;
const services = ['パスポート', '住民票の写し', '印鑑登録'];
const applications = Array.from({ length: 24 }, (_, index) => ({
  id: `A-${String(index + 1).padStart(3, '0')}`,
  service: services[index % services.length],
  status: statuses[Math.floor(index / services.length) % statuses.length],
}));

type Application = (typeof applications)[number];

const columns: DataTableColumn<Application>[] = [
  { id: 'id', header: '申請番号', sortable: true, rowHeader: true, renderCell: (row) => row.id },
  { id: 'service', header: '申請種別', sortable: true, renderCell: (row) => row.service },
  {
    id: 'status',
    header: 'ステータス',
    renderCell: ({ status }) => (
      <ChipLabel color={status.color} variant='filled-outline'>
        {status.label}
      </ChipLabel>
    ),
  },
];

type PlaygroundArgs = {
  searchLabel: string;
  showDownload: boolean;
  showPageSize: boolean;
  showResultCount: boolean;
};

function ApplicationsTable({
  searchLabel = '申請番号・申請種別・ステータス',
  showDownload = true,
  showPageSize = true,
  showResultCount = true,
}: Partial<PlaygroundArgs>) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [sort, setSort] = useState<DataTableSortState | null>(null);
  const results = applications.filter(({ id, service, status }) =>
    [id, service, status.label].some((value) => value.toLowerCase().includes(query.toLowerCase())),
  );
  if (sort) {
    const field = sort.columnId === 'service' ? 'service' : 'id';
    const direction = sort.direction === 'ascending' ? 1 : -1;
    results.sort((a, b) => direction * a[field].localeCompare(b[field], 'ja'));
  }
  const pageCount = Math.ceil(results.length / pageSize);
  const visible = results.slice((page - 1) * pageSize, page * pageSize);
  const csv = [
    '申請番号,申請種別,ステータス',
    ...results.map(({ id, service, status }) => `${id},${service},${status.label}`),
  ].join('\n');

  return (
    <div className='grid gap-4'>
      <TableControl
        actions={
          showDownload ? (
            <Button
              render={
                <a
                  aria-label='CSVダウンロード'
                  download='applications.csv'
                  href={`data:text/csv;charset=utf-8,${encodeURIComponent(`\uFEFF${csv}`)}`}
                />
              }
              variant='secondary'
            >
              CSVダウンロード
            </Button>
          ) : undefined
        }
      >
        <TableControlSearch
          aria-label='申請一覧を検索'
          label={searchLabel}
          onSearch={(value) => {
            setQuery(value);
            setPage(1);
          }}
          resultCount={showResultCount ? results.length : undefined}
        />
      </TableControl>
      <DataTable
        caption='申請一覧'
        columns={columns}
        emptyMessage='該当する申請はありません。'
        getRowId={(row) => row.id}
        rows={visible}
        sort={{
          value: sort,
          onChange: (value) => {
            setSort(value);
            setPage(1);
          },
        }}
      />
      <TableControl
        actions={
          showPageSize ? (
            <TableControlPageSize
              onValueChange={(size) => {
                setPageSize(size);
                setPage(1);
              }}
              options={[10, 50, 100]}
              value={pageSize}
            />
          ) : undefined
        }
      >
        <PageNavigation
          aria-label='申請一覧のページ'
          onPageChange={setPage}
          page={page}
          pageCount={pageCount}
        />
      </TableControl>
    </div>
  );
}

export const Playground: StoryObj<PlaygroundArgs> = {
  args: {
    searchLabel: '申請番号・申請種別・ステータス',
    showDownload: true,
    showPageSize: true,
    showResultCount: true,
  },
  argTypes: {
    searchLabel: { control: 'text' },
    showDownload: { control: 'boolean' },
    showPageSize: { control: 'boolean' },
    showResultCount: { control: 'boolean' },
  },
  parameters: {
    controls: { include: ['searchLabel', 'showDownload', 'showPageSize', 'showResultCount'] },
  },
  render: (args) => <ApplicationsTable {...args} />,
};

export const Applications: Story = {
  name: '申請一覧の検索・並べ替え・ページ移動',
  render: () => <ApplicationsTable />,
};
