import React, { useState, useEffect } from 'react';
import { Routes, Outlet, Link } from 'react-router-dom';
import { cerrarSesion } from '../firebase/auth.js'
import Main from './Main.jsx';
import Fantasmas from './Fantasmas';


import './home.css';

const Home = ({ db }) => {

  /*
  <Fantasmas color="#0000FF"  alto={40} ancho={40}/>
      <Fantasmas color="#FACC15"  alto={40} ancho={40}/>
      <Fantasmas color="#22C55E"  alto={40} ancho={40}/>
      <Fantasmas color="#EC4899"  alto={40} ancho={40}/>
      <Fantasmas color="#EF4444"  alto={40} ancho={40}/>  
      <Fantasmas color="#8B5CF6"  alto={40} ancho={40}/>  
      <Fantasmas color="#F97316"  alto={40} ancho={40}/>
      <Fantasmas color="#FFFFFF"  alto={40} ancho={40}/>
  */

  return (
    <div className='contenedor-home'>
      <header>
          <h2>ESCONDIDOS</h2>
          <p>¡ Hola {db?.nombre ? db.nombre[0]?.toUpperCase() + db.nombre?.slice(1) : 'Cargando...'} !</p>
          <button
            type='button'
            onClick={() => cerrarSesion()}
          >
              SALIR
          </button>
      </header>

      <main>                
        <Outlet />      
      </main>

      <footer>
        <Fantasmas color="#F97316" alto={30} ancho={30}/>
          <p>¿ Los encontraste ? </p>
          <div className='contenedor-logo'>
            <img src="./logo.png" alto='Logo' />
          </div>
        <Fantasmas color="#F97316" alto={30} ancho={30}/>
      </footer>

    </div>
  )
};
export default Home;