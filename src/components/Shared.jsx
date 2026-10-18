import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { studio, whatsappUrl } from "../config";
import Icon from "./Icon";
export function Reveal({ children, className = "", delay = 0 }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
export function Brand() {
  return (
    <a className="brand" href="/#home" aria-label="Anantivo Studio home">
      anantivo<span>.</span>
    </a>
  );
}
export function WhatsAppLink({
  className = "",
  children = "Chat on WhatsApp",
  message,
  arrow = false,
}) {
  const href = whatsappUrl(message);
  if (!href) return null;
  return (
    <a
      className={`whatsapp-link ${className}`}
      href={href}
      aria-label={typeof children === "string" ? children : "Chat on WhatsApp"}
      target="_blank"
      rel="noopener noreferrer"
    >
      <Icon name="whatsapp" />
      <span>{children}</span>
      {arrow && <Icon name="arrow" className="cta-arrow" />}
    </a>
  );
}
export function ContactLinks({
  compact = false,
  arrow = false,
  message,
  whatsappLabel = "Chat on WhatsApp",
}) {
  return (
    <div className={`contact-links${compact ? " contact-links-compact" : ""}`}>
      <WhatsAppLink message={message} arrow={arrow}>
        {whatsappLabel}
      </WhatsAppLink>
      <a
        className="contact-social-link"
        href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(studio.email)}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Email ${studio.email} in Gmail (opens in a new tab)`}
        title={`Compose an email to ${studio.email} in Gmail`}
      >
        <Icon name="email" />
        <span>Email</span>
      </a>
      <a
        className="contact-social-link"
        href={`https://www.instagram.com/${studio.instagram}/`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Visit @${studio.instagram} on Instagram`}
        title={`@${studio.instagram}`}
      >
        <Icon name="instagram" />
        <span>Instagram</span>
      </a>
    </div>
  );
}
export function Label({ children }) {
  return <span className="eyebrow">{children}</span>;
}
export function Photo({ index = 0, className = "", style = {}, ...props }) {
  const col = index % 3,
    row = Math.floor(index / 3);
  return (
    <div
      className={`photo photo-${index} ${className}`}
      style={{
        "--photo-x": `${col * 50}%`,
        "--photo-y": `${(row * 100) / 3}%`,
        ...style,
      }}
      {...props}
    />
  );
}
