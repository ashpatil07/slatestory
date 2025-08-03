import React, { useEffect, useState } from "react";
import Content from "./TableContent";
import Sidebar from "./TableSidebar";

const App = () => {
  const [activeSection, setActiveSection] = useState("introduction");

  useEffect(() => {
    const sections = document.querySelectorAll("main section");

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) {
          setActiveSection(visible.target.id);
        }
      },
      {
        rootMargin: "0px 0px -60% 0px",
        threshold: 0.4,
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="main-container">
      <Sidebar activeSection={activeSection} />
      <Content />
    </div>
  );
};

export default App;
