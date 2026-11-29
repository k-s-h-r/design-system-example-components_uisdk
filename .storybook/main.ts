import type { StorybookConfig } from '@storybook/react-vite';

const trailingStoryGroupOrder = new Map([
  ['DADS v1', 1],
  ['Deprecated', 2],
]);

const config: StorybookConfig = {
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(js|jsx|mjs|ts|tsx)'],
  addons: [
    '@storybook/addon-docs',
    '@storybook/addon-links',
    '@storybook/addon-a11y',
    '@storybook/addon-themes',
  ],
  framework: {
    name: '@storybook/react-vite',
    options: {},
  },
  storySorts: [
    (a, b) => {
      const aSegments = a.title.split('/');
      const bSegments = b.title.split('/');

      for (let index = 0; index < Math.min(aSegments.length, bSegments.length); index++) {
        const aSegment = aSegments[index];
        const bSegment = bSegments[index];

        if (aSegment !== bSegment) {
          return (
            (trailingStoryGroupOrder.get(aSegment) ?? 0) -
            (trailingStoryGroupOrder.get(bSegment) ?? 0)
          );
        }
      }

      return 0;
    },
  ],
};
export default config;
