import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { createAgent } from '@ui-sdk/react/agent';
import { useState } from 'react';
import { afterAll, afterEach, beforeAll, expect, it, vi } from 'vitest';
import { DataTable, type DataTableColumn, type DataTableSortState } from './DataTable';

Element.prototype.getAnimations ??= () => [];

beforeAll(() => {
  vi.stubGlobal(
    'ResizeObserver',
    class {
      observe() {}
      unobserve() {}
      disconnect() {}
    },
  );
});

afterEach(cleanup);
afterAll(() => vi.unstubAllGlobals());

const rows = ['A-109', 'A-104', 'A-107'];
const columns: readonly DataTableColumn<string>[] = [
  { id: 'id', header: '受付番号', renderCell: (row) => row, sortable: true, rowHeader: true },
  { id: 'service', header: '申請種別', renderCell: () => '印鑑登録', sortable: true },
];

it('reports the sort key on one header and leaves row ordering in caller control', () => {
  function Example() {
    const [sort, setSort] = useState<DataTableSortState | null>(null);
    return (
      <DataTable
        caption='申請受付一覧'
        columns={columns}
        getRowId={(row) => row}
        rows={rows}
        sort={{ value: sort, onChange: setSort }}
      />
    );
  }

  render(<Example />);
  const table = screen.getByRole('table', { name: '申請受付一覧' });
  const id = within(table).getByRole('columnheader', { name: '受付番号' });
  const service = within(table).getByRole('columnheader', { name: '申請種別' });
  const sortById = within(id).getByRole('button');

  expect(id.hasAttribute('aria-sort')).toBe(false);
  fireEvent.click(sortById);
  expect(id.getAttribute('aria-sort')).toBe('ascending');
  fireEvent.click(sortById);
  expect(id.getAttribute('aria-sort')).toBe('descending');
  fireEvent.click(within(service).getByRole('button'));
  expect(service.getAttribute('aria-sort')).toBe('ascending');
  expect(id.hasAttribute('aria-sort')).toBe(false);
  expect(
    within(table)
      .getAllByRole('rowheader')
      .map((header) => header.textContent),
  ).toEqual(rows);
});

it('selects visible eligible rows from the mixed state and keeps other selections', async () => {
  const changes: ReadonlySet<string>[] = [];

  function Example({ visible }: { visible: readonly string[] }) {
    const [selectedIds, setSelectedIds] = useState<ReadonlySet<string>>(
      () => new Set(['A-101', 'A-109']),
    );
    return (
      <DataTable
        caption='申請受付一覧'
        columns={columns}
        getRowId={(row) => row}
        rows={visible}
        selection={{
          selectedIds,
          getRowLabel: (row) => row,
          isRowSelectable: (row) => row !== 'A-107',
          onChange: (ids) => {
            changes.push(ids);
            setSelectedIds(ids);
          },
        }}
      />
    );
  }

  const { rerender } = render(<Example visible={rows} />);
  const selectAllLabel = '表示中の行をすべて選択';
  const selectAll = screen.getByRole('checkbox', { name: selectAllLabel });
  expect(selectAll.getAttribute('aria-checked')).toBe('mixed');
  expect(screen.getByRole('checkbox', { name: 'A-107を選択' }).hasAttribute('disabled')).toBe(true);

  const agent = createAgent();
  await act(async () => {
    const result = await agent.act({ steps: [{ ref: selectAllLabel, action: 'toggle' }] });
    expect(result.ok, result.error?.message).toBe(true);
  });
  expect(selectAll.getAttribute('aria-checked')).toBe('true');
  expect(changes.at(-1)).toEqual(new Set(['A-101', 'A-109', 'A-104']));

  fireEvent.click(selectAll);
  expect(selectAll.getAttribute('aria-checked')).toBe('false');
  expect(changes.at(-1)).toEqual(new Set(['A-101']));

  rerender(<Example visible={[]} />);
  expect(selectAll.hasAttribute('disabled')).toBe(true);
  expect(screen.getByText('データがありません').getAttribute('colspan')).toBe('3');
});
