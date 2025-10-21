import { useState } from 'react';
import './Gallery.css';

function Gallery({ pictures }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Image d'avant
  const goToPrevious = () => {
    setCurrentIndex(currentIndex === 0 ? pictures.length - 1 : currentIndex - 1);
  };
// image d'apres
  const goToNext = () => {
    setCurrentIndex(currentIndex === pictures.length - 1 ? 0 : currentIndex + 1);
  };

  // Si une seule image, pas de navigation
  const showNavigation = pictures.length > 1;

  return (
    <div className="gallery">
      <img 
        src={pictures[currentIndex]} 
        alt={`Slide ${currentIndex + 1}`} 
        className="gallery-image" 
      />
      
      {showNavigation && (
        <>
          <button 
            className="gallery-arrow gallery-arrow-left" 
            onClick={goToPrevious}
          >
            <svg width="48" height="80" viewBox="0 0 48 80" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M47.04 7.78312L39.92 0.703125L0.359985 40.3031L39.96 79.9031L47.04 72.8231L14.52 40.3031L47.04 7.78312Z" fill="white"/>
            </svg>
          </button>
          
          <button 
            className="gallery-arrow gallery-arrow-right" 
            onClick={goToNext}
          >
            <svg width="48" height="80" viewBox="0 0 48 80" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M0.960022 72.3458L8.04002 79.4258L47.64 39.8258L8.04002 0.22583L0.960022 7.30583L33.48 39.8258L0.960022 72.3458Z" fill="white"/>
            </svg>
          </button>
          
          <p className="gallery-counter">
            {currentIndex + 1}/{pictures.length}
          </p>
        </>
      )}
    </div>
  );
}

export default Gallery;