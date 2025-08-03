import Link from "next/link";
import React from "react";

interface TableSidebarProps {
  activeSection: string;
}

const TableSidebar: React.FC<TableSidebarProps> = ({ activeSection }) => {
  const sections = [
    { id: "introduction", label: "Introduction" },
    { id: "materials", label: "Materials and Tools" },
    { id: "design", label: "Designing Your Dodger and Bimini" },
    { id: "frame", label: "Constructing the Frame" },
    { id: "sewing", label: "Sewing the Fabric" },
    { id: "install", label: "Installing the Dodger and Bimini" },
    { id: "care", label: "Maintenance and Care" },
    { id: "conclusion", label: "Conclusion" },
  ];

  return (
    <aside className="TableSidebar">
      <h3>Table of Content</h3>
      <ul>
        {sections.map((section) => (
          <li key={section.id}>
            <Link
              href={`#${section.id}`}
              className={activeSection === section.id ? "active" : ""}
            >
              {section.label}
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
};

export default TableSidebar;
