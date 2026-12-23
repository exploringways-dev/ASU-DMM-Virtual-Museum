import { useParams, Link } from 'react-router-dom';
import { Statues } from '../data/statues';
import ModelViewer from '../components/ModelViewer';
import ModelErrorBoundary from '../components/ModelErrorBoundary';

export default function StatuePage() {
  const { id } = useParams();
  const Statue = Statues.find((entry) => entry.id === id);

  if (!Statue) {
    return (
      <section>
        <h1>Statue not found</h1>
        <Link to="/" className="btn">Back to map</Link>
      </section>
    );
  }

  return (
    <section className="statue-detail">
      <ModelErrorBoundary
        resetKey={Statue.modelPath}
        fallback={
          <div className="viewer-box viewer-fallback">
            <img src={Statue.image} alt={Statue.name} />
          </div>
        }
      >
        <ModelViewer
          modelPath={Statue.modelPath}
          modelRotation={Statue.modelRotation}
        />
      </ModelErrorBoundary>
      <div className="statue-info">
        <h1>{Statue.name}</h1>
        <p><strong>Date:</strong> {Statue.date}</p>
        <p><strong>Material:</strong> {Statue.material}</p>
        <p><strong>Found at:</strong> {Statue.foundAt}</p>
        <p><strong>Today:</strong> {Statue.today}</p>
        <p>{Statue.description}</p>
        <p>
          <a href={Statue.sourceUrl} target="_blank" rel="noreferrer">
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