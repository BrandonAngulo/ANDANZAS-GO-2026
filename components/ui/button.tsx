import React from 'react';
import { cn } from '../../lib/utils';

const buttonVariants = {
<<<<<<< HEAD
  base: 'inline-flex items-center justify-center rounded-lg text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 active:scale-95',
  variants: {
    variant: {
      default: 'bg-primary text-primary-foreground shadow hover:bg-primary/90 hover:shadow-md hover:shadow-primary/20',
      destructive: 'bg-destructive text-destructive-foreground hover:bg-destructive/90 shadow-sm',
      outline: 'border border-input bg-background hover:bg-accent hover:text-accent-foreground',
      secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
      ghost: 'hover:bg-accent hover:text-accent-foreground hover:bg-muted',
=======
  base: 'inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
  variants: {
    variant: {
      default: 'bg-primary text-primary-foreground hover:bg-primary/90',
      destructive: 'bg-destructive text-destructive-foreground hover:bg-destructive/90',
      outline: 'border border-input bg-background hover:bg-accent hover:text-accent-foreground',
      secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
      ghost: 'hover:bg-accent hover:text-accent-foreground',
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
      link: 'text-primary underline-offset-4 hover:underline',
    },
    size: {
      default: 'h-10 px-4 py-2',
<<<<<<< HEAD
      sm: 'h-9 rounded-md px-3 text-xs',
      lg: 'h-11 rounded-md px-8 text-base',
=======
      sm: 'h-9 rounded-md px-3',
      lg: 'h-11 rounded-md px-8',
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
      icon: 'h-10 w-10',
    },
  },
};

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: keyof typeof buttonVariants.variants.variant;
  size?: keyof typeof buttonVariants.variants.size;
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'default', size = 'default', asChild = false, children, ...props }, ref) => {
    if (asChild) {
      const child = React.Children.only(children);
      if (React.isValidElement(child)) {
<<<<<<< HEAD
=======
        // FIX: The props passed to `React.cloneElement` are cast to `any` to resolve a TypeScript overload error.
        // This is necessary because TypeScript has difficulty inferring the props of the child element,
        // especially with the special `ref` prop.
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
        return React.cloneElement(child, {
          ...props,
          ref,
          className: cn(
            buttonVariants.base,
            buttonVariants.variants.variant[variant],
            buttonVariants.variants.size[size],
            className,
<<<<<<< HEAD
=======
            // FIX: Cast child.props to access className, as it's typed as unknown for safety.
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
            (child.props as { className?: string; }).className
          ),
        } as any);
      }
      return <>{children}</>;
    }
    
    return (
      <button
        className={cn(
          buttonVariants.base,
          buttonVariants.variants.variant[variant],
          buttonVariants.variants.size[size],
          className
        )}
        ref={ref}
        {...props}
      >{children}</button>
    );
  }
);
Button.displayName = 'Button';

export { Button };