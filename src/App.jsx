import React from 'react'
import Button from './components/Button'

export default function App(props) {
    // props =  { nombre: 'Luis', apellido: 'Rodriguez', curso: 'React'}
    return (
        <>
        <h1>Hola, {props.nombre} {props.apellido} bienvenido al curso de {props.curso}</h1>

        <div onMouseOver={(e) => {
            e.target.style.color = "red"
        }}>
            Texto que cambia de color con el mouseover
        </div>

        <Button texto="click aquí 1" />
        <Button texto="click aquí 2" />
        <Button texto="click aquí 3" />
        <Button texto="click aquí 4" />
        <Button texto="click aquí" />
        <Button texto="click aquí" />
        <Button texto="click aquí" />
        </>
    )
}
/* 
<input type="text" name='' id='' placeholder='' />
<App nombre="Luis" apellido="Rodriguez" curso="React" /> 
*/