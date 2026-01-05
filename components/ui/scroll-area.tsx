<<<<<<< HEAD
=======

>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
import React from 'react';
import { cn } from '../../lib/utils';

const ScrollArea = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, children, ...props }, ref) => {
  return (
    <div
      ref={ref}
<<<<<<< HEAD
      className={cn('overflow-auto', className)}
      {...props}
    >
      {children}
=======
      className={cn('relative overflow-hidden h-full', className)}
      {...props}
    >
      <div className="h-full w-full overflow-auto">{children}</div>
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
    </div>
  );
});
ScrollArea.displayName = 'ScrollArea';

<<<<<<< HEAD
export { ScrollArea };
=======
export { ScrollArea };
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
