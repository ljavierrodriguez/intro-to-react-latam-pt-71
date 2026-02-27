import React from 'react'
import { createRoot } from 'react-dom/client' // v18
import App from './App'

import "./style.css"

// JSX
// Componente Funcional (moderno)
/* function Saludo(){
    return <h1>Hola Mundo desde React</h1> 
} */

// Componente de Clase (antiguo)
/* class Saludo extends React.Component {
    render(){
        return <h1>Hola Mundo desde React con un Componente de Clase</h1>
    }
} */

createRoot(document.querySelector('#root')).render(<App nombre="Luis" apellido="Rodriguez" curso="React" />)
