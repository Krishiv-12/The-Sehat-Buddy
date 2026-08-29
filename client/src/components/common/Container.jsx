import { cn } from '../../utils/cn';

export const Container = ({ children, className }) => {
  return (
    <div
      className={cn(
        'mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-8',
        className
      )}
    >
      {children}
    </div>
  );
};