'use client';

import { FileInput, FileInputTrigger } from '@ui-sdk/react/file-input';
import {
  type ComponentProps,
  createContext,
  type ReactNode,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
} from 'react';
import { Button, type ButtonProps, buttonStyles } from '../Button';
import { Label } from '../FormControl';
import { tv } from '../utils';
import {
  FileUploadDropArea,
  FileUploadFileInfo,
  FileUploadFileItem,
  FileUploadFileList,
  FileUploadFileMarker,
  FileUploadFileMeta,
  FileUploadFileName,
  FileUploadSurface,
  FileUploadViewportOverlay,
  FileUploadViewportOverlayMessage,
  useFileUpload,
} from './FileUpload';
import type { FileInfo, FileUploadDropAreaType, UseFileUploadOptions } from './types';
import { formatSize } from './utils';

const fileUploadRootStyles = tv({
  base: 'flex flex-col gap-2',
});

const fileUploadDescriptionStyles = tv({
  base: 'text-std-16N-170 text-solid-gray-600',
});

const fileUploadAreaStyles = tv({
  base: '',
});

const fileUploadButtonGroupStyles = tv({
  base: 'flex flex-col items-start gap-2',
});

const fileUploadDropHintStyles = tv({
  base: 'max-w-full',
});

const fileUploadErrorMessagesStyles = tv({
  base: 'mt-2 list-none p-0 text-error-1 group-data-[droppable=true]/file-upload:text-error-1',
});

type FileUploadRootContextValue = ReturnType<typeof useFileUpload> & {
  buttonId: string;
  descriptionId: string;
  dropAreaType?: FileUploadDropAreaType;
  errorMessagesId: string;
  hasDescription: boolean;
  hasLabel: boolean;
  labelId: string;
  setHasDescription: (nextValue: boolean) => void;
  setLabelText: (text: string | undefined) => void;
};

const FileUploadRootContext = createContext<FileUploadRootContextValue | null>(null);

function useFileUploadRootContext(componentName: string) {
  const context = useContext(FileUploadRootContext);

  if (!context) {
    throw new Error(`${componentName} must be used within FileUploadRoot.`);
  }

  return context;
}

function useContextPresenceRegistration(register: (nextValue: boolean) => void, value: ReactNode) {
  useEffect(() => {
    if (value == null) {
      return;
    }

    register(true);

    return () => {
      register(false);
    };
  }, [register, value]);
}

function joinIds(...values: Array<string | undefined>) {
  const ids = values.filter(Boolean);
  return ids.length > 0 ? ids.join(' ') : undefined;
}

function defaultRenderFileMeta(file: FileInfo) {
  return (
    <>
      <span>{formatSize(file.size)}</span>（<span>{file.size.toLocaleString()}</span>バイト）
    </>
  );
}

export interface FileUploadRootProps
  extends Omit<ComponentProps<'div'>, 'children'>, UseFileUploadOptions {
  children?: ReactNode;
  droppable?: boolean;
  dropAreaType?: FileUploadDropAreaType;
  inputId?: string;
  inputName?: string;
}

