'use client';

import { ScrollArea, ScrollAreaContent, ScrollAreaViewport } from '@ui-sdk/react/scroll-area';
import { type ReactNode, useId } from 'react';
import { Button } from '../Button';
import { Checkbox } from '../Checkbox';
import { Table, Tbody, Td, Th, Thead, Tr } from '../Table';
import { tv } from '../utils';

export interface DataTableColumn<Row> {
  id: string;
  header: ReactNode;
  renderCell: (row: Row) => ReactNode;
  sortable?: boolean;
  align?: 'start' | 'end';
  rowHeader?: boolean;
  headerActions?: ReactNode;
}

export interface DataTableSortState {
  columnId: string;
  direction: 'ascending' | 'descending';
}

export interface DataTableSelection<Row> {
  selectedIds: ReadonlySet<string>;
  onChange: (selectedIds: ReadonlySet<string>) => void;
  getRowLabel: (row: Row) => string;
  isRowSelectable?: (row: Row) => boolean;
  selectAllLabel?: string;
}

export interface DataTableProps<Row> {
  caption: ReactNode;
  columns: readonly DataTableColumn<Row>[];
  rows: readonly Row[];
  getRowId: (row: Row) => string;
  density?: 'default' | 'dense';
  sort?: {
    value: DataTableSortState | null;
    onChange: (value: DataTableSortState) => void;
  };
  selection?: DataTableSelection<Row>;
  emptyMessage?: ReactNode;
}

const cellStyles = tv({
  base: 'border-solid-gray-900 px-4',
  variants: {
    density: {
      default: 'py-3',
      dense: 'py-1',
    },
    align: {
      start: 'text-start',
      end: 'text-end',
    },
  },
});

const rowStyles = tv({
  base: 'hover:bg-blue-50',
  variants: {
    selected: {
      true: 'bg-blue-100 hover:bg-blue-100 forced-colors:outline forced-colors:-outline-offset-2 forced-colors:outline-[Highlight]',
    },
  },
});

const selectionCellStyles = tv({ base: 'w-px border-solid-gray-900 px-3 py-0' });
const sortButtonStyles = tv({
  base: 'min-h-11 min-w-0 justify-start gap-1 px-0 py-0 text-start text-solid-gray-900 hover:bg-transparent hover:text-solid-gray-900 active:bg-transparent active:text-solid-gray-900 after:hidden',
  variants: {
    align: {
      start: '',
      end: 'justify-end text-end',
    },
  },
});
const sortArrowStyles = tv({
  base: 'stroke-current',
  variants: {
    active: {
      true: 'stroke-2',
      false: 'stroke-1',
    },
  },
});
const scrollStyles = tv({
  base: [
    'relative min-w-0',
    'before:pointer-events-none before:absolute before:inset-y-0 before:start-0 before:z-10 before:hidden before:w-4 before:bg-linear-to-r before:from-black/20 before:to-transparent rtl:before:bg-linear-to-l',
    'after:pointer-events-none after:absolute after:inset-y-0 after:end-0 after:z-10 after:hidden after:w-4 after:bg-linear-to-l after:from-black/20 after:to-transparent rtl:after:bg-linear-to-r',
    '[&[data-overflow-x]:not([data-at-x-start])]:before:block [&[data-overflow-x]:not([data-at-x-end])]:after:block',
  ],
});

function SortIcon({ direction }: { direction?: DataTableSortState['direction'] }) {
  return (
    <svg aria-hidden='true' className='size-5 shrink-0' fill='none' viewBox='0 0 20 20'>
      <path
        className={sortArrowStyles({ active: direction === 'ascending' })}
        d='M6 16V4m-4 4 4-4 4 4'
      />
      <path
        className={sortArrowStyles({ active: direction === 'descending' })}
        d='M14 4v12m-4-4 4 4 4-4'
      />
    </svg>
  );
}

function updateSelection(
  selection: Pick<DataTableSelection<unknown>, 'selectedIds' | 'onChange'>,
  ids: readonly string[],
  checked: boolean,
) {
  const next = new Set(selection.selectedIds);
  for (const id of ids) {
    if (checked) next.add(id);
    else next.delete(id);
  }
  selection.onChange(next);
}

