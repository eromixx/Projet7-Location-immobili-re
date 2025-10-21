import Banner from '../../components/banner/Banner.jsx';
import Card from '../../components/card/Card.jsx';
import './Home.css';
import bannerImage from '../../assets/banner-home.jpg';
import logementsData from '../../data/logements.json';

function Home() {
  return (
    <div className="home">
      <div className="container">
        <Banner 
          image={bannerImage}
          text="Chez vous, partout et ailleurs"
        />
        <div className="home-gallery">
          {logementsData.map((logement) => (
            <Card
              key={logement.id}
              id={logement.id}
              title={logement.title}
              cover={logement.cover}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Home;