import React from 'react';
import { LogoIcon } from '@/components/icons';

const Logo = () => {
  return (
    <div className="flex items-center gap-2">
      <LogoIcon className="h-8 w-8 text-primary" />
      <span className="text-2xl font-headline font-bold text-primary">
        Mehndi Muse
      </span>
    </div>
  );
};

export default Logo;
