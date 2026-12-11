import React, { useState } from 'react';
import { IoMdClose } from "react-icons/io";
import { RiErrorWarningLine } from "react-icons/ri";
import './error.css';

const Error = ({ texto, setTexto, setIsError }) => {

  return (
    <div className='contenedor-error'>
      <button
        type='button'
        className='btn-cerrar-error'
        onClick={() => { 
          setTexto('');
          setIsError(false)
        }}
      >
        <IoMdClose color='white' size={25}/>
      </button>
      <p style={{fontWeight:'bold'}}><RiErrorWarningLine color='white' size={18}/> Error</p>
      <div>
        <p>{texto}</p>
      </div>
    </div>
  )
};
export default Error;