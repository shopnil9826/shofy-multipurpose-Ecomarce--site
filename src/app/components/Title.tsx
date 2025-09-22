import React, { ReactNode } from 'react';
import { twMerge } from 'tailwind-merge';

interface Props {
  children: ReactNode;
  ClassName?: string;
}
 const Title = ({ children, ClassName }: Props) => {
  return (
    <h2 className={twMerge("text-xl font-semibold flex items-center", ClassName)}>
      {children}
    </h2>
  );
};

export default Title;