import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion'
import { IoMdClose } from "react-icons/io";
import { FaRegEye } from "react-icons/fa";
import { FaRegEyeSlash } from "react-icons/fa";

import Loader from './Loader.jsx';

import { crearCuentaEmail } from '../firebase/auth.js'
import './crearCuenta.css'

const CrearCuenta = () => {
  const [ color, setColor ] = useState(null);
  const [ abrirOjo, setAbrirOjo ] = useState(false);
  const [ isLoader, setIsLoader ] = useState(false);

  useEffect(() => {
    if(color) console.log(color)
  },[color])

  const coloresUser = [
    "#0000FF",
    "#FACC15",  
    "#22C55E",  
    "#EC4899",  
    "#EF4444",    
    "#8B5CF6",    
    "#F97316",
    "#FFFFFF"
  ]

  const {
    register,
    reset,
    handleSubmit,
    setValue,
    formState: { errors }  
  } = useForm();

  const crear = async (data) => {
    setIsLoader(true)

    if(data.password === data.repetirPassword) {

      const nuevoJugador = {     
      nombre: data.nombre.toLowerCase(),
      color: color || "#F97316",
      mail: data.mail.toLowerCase(),
      pass: data.password,
      puntos: 0
    }
      console.log(nuevoJugador);

      const res = await crearCuentaEmail(nuevoJugador);
     if(res.ok){
      setIsLoader(false)
     }else{
      setIsLoader(false)
     }

    }else{
      console.log('La contraseñas no coinciden')
    }    
  }

  return (
    <div className='contenedor-crear-cuenta'>
      <div
              className='formulario-login'
            >
              <h2>Crea tu cuenta</h2>
            
              <form
                onSubmit={handleSubmit(crear)}
              >
                 <input 
                  type="text" 
                  placeholder='Nombre...'
                  className='input-email'
                  {...register('nombre', {
                    required: {
                      value: true,
                      message:'Campo obligatorio'
                    }
                  })
                  }                
                />
                { errors.nombre?.message && <p className='text-error'>{errors.nombre.message}</p>}

                <div
                  className='contenedor-colores'
                >
                  <p>Seleccione su color</p>
                  <div
                    className='colores-users'
                  >
                    {
                      coloresUser.map((c, i) => (
                        <motion.button
                        key={i}
                        type='button'
                        className={`btn-color-user ${color === c ? 'seleccionado' : ''}`}
                        onClick={() => setColor(c)}
                          style={{
                            width: '30px',
                            height: '30px',
                            background: c,
                            border: 'none'
                          }}
                        ></motion.button>
                      ) )
                    }
                  </div>
                </div>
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
                { errors.password?.message && <p className='text-error'>{errors.password.message}</p>}
                <input               
                    type={abrirOjo ? 'text': 'password'} 
                    className='input-password'
                    placeholder='Repetir contraseña...'              
                      {...register('repetirPassword', {
                        required: {
                          value: true,
                          message:'Campo obligatorio'
                        }
                      })
                      }
                    />
                  { errors.repetirPassword?.message && <p className='text-error'>{errors.repetirPassword.message}</p>}      
                <button
                  className='btn-cargar'
                  type='submit'
                  >
                   {
                    !isLoader 
                    ?
                    'CARGAR'
                    :
                    <Loader />
                  }
                </button>
              </form>
              <Link to='/login'>Volver</Link>
            </div>

    </div>
  )
};
export default CrearCuenta;