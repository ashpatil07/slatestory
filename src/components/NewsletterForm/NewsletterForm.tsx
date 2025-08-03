import React from "react";
import Link from "next/link";
const NewsletterForm: React.FC = () => {
  return (
    <section className="newsletter">
      <h2 className="newsletter__title">Newsletter</h2>
      <p className="newsletter__description">
        Embark on incredible sailboat adventures with Nautical Nomad, sharing
        the most exciting stories through your viewfinder
      </p>
      <form className="newsletter__form">
        <input
          type="email"
          placeholder="Email address"
          className="newsletter__input"
          required
        />
        <button type="submit" className="newsletter__button">
          Subscribe
        </button>
      </form>
      <p className="newsletter__disclaimer">
        By clicking “subscribe”, you agree to receive marketing emails from The
        Nautical Nomad as well as other partner information and accept our{" "}
        <Link href="" className="newsletter__link">
          Terms of Service
        </Link>{" "}
        and{" "}
        <Link href="" className="newsletter__link">
          Privacy Policy
        </Link>{" "}
        .
      </p>
    </section>
  );
};

export default NewsletterForm;
