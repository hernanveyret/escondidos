import React from 'react';
import './cruz.css'
const Cruz = ({ className }) => {
  return (
    
<svg
  className={className}
  viewBox="0 0 16 16"
  xmlns="http://www.w3.org/2000/svg"
>
  <path
    fill="#EF4444"
    d="
      M2 1 H5 V2 H6 V3 H7 V4
      H9 V3 H10 V2 H11 V1 H14
      V4 H13 V5 H12 V6 H11 V7
      H12 V8 H13 V9 H14 V12
      H11 V11 H10 V10 H9 V9
      H7 V10 H6 V11 H5 V12
      H2 V9 H3 V8 H4 V7
      H5 V6 H4 V5 H3 V4 H2 Z
    "
  />
</svg>

  );
};

export default Cruz;
