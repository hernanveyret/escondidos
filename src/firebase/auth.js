import { GoogleAuthProvider,
         signInWithPopup,
         signOut,
         signInWithEmailAndPassword,
         createUserWithEmailAndPassword, 
         updateProfile } from "firebase/auth";

import { collection,
         onSnapshot, 
         addDoc,
         deleteDoc,
         doc, 
         setDoc,
         getDoc,
         updateDoc, 
         getDocs,
         arrayUnion, 
         arrayRemove,
         serverTimestamp,
         deleteField
        } from "firebase/firestore";

import { 
        updatePassword, 
        EmailAuthProvider, 
        reauthenticateWithCredential 
        } from "firebase/auth";

import { auth, db } from "./config.js";

const provider = new GoogleAuthProvider();

// Login con mail y contraseña
export const loginConMail = async(dataUser) => {
  try {
    const userLogin = await signInWithEmailAndPassword(auth, dataUser.mail, dataUser.password);
    //console.log(userLogin.user)
    //console.log(userLogin.user.displayName)
    return userLogin.user
  } catch (error) {
    //console.log(error.code)
    return { ok: false, error: error.code }  
}
}

// Cerrar sesion
export const cerrarSesion = async () => {
  signOut(auth).then(() => {
    console.log('Sesion finalizada')
  })
}

export const crearCuentaEmail = async (datosUser) => {
  try {
    const result = await createUserWithEmailAndPassword(
      auth,
      datosUser.mail,
      datosUser.pass
    );

    const user = result.user;

    // 2. ASIGNAR NOMBRE DEL USUARIO (displayName)
    await updateProfile(user, { displayName: datosUser.nombre });

    // 3. CREAR DOCUMENTO PRINCIPAL EN FIRESTORE
    const userDocRef = doc(db, 'jugadores', user.uid);

    await setDoc(userDocRef, {
      nombre: datosUser.nombre,
      color: datosUser.color,
      mail: datosUser.mail,
      puntos: 0,
      estado: true,
      partidasIniciadas : []     
    });
    return user;

  } catch (error) {
    //console.error('Error en crearCuentaEmail:', error);
    throw error;
  }
};

// Crea la nueva base de datos
export const nuevaPartida = async ( data, codigo, cu) => {
   const partidaNuevaDiaRef = doc(db,"partidas", codigo, "jugadores", cu );
   const pausaJuegoRef = doc(db, "partidas", codigo, "jugadores", 'pausa')
   const ganadorJuegoRef = doc(db, "partidas", codigo, "jugadores", 'ganador')
  try {
    await setDoc(
            partidaNuevaDiaRef, data, {  merge: true }
        );
    await setDoc(
            pausaJuegoRef,{ pausar: false}, {  merge: true }
        );
    await setDoc(
            ganadorJuegoRef,{ ganador: false, cu: ''}, {  merge: true }
        );
        return { ok: true , message:'nueva base de datos creada con exito' }
        
  } catch (error) {
    return { ok: false, error }
      
  }
}

// Crea la vieja base de datos
export const crearPartida = async (data, codigo) => {
  const nuevaPartidaRef = doc( db, 'partidas' , codigo);
  try {      
    await setDoc(nuevaPartidaRef, {
      jugadores: data
    })
    console.log('partida creada')
    return { ok: true, mesagge: 'Partida CReada con exito'}
  } catch (error) {
    console.log('error: ', error)
  }
}

export const actualizarPartida = async (codigo, cu, update ) => {
  
  try {
    const juagdaRef = doc(db, 'partidas', codigo,'jugadores', cu );
      await updateDoc(juagdaRef, update);
      return { ok: true, message: 'Actualizacion d ejugada con exito'}
  } catch (error) {
    return { ok: false, message: 'Error al actualizar la jugada:', error}
  }
}

