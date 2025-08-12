import './productos.css';

export function TarjetaProducto({nombre='Sin especificar', precio=0, disponible=false}){
    return (
        <div className='tarjeta'>
            <h2>Producto: {nombre}</h2>
            <p>Precio: {precio} lps</p>
            <p>Disponible: {disponible ? 'Si' : 'No'}</p>
        </div>
    );
}

export function BotonTarjetaProductos({texto, color}){
    return <button style={{background:color}}>{texto}</button>
}