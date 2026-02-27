import React from 'react'

const style = {
    width: '100px',
    height: '50px',
    borderRadius: '10px',
    backgroundColor: 'blueviolet',
    color: 'white'
}

const Button = ({ texto }) => { // props = { texto: ''} e internamente destructuramos const {texto} = props

    const saludar = () => {
        console.log("Saludos desde un click...")
    }

    return <button style={style} onClick={saludar}>{texto}</button>
}

export default Button