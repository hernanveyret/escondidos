import React, { useState, useEffect } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form'
import { crearPartida, nuevaPartida, unirseAPartida, guardarPartida  } from '../firebase/auth.js'
import { IoMdArrowBack } from "react-icons/io";
import Fantasmas from './Fantasmas';
import './crearPartida.css';

const CrearPartida = ( { db, idDoc, partidas, setTexto, setIsError } ) => {
  const navigate = useNavigate();
  const { cu } = useParams();
  //console.log(cu)

  const [ onTablero, setOnTablero ] = useState([]);
  const [ tablero, setTablero ] = useState([])
  const [ marcados, setMarcados ] = useState(0);
  const { color } = db || {}
  const { nombre } = db || {}


const isTablero = [
  [{ id: '0' }, { id: 1 }, { id: 2 }, { id: 3 }, { id: 4 }, { id: 5 }, { id: 6 }, { id: 7 }, { id: 8 }, { id: 9 }, { id: 10 }],

  [{ id: 'A' }, { id: 'A1', estado: false, color: 'red', marcianito: false, bloqueado: false, encontrado: false }, { id: 'A2', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'A3', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'A4', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'A5', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'A6', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'A7', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'A8', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'A9', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'A10', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }],

  [{ id: 'B' }, { id: 'B1', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'B2', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'B3', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'B4', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'B5', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'B6', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'B7', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'B8', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'B9', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'B10', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }],

  [{ id: 'C' }, { id: 'C1', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'C2', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'C3', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'C4', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'C5', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'C6', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'C7', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'C8', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'C9', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'C10', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }],

  [{ id: 'D' }, { id: 'D1', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'D2', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'D3', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'D4', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'D5', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'D6', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'D7', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'D8', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'D9', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'D10', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }],

  [{ id: 'E' }, { id: 'E1', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'E2', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'E3', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'E4', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'E5', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'E6', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'E7', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'E8', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'E9', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'E10', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }],

  [{ id: 'F' }, { id: 'F1', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'F2', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'F3', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'F4', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'F5', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'F6', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'F7', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'F8', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'F9', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'F10', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }],

  [{ id: 'G' }, { id: 'G1', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'G2', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'G3', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'G4', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'G5', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'G6', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'G7', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'G8', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'G9', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'G10', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }],

  [{ id: 'H' }, { id: 'H1', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'H2', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'H3', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'H4', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'H5', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'H6', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'H7', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'H8', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'H9', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'H10', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }],

  [{ id: 'I' }, { id: 'I1', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'I2', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'I3', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'I4', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'I5', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'I6', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'I7', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'I8', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'I9', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'I10', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }],

  [{ id: 'J' }, { id: 'J1', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'J2', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'J3', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'J4', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'J5', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'J6', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'J7', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'J8', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'J9', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }, { id: 'J10', estado: false, color: color, marcianito: false, bloqueado: false, encontrado: false }]
];

useEffect(() => {
  if(db.color){
    //console.log(db.color)
    setTablero(isTablero)
  }
},[db])


useEffect(() => {
  if(tablero) setOnTablero(tablero)
},[tablero])

const marcar = (id) => {
  if(marcados === 10) {
    console.log('ya ingreso todos los marcianos')
  }
  if(marcados > 9 ) return
  if(tablero) {   
    setTablero((prev) => {
      const nuevoTablero = prev.map(fila => 
        fila.map(col => 
          col.id === id 
          ? {...col, marcianito: !col.marcianito}
          : col
        )
      )
      return nuevoTablero
    })
  }

}

let sumar = 0

useEffect(() => {
  if(tablero){
    tablero.forEach(fila => {
      fila.forEach(col => {
        if(col.marcianito === true){
          sumar=sumar+1
        }
      })
    })
  }
  setMarcados(sumar);
},[tablero])

  const crear = async (data) => {

    console.log(data)

    // Determina cuando se crea una partida, si el codigo ya existe
    if(cu === 'crear')  {
      const nuevoCodigo = data.codigo      
      console.log(partidas);
      const part = partidas.some(p => p.codigo === nuevoCodigo)
      if(part === true) {
        setTexto('EL codigo ya existe, ingrese otro.');
        setIsError(true);
       console.log('La partida ya existe, cree otra') 
        return
      }
    }

    const guardarJuego = {
      id: crypto.randomUUID(),
      codigo: data.codigo,
      cu : cu,
      estadoDelJuego: true
    }

    const res = await guardarPartida(idDoc, guardarJuego);
    console.log(res)

    const otroJuego = {
      id: crypto.randomUUID(),
      cu: cu,
      nombre: nombre,
      color: color,
      tablero: tablero.flat(), // convierto el arrray en objeto para que lo reconozca firestore
      ready: true,
      cantidadAcertadas: 10,
    }

    try {
        const res = await nuevaPartida(otroJuego, data.codigo, cu)
        console.log(res)
        if( res.ok ) {
          navigate(`/home/jugar/${cu}/${data.codigo}`);
          console.log(res.message)
        }
    } catch (error) {
      console.log('No se creo la nueva base de datos: ', error)
    }

    
    if(cu=== 'crear'){
      const nuevoJuego = {
      id: crypto.randomUUID(),
      cu: cu,
     /* nombre: nombre,*/
     /* color: color,*/
     /* tablero: tablero.flat(), // convierto el arrray en objeto para que lo reconozca firestore*/
     /* ready: true,*/
     /* cantidadAcertadas: 10,*/
     /* pausar: false*/
    }

    console.log(nuevoJuego)
    try {
      const res = await crearPartida(nuevoJuego, data.codigo)
      console.log(res)
      if( res.ok ) {
        navigate(`/home/jugar/crear/${data.codigo}`);
      }
    } catch (error) {
      console.log('Error al crear un juego:', error)
    }
    }else{
      const nuevoJuego = {
      id: crypto.randomUUID(),
      cu: cu,
      /*nombre: nombre,*/
      /*color: color,*/
      /*tablero: tablero.flat(), // convierto el arrray en objeto para que lo reconozca firestore*/
      /*ready: true,*/
      /*cantidadAcertadas: 10,*/
      /*pausar: false*/
    }
    console.log(nuevoJuego)
    try {
      const res = await unirseAPartida(nuevoJuego, data.codigo)
      console.log(res)
      if( res.ok ) {
        navigate(`/home/jugar/unir/${data.codigo}`);
      }
    } catch (error) {
      console.log('error al unirse a un juego')
    }
    }
    
    
    reset()
    
  }

   

  const {
    register,
    reset,
    formState: { errors },
    handleSubmit 
  } = useForm()
  return (
    <div className='contenedor-crear-partida'>
      <div
        className='contenedor-titulo-volver'
      >
        <Link to='/'>
          <IoMdArrowBack color='white' size={25}/>
        </Link>
        { cu === 'crear' ? <h2>Crear partida</h2> : <h2>Unirse a una partida</h2>}
      </div>

      <div
        className='contenedor-formulario-crear-partida'
      >
        <form
          onSubmit={handleSubmit(crear)}
        >          
          <p>Ingrese un codigo de 5 caracteres</p>
          <input 
          type='text' 
          placeholder='Codigo...'
          maxLength={5}
          minLength={5} 
          className='input-crear-partida'
          {...register('codigo', {
                required: {
                  value: true,
                  message:'Ingrese un codigo'
                }
              })
              }
          />
          { errors.codigo?.message && <p className='text-error'>{errors.codigo.message}</p>}       


          
      <div className="tablero">
        <h3 style={{textAlign:'center', color:'yellow'}}>¡Prepará tu flota!</h3>
        <p style={{textAlign:'center', color:'yellow'}}>Ubicá tus 10 marcianitos en el tablero</p>
        <p className='marcador'>{marcados}/10 {marcados === 10 && 'Listo!'}</p>
            {
              onTablero.map((fila, filaIndex) => (
                <div 
                key={filaIndex}
                  className='fila-tablero'
                >
                  {
                    fila.map((casillero, colIndex) => (
                      <div
                        key={casillero.id}
                        onClick={() => {
                          !casillero.estado &&
                            colIndex > 0 && filaIndex > 0 && marcar(casillero.id)
                        }}
                        className={
                          `casillero 
                          ${filaIndex === 0 && 'casillero--guia'}
                          ${colIndex === 0 && 'casillero--guia' }
                          ${colIndex > 0 && filaIndex > 0 && 'casillero--juego'}
                          `}
                      >
                        {casillero.id}
                        { 
                          casillero.marcianito &&
                            <Fantasmas color={color}  className='marciano'/>
                        }
                       
                      </div>
                    ))
                  }
                </div>
              ))
            }

      </div>
        {
          cu === 'crear' ? (
            <button
            type='onSubmit'
            className='btn-crear-partida'
          >
            CREAR
          </button>
          )
          :
          (
          <button
            type='onSubmit'
            className='btn-crear-partida'
          >
            Unise a la partida
          </button>
          )

        }
          
        </form>
      </div>

      </div>




  )
};
export default CrearPartida;