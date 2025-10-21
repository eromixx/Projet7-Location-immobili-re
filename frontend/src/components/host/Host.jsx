import './Host.css';

function Host({ name, picture }) {
  const [firstName, lastName] = name.split(' ');

  return (
    <div className="host">
      <div className="host-name">
        <p>{firstName}</p>
        <p>{lastName}</p>
      </div>
      <img src={picture} alt={name} className="host-picture" />
    </div>
  );
}

export default Host;