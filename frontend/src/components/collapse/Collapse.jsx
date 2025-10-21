import { useState } from 'react';
import './Collapse.css';

function Collapse({ title, children }) {
  const [isOpen, setIsOpen] = useState(false);

  const toggleCollapse = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="collapse">
      <button 
        className="collapse-header" 
        onClick={toggleCollapse}
      >
        <h3 className="collapse-title">{title}</h3>
        <i className={`collapse-arrow ${isOpen ? 'open' : ''}`}>
          <svg width="24" height="14" viewBox="0 0 24 14" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M10.7897 0.502064L0.502064 10.7897C-0.167355 11.4591 -0.167355 12.5462 0.502064 13.2157C1.17148 13.8851 2.25859 13.8851 2.92801 13.2157L12 4.14373L21.072 13.2157C21.7414 13.8851 22.8285 13.8851 23.4979 13.2157C24.1674 12.5462 24.1674 11.4591 23.4979 10.7897L13.2103 0.502064C12.5462 -0.167355 11.4591 -0.167355 10.7897 0.502064Z" fill="white"/>
          </svg>
        </i>
      </button>
      <div className={`collapse-content ${isOpen ? 'open' : ''}`}>
        <div className="collapse-text">
          {children}
        </div>
      </div>
    </div>
  );
}

export default Collapse;