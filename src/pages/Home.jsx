import { Link } from 'react-router-dom';
import { Statues } from '../data/statues'; 

export default function Home() {
  return (
    <section>
      <div className="home-header">
        <h1>FOLLOW THE STATUES ACROSS EGYPT</h1>
        <p>Click a pin to discover where each statue was found.</p>
      </div>

      <div className="map-wrapper">
        <img src="/images/egypt-map.svg" alt="Map of Egypt" />
          {/* Loop through each statue and render a clickable pin positioned by percentage coordinates */}
        {Statues.map((Statue) => (
          <Link
            key={Statue.id}
            to={`/Statue/${Statue.id}`}
            className="map-pin"
            style={{ left: `${Statue.pinX}%`, top: `${Statue.pinY}%` }}
            title={Statue.name}
            aria-label={`View ${Statue.name} (${Statue.foundAt})`}
          >
            <span className="pin-tooltip">
              <strong>{Statue.name}</strong>
              <br />
              <span>{Statue.foundAt}</span>
            </span>
          </Link>
        ))}
      </div>
      <div style={{ textAlign: 'center', marginTop: '2rem' }}>
        <Link to="/collection" className="btn">
          Browse the Collection
        </Link>
      </div>
    </section>
  );
}