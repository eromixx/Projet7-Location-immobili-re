import { useParams, Navigate } from 'react-router-dom';
import Gallery from '../../components/gallery/Gallery';
import Tag from '../../components/tag/Tag';
import Rating from '../../components/rating/Rating';
import Host from '../../components/host/Host';
import Collapse from '../../components/collapse/Collapse';
import './Logement.css';
import logementsData from '../../data/logements.json';

function Logement() {
  const { id } = useParams();
  const logement = logementsData.find(item => item.id === id);
  
  if (!logement) {
    return <Navigate to="/error" />;
  }

  return (
    <div className="logement">
      <div className="container">
        <Gallery pictures={logement.pictures} />
        
        <div className="logement-header">
          <div className="logement-info">
            <h1 className="logement-title">{logement.title}</h1>
            <p className="logement-location">{logement.location}</p>
            <div className="logement-tags">
              {logement.tags.map((tag, index) => (
                <Tag key={index} text={tag} />
              ))}
            </div>
          </div>
          
          <div className="logement-host-rating">
            <Host name={logement.host.name} picture={logement.host.picture} />
            <Rating rating={logement.rating} />
          </div>
        </div>

        <div className="logement-details">
          <Collapse title="Description">
            <p>{logement.description}</p>
          </Collapse>
          
          <Collapse title="Équipements">
            <ul className="logement-equipments">
              {logement.equipments.map((equipment, index) => (
                <li key={index}>{equipment}</li>
              ))}
            </ul>
          </Collapse>
        </div>
      </div>
    </div>
  );
}

export default Logement;