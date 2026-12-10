import React, { useState, useEffect } from 'react';
import { useForm } from "react-hook-form";

import { IoMdClose } from "react-icons/io";
import { FaRegEye } from "react-icons/fa";
import { FaRegEyeSlash } from "react-icons/fa";
import { Link } from 'react-router-dom';

import { loginConMail } from '../firebase/auth.js'
import Loader from './Loader.jsx'

import "./login.css";

const Login = () => {
  const [ abrirOjo, setAbrirOjo ] = useState(false);
  const [ isLoader, setIsLoader ] = useState(false);
 const {
   register,
   reset,
   handleSubmit,
   setValue,
   formState: { errors }  
 } = useForm()

 const entrar = async (data) => {
  console.log(data)
  setIsLoader(true)

  const res = await loginConMail(data)
  if(res.ok){
    setIsLoader(false)
  }else{
    setIsLoader(false)
  }
 }

  return (
    <div className='contenedor-form-login'>        
      <div
        className='formulario-login'
      >
        <h2>Logueate</h2>
        <form
          onSubmit={handleSubmit(entrar)}
        >
          <input 
            type="email" 
            placeholder='Email...'
            className='input-email'
            {...register('mail', {
              required: {
                value: true,
                message:'Campo obligatorio'
              }
            })
            }                
          />
          { errors.mail?.message && <p className='text-error'>{errors.mail.message}</p>}
          <span>
            <input               
              type={abrirOjo ? 'text': 'password'} 
              className='input-password'
              placeholder='Contraseña...'              
                {...register('password', {
                  required: {
                    value: true,
                    message:'Campo obligatorio'
                  }
                })
                }
              />
            <button
              type='button'
              onClick={() => setAbrirOjo(!abrirOjo)}
            >
            { abrirOjo ? <FaRegEyeSlash /> :<FaRegEye /> }
            </button>
            
          </span>

          <button
            className='btn-cargar'
            type='submit'
            > 
            {
              !isLoader 
              ?
              'ENTRAR'
              :
              <Loader />
            }
            
          </button>
        </form>
        <Link to='/registro'>¿ No tenes cuenta ?</Link>
      </div>
    </div>
  )
};
export default Login;