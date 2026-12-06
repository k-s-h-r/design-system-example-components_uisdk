import type { ComponentProps, ReactNode } from 'react';
import { twMerge } from '../utils';

export type HeaderContainerProps = Omit<ComponentProps<'header'>, 'children'> & {
  logo: ReactNode;
  navigation?: ReactNode;
  utilities?: ReactNode;
  mobileMenuButton?: ReactNode;
  mobileMenu?: ReactNode;
  wideLayout?: 'full' | 'slim';
};

export function HeaderContainer({
  logo,
  navigation,
  utilities,
  mobileMenuButton,
  mobileMenu,
  wideLayout = 'full',
  className,
  ...props
}: HeaderContainerProps) {
  return (
    <header
      className={twMerge('border-b border-solid-gray-420 bg-white text-solid-gray-900', className)}
      {...props}
    >
      <div className='mx-auto max-w-7xl px-4 md:px-6'>
        <div className='flex items-center gap-4 py-3'>
          <div className='min-w-0'>{logo}</div>
          {wideLayout === 'slim' && navigation && (
            <div className='hidden min-w-0 flex-1 lg:block'>{navigation}</div>
          )}
          {utilities && (
            <div className='ms-auto flex flex-wrap items-center gap-2'>{utilities}</div>
          )}
          {mobileMenuButton && (
            <div className={twMerge('shrink-0 lg:hidden', !utilities && 'ms-auto')}>
              {mobileMenuButton}
            </div>
          )}
        </div>
        {wideLayout === 'full' && navigation && <div className='hidden lg:block'>{navigation}</div>}
        {mobileMenu && <div className='lg:hidden'>{mobileMenu}</div>}
      </div>
    </header>
  );
}
