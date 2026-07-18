'use client';

import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';

import * as React from 'react';

import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center whitespace-nowrap rounded-base text-sm font-base ring-offset-white transition-spring duration-300 gap-2 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-border focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default:
          'text-main-foreground bg-main border-2 border-border shadow-shadow hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0px_0px_var(--shadow)] active:translate-x-1 active:translate-y-1 active:shadow-none',
        noShadow:
          'text-main-foreground bg-main border-2 border-border active:scale-[0.97]',
        neutral:
          'bg-secondary-background text-foreground border-2 border-border shadow-shadow hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0px_0px_var(--shadow)] active:translate-x-1 active:translate-y-1 active:shadow-none',
        reverse:
          'text-main-foreground bg-main border-2 border-border hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0px_0px_var(--shadow)] active:translate-x-1 active:translate-y-1 active:shadow-none',
        destructive:
          'bg-red-600 text-white border-2 border-border shadow-shadow hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0px_0px_var(--shadow)] hover:bg-red-700 active:translate-x-1 active:translate-y-1 active:shadow-none',
        muted:
          'bg-muted text-muted-foreground border-2 border-border shadow-shadow hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0px_0px_var(--shadow)] hover:bg-muted/80 active:translate-x-1 active:translate-y-1 active:shadow-none',
        alert:
          'bg-danger text-danger-foreground font-bold border-2 border-border shadow-shadow ring-2 ring-danger/50 animate-pulse hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0px_0px_var(--shadow)] hover:bg-danger/90 active:translate-x-1 active:translate-y-1 active:shadow-none'
      },
      size: {
        default: 'h-10 px-4 py-2',
        sm: 'h-9 px-3',
        lg: 'h-11 px-8',
        icon: 'size-10'
      }
    },
    defaultVariants: {
      variant: 'default',
      size: 'default'
    }
  }
);

function Button({
  className,
  variant,
  size,
  asChild = false,
  onClick,
  ...props
}: React.ComponentProps<'button'> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const [clicked, setClicked] = React.useState(false);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    setClicked(true);
    setTimeout(() => setClicked(false), 300);
    if (onClick) {
      onClick(e);
    }
  };

  const Comp = asChild ? Slot : 'button';

  return (
    <Comp
      data-slot="button"
      data-clicked={clicked}
      className={cn(buttonVariants({ variant, size, className }))}
      onClick={handleClick}
      {...props}
    />
  );
}

export { Button, buttonVariants };
