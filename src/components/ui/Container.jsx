import { twMerge } from 'tailwind-merge';
import { clsx } from 'clsx';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export function Container({ className, children, as: Component = 'div', ...props }) {
  return (
    <Component
      className={cn(
        'w-full max-w-[2400px] mx-auto px-[clamp(1rem,3.5vw,5rem)]',
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
