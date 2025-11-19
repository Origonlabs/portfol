import React from 'react';

const NextJsIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 128 128"
    width="48px"
    height="48px"
    {...props}
  >
    <circle cx="64" cy="64" r="64" fill="black" />
    <path
      d="M106.3,37.3a2,2,0,0,0-2,1.3L70.4,98.7a2,2,0,0,0,2,2.7H80a2,2,0,0,0,2-1.3L104.2,49a2,2,0,0,0-2-2.7H93.3a2,2,0,0,0-1.7,1l-7.9,18.8-15.6-35a2,2,0,0,0-1.8-1.1H29.3l37,82.1a2,2,0,0,0,1.8,1.1H76a2,2,0,0,0,1.8-1.1L109.6,39a2,2,0,0,0-1.3-3.6Z"
      fill="white"
    />
  </svg>
);

export default NextJsIcon;
