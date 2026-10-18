import React from "react";
import { Brand } from "./Shared";
import Icon from "./Icon";
export default function Footer({ gallery = false }) {
  const links = [
    ["Home", "home"],
    ["Work", "work"],
    ["Services", "services"],
    ["About", "about"],
    ["Process", "process"],
    ["Contact", "contact"],
  ];
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <Brand />
          <nav aria-label="Footer navigation">
            {links.map(([text, id]) => (
              <a key={id} href={gallery ? `/#${id}` : `#${id}`}>
                {text}
              </a>
            ))}
            <a href="/all-work.html">All Work</a>
          </nav>
          <a
            className="back-top"
            href={gallery ? "#main" : "#home"}
            aria-label="Back to top"
          >
            <Icon name="arrow" />
          </a>
        </div>
        <div className="footer-middle">
          <div>
            <p className="eyebrow">INDEPENDENT WEB DESIGN STUDIO</p>
            <p>
              Design <span>·</span> Develop <span>·</span> Differentiate
            </p>
          </div>
          <p>
            WEBSITES FOR
            <br />
            BUSINESSES THAT
            <br />
            WANT TO GROW
          </p>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} Anantivo Studio. All rights reserved.
          </span>
          <span>Your vision, beautifully built.</span>
        </div>
      </div>
    </footer>
  );
}
