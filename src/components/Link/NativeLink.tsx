import { type ComponentProps, createElement } from 'react';

export interface NativeLinkProps extends ComponentProps<'a'> {
  isDisabled?: boolean;
  onPress?: () => void;
}

export function NativeLink({
  href,
  isDisabled,
  'aria-disabled': ariaDisabled,
  onPress,
  onClick,
  ...props
}: NativeLinkProps) {
  const disabled = isDisabled || ariaDisabled === true || ariaDisabled === 'true';

  if (disabled) {
    return createElement('a', {
      ...props,
      'aria-disabled': true,
      role: props.role ?? 'link',
      tabIndex: -1,
    });
  }

  return (
    <a
      {...props}
      href={href}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) onPress?.();
      }}
    />
  );
}
