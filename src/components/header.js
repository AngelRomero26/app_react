import React from 'react'
import './styles.css'

export default function Header() {
  return (
    
    <header>
        <div class="prenav">
            <p>Universidad Tecnologica de Tehuacán | informacion@uttehuacan.edu.mx | Tel: 01(238)3803100</p>
        </div>
        <div className="container-nav">
            <div className="logo">
                <img src="/logo.png" alt="" />
            </div>
            <div className="container-menu">
                <nav>
                    <ul>
                        <li><a href="#">Inicio</a></li>
                        <li><a href="#">Estudiante</a></li>
                        <li><a href="#">Docente</a></li>
                        <li><a href="#">Empresario</a></li>
                        <li><a href="#">Contacto</a></li>
                    </ul>
                </nav>
            </div>
        </div>
    </header>
    
  )
}
