import { useState } from 'react';
import { items } from '../data/items';
import ItemCard from '../components/ItemCard';

export default function Collection() {
  const [filterBy, setFilterBy] = useState('All');

  const materials = ['All', ...new Set(items.map((item) => item.material))];
  const filteredItems =
    filterBy === 'All'
      ? items
      : items.filter((item) => item.material === filterBy);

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
        {filteredItems.map((item) => (
          <ItemCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}