export const pausarGame = async (upadate, codigo ) => {

  try {
    const pausarRef = doc(db, "partidas", codigo, "jugadores", 'pausa')
    
    await updateDoc(pausarRef, upadate);
    
    return { ok: true, message: 'El juego se pauso correctamente'}

  } catch (error) {
    return { ok: false, message: 'El juego no se pauso.'}
  }
}

export const unirseAPartida = async (data, codigo) => {
  try {
    const unirPartidaRef = doc( db, 'partidas' , codigo);
      
    await updateDoc(unirPartidaRef, {
  jugadores: arrayUnion(data)
})
    console.log('Se unio a una partida')
    return { ok: true, mesagge: 'Se unio a la partida'}
  } catch (error) {
    console.log('error: ', error)
  }
}

// Escucha cambios en tiempo real en la base de datos y las descarga
export const getData = (userUID, callback) => {
    if (!userUID) return () => {};

    try {
        // La referencia apunta al documento completo: /kioscos/{UID}
        const docRef = doc(db, 'jugadores', userUID);
        
        // Se suscribe al documento completo
        const unsubscribe = onSnapshot(docRef, docSnap => {
            if (docSnap.exists()) {
                const data = docSnap.data();
                // ⬅️ Retorna el objeto de datos completo
                //console.log(data)
                callback(data); 
            } else {
                callback({}); // Retorna un objeto vacío si no existe
            }
        });
        return unsubscribe;
    } catch (error) {
        console.error('Error al escuchar el documento:', error);
        callback({});
        return () => {};
    }
};

// Escucha cambios en tiempo real en la base de datos (PARTIDAS)y las descarga
export const getPartidas = (callback) => {

  const partidasRef = collection(db, 'partidas')
  return onSnapshot(partidasRef, (snapshot) => {
    const partidas = snapshot.docs.map(doc => ({
      codigo: doc.id,
      ...doc.data()
    }))

    callback(partidas)
  }, (error) => {
    console.log('Error al escuchar partidas:', error)
  })
}

// Escucha cambios en tiempo real en las PARTIDAS de la nueva base de datos
export const getNuevaDbPartidas = (codigo, callback) => {
    if (!codigo) return () => {};
    const partidasRef = collection( db, "partidas", codigo, "jugadores");
    const unsubscribe = onSnapshot(partidasRef, snapshot => {
        const partidas = {};
        snapshot.forEach(doc => {
        partidas[doc.id] = doc.data();
});

callback(partidas);
    });
    return unsubscribe;
};

// Guarda info de las partidas en el documetno de cada jugador.
export const guardarPartida = async (userUID, save ) => {

  const gameSaveRef = doc(db, 'jugadores', userUID);
  try {
    await updateDoc(gameSaveRef, {
      partidasIniciadas: arrayUnion(save)
    });
    console.log('el juego se guardo correctamente')
    return { ok: true, message: 'El juego se guardo correctamente.'}
  } catch (error) {
    console.log('Error, no se guardo el juego: ', error)
  }
}

/* ------------------------------------------------------------------------------------------------------*/








export const agregarProducto = async ( userUID, nuevoProducto ) => {
  //console.log(nuevoProducto)
  if(!userUID){
    throw new error('S necesita el UID para agregar el producto');
  }

  console.log("Nuevo producto:", nuevoProducto);
console.log(JSON.stringify(nuevoProducto, null, 2));

  // Crear una referencia del documento del usuario logueado.
  const userDocRef = doc(db, 'kioscos', userUID);
 try {
  await updateDoc(userDocRef, {
    productos: arrayUnion(nuevoProducto)
  });
  console.log('Producto agregado con exito')
 } catch (error) {
  console.error(error);
  console.error(error.code);
  console.error(error.message);
  throw error;
 }
}

