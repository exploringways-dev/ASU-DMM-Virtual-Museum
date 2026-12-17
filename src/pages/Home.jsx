import { Link } from 'react-router-dom';
import { items } from '../data/items';
import egyptMap from '../assets/egypt-map.svg'; // match your exported filename

export default function Home() {
  return (
    <section>
      <div className="home-header">
        <h1>FOLLOW THE STATUES ACROSS EGYPT</h1>
        <p>Click a pin to discover where each statue was found.</p>
      </div>

      <div className="map-wrapper">
        <img src={egyptMap} alt="Map of Egypt showing statue discovery sites" />
        {items.map((item) => (
          <Link
            key={item.id}
            to={`/item/${item.id}`}
            className="map-pin"
            style={{ left: `${item.pinX}%`, top: `${item.pinY}%` }}
            title={item.name}
            aria-label={`View ${item.name} (${item.foundAt})`}
          >
            <span className="pin-tooltip">
              <strong>{item.name}</strong>
              <br />
              <span>{item.foundAt}</span>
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