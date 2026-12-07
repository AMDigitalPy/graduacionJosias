import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';

type BaseProps = {
  children: ReactNode;
  variant?: 'primary' | 'outline' | 'ghost';
  size?: 'md' | 'lg';
  className?: string;
};

type ButtonVariantProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type AnchorVariantProps = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

export type GoldButtonProps = ButtonVariantProps | AnchorVariantProps;

export function GoldButton(props: GoldButtonProps) {
  const {
    children,
    variant = 'primary',
    size = 'md',
    className = '',
    ...rest
  } = props;

  const sizeStyles =
    size === 'lg'
      ? 'px-8 py-4 text-xs sm:text-sm tracking-[0.22em]'
      : 'px-6 py-3.5 text-xs tracking-[0.2em]';

  const variantStyles = {
    primary:
      'gold-shimmer-btn font-semibold uppercase rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F3E5AB]',
    outline:
      'border border-[#D4AF37]/55 bg-[#111116]/70 text-[#F3E5AB] uppercase font-medium rounded-sm backdrop-blur-sm transition-all duration-300 hover:border-[#F3E5AB] hover:bg-[#D4AF37]/12 hover:-translate-y-0.5 hover:shadow-[0_10px_30px_rgba(212,175,55,0.16)] active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37]',
    ghost:
      'text-[#D4AF37] uppercase font-medium transition-colors duration-200 hover:text-[#F3E5AB] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37]',
  }[variant];

  const classes = `inline-flex items-center justify-center gap-2.5 cursor-pointer select-none disabled:opacity-50 disabled:pointer-events-none ${sizeStyles} ${variantStyles} ${className}`;

  if ('href' in props && props.href) {
    const anchorProps = rest as AnchorHTMLAttributes<HTMLAnchorElement>;
    return (
      <a href={props.href} className={classes} {...anchorProps}>
        {children}
      </a>
    );
  }

  const buttonProps = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button type={buttonProps.type ?? 'button'} className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
