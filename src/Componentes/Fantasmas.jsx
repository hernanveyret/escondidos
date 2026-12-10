import React, { useState, useEffect } from 'react';

const Fantasmas = ( { color, alto, ancho, className } ) => {

  return (
    <>
     <svg className={className} width={ancho} height={alto} viewBox="0 0 28 28" xmlns="http://www.w3.org/2000/svg">
  
  <path fill={color} d="
    M4,7 h2 v2 h-2 v-2 Z
    M22,7 h2 v2 h-2 v-2 Z
    M6,9 h2 v2 h-2 v-2 Z
    M20,9 h2 v2 h-2 v-2 Z
    M8,11 h12 v1 h2 v2 h2 v6 h-2 v-4 h-2 v4 h-2 v2 h-2 v-4 h-4 v4 h-2 v-2 h-2 v-4 h-2 v4 h-2 v-6 h2 v-2 h2 v-1 Z
  " />  
  <path fill="#8A0A0A" d="
    M4,9 h2 v2 h-2 v-2 Z
    M22,9 h2 v2 h-2 v-2 Z
    M8,16 h2 v3 h-2 v-3 Z
    M18,16 h2 v3 h-2 v-3 Z
    M10,20 h2 v2 h-2 v-2 Z
    M16,20 h2 v2 h-2 v-2 Z
    M12,18 h4 v2 h-4 v-2 Z
  " />

  
  <path fill="#FFD500" d="
    M11,6 h2 v3 h-2 v-3 Z
    M15,6 h2 v3 h-2 v-3 Z
    M13,8 h2 v4 h-2 v-4 Z
    M12,16 h4 v2 h-4 v-2 Z
    M4,20 h2 v2 h-2 v-2 Z
    M22,20 h2 v2 h-2 v-2 Z
  " />  
  <path fill="#0D0D0D" d="
    M9,12 h3 v3 h-3 v-3 Z
    M16,12 h3 v3 h-3 v-3 Z
  " />  
  <path fill="#FFFFFF" d="
    M10,12 h1 v2 h-1 v-2 Z
    M17,12 h1 v2 h-1 v-2 Z
  " />
</svg>
    </>
  )
}
export default Fantasmas;