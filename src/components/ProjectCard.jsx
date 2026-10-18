import React from "react";
import { Photo } from "./Shared";
import Icon from "./Icon";
export function ConceptVisual({ project: p, className = "" }) {
  return (
    <div className={`concept-visual concept-${p.id} ${className}`}>
      <Photo index={p.image} />
      <div className="concept-shade" />
      <div className="concept-navbar">
        <span>{p.brand}</span>
        <span>About &nbsp; Explore &nbsp; Our story</span>
      </div>
      <div className="concept-headline">
        <span className="concept-micro">A SELF-INITIATED DESIGN CONCEPT</span>
        <h3>{p.line}</h3>
        <span className="concept-subtitle">{p.subtitle}</span>
        <span className="concept-discover">
          DISCOVER <Icon name="right" />
        </span>
      </div>
    </div>
  );
}
export default function ProjectCard({ project: p, onOpen, index = p.image }) {
  return (
    <button
      className="project-card"
      onClick={() => onOpen(p)}
      aria-label={`Explore ${p.title} concept`}
    >
      <ConceptVisual project={p} />
      <div className="project-caption">
        <span className="project-number">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span>
          <strong>{p.title}</strong>
          <small>Concept Design</small>
        </span>
        <span className="card-arrow">
          <Icon name="arrow" />
        </span>
      </div>
    </button>
  );
}
