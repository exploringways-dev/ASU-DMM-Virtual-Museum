import { Link } from 'react-router-dom';

export default function ItemCard({ item }) {
  return (
    <article className="item-card">
      {item.image ? (
        <img src={item.image} alt={item.name} />
      ) : (
        <div className="card-placeholder" aria-hidden="true" />
      )}
      <h3>{item.name}</h3>
      <p className="item-card-meta">
        {item.date} · {item.material}
      </p>
      <Link to={`/item/${item.id}`} className="btn">
        View
      </Link>
    </article>
  );
}