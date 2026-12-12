
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { createPortal } from 'react-dom'
import './modalResultado.css'

const ModalResultado = () => {

  // Estados estáticos para probar
  const ganador = {
    estado: true,
    cu: 'unir'
  }

  const cu = 'crear'

  const gano = ganador.cu === cu

  return createPortal(
    <>
      {ganador.estado && (
        <motion.div
          className="modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          <motion.div
            className={`modal-resultado ${gano ? 'victoria' : 'derrota'}`}
            initial={{ scale: 0.7, y: 30 }}
            animate={{ scale: 1, y: 0 }}
            transition={{ duration: 0.4, type: 'spring' }}
          >

            <div className="modal-ilustracion">
              <span>{gano ? '👾' : '👽'}</span>
              {gano && <div className="estrellas">✨ ⭐ ✨</div>}
              {!gano && <div className="estrellas">💫 ⭐ 💫</div>}
            </div>

            <h1>
              {gano ? '¡GANASTE!' : '¡TE DESCUBRIERON!'}
            </h1>

            <h3>
              {gano
                ? '¡Encontraste todos los marcianitos!'
                : 'Esta vez no pudiste escapar.'}
            </h3>

            <p>
              {gano
                ? '¡La galaxia está a salvo!'
                : '¡La próxima será tu revancha!'}
            </p>

            <div className="modal-botones">
              <Link to="/jugar" className="btn-revancha">
                Volver a jugar
              </Link>

              <Link to="/home" className="btn-inicio">
                Volver al inicio
              </Link>
            </div>

          </motion.div>
        </motion.div>
      )}
    </>,
    document.body
  )
}

export default ModalResultado
