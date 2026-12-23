import { useParams, Link } from 'react-router-dom';
import { Statues } from '../data/statues';
import ModelViewer from '../components/ModelViewer';
import ModelErrorBoundary from '../components/ModelErrorBoundary';

export default function StatuePage() {
  
  const { id } = useParams(); // Read the :id parameter from the current URL (ex: /Statue/bust-of-nefertiti)
  const Statue = Statues.find((entry) => entry.id === id); // Find the matching statue object from the centralized data array

  if (!Statue) { // If no statue matches the URL ID, show a fallback instead of crashing
    return (
      <section>
        <h1>Statue not found</h1>
        <Link to="/" className="btn">Back to map</Link>
      </section>
    );
  }

  return (
    <section className="statue-detail">
      {/* catches missing/failed .glb loads (3d model files) and shows the collection photo instead */}
      <ModelErrorBoundary 
        resetKey={Statue.modelPath}
        fallback={
          <div className="viewer-box viewer-fallback">
            <img src={Statue.image} alt={Statue.name} />
          </div>
        }
      >
        {/* 3D viewer for the statue */}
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