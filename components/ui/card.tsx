<<<<<<< HEAD
=======

>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
import React from 'react';
import { cn } from '../../lib/utils';

const Card = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
<<<<<<< HEAD
      className={cn(
        'rounded-xl border bg-card text-card-foreground shadow-sm transition-all duration-300 hover:shadow-md',
        className
      )}
=======
      className={cn('rounded-xl border bg-card text-card-foreground shadow', className)}
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
      {...props}
    />
  )
);
Card.displayName = 'Card';

const CardHeader = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
<<<<<<< HEAD
    <div ref={ref} className={cn('flex flex-col space-y-1.5 p-5', className)} {...props} />
=======
    <div ref={ref} className={cn('flex flex-col space-y-1.5 p-4', className)} {...props} />
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
  )
);
CardHeader.displayName = 'CardHeader';

const CardTitle = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLHeadingElement>>(
  ({ className, ...props }, ref) => (
<<<<<<< HEAD
    <h3 ref={ref} className={cn('font-bold leading-none tracking-tight', className)} {...props} />
=======
    <h3 ref={ref} className={cn('font-semibold leading-none tracking-tight', className)} {...props} />
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
  )
);
CardTitle.displayName = 'CardTitle';

const CardDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p ref={ref} className={cn('text-sm text-muted-foreground', className)} {...props} />
));
CardDescription.displayName = 'CardDescription';

const CardContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
<<<<<<< HEAD
    <div ref={ref} className={cn('p-5 pt-0', className)} {...props} />
=======
    <div ref={ref} className={cn('p-4 pt-0', className)} {...props} />
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
  )
);
CardContent.displayName = 'CardContent';

const CardFooter = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
<<<<<<< HEAD
    <div ref={ref} className={cn('flex items-center p-5 pt-0', className)} {...props} />
=======
    <div ref={ref} className={cn('flex items-center p-4 pt-0', className)} {...props} />
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
  )
);
CardFooter.displayName = 'CardFooter';

<<<<<<< HEAD
export { Card, CardHeader, CardFooter, CardTitle, CardDescription, CardContent };
=======
export { Card, CardHeader, CardFooter, CardTitle, CardDescription, CardContent };
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
