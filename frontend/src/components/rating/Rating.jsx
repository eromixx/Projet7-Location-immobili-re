import './Rating.css';

function Rating({ rating }) {
  // Convertit le rating string en nombre
  const ratingNumber = parseInt(rating);
  
  // Crée un tableau de 5 étoiles
  const stars = [1, 2, 3, 4, 5];

  return (
    <div className="rating">
      {stars.map((star) => (
        <svg
          key={star}
          className={star <= ratingNumber ? 'star filled' : 'star'}
          width="30"
          height="30"
          viewBox="0 0 30 30"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M15 0L18.3677 11.1459H30L20.8161 18.0206L24.1839 29.1665L15 22.2918L5.81607 29.1665L9.18386 18.0206L0 11.1459H11.6323L15 0Z" />
        </svg>
      ))}
    </div>
  );
}

export default Rating;