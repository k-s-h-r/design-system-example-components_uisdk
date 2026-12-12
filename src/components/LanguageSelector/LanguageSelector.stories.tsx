import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  LanguageSelector,
  LanguageSelectorArrowIcon,
  LanguageSelectorButton,
  LanguageSelectorGlobeIcon,
  LanguageSelectorMenu,
  LanguageSelectorMenuItem,
} from '@/components/LanguageSelector';

const meta = {
  title: 'Component/LanguageSelector',
  component: LanguageSelector,
  tags: ['autodocs'],
  args: {
    children: null,
  },
} satisfies Meta<typeof LanguageSelector>;

export default meta;

type Story = StoryObj<typeof meta>;

const exampleLanguages = [
  { code: 'ja', name: '日本語', url: 'https://www.digital.go.jp/' },
  { code: 'en', name: 'English', url: 'https://www.digital.go.jp/en' },
  { code: 'zh-cn', name: '简体中文', url: '#' },
  { code: 'zh-tw', name: '繁体中文', url: '#' },
  { code: 'ko', name: '한국어', url: '#' },
  { code: 'es', name: 'Español', url: '#' },
] as const;

type PlaygroundArgs = {
  orientation: 'horizontal' | 'vertical';
  isCondensed: boolean;
  currentLanguage: (typeof exampleLanguages)[number]['code'];
  isDisabled: boolean;
};

export const Playground: StoryObj<PlaygroundArgs> = {
  args: {
    orientation: 'horizontal',
    isCondensed: false,
    currentLanguage: 'ja',
    isDisabled: false,
  },
  argTypes: {
    orientation: { control: 'radio', options: ['horizontal', 'vertical'] },
    isCondensed: { control: 'boolean' },
    currentLanguage: { control: 'select', options: exampleLanguages.map(({ code }) => code) },
    isDisabled: { control: 'boolean' },
  },
  parameters: {
    controls: { include: ['orientation', 'isCondensed', 'currentLanguage', 'isDisabled'] },
  },
  render: ({ orientation, isCondensed, currentLanguage, isDisabled }) => (
    <div className='h-80'>
      <LanguageSelector>
        <LanguageSelectorButton orientation={orientation} isDisabled={isDisabled}>
          <LanguageSelectorGlobeIcon />
          <span>Language</span>
          <LanguageSelectorArrowIcon />
        </LanguageSelectorButton>
        <LanguageSelectorMenu isCondensed={isCondensed}>
          {exampleLanguages.map(({ code, name, url }) => (
            <LanguageSelectorMenuItem
              key={code}
              id={code}
              href={url}
              hrefLang={code}
              lang={code}
              isCurrent={code === currentLanguage}
              isCondensed={isCondensed}
              textValue={name}
            >
              {name}
            </LanguageSelectorMenuItem>
          ))}
        </LanguageSelectorMenu>
      </LanguageSelector>
    </div>
  ),
};

export const Example: Story = {
  render: () => (
    <div className='h-80'>
      <LanguageSelector>
        <LanguageSelectorButton>
          <LanguageSelectorGlobeIcon />
          <span>Language</span>
          <LanguageSelectorArrowIcon />
        </LanguageSelectorButton>
        <LanguageSelectorMenu>
          {exampleLanguages.map((lang) => (
            <LanguageSelectorMenuItem
              href={lang.url}
              id={lang.code}
              hrefLang={lang.code}
              lang={lang.code}
              isCurrent={lang.code === 'ja'}
              key={lang.code}
              textValue={lang.name}
            >
              {lang.name}
            </LanguageSelectorMenuItem>
          ))}
        </LanguageSelectorMenu>
      </LanguageSelector>
    </div>
  ),
};

export const WithoutLabel: Story = {
  render: () => (
    <div className='h-80'>
      <LanguageSelector>
        <LanguageSelectorButton orientation='vertical'>
          <LanguageSelectorGlobeIcon />
          <span>Language</span>
          <LanguageSelectorArrowIcon />
        </LanguageSelectorButton>
        <LanguageSelectorMenu>
          {exampleLanguages.map((lang) => (
            <LanguageSelectorMenuItem
              href={lang.url}
              id={lang.code}
              hrefLang={lang.code}
              lang={lang.code}
              isCurrent={lang.code === 'ja'}
              key={lang.code}
              textValue={lang.name}
            >
              {lang.name}
            </LanguageSelectorMenuItem>
          ))}
        </LanguageSelectorMenu>
      </LanguageSelector>
    </div>
  ),
};
