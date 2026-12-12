import { act, cleanup, fireEvent, render, renderHook, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { useFileUpload } from './FileUpload';
import {
  FileUploadArea,
  FileUploadDropHint,
  FileUploadItems,
  FileUploadLabel,
  FileUploadRoot,
  FileUploadTriggerButton,
} from './FileUploadRoot';

afterEach(cleanup);

function createFile(name: string, size: number, type: string) {
  return new File([new Uint8Array(size)], name, { type });
}

describe('useFileUpload', () => {
  it('replaces existing files in single-file mode', () => {
    const { result } = renderHook(() =>
      useFileUpload({
        initialFiles: [
          {
            id: 'existing-file',
            isExisting: true,
            name: 'existing.pdf',
            size: 512,
          },
        ],
        maxFiles: 1,
      }),
    );

    act(() => {
      result.current.addFiles([createFile('updated.png', 128, 'image/png')]);
    });

    expect(result.current.files).toHaveLength(1);
    expect(result.current.files[0]).toMatchObject({
      isExisting: false,
      name: 'updated.png',
      size: 128,
    });
  });

  it('tracks file-level and aggregate validation errors', () => {
    const { result } = renderHook(() =>
      useFileUpload({
        accept: '.png',
        maxFileSize: '1KB',
        maxFiles: 2,
        maxTotalSize: '2KB',
      }),
    );

    act(() => {
      result.current.addFiles([
        createFile('document.pdf', 512, 'application/pdf'),
        createFile('photo.png', 1537, 'image/png'),
      ]);
    });

    expect(result.current.maxFileSizeBytes).toBe(1024);
    expect(result.current.maxTotalSizeBytes).toBe(2048);
    expect(result.current.totalSize).toBe(2049);
    expect(result.current.selectionSummarySuffix).toBe('2-2049');
    expect(result.current.hasError).toBe(true);
    expect(result.current.errors).toEqual([
      '選択したファイルにエラーがあります。該当ファイルをチェックしてください。',
      '選択できるファイルサイズの合計が上限を超過しています。',
    ]);
    expect(result.current.files[0]?.errors).toEqual(['許可されていないファイル形式です。']);
    expect(result.current.files[1]?.errors).toEqual(['ファイルサイズが上限を超過しています。']);
  });

  it('renders compound parts with existing files', () => {
    render(
      <FileUploadRoot
        initialFiles={[
          {
            id: 'existing-file',
            isExisting: true,
            name: 'existing.pdf',
            size: 2048,
          },
        ]}
        maxFiles={3}
      >
        <FileUploadLabel>添付ファイル</FileUploadLabel>
        <FileUploadArea>
          <FileUploadTriggerButton>ファイルを選択</FileUploadTriggerButton>
        </FileUploadArea>
        <FileUploadItems existingInputName='existing-files' />
      </FileUploadRoot>,
    );

    expect(screen.getByText('添付ファイル')).toBeTruthy();
    expect(screen.getByText('existing.pdf')).toBeTruthy();
    expect(screen.getByDisplayValue('temp-existing-file').getAttribute('name')).toBe(
      'existing-files',
    );
  });
});

describe('FileUpload drop areas', () => {
  it('accepts a drop only within the normal area', async () => {
    render(
      <section>
        <p>ドロップエリアの外側</p>
        <FileUploadRoot dropAreaType='normal'>
          <FileUploadLabel>添付ファイル</FileUploadLabel>
          <FileUploadArea>
            <FileUploadTriggerButton>ファイルを選択</FileUploadTriggerButton>
            <FileUploadDropHint />
          </FileUploadArea>
          <FileUploadItems />
        </FileUploadRoot>
      </section>,
    );
    const file = createFile('添付.pdf', 256, 'application/pdf');
    const drag = { dataTransfer: { files: [file], types: ['Files'] } };

    fireEvent.drop(screen.getByText('ドロップエリアの外側'), drag);
    expect(screen.queryByText(file.name)).toBeNull();

    fireEvent.drop(screen.getByText('または、このエリア内にドラッグ＆ドロップ'), drag);
    expect(await screen.findByText(file.name)).toBeTruthy();
  });

  it('shows the viewport target during a file drag and accepts a drop outside the field', async () => {
    render(
      <form aria-label='添付フォーム'>
        <p>ドロップエリアの外側</p>
        <FileUploadRoot accept='.pdf' dropAreaType='full-viewport' inputName='attachment'>
          <FileUploadLabel>添付ファイル</FileUploadLabel>
          <FileUploadArea>
            <FileUploadTriggerButton>ファイルを選択</FileUploadTriggerButton>
            <FileUploadDropHint />
          </FileUploadArea>
          <FileUploadItems />
        </FileUploadRoot>
      </form>,
    );
    const outside = screen.getByText('ドロップエリアの外側');
    const file = createFile('添付.pdf', 256, 'application/pdf');
    const drag = { dataTransfer: { files: [file], types: ['Files'] } };

    fireEvent.dragOver(outside, { dataTransfer: { types: ['text/plain'] } });
    expect(screen.queryByText('このエリア内にファイルを')).toBeNull();

    fireEvent.dragEnter(outside, drag);
    fireEvent.dragOver(outside, drag);
    expect(await screen.findByText('このエリア内にファイルを')).toBeTruthy();

    fireEvent.drop(outside, drag);
    expect(await screen.findByText(file.name)).toBeTruthy();
    expect(screen.queryByText('このエリア内にファイルを')).toBeNull();
  });
});
