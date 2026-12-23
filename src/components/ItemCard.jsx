import { Link } from 'react-router-dom';

export default function StatueCard({ Statue }) {
  return (
    <article className="statue-card">
      {/* display statue image if available, otherwise blank box */}
      {Statue.image ? (
        <img src={Statue.image} alt={Statue.name} />
      ) : (
        <div className="card-placeholder" aria-hidden="true" />
      )}
      <h3>{Statue.name}</h3> {/* statue title */}
      <p className="statue-card-meta">
        {Statue.date} · {Statue.material}
      </p>
      <Link to={`/Statue/${Statue.id}`} className="btn"> {/* a link styled as a button that opens this statue's detail page */}
        View
      </Link>
    </article>
  );
}