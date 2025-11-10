
import { SVGProps } from 'react';

export function NutriScanIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 2a5 5 0 0 0-5 5v2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V11a2 2 0 0 0-2-2h-2V7a5 5 0 0 0-5-5z" />
      <path d="M12 2v5" />
      <path d="M15 7.5a3 3 0 0 1-6 0" />
      <path d="M17 14h-2" />
      <path d="M9 18h6" />
    </svg>
  );
}
