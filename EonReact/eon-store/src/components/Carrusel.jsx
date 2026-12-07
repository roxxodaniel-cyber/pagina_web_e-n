import React, { useState, useEffect } from 'react'; 
import './Carrusel.css';

const Carrusel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isHovered, setIsHovered] = useState(false); 
   const slides = [
    {
      id: 1,
      imagen: '/img/conjunto.png',
      etiqueta: 'NUEVOS INGRESOS',
      tipoBadge: 'nuevo', 
      descuento: '-21% OFF',
      titulo: 'Set Denim Total Look',
      descripcion: 'Chaqueta oversize y jean straight en el mismo denim. El total look más cool de la temporada.',
      precio: '$189.900',
      precioAnterior: '$239.900',
    },
    {
      id: 2,
      imagen: '/img/abrigo.png',
      etiqueta: 'COLECCIÓN OTOÑO',
      tipoBadge: '',
      descuento: '',
      titulo: 'Gabardina Trench Élite',
      descripcion: 'La gabardina definitiva para la mujer moderna. Técnica impermeable con forro de seda natural.',
      precio: '$349.900',
      precioAnterior: '$449.900',
    },
    {
      id: 3,
      imagen: '/img/chaqueta.png',
      etiqueta: 'EDICIÓN PREMIUM',
      tipoBadge: 'premium', 
      descuento: '-15% OFF',
      titulo: 'Chaqueta Sequin Noir',
      descripcion: 'Lentejuelas negras y plateadas que transforman cualquier look. La pieza estrella de la temporada.',
      precio: '$419.900',
      precioAnterior: '',
    }
  ];
  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  useEffect(() => {
    if (isHovered) return;

    const intervalo = setInterval(() => {
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));;
    }, 3000); 

     return () => clearInterval(intervalo);
  }, [isHovered]);

  const currentData = slides[currentSlide];

  return (
    <div 
      className="carrusel-contenedor"
      onMouseEnter={() => setIsHovered(true)}  
      onMouseLeave={() => setIsHovered(false)}  
    >
      <div 
        className="carrusel-imagen" 
        style={{ backgroundImage: `url(${currentData.imagen})` }}
      ></div>
      
      <div className="carrusel-overlay"></div>

      <div className="carrusel-contenido">
        <div className="carrusel-top">
          <span className="linea-etiqueta"></span>
          <span className="etiqueta-seccion">{currentData.etiqueta}</span>
        </div>

        {currentData.tipoBadge && (
          <span className={`badge-tipo ${currentData.tipoBadge}`}>
            {currentData.tipoBadge === 'nuevo' ? 'NUEVO' : 'PREMIUM'}
          </span>
        )}

        {currentData.descuento && (
          <span className="badge-descuento-carrusel">{currentData.descuento}</span>
        )}

        <h1 className="carrusel-titulo">{currentData.titulo}</h1>
        <p className="carrusel-descripcion">{currentData.descripcion}</p>
        
        <div className="carrusel-precios">
          <span className="precio-actual-carrusel">{currentData.precio}</span>
          {currentData.precioAnterior && (
            <del className="precio-anterior-carrusel">{currentData.precioAnterior}</del>
          )}
        </div>

        <div className="carrusel-botones">
          <button className="btn-principal-carrusel">Ver colección <i className="fa-solid fa-arrow-right"></i></button>
          <button className="btn-secundario-carrusel">Ver conjuntos</button>
        </div>
      </div>

      <button className="flecha-carrusel flecha-izq" onClick={prevSlide}>
        <i className="fa-solid fa-chevron-left"></i>
      </button>
      <button className="flecha-carrusel flecha-der" onClick={nextSlide}>
        <i className="fa-solid fa-chevron-right"></i>
      </button>

      <div className="puntitos-carrusel">
        {slides.map((_, index) => (
          <span 
            key={index} 
            className={`puntito ${currentSlide === index ? 'activo' : ''}`}
            onClick={() => setCurrentSlide(index)}
          ></span>
        ))}
      </div>
    </div>
  );
};

export default Carrusel;