import type { VariantProps } from 'tailwind-variants';
import { buttonStyles } from '../Button';
import { NativeLink as Link, type NativeLinkProps as LinkProps } from '../Link/NativeLink';

export interface ButtonLinkProps extends LinkProps, VariantProps<typeof buttonStyles> {}

const ButtonLink = (props: ButtonLinkProps) => {
  const { className, variant, size, ...rest } = props;
  return <Link className={buttonStyles({ className, variant, size })} {...rest} />;
};

export { ButtonLink };
