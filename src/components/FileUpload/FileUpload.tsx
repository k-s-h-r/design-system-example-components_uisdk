'use client';

import { FileInput, FileInputDropzone, FileInputTrigger } from '@ui-sdk/react/file-input';
import {
  type ChangeEvent,
  type ComponentProps,
  forwardRef,
  type ReactElement,
  type SetStateAction,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { createPortal } from 'react-dom';
import type { VariantProps } from 'tailwind-variants';
import { focusVisibleRing, tv } from '../utils';
import { fileUploadDefaultMessages } from './messages';
import type { FileInfo, FileUploadMessages, UseFileUploadOptions } from './types';
import { isFileTypeAllowed, parseAcceptAttribute, parseSize } from './utils';

const fileUploadStyles = tv({
  base: 'group/file-upload text-solid-gray-800 text-std-16N-170 [overflow-wrap:anywhere]',
});

const fileUploadInputStyles = tv({
  base: 'hidden',
});

const fileUploadDropAreaStyles = tv({
  extend: focusVisibleRing,
  base: [
    'rounded-8 border border-solid-gray-536 bg-solid-gray-50 p-8',
    'group-data-[has-error=true]/file-upload:border-error-1',
    'hover:bg-solid-gray-100 data-dragging:bg-green-50 data-dragging:outline-4 data-dragging:outline-success-1 data-dragging:-outline-offset-4',
  ],
  variants: {
    isDisabled: {
      true: 'opacity-50',
      false: '',
    },
    isDragOver: {
      true: 'bg-green-50 outline-4 outline-success-1 -outline-offset-4',
      false: '',
    },
    isDropTarget: {
      true: 'bg-green-50 outline-4 outline-success-1 -outline-offset-4',
      false: '',
    },
    isFocusVisible: {
      true: '',
      false: '',
    },
  },
});

const fileUploadFileListStyles = tv({
  base: 'mt-4 list-none p-0 [counter-reset:file-item]',
});

const fileUploadFileItemStyles = tv({
  base: 'group/file-item flex items-baseline [counter-increment:file-item] [&+&]:mt-1',
});

const fileUploadFileMarkerStyles = tv({
  base: [
    'shrink-0',
    'group-data-[multiple=true]/file-upload:w-8 group-data-[multiple=true]/file-upload:before:content-[counter(file-item)"\\."]',
    'group-data-[multiple=false]/file-upload:flex group-data-[multiple=false]/file-upload:h-[calc(30/16*1rem)] group-data-[multiple=false]/file-upload:w-6 group-data-[multiple=false]/file-upload:items-center group-data-[multiple=false]/file-upload:justify-center group-data-[multiple=false]/file-upload:self-start',
    'group-data-[multiple=false]/file-upload:before:size-1.5 group-data-[multiple=false]/file-upload:before:rounded-full group-data-[multiple=false]/file-upload:before:bg-current group-data-[multiple=false]/file-upload:before:content-[""]',
    'group-data-[multiple=false]/file-upload:forced-colors:before:bg-[CanvasText]',
  ],
});

const fileUploadFileInfoStyles = tv({
  base: [
    'min-w-0 flex-1',
    'group-data-[error=true]/file-item:border-l-4 group-data-[error=true]/file-item:border-error-1 group-data-[error=true]/file-item:pl-2 group-data-[error=true]/file-item:text-error-1',
  ],
});

const fileUploadFileNameStyles = tv({
  base: 'mr-4 font-bold',
});

const fileUploadFileMetaStyles = tv({
  base: 'text-solid-gray-600 group-data-[error=true]/file-item:text-inherit',
});

const fileUploadViewportOverlayStyles = tv({
  base: 'fixed inset-0 z-9999 border-4 border-success-1 bg-green-50',
});

const fileUploadViewportOverlayMessageStyles = tv({
  base: [
    'pointer-events-none flex h-full w-full flex-wrap content-center justify-center box-border p-[calc(2rem-4px)] text-center font-bold',
    'text-[clamp(calc(18/16*1rem),0.75rem+1.875vw,calc(48/16*1rem))]',
  ],
});

function createFileId() {
  return `file-${Math.random().toString(36).slice(-8)}`;
}

function validateFileList(
  fileList: FileInfo[],
  options: {
    accept?: string;
    maxFiles: number;
    maxFileSizeBytes: number | null;
    maxTotalSizeBytes: number | null;
    messages: FileUploadMessages;
  },
) {
  const errors: string[] = [];
  const validatedFiles = fileList.map((file) => ({
    ...file,
    errors: file.isExisting ? (file.errors ?? []) : [],
  }));
  const newFiles = validatedFiles.filter((file) => !file.isExisting);
  const totalSize = validatedFiles.reduce((sum, file) => sum + (file.size || 0), 0);
  const allowedExtensions = parseAcceptAttribute(options.accept ?? '');

  if (validatedFiles.length > options.maxFiles) {
    errors.push(options.messages.error.maxFiles);
  }

  for (const file of newFiles) {
    if (
      allowedExtensions.length > 0 &&
      file.file &&
      !isFileTypeAllowed(file.name, file.file.type, allowedExtensions)
    ) {
      file.errors = [...(file.errors ?? []), options.messages.error.invalidType];
    }

    if (options.maxFileSizeBytes !== null && file.size > options.maxFileSizeBytes) {
      file.errors = [...(file.errors ?? []), options.messages.error.maxFileSize];
    }
  }

  if (options.maxTotalSizeBytes !== null && totalSize > options.maxTotalSizeBytes) {
    errors.push(options.messages.error.maxTotalSize);
  }

  if (validatedFiles.some((file) => (file.errors?.length ?? 0) > 0)) {
    errors.unshift(options.messages.error.hasFileErrors);
  }

  return {
    errors,
    validatedFiles,
  };
}

export interface FileUploadProps
  extends ComponentProps<'div'>, VariantProps<typeof fileUploadStyles> {
  droppable?: boolean;
  hasError?: boolean;
  maxFiles?: number;
}

export function FileUpload({ children, maxFiles = 1, ...props }: FileUploadProps) {
  return (
    <FileUploadSurface {...props} maxFiles={maxFiles}>
      <FileInput multiple={maxFiles > 1} announcement={() => null}>
        {children}
      </FileInput>
    </FileUploadSurface>
  );
}

export function FileUploadSurface(props: FileUploadProps) {
  const { className, droppable = false, hasError = false, maxFiles = 1, ...rest } = props;

  return (
    <div
      {...rest}
      className={fileUploadStyles({ className })}
      data-droppable={droppable ? 'true' : undefined}
      data-has-error={hasError ? 'true' : undefined}
      data-multiple={maxFiles > 1 ? 'true' : 'false'}
    />
  );
}

export interface FileUploadInputProps extends Omit<ComponentProps<'input'>, 'type'> {}

export const FileUploadInput = forwardRef<HTMLInputElement, FileUploadInputProps>(
  function FileUploadInput(props, ref) {
    const { className, ...rest } = props;

    return (
      <input {...rest} className={fileUploadInputStyles({ className })} ref={ref} type='file' />
    );
  },
);

export interface FileUploadTriggerProps {
  acceptedFileTypes?: string[];
  allowsMultiple?: boolean;
  acceptDirectory?: boolean;
  defaultCamera?: 'user' | 'environment';
  children: ReactElement;
  onSelect?: (files: File[] | null) => void;
}

export function FileUploadTrigger({
  acceptedFileTypes,
  allowsMultiple,
  acceptDirectory,
  defaultCamera,
  children,
  onSelect,
}: FileUploadTriggerProps) {
  return (
    <FileInput
      accept={acceptedFileTypes}
      multiple={allowsMultiple}
      directory={acceptDirectory}
      capture={defaultCamera}
      onValueChange={(value) => onSelect?.(value.length ? value : null)}
    >
      <FileInputTrigger render={children} />
    </FileInput>
  );
}

export interface FileUploadDropAreaProps
  extends ComponentProps<'div'>, VariantProps<typeof fileUploadDropAreaStyles> {
  target?: ComponentProps<typeof FileInputDropzone>['target'];
}

export function FileUploadDropArea({
  className,
  isDragOver,
  isDropTarget,
  isDisabled,
  isFocusVisible,
  ...props
}: FileUploadDropAreaProps) {
  return (
    <FileInputDropzone
      {...props}
      className={fileUploadDropAreaStyles({
        className,
        isDragOver,
        isDropTarget,
        isDisabled,
        isFocusVisible,
      })}
      data-dragover={isDragOver || undefined}
    />
  );
}

export interface FileUploadFileListProps
  extends ComponentProps<'ul'>, VariantProps<typeof fileUploadFileListStyles> {}

export function FileUploadFileList(props: FileUploadFileListProps) {
  const { className, children, ...rest } = props;

  return (
    <ul {...rest} className={fileUploadFileListStyles({ className })}>
      {children}
    </ul>
  );
}

export interface FileUploadFileItemProps
  extends ComponentProps<'li'>, VariantProps<typeof fileUploadFileItemStyles> {
  hasError?: boolean;
}

export function FileUploadFileItem(props: FileUploadFileItemProps) {
  const { className, hasError = false, ...rest } = props;

  return (
    <li
      {...rest}
      className={fileUploadFileItemStyles({ className })}
      data-error={hasError ? 'true' : undefined}
    />
  );
}

export interface FileUploadFileMarkerProps
  extends ComponentProps<'div'>, VariantProps<typeof fileUploadFileMarkerStyles> {}

export function FileUploadFileMarker(props: FileUploadFileMarkerProps) {
  const { className, ...rest } = props;

  return <div {...rest} className={fileUploadFileMarkerStyles({ className })} />;
}

export interface FileUploadFileInfoProps
  extends ComponentProps<'div'>, VariantProps<typeof fileUploadFileInfoStyles> {}

export function FileUploadFileInfo(props: FileUploadFileInfoProps) {
  const { className, ...rest } = props;

  return <div {...rest} className={fileUploadFileInfoStyles({ className })} />;
}

export interface FileUploadFileNameProps
  extends ComponentProps<'span'>, VariantProps<typeof fileUploadFileNameStyles> {}

export function FileUploadFileName(props: FileUploadFileNameProps) {
  const { className, ...rest } = props;

  return <span {...rest} className={fileUploadFileNameStyles({ className })} />;
}

export interface FileUploadFileMetaProps
  extends ComponentProps<'span'>, VariantProps<typeof fileUploadFileMetaStyles> {}

export function FileUploadFileMeta(props: FileUploadFileMetaProps) {
  const { className, ...rest } = props;

  return <span {...rest} className={fileUploadFileMetaStyles({ className })} />;
}

export interface FileUploadViewportOverlayProps
  extends ComponentProps<'div'>, VariantProps<typeof fileUploadViewportOverlayStyles> {}

export function FileUploadViewportOverlay(props: FileUploadViewportOverlayProps) {
  const { children, className, ...rest } = props;

  if (typeof document === 'undefined') {
    return null;
  }

  return createPortal(
    <div {...rest} className={fileUploadViewportOverlayStyles({ className })}>
      {children}
    </div>,
    document.body,
  );
}

export interface FileUploadViewportOverlayMessageProps
  extends ComponentProps<'div'>, VariantProps<typeof fileUploadViewportOverlayMessageStyles> {}

export function FileUploadViewportOverlayMessage(props: FileUploadViewportOverlayMessageProps) {
  const { className, ...rest } = props;

  return <div {...rest} className={fileUploadViewportOverlayMessageStyles({ className })} />;
}

export function useFileUpload(options: UseFileUploadOptions = {}) {
  const {
    accept = '',
    initialFiles = [],
    maxFiles = 1,
    maxFileSize,
    maxTotalSize,
    messages: customMessages,
  } = options;
  const messages = customMessages ?? fileUploadDefaultMessages;
  const inputRef = useRef<HTMLInputElement>(null);
  const selectButtonRef = useRef<HTMLDivElement>(null);
  const maxFileSizeBytes = useMemo(() => parseSize(maxFileSize) ?? null, [maxFileSize]);
  const maxTotalSizeBytes = useMemo(() => parseSize(maxTotalSize) ?? null, [maxTotalSize]);
  const validateFiles = useCallback(
    (fileList: FileInfo[]) =>
      validateFileList(fileList, {
        accept,
        maxFiles,
        maxFileSizeBytes,
        maxTotalSizeBytes,
        messages,
      }),
    [accept, maxFiles, maxFileSizeBytes, maxTotalSizeBytes, messages],
  );
  const [files, setFilesState] = useState<FileInfo[]>(
    () => validateFiles(initialFiles).validatedFiles,
  );
  const [errors, setErrorsState] = useState<string[]>(() => validateFiles(initialFiles).errors);

  useEffect(() => {
    setFilesState((currentFiles) => {
      const { errors: nextErrors, validatedFiles } = validateFiles(currentFiles);
      setErrorsState(nextErrors);
      return validatedFiles;
    });
  }, [validateFiles]);

  const totalSize = files.reduce((sum, file) => sum + file.size, 0);
  const selectionSummarySuffix = `${files.length}-${totalSize}`;
  const isMultiple = maxFiles > 1;
  const hasError = errors.length > 0;

  const setFiles = useCallback(
    (nextFiles: SetStateAction<FileInfo[]>) => {
      setFilesState((currentFiles) => {
        const resolvedFiles = typeof nextFiles === 'function' ? nextFiles(currentFiles) : nextFiles;
        const { errors: nextErrors, validatedFiles } = validateFiles(resolvedFiles);
        setErrorsState(nextErrors);
        return validatedFiles;
      });
    },
    [validateFiles],
  );

  const addFiles = useCallback(
    (newFileList: File[]) => {
      setFilesState((currentFiles) => {
        const filesToAdd = isMultiple ? newFileList : newFileList.slice(0, 1);
        const existingFiles = !isMultiple && currentFiles.length > 0 ? [] : currentFiles;
        const appendedFiles: FileInfo[] = filesToAdd.map((file) => ({
          id: createFileId(),
          errors: [],
          file,
          isExisting: false,
          name: file.name,
          size: file.size,
        }));
        const { errors: nextErrors, validatedFiles } = validateFiles([
          ...existingFiles,
          ...appendedFiles,
        ]);
        setErrorsState(nextErrors);
        return validatedFiles;
      });
    },
    [isMultiple, validateFiles],
  );

  const removeFile = useCallback(
    (fileId: string, index = 0) => {
      const updatedFiles = files.filter((file) => file.id !== fileId);
      const { errors: nextErrors, validatedFiles } = validateFiles(updatedFiles);
      setFilesState(validatedFiles);
      setErrorsState(nextErrors);

      if (typeof document === 'undefined') {
        return;
      }

      requestAnimationFrame(() => {
        if (validatedFiles.length === 0) {
          selectButtonRef.current?.focus();
          return;
        }

        const nextIndex = Math.min(index, validatedFiles.length - 1);
        document.getElementById(`${validatedFiles[nextIndex].id}-remove`)?.focus();
      });
    },
    [files, validateFiles],
  );

  const handleSelectButtonClick = useCallback(() => {
    inputRef.current?.click();
  }, []);

  const handleInputChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      const selectedFiles = Array.from(event.target.files ?? []);
      if (selectedFiles.length > 0) {
        addFiles(selectedFiles);
      }

      if (inputRef.current) {
        inputRef.current.value = '';
      }

      selectButtonRef.current?.focus();
    },
    [addFiles],
  );

  const onDropFiles = useCallback(
    (droppedFiles: File[]) => {
      if (droppedFiles.length > 0) addFiles(droppedFiles);
      selectButtonRef.current?.focus();
    },
    [addFiles],
  );

  return {
    addFiles,
    errors,
    files,
    handleInputChange,
    handleSelectButtonClick,
    hasError,
    inputRef,
    isMultiple,
    maxFileSizeBytes,
    maxTotalSizeBytes,
    messages,
    onDropFiles,
    removeFile,
    selectButtonRef,
    selectionSummarySuffix,
    setErrors: setErrorsState,
    setFiles,
    totalSize,
  };
}

export {
  fileUploadDropAreaStyles,
  fileUploadFileInfoStyles,
  fileUploadFileItemStyles,
  fileUploadFileListStyles,
  fileUploadFileMarkerStyles,
  fileUploadFileMetaStyles,
  fileUploadFileNameStyles,
  fileUploadInputStyles,
  fileUploadStyles,
  fileUploadViewportOverlayMessageStyles,
  fileUploadViewportOverlayStyles,
};