export function DataTable<Row>({
  caption,
  columns,
  rows,
  getRowId,
  density = 'default',
  sort,
  selection,
  emptyMessage = 'データがありません',
}: DataTableProps<Row>) {
  const captionId = useId();
  const visibleRows = rows.map((row) => ({
    row,
    id: getRowId(row),
    selectable: selection?.isRowSelectable?.(row) ?? true,
  }));
  const selectableIds = selection
    ? visibleRows.filter(({ selectable }) => selectable).map(({ id }) => id)
    : [];
  const selectedCount = selectableIds.filter((id) => selection?.selectedIds.has(id)).length;
  const allSelected = selectableIds.length > 0 && selectedCount === selectableIds.length;

  return (
    <ScrollArea className={scrollStyles()}>
      <ScrollAreaViewport
        aria-labelledby={captionId}
        className='focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-black focus-visible:ring-2 focus-visible:ring-yellow-300'
        render={<section />}
      >
        <ScrollAreaContent>
          <Table outerClassName='overflow-visible'>
            <caption className='pb-3 text-start font-bold' id={captionId}>
              {caption}
            </caption>
            <Thead className='bg-solid-gray-50'>
              <Tr>
                {selection && (
                  <Th className={selectionCellStyles()} scope='col'>
                    <Checkbox
                      aria-label={selection.selectAllLabel ?? '表示中の行をすべて選択'}
                      checked={selectedCount > 0 && !allSelected ? 'indeterminate' : allSelected}
                      className='min-h-11'
                      disabled={selectableIds.length === 0}
                      size='sm'
                      onChange={(checked) => updateSelection(selection, selectableIds, checked)}
                    />
                  </Th>
                )}
                {columns.map((column) => {
                  const isSortable = sort && column.sortable;
                  const direction =
                    isSortable && sort.value?.columnId === column.id
                      ? sort.value.direction
                      : undefined;
                  const heading = isSortable ? (
                    <Button
                      className={sortButtonStyles({ align: column.align })}
                      size='sm'
                      type='button'
                      variant='tertiary'
                      onClick={() =>
                        sort.onChange({
                          columnId: column.id,
                          direction: direction === 'ascending' ? 'descending' : 'ascending',
                        })
                      }
                    >
                      {column.header}
                      <SortIcon direction={direction} />
                    </Button>
                  ) : (
                    column.header
                  );

                  return (
                    <Th
                      key={column.id}
                      aria-sort={direction}
                      className={cellStyles({
                        density,
                        align: column.align ?? 'start',
                        className: isSortable ? 'py-0' : undefined,
                      })}
                      scope='col'
                    >
                      {column.headerActions ? (
                        <div className='flex items-center justify-between gap-2'>
                          <span>{heading}</span>
                          {column.headerActions}
                        </div>
                      ) : (
                        heading
                      )}
                    </Th>
                  );
                })}
              </Tr>
            </Thead>
            <Tbody>
              {visibleRows.length === 0 && (
                <Tr>
                  <Td
                    className={cellStyles({ density })}
                    colSpan={columns.length + Number(Boolean(selection))}
                  >
                    {emptyMessage}
                  </Td>
                </Tr>
              )}
              {visibleRows.map(({ row, id, selectable }) => {
                const selected = selection?.selectedIds.has(id) ?? false;
                return (
                  <Tr className={rowStyles({ selected })} key={id}>
                    {selection && (
                      <Td className={selectionCellStyles()}>
                        <Checkbox
                          aria-label={`${selection.getRowLabel(row)}を選択`}
                          checked={selected}
                          className='min-h-11'
                          disabled={!selectable}
                          size='sm'
                          onChange={(checked) => updateSelection(selection, [id], checked)}
                        />
                      </Td>
                    )}
                    {columns.map((column) => {
                      const className = cellStyles({ density, align: column.align ?? 'start' });
                      const content = column.renderCell(row);

                      return column.rowHeader ? (
                        <Th key={column.id} className={className} scope='row'>
                          {content}
                        </Th>
                      ) : (
                        <Td key={column.id} className={className}>
                          {content}
                        </Td>
                      );
                    })}
                  </Tr>
                );
              })}
            </Tbody>
          </Table>
        </ScrollAreaContent>
      </ScrollAreaViewport>
    </ScrollArea>
  );
}
