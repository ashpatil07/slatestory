import React from "react";

interface AdventureLibraryProps {
  title: string;
  backgroundImage: string;
  categoryLabel: string;
  subcategoryLabel: string;
  subsubcategoryLabel: string;
  paragraphs: string[];
}

const AdventureLibrary: React.FC<AdventureLibraryProps> = ({
  title,
  backgroundImage,
  categoryLabel,
  subcategoryLabel,
  paragraphs,
  subsubcategoryLabel
}) => {
  
  return (
    <section className="library">
      <div
        className="library__hero"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      >
        <h1 className="library__title">{title}</h1>
      </div>

      <hr className="library__divider" />

      <div className="library__category">
        {categoryLabel}  <span> {subcategoryLabel} </span> <span>{subsubcategoryLabel}</span>
      </div>

      <div className="library__description">
        {paragraphs.map((para, idx) => (
          <p key={idx}>{para}</p>
        ))}
      </div>
    </section>
  );
};

export default AdventureLibrary;
