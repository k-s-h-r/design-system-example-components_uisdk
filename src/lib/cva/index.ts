import { cva as baseCva, cx as baseCx, type ClassValue } from 'cva';
import { defineConfig } from 'cva/config';
import { extendTailwindMerge } from 'tailwind-merge';
import { tailwindMergeConfig } from '../tailwind-merge-config';

export const twMerge = extendTailwindMerge(tailwindMergeConfig);

// forced-colors:outline-[Highlight]
export const focusRing = baseCva({
  base: ['outline outline-black outline-offset-2', 'ring ring-yellow-300'],
  variants: {
    isFocusVisible: {
      false: 'outline-0 ring-0',
      true: 'outline-4 ring-2',
    },
  },
});

export const { cva, cx } = defineConfig({
  cx: (...inputs: ClassValue[]) => twMerge(baseCx(...inputs)),
});
