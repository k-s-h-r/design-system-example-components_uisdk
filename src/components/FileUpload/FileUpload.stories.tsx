import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  type FileInfo,
  FileUploadArea,
  FileUploadButtonGroup,
  FileUploadDescription,
  type FileUploadDropAreaType,
  FileUploadDropHint,
  FileUploadErrorMessages,
  FileUploadItems,
  FileUploadLabel,
  FileUploadRoot,
  FileUploadSelectionSummary,
  FileUploadTriggerButton,
  fileUploadDefaultMessages,
} from '@/components/FileUpload';
import { Requirements } from '@/components/FormControl';

const meta = {
  title: 'Component/FileUpload',
  component: FileUploadRoot,
  tags: ['autodocs'],
} satisfies Meta<typeof FileUploadRoot>;

export default meta;

type Story = StoryObj<typeof meta>;

type PlaygroundArgs = {
  accept: string;
  dropAreaType: FileUploadDropAreaType;
  maxFileSize: string;
  maxFiles: number;
  maxTotalSize: string;
};

function createDescription(maxFiles: number, maxFileSize: string, maxTotalSize: string) {
  return (
    <>
      対応ファイル：PNG/JPEG/GIF形式の画像、Excel/Word/PowerPoint/PDF形式のドキュメント
      <br />
      {maxFiles}ファイルまで選択可能。 1ファイルあたり{maxFileSize}まで、合計
      {maxTotalSize}まで
    </>
  );
}

function FileUploadExample(props: PlaygroundArgs & { initialFiles?: FileInfo[] }) {
  const { dropAreaType, initialFiles, maxFileSize, maxFiles, maxTotalSize, ...rest } = props;

  return (
    <FileUploadRoot
      {...rest}
      className='max-w-[48rem] mt-2'
      dropAreaType={dropAreaType}
      initialFiles={initialFiles}
      inputName='file-upload'
      maxFileSize={maxFileSize}
      maxFiles={maxFiles}
      maxTotalSize={maxTotalSize}
      messages={{
        ...fileUploadDefaultMessages,
        error: {
          ...fileUploadDefaultMessages.error,
          invalidType:
            'PNG/JPEG/GIF形式の画像、Excel/Word/PowerPoint/PDF形式のドキュメントだけが選択できます。',
        },
      }}
    >
      <div>
        <FileUploadLabel>参照する画像・ドキュメント</FileUploadLabel>
        <Requirements variant='optional'>※任意</Requirements>
      </div>
      <FileUploadDescription>
        {createDescription(maxFiles, maxFileSize, maxTotalSize)}
      </FileUploadDescription>
      <FileUploadArea>
        <FileUploadButtonGroup>
          <FileUploadTriggerButton size='md'>ファイルを選択</FileUploadTriggerButton>
          <FileUploadDropHint />
        </FileUploadButtonGroup>
      </FileUploadArea>
      <FileUploadSelectionSummary />
      <FileUploadErrorMessages />
      <FileUploadItems existingInputName='file-upload-existing' />
    </FileUploadRoot>
  );
}

const fileUploadArgs = {
  accept: '.png,.jpg,.jpeg,.gif,.xlsx,.xls,.docx,.doc,.pptx,.ppt,.pdf',
  maxFileSize: '5MB',
  maxFiles: 5,
  maxTotalSize: '10MB',
};

const fileUploadArgTypes = {
  maxFiles: { control: { type: 'number', min: 1, step: 1 } },
} satisfies StoryObj<PlaygroundArgs>['argTypes'];

const fileUploadControls = { include: ['maxFiles', 'maxFileSize', 'maxTotalSize'] };

export const Playground: StoryObj<PlaygroundArgs> = {
  name: 'Playground（ノーマルタイプ）',
  argTypes: fileUploadArgTypes,
  args: { ...fileUploadArgs, dropAreaType: 'normal' },
  parameters: { controls: fileUploadControls },
  render: (args) => <FileUploadExample {...args} />,
};

export const FullViewport: StoryObj<PlaygroundArgs> = {
  name: 'Playground（フルビューポートタイプ）',
  argTypes: fileUploadArgTypes,
  args: { ...fileUploadArgs, dropAreaType: 'full-viewport' },
  parameters: {
    controls: fileUploadControls,
    docs: {
      description: { story: 'ドロップエリアが1つだけの画面では、ページ全体にドロップできます。' },
      story: { inline: false },
    },
  },
  render: (args) => <FileUploadExample {...args} />,
};

export const WithExistingFiles: Story = {
  render: () => (
    <FileUploadExample
      {...fileUploadArgs}
      dropAreaType='normal'
      initialFiles={[
        {
          errors: [],
          id: 'file-abc123',
          isExisting: true,
          name: '運転免許証_表面.jpg',
          size: 1887436,
        },
        {
          errors: [],
          id: 'file-def456',
          isExisting: true,
          name: '健康保険証.pdf',
          size: 862208,
        },
        {
          errors: [],
          id: 'file-ghi789',
          isExisting: true,
          name: 'マイナンバーカード_両面.pdf',
          size: 2411724,
        },
      ]}
    />
  ),
};
