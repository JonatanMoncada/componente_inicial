import { useState } from 'react'
/* import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg' */
import './App.css'
import { Saludo } from './components/saludo'; 
import {BotonTarjetaProductos, TarjetaProducto} from './components/productos';

function App() {
  
  return (
    <div>
      <Saludo name='Jonatan'/>
      <div className='tarjetas'>
        <TarjetaProducto  nombre={'Manzana'} precio={30} disponible={true}/>
        <TarjetaProducto nombre={'Mango'} precio={20} disponible={true}/>
        <TarjetaProducto nombre={'Pera'} precio={18} disponible={false}/>
      </div>
      <BotonTarjetaProductos texto={'Comprar'} color={'green'}/>
    </div>
  )
}

export default App
