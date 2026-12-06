import type { Meta, StoryObj } from '@storybook/react-vite';
import { Pagination, PaginationNext, PaginationPrevious } from '@ui-sdk/react/pagination';
import { useState } from 'react';
import { Button, buttonStyles } from '@/components/Button';
import { ChipLabel } from '@/components/ChipLabel';
import { Table, Tbody, Td, Th, Thead, Tr } from '@/components/Table';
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

function ApplicationsTable() {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const results = applications.filter(({ id, service, status }) =>
    [id, service, status.label].some((value) => value.toLowerCase().includes(query.toLowerCase())),
  );
  const pageCount = Math.max(1, Math.ceil(results.length / pageSize));
  const visible = results.slice((page - 1) * pageSize, page * pageSize);
  const stepClass = buttonStyles({ variant: 'secondary', className: 'min-w-fit px-3' });
  const csv = [
    '申請番号,申請種別,ステータス',
    ...results.map(({ id, service, status }) => `${id},${service},${status.label}`),
  ].join('\n');

  return (
    <div className='grid gap-4'>
      <TableControl
        actions={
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
        }
      >
        <TableControlSearch
          aria-label='申請一覧を検索'
          label='申請番号・申請種別・ステータス'
          onSearch={(value) => {
            setQuery(value);
            setPage(1);
          }}
          resultCount={results.length}
        />
      </TableControl>
      <Table>
        <caption className='sr-only'>申請一覧</caption>
        <Thead className='bg-solid-gray-50'>
          <Tr>
            <Th scope='col'>申請番号</Th>
            <Th scope='col'>申請種別</Th>
            <Th scope='col'>ステータス</Th>
          </Tr>
        </Thead>
        <Tbody>
          {visible.map(({ id, service, status }) => (
            <Tr key={id}>
              <Th className='py-2' scope='row'>
                {id}
              </Th>
              <Td className='py-2'>{service}</Td>
              <Td className='py-2'>
                <ChipLabel color={status.color} variant='filled-outline'>
                  {status.label}
                </ChipLabel>
              </Td>
            </Tr>
          ))}
          {visible.length === 0 && (
            <Tr>
              <Td colSpan={3}>該当する申請はありません。</Td>
            </Tr>
          )}
        </Tbody>
      </Table>
      <TableControl
        actions={
          <TableControlPageSize
            onValueChange={(size) => {
              setPageSize(size);
              setPage(1);
            }}
            options={[10, 50, 100]}
            value={pageSize}
          />
        }
      >
        <Pagination
          aria-label='申請一覧のページ'
          className='flex items-center gap-3 tabular-nums'
          onPageChange={setPage}
          page={page}
          pageCount={pageCount}
        >
          <PaginationPrevious className={stepClass}>前へ</PaginationPrevious>
          <span aria-current='page'>
            {page} / {pageCount}
          </span>
          <PaginationNext className={stepClass}>次へ</PaginationNext>
        </Pagination>
      </TableControl>
    </div>
  );
}

export const Applications: Story = {
  name: '申請一覧の検索・ページ移動・表示件数',
  render: () => <ApplicationsTable />,
};
