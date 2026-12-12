import React, { useState, useEffect }  from 'react';
import { useParams, Link } from 'react-router-dom';
import { actualizarPartida, pausarGame } from '../firebase/auth.js';
import { IoMdArrowBack } from "react-icons/io";
import { IoMdPause } from "react-icons/io";
import { FaPlay } from "react-icons/fa";
import ModalResultado from './ModalResultado';
import Cruz from './Cruz.jsx';
import Fantasmas from './Fantasmas.jsx';
import './jugar.css';

const Jugar = ({ db, partidas, dbPartidas, isPausa, setIsPausa }) => {
  
  const { cu, codigo } = useParams();
  const [ jugadorActivo, setJugadorActivo] = useState([]);
  const [ rival, setRival ] = useState([]);
  const [ tablero, setTablero ] = useState([]);
  

   useEffect(() => {
    if(dbPartidas){
      //console.log(dbPartidas)
      //console.log(dbPartidas[codigo]?.crear.pausar)
      //console.log(dbPartidas[codigo]?.unir.pausar)    
      //console.log(dbPartidas[codigo]?.pausa.pausar)    
    
    }
  },[dbPartidas])

   useEffect(() => {

    if(Object.keys(dbPartidas).length > 0) {       
      
      const pause = dbPartidas[codigo]?.pausa.pausar
      setIsPausa(pause)

      if(cu === 'crear'){
        const creador = dbPartidas[codigo]?.crear
        const unido = dbPartidas[codigo]?.unir        
        setJugadorActivo(creador);
        setRival(unido); 
        }else{
          const creador = dbPartidas[codigo]?.crear
          const unido = dbPartidas[codigo]?.unir          
          setJugadorActivo(unido)
          setRival(creador);        
        }          
    }
  },[dbPartidas]),  

useEffect(() => {

  const actualizar = async () => {

    if (!jugadorActivo || !rival || !rival.tablero) return;

    const datos = {
      id: rival.id,
      color: rival.color,
      cu: rival.cu,
      nombre: rival.nombre,
      tablero: rival.tablero,
      cantidadAcertadas: rival.cantidadAcertadas,
    };

    try {
      let res;

      if (cu === 'crear') {
        res = await actualizarPartida(codigo, 'unir', datos);
      } else {
        res = await actualizarPartida(codigo, 'crear', datos);
      }

    } catch (error) {
      console.error('Error al actualizar partida:', error);
    }
  };

  actualizar();

}, [jugadorActivo, rival, cu, codigo]);

  useEffect(() => {
    if(jugadorActivo || rival ){
      
      let isTablero = [];
      if (rival?.tablero) {
      for (let i = 0; i < 11; i++) {
      isTablero.push(rival.tablero.slice(i * 11, (i + 1) * 11));
      }
      setTablero(isTablero)
    }
    }
  },[rival, jugadorActivo])
/*
useEffect(() => {
  if(jugadorActivo || rival ){
     console.log('jugador activo: ', jugadorActivo?.nombre, jugadorActivo?.cantidadAcertadas)
     console.log('jugador rival: ', rival?.nombre, rival?.cantidadAcertadas)
  }
},[jugadorActivo,rival])
*/
const revisarJugada = () => {
  if(jugadorActivo || rival ){
     console.log('jugador activo: ', jugadorActivo?.nombre, jugadorActivo?.cantidadAcertadas)
     console.log('jugador rival: ', rival?.nombre, rival?.cantidadAcertadas)

     if(jugadorActivo?.cantidadAcertadas === 0 ) {
        console.log('Gano: ', rival?.nombre)
        pausarJuaego()
      
     }else if(rival?.cantidadAcertadas === 0){
      console.log('Gano: ', jugadorActivo?.nombre)
      pausarJuaego()
     }
    }
}
  

const marcar = async (id)=> {
const conteo = rival.tablero.find(t => t.id === id)
const updateTablero = tablero.map(fila =>
  fila.map(casillero =>
    casillero.id === id
      ? { ...casillero, estado: true, bloqueado: true }
      : casillero
  )
);

if(conteo.marcianito === true){
  
  setRival((prev) => ({
    ...prev,    
  cantidadAcertadas: prev.cantidadAcertadas-1,
  tablero: updateTablero.flat()
  }))
}else{
  setRival((prev) => ({
    ...prev,
  tablero: updateTablero.flat()
  }))
}
setTablero(updateTablero);

revisarJugada()
}

const pausarJuaego = async () => {
 
try {  
    const res = await pausarGame ({ pausar: !isPausa }, codigo);
    console.log(res)
} catch (error) {
  console.log('Error, no se pauso el juego');
}


}

/*
useEffect(() => {
  if(dbPartidas) console.log(`Partida ${codigo} creada: `, dbPartidas[codigo])
  if(dbPartidas) console.log(`Partida ${codigo}: `, dbPartidas[codigo]?.[cu])
},[dbPartidas])
*/


  return (
    <div className='contenedor-jugar'>     

      <ModalResultado />
        <div
          className='contenedor-codigo'
        > 
        <Link to='/'>< IoMdArrowBack size={25} /> Inicio</Link>
          <div>
            Codigo: { codigo ? codigo : 'Cargando...'}
          </div>
        </div>

        <div className='contenedor-marcador'>
          <div className='marcador-jugadores'
          >
            <p className='nombre-jugador'
            >
             {
                jugadorActivo?.nombre 
                ?
              jugadorActivo?.nombre[0].toUpperCase() + jugadorActivo?.nombre.slice(1)
              :
              'Esperando jugador...'
             }             
            </p>
            <div>
              {              
                Array.from({ length: jugadorActivo?.cantidadAcertadas ?? 10 }).map((_, i) => (
                  <Fantasmas key={i} color={jugadorActivo?.color} className="marciano" />
                ))           
             }
            </div>
          </div>
          <div className='marcador-jugadores'>
            <p 
              className='nombre-jugador'
            >
             { rival?.nombre 
              ?
              rival?.nombre[0].toUpperCase() + rival?.nombre.slice(1)
              :
              'Esperando jugador...'
              }
            </p>
            <div>
              {              
                Array.from({ length: rival?.cantidadAcertadas ?? 10 }).map((_, i) => (
                  <Fantasmas key={i} color={rival?.color} className="marciano" />
                ))           
             }
            </div>
          </div>
        </div>
      
      <div className="tablero">        
            {
              tablero.map((fila, filaIndex) => (
                <div 
                key={filaIndex}
                  className='fila-tablero'
                >
                  {
                    fila.map((casillero, colIndex) => (
                      <div
                        key={casillero.id}
                        
                        onClick={() => {
                          !isPausa && 
                          !casillero.estado &&
                            colIndex > 0 && filaIndex > 0 && marcar(casillero.id, casillero, cu)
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
                          casillero.estado
                            ?
                            casillero.marcianito 
                             ?
                              <Fantasmas color={rival.color}  className='marciano'/>
                              :
                                <Cruz className="cruz-error" />
                                :
                                 colIndex > 0 && filaIndex > 0 && ''
                             
                        }
                      </div>
                    ))
                  }
                </div>
              ))
            }

      </div>
      {
        isPausa 
        ?
          <button
            type='button'
            className='btn-reanudar'
            onClick={() => { pausarJuaego()}}
          >
            <FaPlay />
            REANUDAR
          </button>
        :
        <button
        type='button'
            className='btn-pausa'
            onClick={() => { pausarJuaego()}}
         >
           <IoMdPause />
            PAUSA
          </button>
      }
      
    </div>
  )
};
export default Jugar;

/*

{ 
 casillero.econtrado 
 ?
   <Fantasmas color={rival.color}  className='marciano'/>
 :
   colIndex > 0 && filaIndex > 0 && <Cruz className="cruz-error" />
}

*/
