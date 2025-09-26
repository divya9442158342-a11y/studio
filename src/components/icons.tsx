import type { SVGProps } from 'react';

export const LogoIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M14.28 21.82c-1.72.63-3.63.31-5.1-.74-2.22-1.58-3.41-4.2-3.18-6.92.23-2.72 1.83-5.12 4.15-6.23 2.32-1.1 5-1.02 7.22.22" />
    <path d="M15.5 13.5c.3.3.3.8 0 1.1l-2.6 2.6c-.3.3-.8.3-1.1 0" />
    <path d="M12.5 10.5c.3.3.3.8 0 1.1l-2.6 2.6c-.3.3-.8.3-1.1 0" />
    <path d="M18.8 11.2c.3.3.3.8 0 1.1l-2.6 2.6c-.3.3-.8.3-1.1 0" />
    <path d="M21.5 5.5c.3.3.3.8 0 1.1l-2.6 2.6c-.3.3-.8.3-1.1 0" />
    <path d="m2 2 4.37 4.37" />
    <path d="M8.5 2.5c.3-.3.8-.3 1.1 0l2.6 2.6c.3.3.3.8 0 1.1" />
  </svg>
);

const CategoryIconWrapper = ({ children, ...props }: SVGProps<SVGSVGElement> & { children: React.ReactNode }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    {children}
  </svg>
);

export const IndianCategoryIcon = (props: SVGProps<SVGSVGElement>) => (
  <CategoryIconWrapper {...props}>
    <circle cx="12" cy="12" r="10" />
    <path d="M12 18a6 6 0 0 0 0-12" />
    <path d="M12 18a6 6 0 0 1 0-12" />
    <path d="M12 2v2" />
    <path d="M12 20v2" />
    <path d="m4.93 4.93 1.41 1.41" />
    <path d="m17.66 17.66 1.41 1.41" />
    <path d="m2 12 h2" />
    <path d="m20 12 h2" />
    <path d="m4.93 19.07 1.41-1.41" />
    <path d="m17.66 6.34 1.41-1.41" />
  </CategoryIconWrapper>
);

export const ArabicCategoryIcon = (props: SVGProps<SVGSVGElement>) => (
  <CategoryIconWrapper {...props}>
    <path d="M2 12c4-4 8 4 12 0 4-4 8 4 12 0" />
    <path d="M2 20c4-4 8 4 12 0 4-4 8 4 12 0" />
    <path d="M6 8c-2 2 0 6 0 6" />
    <path d="M18 16c2-2 0-6 0-6" />
  </CategoryIconWrapper>
);

export const PakistaniCategoryIcon = (props: SVGProps<SVGSVGElement>) => (
  <CategoryIconWrapper {...props}>
    <path d="M12 2l-2.5 5L4 7l4 3.5-1.5 5.5L12 13l5.5 3-1.5-5.5L20 7l-5.5-.5z" />
    <circle cx="12" cy="12" r="10" strokeDasharray="2 6" />
  </CategoryIconWrapper>
);

export const IndoArabicCategoryIcon = (props: SVGProps<SVGSVGElement>) => (
  <CategoryIconWrapper {...props}>
    <path d="M2 12s4-5 10-5 10 5 10 5-4 5-10 5-10-5-10-5Z" />
    <path d="M12 12c-1.5 0-4-1-4-4" />
    <path d="M12 12c1.5 0 4 1 4 4" />
  </CategoryIconWrapper>
);

export const MoroccanCategoryIcon = (props: SVGProps<SVGSVGElement>) => (
  <CategoryIconWrapper {...props}>
    <path d="M12 2l4 4-4 4-4-4 4-4z" />
    <path d="M2 12l4 4-4 4-4-4 4-4z" />
    <path d="M22 12l-4 4 4 4 4-4-4-4z" />
    <path d="M12 12l2 2-2 2-2-2 2-2z" />
  </CategoryIconWrapper>
);
