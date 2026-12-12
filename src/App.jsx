import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { auth } from './firebase/config.js'
import { onAuthStateChanged } from 'firebase/auth';
import { getData, getPartidas, getNuevaDbPartidas } from './firebase/auth.js'
import CrearCuenta from './Componentes/CrearCuenta';
import Login from './Componentes/Login';
import Home from './Componentes/Home';
import Main from './Componentes/Main';
import Jugar from './Componentes/Jugar.jsx';
import CrearPartida from './Componentes/CrearPartida';
import Error from './Componentes/Error.jsx';
import { RutaPrivada, RutaPublica } from './Componentes/Rutas';

import './App.css'

function App() {
  const [ usuarioLogueado, setUsuarioLogueado ] = useState(null)
  const [ db, setDb ] = useState(null);
  const [ partidas, setPartidas ] = useState([]);
  const [ dbPartidas, setDbPartida ] = useState([])
  const [ juegosGuardados, setJuegosGuardados ] = useState([]);
  const [ idDoc, setIdDoc ] = useState(null);
  const [ isPausa, setIsPausa ] = useState(null);
  const [ isError, setIsError ] = useState(false);
  const [ texto, setTexto ] = useState('');


  useEffect(() => {
    // Detecta si se loguea o sale.
  onAuthStateChanged( auth, ( user ) => {
    if(user){
      const currentUsuario = auth.currentUser
      //setUsuarioActual(currentUsuario)
      setUsuarioLogueado(user);
      setIdDoc(user.uid)
      //setIsLogin(false);
      //setIsHome(true);
      //setIsLoaderGeneralDos(true);
      //detectarDia()
    }else{
      //setIsHome(false);
      //setIsAbrir(false);
      //setIsLogin(true);
    }
  })
},[])

  useEffect(() => { 
      let unsubscribeDocument = () => {};
      let unsubscribPartidas = () => {};
      //let unsubscribDbPartidas = () => {};
        //setIsLoaderGeneral(true)
      // Condición de Logueo
      if (usuarioLogueado && usuarioLogueado.uid) {
          const uid = usuarioLogueado.uid;
          setIdDoc(uid) // Guardo el id unico del usuario ya que va a ser el nombre del documento en firebase.
          // Suscripción al Documento Completo
  
          unsubscribeDocument = getData(uid, (fullData) => {
              // fulldata es lo que retorna de firetore
              setDb(fullData);
              setJuegosGuardados(fullData.partidasIniciadas)
              //setProductos(fullData.productos)
              //setRemito(fullData.remito)
              //setIsLoaderGeneral(false)
              
          });
          
          unsubscribPartidas = getPartidas((fullPartidas) => {          
            setPartidas(fullPartidas);
            //setVentasCargadas(true);
          });
/*
          unsubscribDbPartidas = getNuevaDbPartidas('herna',(fullNuevaDbPartidas) => {
            setDbPartida(fullNuevaDbPartidas)
          });
*/    
      } else {
          // Limpiar estado al desloguearse
          setDb({});
          setPartidas({});
          //setDbPartida({});
      }
      
      // Limpieza: Detiene la escucha del documento
      return () => {
          unsubscribeDocument();
          unsubscribPartidas();
          //unsubscribDbPartidas();
      };
  
  // Dependencia clave: Se re-ejecuta solo cuando el usuario cambia.
  }, [usuarioLogueado]);

    useEffect(() => {
   // if(partidas) console.log('coleccion de partidas: ',partidas);
     let unsubscribDbPartidas = () => {};
      if (usuarioLogueado && usuarioLogueado.uid) {

          partidas.forEach(code => {
            unsubscribDbPartidas = getNuevaDbPartidas(code.codigo,(fullNuevaDbPartidas) => {
              setDbPartida((prev) => ({
                ...prev,
                [code.codigo]: fullNuevaDbPartidas
              }))             
            });
          })
    
      } else {
          // Limpiar estado al desloguearse         
          setDbPartida({});
      }
      
      // Limpieza: Detiene la escucha del documento
      return () => {
          unsubscribDbPartidas();
      };

  },[partidas])


  useEffect(() => {
    if(dbPartidas)  {
      //console.log('Base de datos nueva de las partidas: ', dbPartidas);    
      //console.log('cantidad de partidas en la nueva db: ',  Object.keys(dbPartidas).length)
      //console.log('cantidad de jugadores en una partida: ', Object.keys(dbPartidas[12345] || {}).length)
      //console.log('Una patida: ', dbPartidas[12345]?.crear.jugadores)
      //console.log('Una patida: ', dbPartidas)
    }
      
  },[dbPartidas])

  return (
    <div className="contenedor-escondidos">
      {
        isError &&
          <Error texto={texto} setTexto={setTexto} setIsError={setIsError}/>
      }
      <Routes>
         <Route element={<RutaPrivada />}>
            <Route path="/home" element={<Home db={db}/>}>
              <Route index element={<Main db={db} partidas={partidas} juegosGuardados={juegosGuardados} />} />
              <Route path="crear/:cu" element={ <CrearPartida db={db} idDoc={idDoc} partidas={partidas} setTexto={setTexto} setIsError={setIsError}/>} />
              <Route path='jugar/:cu/:codigo' element={ <Jugar db={db} partidas={partidas} dbPartidas={dbPartidas} isPausa={isPausa} setIsPausa={setIsPausa

              } /> } />
            </Route>
          </Route>

        <Route element={<RutaPublica />}>
          <Route path='/login' element={<Login />} />
          <Route path='/registro' element={<CrearCuenta />} />
          
        </Route>

        <Route path='*' element={<Navigate to='/home' replace />} />

      </Routes>
    </div>
  )
}

export default App;

