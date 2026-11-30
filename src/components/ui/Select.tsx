import { forwardRef, type ComponentPropsWithoutRef } from 'react';

type SelectProps = ComponentPropsWithoutRef<'select'>;

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  function Select({ children, className = '', ...props }, ref) {
    return (
      <div className="">
        <select
          {...props}
          ref={ref}
          className={` ${className}`}
        >
          {children}
        </select>

        <span className="" aria-hidden="true" />
      </div>
    );
  },
);