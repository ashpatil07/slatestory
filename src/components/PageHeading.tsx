import React from "react";


type PageHeading1 = {
  title: string;
  linkText?: string;
  linkTo?: string;
  showLinkText?: boolean;
};

const PageHeading = ({
  title,
  linkText = "See All",
  linkTo = "#",
  showLinkText = true,
}: PageHeading1) => {
  return (
    <div className="pageheading">
      <h2>{title}</h2>
      {showLinkText && (<a href={linkTo}>{linkText}</a>)}
    </div>
  );
};

export default PageHeading;
