import { useState } from 'react';
import { Statues } from '../data/statues';
import StatueCard from '../components/ItemCard';

export default function Collection() {
  const [filterBy, setFilterBy] = useState('All');

  const materials = ['All', ...new Set(Statues.map((Statue) => Statue.material))];
  const filteredStatues =
    filterBy === 'All'
      ? Statues
      : Statues.filter((Statue) => Statue.material === filterBy);

  return (
    <section>
      <div className="home-header">
        <h1>THE COLLECTION</h1>
        <p>Five statues, five places along the Nile.</p>
      </div>

      <div className="filter-bar">
        {materials.map((material) => (
          <button
            key={material}
            type="button"
            className={`btn ${filterBy === material ? '' : 'btn-outline'}`}
            onClick={() => setFilterBy(material)}
          >
            {material}
          </button>
        ))}
      </div>

      <div className="card-grid">
        {filteredStatues.map((Statue) => (
          <StatueCard key={Statue.id} Statue={Statue} />
        ))}
      </div>
    </section>
  );
}