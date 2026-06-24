import { useState } from 'react';

export default function ProjectCard({ title, image, alt, description, pdfLink }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="project">
      <div className="design-window">
        <div className="window-title-bar">
          <span className="dot dot-red" />
          <span className="dot dot-yellow" />
          <span className="dot dot-green" />
        </div>
        <div className="design-content">
          <img src={image} alt={alt} />
        </div>
      </div>

      <p className="design-title" onClick={() => setOpen(!open)}>{title}</p>

      <div className={`project-description${open ? ' open' : ''}`}>
        <h2 className="descript-head">Description</h2>
        <p className="descript-text">{description}</p>
        <div className="center">
          <button>
            {pdfLink ? (
              <a className="button-link" href={pdfLink} target="_blank" rel="noreferrer">Full Project</a>
            ) : (
              <span className="button-link">Coming Soon</span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
