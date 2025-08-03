import React from "react";
import Header from "./Header";
import Navbar from "./Navbar";
import Footer from "./Footer";
import NewsletterForm from "./NewsletterForm/NewsletterForm";

interface MainLayoutProps {
  children: React.ReactNode;
}

function MainLayout({ children }: MainLayoutProps) {
  return (
    <>
      <div className="container">
        <Header />
        <Navbar />
        <main>
          {children}
        </main>
        <NewsletterForm />
      </div>
      <Footer />
    </>
  );
}

export default MainLayout;