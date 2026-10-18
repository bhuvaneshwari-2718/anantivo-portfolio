import React, { useState } from "react";
import { projects } from "../data";
import { Reveal, Label } from "../components/Shared";
import ProjectCard from "../components/ProjectCard";
import { ContactSection } from "./Home";
export default function AllWork({ onOpen }) {
  const [filter, setFilter] = useState("All");
  const filtered =
    filter === "All" ? projects : projects.filter((p) => p.category === filter);
  return (
    <>
      <section className="all-work">
        <div className="gallery-atmosphere" aria-hidden="true" />
        <div className="container">
          <Reveal className="gallery-heading">
            <div>
              <Label>OUR WORK</Label>
              <h1>
                Website designs
                <br />
                for <em>real businesses.</em>
              </h1>
            </div>
            <p>
              A collection of website design concepts
              <br />
              for different industries, created to
              <br />
              showcase possibilities and inspire
              <br />
              your next project.
            </p>
          </Reveal>
          <div
            className="filter-list"
            role="group"
            aria-label="Filter work by business category"
          >
            {["All", ...projects.map((p) => p.category)].map((category) => (
              <button
                key={category}
                onClick={() => setFilter(category)}
                aria-pressed={filter === category}
              >
                {category}
              </button>
            ))}
          </div>
          <div className="gallery-info">
            <p role="status" aria-live="polite">
              {filter === "All"
                ? "12 concept explorations"
                : `1 concept / ${filter}`}
            </p>
            <span>SELF-INITIATED. FICTIONAL BUSINESSES.</span>
          </div>
          <div className="all-work-grid" key={filter}>
            {filtered.map((p) => (
              <Reveal key={p.id}>
                <ProjectCard project={p} onOpen={onOpen} />
              </Reveal>
            ))}
          </div>
          <p className="gallery-note">
            All work shown is self-initiated concept design, not commissioned
            client work. Interactive previews demonstrate design ideas; they do
            not provide live business services.
          </p>
        </div>
      </section>
      <ContactSection />
    </>
  );
}
