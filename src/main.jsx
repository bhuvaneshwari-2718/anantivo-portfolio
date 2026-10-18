import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { MotionConfig } from "motion/react";
import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "@fontsource/manrope/latin-400.css";
import "@fontsource/manrope/latin-500.css";
import "@fontsource/manrope/latin-600.css";
import "@fontsource/manrope/latin-700.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ProjectDialog from "./components/ProjectDialog";
import Home from "./pages/Home";
import AllWork from "./pages/AllWork";
import "./style.css";
function App() {
  const gallery = window.location.pathname.endsWith("/all-work.html");
  const [project, setProject] = useState(null);
  useEffect(() => {
    document.title = gallery
      ? "All Work — Anantivo Studio"
      : "Anantivo Studio — Your vision, beautifully built.";
  }, [gallery]);
  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header gallery={gallery} />
      <main id="main" tabIndex="-1">
        {gallery ? (
          <AllWork onOpen={setProject} />
        ) : (
          <Home onOpen={setProject} />
        )}
      </main>
      <Footer gallery={gallery} />
      {project && (
        <ProjectDialog project={project} onClose={() => setProject(null)} />
      )}
    </MotionConfig>
  );
}
createRoot(document.getElementById("root")).render(<App />);