// guardar ventas
export const agregarVentas = async (userUID, nuevaVenta, fecha) => {
  
    if (!userUID) {
        throw new Error("Se necesita el UID para agregar la venta");
    }
    if (!fecha) {
        throw new Error("Se necesita la fecha de la venta");
    }
    try {
        const ventaDiaRef = doc(db,"kioscos", userUID, "ventas", fecha );

        const horaVenta = new Date();
        await setDoc(
            ventaDiaRef,
            {
                fecha: fecha,
                ventas: arrayUnion({
                    ...nuevaVenta,
                    fecha_registro: horaVenta
                }),

                ultima_actualizacion: serverTimestamp()
            },
            {
                merge: true
            }
        );
        console.log("Venta agregada correctamente");
    } catch (error) {
        console.error("Error al cargar la venta:", error);
        throw error;
    }
};

// agregar un gasto
export const agregarGastos = async (userUID, nuevoGasto, fecha) => {
  
    if (!userUID) {
        throw new Error("Se necesita el UID para agregar el gasto");
    }
    if (!fecha) {
        throw new Error("Se necesita la fecha del gasto");
    }
    try {
        const gastoRef = doc(db,"kioscos", userUID, "ventas", fecha );

        await setDoc(
            gastoRef,
            {
                gastos: arrayUnion({
                    ...nuevoGasto,
                })
            },
            {
                merge: true
            }
        );
        console.log("Gasto agregado con exito");
        return { ok: true }
    } catch (error) {
        console.error("Error al cargar el gasto:", error);
        throw error;
    }
};


export const eliminarUnGasto = async (userUID, fecha, update ) => {
  try {
    const gastosRef = doc(db, "kioscos", userUID, "ventas", fecha )

    await setDoc(
            gastosRef,
            {
                gastos: update
            },
            {
                merge: true
            }
        );
        return { ok: true, message: "Gasto eliminado con exito" };
  } catch (error) {
    console.log("Error al eliminar un gasto: ", error)
  }
}

export const montoInicial = async (userUID, fecha, monto) => {
  try {
    const dineroEnCajaRef = doc(db, "kioscos", userUID, "ventas", fecha);

    const addMonto = {
      id: crypto.randomUUID(),
      monto: monto
    }

    await setDoc(
            dineroEnCajaRef,
            {
                montoInicial: arrayUnion({
                    ...addMonto,
                })
            },
            {
                merge: true
            }
        );


  /*
    await updateDoc(dineroEnCajaRef, {
      montoInicial: monto,      
    });
*/
    console.log("Se agrego el monto inicial de la caja");
    return { ok: true, message: "Monto incial agregado" };

  } catch (error) {
    console.error("No se pudo agregar el monto inicial:", error);
    return { ok: false, message: "No se agrego el monto inicial" };
  }
};

export const actualizarProductos = async ( userUID, actualizacion ) => {
  // 1. Verificación de UID
  if(!userUID){
    console.error('Error: Se necesita el UID para actualizar productos');
    return;
  }

  // 2. PROTECCIÓN CRÍTICA: Bloquea el borrado accidental
  // Si 'actualizacion' no es un array o está vacío, aborta la operación.
  if (!actualizacion || !Array.isArray(actualizacion) || actualizacion.length === 0) {
    console.error('OPERACIÓN ABORTADA: Se intentó enviar un array de productos vacío o inválido.');
    return; 
  }

  const docRef = doc(db, 'kioscos', userUID);
  try {    
    // updateDoc es más seguro aquí porque solo modifica el campo 'productos'
    // y fallará si el documento del usuario no existe, en lugar de crearlo vacío.
    await updateDoc(docRef, {
        productos: actualizacion
    });
    
    console.log('Productos actualizados con éxito en la base de datos');
    return { ok: true }
  } catch (error) {
    console.error('No se pudo actualizar productos en Firestore:', error);
    return { of: false, error: error.message }
  }
};

// Borra las ventas de un dia completo
export const borrarVentaDIaCompleto = async (userUID, fecha) => {
  if (!userUID) {
    throw new Error("Se necesita el UID");
  }
  const docRef = doc(db, "kioscos", userUID, "ventas", fecha);
  try {
    await deleteDoc(docRef);
    return true;
  } catch (error) {
    console.log("No se pudo borrar la venta diaria");
    console.error("No se pudo borrar la venta", error);
    return false;
  }
};

