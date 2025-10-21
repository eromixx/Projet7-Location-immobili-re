import './Banner.css';

function Banner({ image, text }) {
  return (
    <div className="banner">
      <img src={image} alt="Bannière" className="banner-image" />
      {text && (
        <div className="banner-overlay">
          <h1 className="banner-text">{text}</h1>
        </div>
      )}
    </div>
  );
}

export default Banner;