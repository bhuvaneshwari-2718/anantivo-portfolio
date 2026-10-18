import React from "react";
import { projects, services, process } from "../data";
import { Reveal, Label, ContactLinks, Photo } from "../components/Shared";
import ProjectCard, { ConceptVisual } from "../components/ProjectCard";
import Icon from "../components/Icon";
export default function Home({ onOpen }) {
  return (
    <>
      <section id="home" className="hero">
        <img
          className="hero-image"
          src="/images/architecture.svg"
          alt=""
          fetchPriority="high"
          width="1672"
          height="941"
        />
        <div className="hero-overlay" />
        <div className="container hero-inner">
          <Reveal className="hero-copy">
            <Label>
              INDEPENDENT
              <br />
              WEB DESIGN STUDIO
            </Label>
            <h1>
              Your vision,
              <br />
              <em>beautifully built.</em>
            </h1>
            <p>
              Modern, responsive websites for businesses
              <br className="desktop-break" /> that want to stand out and make a
              lasting impression.
            </p>
            <a className="hero-scroll" href="#work">
              <span>
                SCROLL
                <br />
                TO EXPLORE
              </span>
              <Icon name="down" />
            </a>
          </Reveal>
          <span className="hero-corner">
            THOUGHTFULLY DESIGNED.
            <br />
            BEAUTIFULLY DEVELOPED.
          </span>
        </div>
      </section>
      <section id="work" className="featured light-section section-pad">
        <div className="container">
          <Reveal className="section-heading">
            <div>
              <Label>FEATURED WORK</Label>
              <h2>
                Websites that create <em>real value.</em>
              </h2>
            </div>
            <p>
              A showcase of self-initiated website concepts.
              <br />
              Each explores a different business, with a focus on design,
              clarity and a thoughtful experience.
            </p>
          </Reveal>
          <div className="featured-grid">
            {projects.slice(0, 3).map((p, i) => (
              <Reveal delay={i * 0.08} key={p.id}>
                <ProjectCard project={p} onOpen={onOpen} />
              </Reveal>
            ))}
          </div>
          <Reveal className="work-footnote">
            <span>
              Independent concepts. Imagined businesses. Considered design.
            </span>
            <a className="text-link dark-link" href="/all-work.html">
              Explore all work <Icon name="arrow" />
            </a>
          </Reveal>
        </div>
      </section>
      <section id="services" className="services section-pad">
        <div className="container">
          <Reveal className="section-heading">
            <div>
              <Label>OUR SERVICES</Label>
              <h2>Websites with purpose.</h2>
            </div>
            <p>
              From concept to launch, I create modern,
              <br />
              responsive websites that help businesses
              <br />
              build their online presence and grow.
            </p>
          </Reveal>
          <div className="services-grid">
            {services.map((s, i) => (
              <Reveal delay={i * 0.06} key={s.title}>
                <article className="service-card">
                  <Icon name={s.icon} />
                  <span className="service-index">0{i + 1}</span>
                  <h3>{s.title}</h3>
                  <p>{s.copy}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="story-strip light-section">
        <div className="container story-inner">
          <Reveal>
            <Label>DESIGN. DEVELOP. DIFFERENTIATE.</Label>
            <h2>
              Every business
              <br />
              has a story.
              <br />I help you show it
              <br />
              <em>beautifully.</em>
            </h2>
          </Reveal>
          <div className="story-image">
            <Photo index={0} />
            <div className="story-image-overlay" />
            <span className="story-stamp">
              WEB DESIGN
              <br />
              WEB DEVELOPMENT
              <br />
              BRAND EXPERIENCE
            </span>
          </div>
        </div>
      </section>
      <section id="about" className="about section-pad">
        <div className="about-image" aria-hidden="true" />
        <div className="container about-inner">
          <Reveal className="about-copy">
            <Label>ABOUT ANANTIVO</Label>
            <h2>
              A thoughtful approach
              <br />
              to <em>digital design.</em>
            </h2>
            <p>
              Anantivo Studio is an independent web design and development
              studio creating modern, responsive websites for businesses that
              want to grow and stand out online.
            </p>
            <p className="about-personal">
              One creative partner, from your first idea to the final detail. I
              bring design and development together to create a website that
              feels like your business.
            </p>
            <div className="principles">
              {[
                ["design", "Design", "with purpose"],
                ["code", "Develop", "with precision"],
                ["layers", "Deliver", "with care"],
              ].map(([icon, title, copy]) => (
                <div key={title}>
                  <Icon name={icon} />
                  <strong>{title}</strong>
                  <span>{copy}</span>
                </div>
              ))}
            </div>
          </Reveal>
          <div className="studio-seal" aria-hidden="true">
            <span>INDEPENDENT STUDIO · THOUGHTFUL DESIGN</span>
            <i>A.</i>
            <small>ANANTIVO</small>
          </div>
        </div>
      </section>
      <section className="responsive-strip light-section">
        <div className="container responsive-inner">
          <Reveal className="device-composition">
            <div className="device-desktop">
              <div className="device-bar">
                <i />
                <i />
                <i />
                <span>FORMA LIVING / CONCEPT</span>
              </div>
              <ConceptVisual project={projects[0]} />
            </div>
            <div className="device-phone">
              <div className="phone-notch" />
              <ConceptVisual project={projects[0]} />
            </div>
            <span className="device-foot" />
          </Reveal>
          <Reveal className="responsive-copy">
            <Label>GOOD DESIGN, EVERYWHERE</Label>
            <h2>
              Clean. Modern.
              <br />
              Built to perform.
            </h2>
            <p>
              Beautiful design and careful development, together. Websites that
              feel considered on every screen, with clarity, accessibility and
              performance built into the process.
            </p>
          </Reveal>
        </div>
      </section>
      <section id="process" className="process light-section section-pad">
        <div className="container">
          <Reveal>
            <Label>OUR PROCESS</Label>
            <h2>
              A simple, transparent
              <br />
              process from idea to launch.
            </h2>
          </Reveal>
          <div className="process-grid">
            {process.map((s, i) => (
              <Reveal delay={i * 0.07} key={s.title}>
                <article className="process-step">
                  <span className="step-number">0{i + 1}</span>
                  <div className="step-line">
                    <Icon name={s.icon} />
                    <span />
                  </div>
                  <h3>{s.title}</h3>
                  <p>{s.copy}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
        <svg
          className="leaf-decoration"
          aria-hidden="true"
          viewBox="0 0 300 350"
        >
          <g fill="currentColor">
            <path d="M290 310C190 230 155 145 105 45c80 80 131 151 185 265Z" />
            <path d="M182 174C92 178 59 145 30 110c65-9 130 13 152 64ZM148 120C145 54 181 28 208 8c11 58-6 98-60 112ZM228 236C250 155 283 152 300 145c-4 57-26 82-72 91ZM118 82C50 87 26 56 10 28c58-3 90 9 108 54Z" />
          </g>
        </svg>
      </section>
      <ContactSection />
    </>
  );
}
export function ContactSection() {
  return (
    <section id="contact" className="contact section-pad">
      <div className="contact-image" aria-hidden="true" />
      <div className="container">
        <Reveal className="contact-copy">
          <Label>LET’S WORK TOGETHER</Label>
          <h2>
            Let’s create
            <br />
            something <em>amazing.</em>
          </h2>
          <p>
            Have a project idea or want to discuss your requirements?
            <br />
            Connect on WhatsApp, email or Instagram and let’s turn your ideas
            into a thoughtful website.
          </p>
          <ContactLinks arrow />
        </Reveal>
      </div>
    </section>
  );
}