export function FileUploadRoot(props: FileUploadRootProps) {
  const {
    accept,
    children,
    className,
    droppable = false,
    dropAreaType = droppable ? 'normal' : undefined,
    initialFiles,
    inputId: providedInputId,
    inputName = 'file-upload',
    maxFileSize,
    maxFiles = 1,
    maxTotalSize,
    messages,
    ...rest
  } = props;
  const generatedButtonId = useId();
  const buttonId = providedInputId ?? generatedButtonId;
  const descriptionId = useId();
  const errorMessagesId = useId();
  const labelId = useId();
  const [labelText, setLabelText] = useState<string>();
  const [hasDescription, setHasDescription] = useState(false);
  const fileInputRoot = useRef<HTMLDivElement>(null);
  const reportedRejections = useRef(new WeakSet<File>());
  const fileUpload = useFileUpload({
    accept,
    initialFiles,
    maxFileSize,
    maxFiles,
    maxTotalSize,
    messages,
  });
  const { addFiles, onDropFiles, setFiles } = fileUpload;

  useEffect(() => {
    const form = fileInputRoot.current?.closest('form');
    if (!form) return;

    function reset(event: Event) {
      queueMicrotask(() => {
        if (!event.defaultPrevented) setFiles(initialFiles ?? []);
      });
    }

    form.addEventListener('reset', reset);
    return () => form.removeEventListener('reset', reset);
  }, [initialFiles, setFiles]);

  function processSelection(files: File[], reason: string) {
    if (reason === 'drop' || reason === 'paste') onDropFiles(files);
    else if (files.length) addFiles(files);
  }

  return (
    <FileUploadRootContext.Provider
      value={{
        ...fileUpload,
        buttonId,
        descriptionId,
        dropAreaType,
        errorMessagesId,
        hasDescription,
        hasLabel: labelText !== undefined,
        labelId,
        setHasDescription,
        setLabelText,
      }}
    >
      <FileUploadSurface
        {...rest}
        className={fileUploadRootStyles({ className })}
        droppable={dropAreaType !== undefined}
        hasError={fileUpload.hasError}
        maxFiles={maxFiles}
      >
        <FileInput
          ref={fileInputRoot}
          name={inputName}
          accept={accept}
          multiple={maxFiles > 1}
          value={
            fileUpload.hasError ? [] : fileUpload.files.flatMap(({ file }) => (file ? [file] : []))
          }
          onValueChange={(_files, details) => {
            if (details.reason === 'reset') return;
            const rejected = details.rejected.map(({ file }) => file);
            for (const file of rejected) reportedRejections.current.add(file);
            processSelection([...details.added, ...rejected], details.reason);
          }}
          onReject={(rejections, details) => {
            const unseenFiles = rejections.flatMap(({ file }) =>
              reportedRejections.current.delete(file) ? [] : [file],
            );
            if (unseenFiles.length) processSelection(unseenFiles, details.reason);
          }}
          announcement={() => null}
        >
          {({ dragging }) => (
            <>
              <div aria-live='polite' className='sr-only'>
                {dragging ? fileUpload.messages.announce.dropAvailable : ''}
              </div>
              {children}
              {dropAreaType === 'full-viewport' && dragging && (
                <FileUploadViewportOverlay aria-hidden='true' className='pointer-events-none'>
                  <FileUploadViewportOverlayMessage className='flex-col items-center gap-2'>
                    {labelText && <p>{labelText}</p>}
                    <p>
                      <span className='inline-block'>このエリア内にファイルを</span>
                      <span className='inline-block'>ドラッグ＆ドロップ</span>
                    </p>
                  </FileUploadViewportOverlayMessage>
                </FileUploadViewportOverlay>
              )}
            </>
          )}
        </FileInput>
      </FileUploadSurface>
    </FileUploadRootContext.Provider>
  );
}

export interface FileUploadLabelProps extends ComponentProps<typeof Label> {}

export function FileUploadLabel(props: FileUploadLabelProps) {
  const { children, ...rest } = props;
  const { buttonId, labelId, setLabelText } = useFileUploadRootContext('FileUploadLabel');

  useEffect(() => {
    if (children == null) return;

    setLabelText(document.getElementById(labelId)?.textContent?.trim() ?? '');
    return () => setLabelText(undefined);
  }, [children, labelId, setLabelText]);

  return (
    <Label {...rest} htmlFor={buttonId} id={labelId}>
      {children}
    </Label>
  );
}

export interface FileUploadDescriptionProps extends ComponentProps<'div'> {}

export function FileUploadDescription(props: FileUploadDescriptionProps) {
  const { children, className, ...rest } = props;
  const { descriptionId, setHasDescription } = useFileUploadRootContext('FileUploadDescription');

  useContextPresenceRegistration(setHasDescription, children);

  return (
    <div {...rest} className={fileUploadDescriptionStyles({ className })} id={descriptionId}>
      {children}
    </div>
  );
}

export interface FileUploadAreaProps extends ComponentProps<'div'> {}

export function FileUploadArea(props: FileUploadAreaProps) {
  const { children, className, ...rest } = props;
  const { dropAreaType } = useFileUploadRootContext('FileUploadArea');

  const areaClass = fileUploadAreaStyles({ className });

  return dropAreaType ? (
    <FileUploadDropArea
      {...rest}
      className={areaClass}
      target={dropAreaType === 'full-viewport' ? 'document' : undefined}
    >
      {children}
    </FileUploadDropArea>
  ) : (
    <div {...rest} className={areaClass}>
      {children}
    </div>
  );
}

export interface FileUploadButtonGroupProps extends ComponentProps<'div'> {}

export function FileUploadButtonGroup(props: FileUploadButtonGroupProps) {
  const { className, ...rest } = props;

  return <div {...rest} className={fileUploadButtonGroupStyles({ className })} />;
}

export interface FileUploadTriggerButtonProps extends Omit<
  ButtonProps,
  'onPress' | 'type' | 'style' | 'children' | 'className' | 'onClick' | 'render'
> {
  children?: ReactNode;
  className?: string;
}

export function FileUploadTriggerButton(props: FileUploadTriggerButtonProps) {
  const { children, className, size, variant, isDisabled, ...rest } = props;
  const context = useFileUploadRootContext('FileUploadTriggerButton');
  const selectionSummaryId =
    context.files.length > 0
      ? `${context.buttonId}-${context.selectionSummarySuffix}-summary`
      : undefined;

  return (
    <div ref={context.selectButtonRef} tabIndex={-1}>
      <FileInputTrigger
        {...rest}
        aria-describedby={joinIds(
          selectionSummaryId,
          context.errors.length > 0 ? context.errorMessagesId : undefined,
          context.hasDescription ? context.descriptionId : undefined,
        )}
        aria-labelledby={joinIds(context.hasLabel ? context.labelId : undefined, context.buttonId)}
        className={buttonStyles({
          size,
          variant: variant ?? 'secondary',
          className: `shrink-0 group-data-[has-error=true]/file-upload:border-error-1 ${className ?? ''}`,
        })}
        disabled={rest.disabled ?? isDisabled}
        id={context.buttonId}
      >
        {children}
      </FileInputTrigger>
    </div>
  );
}

