'use client';

import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from '@ui-sdk/react/collapsible';
import { type ComponentProps, type ReactNode, useLayoutEffect, useRef, useState } from 'react';
import { MenuList, MenuListButton, MenuListItem, MenuListLink } from '../MenuList';
import { tv, twMerge } from '../utils';

export type MobileMenuLink = Omit<ComponentProps<typeof MenuListLink>, 'children'> & {
  kind: 'link';
  label: ReactNode;
};

export type MobileMenuGroup = {
  kind: 'group';
  id: string;
  label: ReactNode;
  links: readonly [MobileMenuLink, ...MobileMenuLink[]];
};

export type MobileMenuItem = MobileMenuLink | MobileMenuGroup;

export type MobileMenuProps = Omit<ComponentProps<'nav'>, 'children' | 'aria-label'> & {
  'aria-label': string;
  items: readonly MobileMenuItem[];
  variant?: 'accordion' | 'slide';
  backLabel?: string;
};

const chevronStyles = tv({
  base: 'size-4 shrink-0',
  variants: {
    direction: {
      forward: 'rtl:rotate-180',
      back: 'rotate-180 rtl:rotate-0',
      down: 'rotate-90 group-data-open:-rotate-90',
    },
  },
});

function Chevron({ direction }: { direction: 'forward' | 'back' | 'down' }) {
  return (
    <svg
      aria-hidden='true'
      className={chevronStyles({ direction })}
      viewBox='0 0 16 16'
      fill='none'
    >
      <path d='m6 3 5 5-5 5' stroke='currentColor' strokeWidth='1.5' />
    </svg>
  );
}

function LinkEntry({ kind: _kind, label, ...props }: MobileMenuLink) {
  return <MenuListLink {...props}>{label}</MenuListLink>;
}

function LinkEntries({ links }: { links: readonly MobileMenuLink[] }) {
  return links.map((link) => (
    <MenuListItem key={link.href}>
      <LinkEntry {...link} />
    </MenuListItem>
  ));
}

function AccordionMenu({ items }: Pick<MobileMenuProps, 'items'>) {
  return (
    <MenuList>
      {items.map((item) =>
        item.kind === 'link' ? (
          <MenuListItem key={item.href}>
            <LinkEntry {...item} />
          </MenuListItem>
        ) : (
          <MenuListItem key={item.id}>
            <Collapsible defaultOpen={item.links.some((link) => link['aria-current'] === 'page')}>
              <CollapsibleTrigger
                render={<MenuListButton className='group' endIcon={<Chevron direction='down' />} />}
              >
                {item.label}
              </CollapsibleTrigger>
              <CollapsiblePanel render={<MenuList className='bg-solid-gray-50 ps-4' />}>
                <LinkEntries links={item.links} />
              </CollapsiblePanel>
            </Collapsible>
          </MenuListItem>
        ),
      )}
    </MenuList>
  );
}

function SlideMenu({ items, backLabel }: Pick<MobileMenuProps, 'items'> & { backLabel: string }) {
  const [activeId, setActiveId] = useState<string>();
  const trigger = useRef<HTMLButtonElement>(null);
  const back = useRef<HTMLButtonElement>(null);
  const activeItem = items.find((item) => item.kind === 'group' && item.id === activeId);
  const activeGroup = activeItem?.kind === 'group' ? activeItem : undefined;
  const hasActiveGroup = Boolean(activeGroup);

  useLayoutEffect(() => {
    if (hasActiveGroup) {
      back.current?.focus();
    } else {
      trigger.current?.focus();
    }
  }, [hasActiveGroup]);

  return (
    <>
      <MenuList hidden={hasActiveGroup}>
        {items.map((item) =>
          item.kind === 'link' ? (
            <MenuListItem key={item.href}>
              <LinkEntry {...item} />
            </MenuListItem>
          ) : (
            <MenuListItem key={item.id}>
              <MenuListButton
                endIcon={<Chevron direction='forward' />}
                onClick={(event) => {
                  trigger.current = event.currentTarget;
                  setActiveId(item.id);
                }}
              >
                {item.label}
              </MenuListButton>
            </MenuListItem>
          ),
        )}
      </MenuList>
      {activeGroup && (
        <div className='motion-safe:animate-in motion-safe:slide-in-from-right-4 motion-safe:duration-150 rtl:motion-safe:slide-in-from-left-4'>
          <MenuListButton
            ref={back}
            startIcon={<Chevron direction='back' />}
            onClick={() => setActiveId(undefined)}
          >
            {backLabel}
          </MenuListButton>
          <p className='border-y border-solid-gray-420 px-4 py-2 text-dns-16B-130'>
            {activeGroup.label}
          </p>
          <MenuList>
            <LinkEntries links={activeGroup.links} />
          </MenuList>
        </div>
      )}
    </>
  );
}

export function MobileMenu({
  items,
  variant = 'accordion',
  backLabel = '戻る',
  className,
  ...props
}: MobileMenuProps) {
  return (
    <nav {...props} className={twMerge('bg-white py-2 text-solid-gray-900', className)}>
      {variant === 'slide' ? (
        <SlideMenu items={items} backLabel={backLabel} />
      ) : (
        <AccordionMenu items={items} />
      )}
    </nav>
  );
}
