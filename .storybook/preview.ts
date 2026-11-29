import type { Preview } from '@storybook/react';
import { themes } from 'storybook/theming';
import '../src/index.css';

if (typeof document !== 'undefined') document.documentElement.lang = 'ja';

const hiddenProps = /^aria-|^on[A-Z]/;

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {},
      exclude: hiddenProps,
    },
    docs: {
      // Docs pages use the app's global typography colors, so forcing Storybook's
      // dark docs theme makes the content unreadable without a dedicated dark palette.
      theme: themes.light,
      controls: { exclude: hiddenProps },
      argTypes: { exclude: hiddenProps },
    },
  },
};

export default preview;