export const borrarUnaVenta = async ( userUID, fecha, update ) => {
 
  if(!userUID){
    throw new error('Se necesita el UID para agregar el producto');
  }

  // Crear una referencia del documento del usuario logueado.
  const userDocRef = doc(db, 'kioscos', userUID,"ventas", fecha);
 try {
  if(update.length === 0){
    await borrarVentaDIaCompleto(userUID, fecha);
    return;
  }
  await updateDoc(userDocRef, {
    ventas: update
  });
  console.log('Venta Unica borrada con exito')
 } catch (error) {
  console.error('Error al borrar una venta: ', error);
  throw error
 }
}

  // Activa o desactiva una sola venta
export const toggleVenta = async (userUID, fecha, update) => {
 if (!userUID) {
 console.error('Error: Se necesita el UID para modificar la venta');
 return;
 }

 // 🛡️ CAPA DE SEGURIDAD: 
 // Evita que si 'update' llega vacío (por un error en el mapeo de React), 
 // se borren todas las ventas de ese día en Firestore.
 if (!update || (Array.isArray(update) && update.length === 0)) {
 console.error('OPERACIÓN CANCELADA: Se intentó actualizar una venta con datos vacíos o inválidos.');
 return;
 }

 // Referencia al documento del kiosco del usuario
 const userDocRef = doc(db, 'kioscos', userUID);

 try {
 // Usamos updateDoc para modificar solo el campo dinámico de la fecha específica
 await updateDoc(userDocRef, {
 [`ventas.${fecha}`]: update
 });

 console.log(`Estado de venta actualizado con éxito para la fecha: ${fecha}`); return 'ok'; // Retorno útil para manejar estados en el frontend

 } catch (error) {
 console.error('Error al intentar activar/desactivar la venta: ', error);
throw error; }
};

// cambiar contraseña
export const cambiarContrasena = async (user, contraseñaActual, nuevaContrasena) => {

  try {
    // Reautenticar al usuario con la contraseña actual
    const credencial = EmailAuthProvider.credential(user.email, contraseñaActual);
    await reauthenticateWithCredential(user, credencial);

    // Actualizar la contraseña
    const resultado = await updatePassword(user, nuevaContrasena);
    return { ok: true }
  } catch (error) {
    return { ok: false, error: error }
  }
};

export const modificarMiCuenta = async (info) => {
  console.log('info: ',info)
  try {
    const user = auth.currentUser;
    if (!user) {
      throw new Error('No hay ningún usuario autenticado');
    }
    const userDocRef = doc(db, 'kioscos', user.uid);
    await updateDoc(userDocRef, {
      userName: info.nombreUsuario,
    });

    return { res: true }

  } catch (error) {
    console.error('Error al modificar el nombre de usuario:', error);
    return { res: false, menssage: error  }
  }
};

export const modificarNombreKiosco = async (info) => {
  console.log('info: ',info)
  try {
    const user = auth.currentUser;
    if (!user) {
      throw new Error('No hay ningún usuario autenticado');
    }
    const userDocRef = doc(db, 'kioscos', user.uid);
    await updateDoc(userDocRef, {
      nombre_kiosco: info.nombreComercio,
    });

    return { res: true }

  } catch (error) {
    console.error('Error al modificar el nombre de usuario:', error);
    return { res: false, menssage: error  }
  }
};

export const actualizarRemito = async (useruid, numero) => {
  const user = auth.currentUser;
    if (!useruid) {
      throw new Error('No hay ningún usuario autenticado');
    }

  try {
    const userDocRef = doc(db, 'kioscos', useruid);
    await updateDoc(userDocRef, {
      remito: numero
    });

    return { res: true, menssage: 'Nuevo remito generado y guardado.' }

  } catch (error) {
    console.error('No se pudo generar ni guardar el nuevo remito:', error);
    return { res: false, menssage: error  }
  }
} 
