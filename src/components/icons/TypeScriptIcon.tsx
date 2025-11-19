import React from 'react';

const TypeScriptIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 48 48"
    width="48px"
    height="48px"
    {...props}
  >
    <path fill="#1976d2" d="M24,4A20,20,0,1,0,44,24,20,20,0,0,0,24,4Z" />
    <path
      fill="#fff"
      d="M27.5,21.5h-4V32h-3V21.5h-4V19c2.3-0.5,4-1,6-2V12h3V17c2,1,4,1.5,6,2v2.5H27.5z M33.5,21.5v-3c-1.4-0.2-2.7-0.5-4-1v3H33.5z M20.5,19v-3c1.3-0.5,2.6-0.8,4-1v3H20.5z"
    />
  </svg>
);

export default TypeScriptIcon;
