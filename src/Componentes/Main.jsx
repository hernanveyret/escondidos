import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion'
import Fantasmas from './Fantasmas';
import { GiTrophyCup } from "react-icons/gi";
import './main.css';

const Main = ({ db, partidas, juegosGuardados }) => {
  return (
    <div className='contenedor-main'>
      <div className='contenedor-puntos'>
        <p className='copa'>
          <GiTrophyCup color='yellow' size={50}/>
        </p>
        <p
          style={{ color:'yellow', fontWeight:'bold'}}
        >Puntos:</p>
        <p>{db.puntos}</p>
      </div>

        <div style={{display:'flex'}}>
          <motion.div>
            <Fantasmas color="#0000FF"  alto={40} ancho={40}/>
          </motion.div>

          <motion.div>
            <Fantasmas color="#FACC15"  alto={40} ancho={40}/>
          </motion.div>
          <motion.div>
            <Fantasmas color="#22C55E"  alto={40} ancho={40}/>
          </motion.div>
          
          <motion.div>
            <Fantasmas color="#EC4899"  alto={40} ancho={40}/>
          </motion.div>

          <motion.div>
            <Fantasmas color="#EF4444"  alto={40} ancho={40}/>  
          </motion.div>

          <motion.div>
            <Fantasmas color="#8B5CF6"  alto={40} ancho={40}/>  
          </motion.div>

          <motion.div>
            <Fantasmas color="#F97316"  alto={40} ancho={40}/>
          </motion.div>

          <motion.div>
            <Fantasmas color="#FFFFFF"  alto={40} ancho={40}/>
          </motion.div>
        </div>
      <Link
        to="crear/crear"
        className="btn-crear-partida"
      >
        Crear partida
      </Link>
      <Link
        to="crear/unir"
        className="btn-crear-partida"
      >
        Unirme a una partida
      </Link>

        <h2>Partidas guardadas</h2>
         
          
<div className="contenedor-juegos-guardados">
  {juegosGuardados?.length > 0 &&
    juegosGuardados.map(juego => (
      <Link
        to={`/home/jugar/${juego.cu}/${juego.codigo}`}
        key={juego.id}
      >
        <span>Código:</span> {juego.codigo}
      </Link>
    ))}
</div>

    </div>
  )
};
export default Main;