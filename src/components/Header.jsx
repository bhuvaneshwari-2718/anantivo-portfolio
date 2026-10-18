import React, { useEffect, useRef, useState } from "react";
import { Brand, ContactLinks } from "./Shared";
import Icon from "./Icon";
const links = [
  ["Home", "home"],
  ["Work", "work"],
  ["Services", "services"],
  ["About", "about"],
  ["Process", "process"],
  ["Contact", "contact"],
];
export default function Header({ gallery = false }) {
  const [scrolled, setScrolled] = useState(false),
    [active, setActive] = useState(gallery ? "work" : "home"),
    [open, setOpen] = useState(false);
  const dialog = useRef(null);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 35);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    if (gallery) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: 0 },
    );
    for (const [, id] of links) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [gallery]);
  useEffect(() => {
    if (!open) return;
    const el = dialog.current;
    const opener = document.activeElement;
    el.showModal();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = overflow;
      if (el.open) el.close();
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true });
    };
  }, [open]);
  const href = (id) => (gallery ? `/#${id}` : `#${id}`);
  return (
    <>
      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <div className="header-inner">
          <Brand />
          <nav className="desktop-nav" aria-label="Main navigation">
            {links.map(([label, id]) => (
              <a
                key={id}
                href={href(id)}
                aria-current={active === id ? "location" : undefined}
              >
                {label}
              </a>
            ))}
          </nav>
          <div className="header-actions">
            <ContactLinks compact />
            <button
              className="menu-button"
              onClick={() => setOpen(true)}
              aria-label="Open navigation menu"
              aria-haspopup="dialog"
              aria-expanded={open}
            >
              <Icon name="menu" />
            </button>
          </div>
        </div>
      </header>
      {open && (
        <dialog
          ref={dialog}
          className="menu-dialog"
          onCancel={(e) => {
            e.preventDefault();
            setOpen(false);
          }}
          aria-label="Navigation menu"
        >
          <div className="menu-top">
            <Brand />
            <button
              className="menu-button"
              onClick={() => setOpen(false)}
              aria-label="Close navigation menu"
            >
              <Icon name="close" />
            </button>
          </div>
          <div className="menu-content">
            <p className="eyebrow">A LITTLE EXPLORATION</p>
            <nav aria-label="Expanded navigation">
              {links.map(([label, id], i) => (
                <a key={id} href={href(id)} onClick={() => setOpen(false)}>
                  <span>0{i + 1}</span>
                  {label}
                  <Icon name="arrow" />
                </a>
              ))}
              <a href="/all-work.html" onClick={() => setOpen(false)}>
                <span>07</span>All Work
                <Icon name="arrow" />
              </a>
            </nav>
            <ContactLinks arrow />
          </div>
        </dialog>
      )}
    </>
  );
}
