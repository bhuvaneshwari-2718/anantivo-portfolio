import React, { useEffect, useRef, useState } from "react";
import { ConceptVisual } from "./ProjectCard";
import { Label, WhatsAppLink } from "./Shared";
import Icon from "./Icon";
export default function ProjectDialog({ project: p, onClose }) {
  const ref = useRef(null),
    [tab, setTab] = useState(0);
  useEffect(() => {
    const el = ref.current;
    const opener = document.activeElement;
    el.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
      if (el.open) el.close();
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true });
    };
  }, []);
  const tabs = p.tabs || [
    ["The idea", p.subtitle, p.blurb],
    ["The direction", "A considered first impression.", p.direction],
    [
      "The experience",
      "Made for every screen.",
      `A responsive visual exploration of ${p.category.toLowerCase()}, with clear navigation and space for the business story.`,
    ],
  ];
  function changeTab(e, index) {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      const next =
        (index + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
      setTab(next);
      ref.current.querySelectorAll("[role=tab]")[next].focus();
    }
    if (e.key === "Home" || e.key === "End") {
      e.preventDefault();
      const next = e.key === "Home" ? 0 : tabs.length - 1;
      setTab(next);
      ref.current.querySelectorAll("[role=tab]")[next].focus();
    }
  }
  return (
    <dialog
      ref={ref}
      className="project-dialog"
      aria-labelledby="project-dialog-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
    >
      <div className="dialog-content">
        <button
          className="dialog-close"
          onClick={onClose}
          aria-label="Close project preview"
        >
          <Icon name="close" />
        </button>
        <Label>CONCEPT STUDY / {String(p.image + 1).padStart(2, "0")}</Label>
        <h2 id="project-dialog-title">{p.title}</h2>
        <p className="dialog-intro">{p.blurb}</p>
        <div className="demo-preview">
          <ConceptVisual project={p} />
          <div className="demo-body">
            <div role="tablist" aria-label="Explore concept sections">
              {tabs.map(([label], i) => (
                <button
                  key={label}
                  role="tab"
                  id={`demo-tab-${i}`}
                  aria-selected={tab === i}
                  aria-controls={`demo-panel-${i}`}
                  tabIndex={tab === i ? 0 : -1}
                  onKeyDown={(e) => changeTab(e, i)}
                  onClick={() => setTab(i)}
                >
                  {label}
                </button>
              ))}
            </div>
            {tabs.map(([label, title, copy], i) => (
              <div
                role="tabpanel"
                id={`demo-panel-${i}`}
                aria-labelledby={`demo-tab-${i}`}
                hidden={tab !== i}
                tabIndex="0"
                key={label}
              >
                <h3>{title}</h3>
                <p>{copy}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="case-notes">
          <section>
            <h3>The challenge</h3>
            <p>{p.challenge}</p>
          </section>
          <section>
            <h3>The design direction</h3>
            <p>{p.direction}</p>
          </section>
        </div>
        <ul className="scope-list">
          {p.features.map((f) => (
            <li key={f}>
              <Icon name="check" />
              {f}
            </li>
          ))}
        </ul>
        <div className="case-bottom">
          <p>
            Self-initiated concept for a fictional business. This interactive
            design preview is not a commissioned client website. Bookings,
            purchases and business services are not offered.
          </p>
          <WhatsAppLink
            message={`Hello Anantivo Studio! I am interested in a ${p.category.toLowerCase()} website, inspired by your ${p.brand} concept.`}
          >
            Discuss a similar website
          </WhatsAppLink>
        </div>
      </div>
    </dialog>
  );
}
