import { useParams, Link } from 'react-router-dom';
import { items } from '../data/items';
import ModelViewer from '../components/ModelViewer';

export default function ItemPage() {
  const { id } = useParams();
  const item = items.find((entry) => entry.id === Number(id));

  if (!item) {
    return (
      <section>
        <h1>Statue not found</h1>
        <Link to="/" className="btn">Back to map</Link>
      </section>
    );
  }

  return (
    <section className="item-detail">
      <ModelViewer modelPath={item.modelPath} modelRotation={item.modelRotation} />
      <div className="item-info">
        <h1>{item.name}</h1>
        <p><strong>Date:</strong> {item.date}</p>
        <p><strong>Material:</strong> {item.material}</p>
        <p><strong>Found at:</strong> {item.foundAt}</p>
        <p><strong>Today:</strong> {item.today}</p>
        <p>{item.description}</p>
        <p>
          <a href={item.sourceUrl} target="_blank" rel="noreferrer">
            Source
          </a>
        </p>
        <div>
          <Link to="/" className="btn">Back to map</Link>
        </div>
      </div>
    </section>
  );
}