export interface FileUploadDropHintProps extends ComponentProps<'p'> {}

export function FileUploadDropHint(props: FileUploadDropHintProps) {
  const { children, className, ...rest } = props;
  const { dropAreaType } = useFileUploadRootContext('FileUploadDropHint');

  if (!dropAreaType) {
    return null;
  }

  return (
    <p {...rest} className={fileUploadDropHintStyles({ className })}>
      {children ??
        (dropAreaType === 'full-viewport'
          ? 'または、この画面内にドラッグ＆ドロップ'
          : 'または、このエリア内にドラッグ＆ドロップ')}
    </p>
  );
}

export interface FileUploadSelectionSummaryProps extends ComponentProps<'p'> {}

export function FileUploadSelectionSummary(props: FileUploadSelectionSummaryProps) {
  const { className, ...rest } = props;
  const context = useFileUploadRootContext('FileUploadSelectionSummary');

  if (context.files.length === 0) {
    return null;
  }

  return (
    <p
      {...rest}
      className={className}
      id={`${context.buttonId}-${context.selectionSummarySuffix}-summary`}
    >
      選択中：{context.files.length}個、{formatSize(context.totalSize)}（
      {context.totalSize.toLocaleString()}バイト）
    </p>
  );
}

export interface FileUploadErrorMessagesProps extends ComponentProps<'ul'> {}

export function FileUploadErrorMessages(props: FileUploadErrorMessagesProps) {
  const { className, ...rest } = props;
  const context = useFileUploadRootContext('FileUploadErrorMessages');

  if (context.errors.length === 0) {
    return null;
  }

  return (
    <ul
      {...rest}
      className={fileUploadErrorMessagesStyles({ className })}
      id={context.errorMessagesId}
    >
      {context.errors.map((error) => (
        <li key={error}>＊{error}</li>
      ))}
    </ul>
  );
}

export interface FileUploadItemsProps extends Omit<ComponentProps<'div'>, 'children'> {
  emptyMessage?: ReactNode;
  existingInputName?: string;
  getExistingInputValue?: (file: FileInfo) => string;
  removeButtonLabel?: ReactNode | ((file: FileInfo) => ReactNode);
}

export function FileUploadItems(props: FileUploadItemsProps) {
  const {
    className,
    emptyMessage = 'ファイルが選択されていません',
    existingInputName,
    getExistingInputValue = (file) => `temp-${file.id}`,
    removeButtonLabel = '解除',
    ...rest
  } = props;
  const context = useFileUploadRootContext('FileUploadItems');

  if (context.files.length === 0) {
    return (
      <div {...rest} className={className}>
        <p className='mt-4'>{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div {...rest} className={className}>
      <FileUploadFileList>
        {context.files.map((file, index) => {
          const hasFileError = (file.errors?.length ?? 0) > 0;

          return (
            <FileUploadFileItem hasError={hasFileError} key={file.id}>
              {file.isExisting && existingInputName ? (
                <input name={existingInputName} type='hidden' value={getExistingInputValue(file)} />
              ) : null}
              <FileUploadFileMarker />
              <FileUploadFileInfo>
                <p>
                  <FileUploadFileName id={`${file.id}-name`}>{file.name}</FileUploadFileName>
                  <FileUploadFileMeta>{defaultRenderFileMeta(file)}</FileUploadFileMeta>
                </p>
                {hasFileError ? file.errors?.map((error) => <p key={error}>＊{error}</p>) : null}
              </FileUploadFileInfo>
              <Button
                aria-labelledby={`${file.id}-remove ${file.id}-name`}
                className='order-[-1] min-h-[calc(30/16*1rem)] min-w-12 shrink-0 !no-underline'
                id={`${file.id}-remove`}
                onPress={() => context.removeFile(file.id, index)}
                size='xs'
                type='button'
                variant='tertiary'
              >
                {typeof removeButtonLabel === 'function'
                  ? removeButtonLabel(file)
                  : removeButtonLabel}
              </Button>
            </FileUploadFileItem>
          );
        })}
      </FileUploadFileList>
    </div>
  );
}

export {
  fileUploadAreaStyles,
  fileUploadButtonGroupStyles,
  fileUploadDescriptionStyles,
  fileUploadDropHintStyles,
  fileUploadErrorMessagesStyles,
  fileUploadRootStyles,
};
