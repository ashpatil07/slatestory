import React, { useEffect, useState } from "react";
import contactImage from "../Assests/contact.jpg";
import Link from "next/link";
import Image from "next/image";
const ContactUs = () => {
     const [isMobile, setIsMobile] = useState(false); // Default value
        
          useEffect(() => {
            const checkIsMobile = () => {
              setIsMobile(window.innerWidth < 640);
            };
        
            checkIsMobile(); // Initial check on mount
        
            window.addEventListener('resize', checkIsMobile);
        
            return () => {
              window.removeEventListener('resize', checkIsMobile);
            };
          }, []);
  return (
    <>
      <div className="heading-main mt-2">
        <h2>We Love to Hear Something From You</h2>

        <p>
          Embark on a voyage of discovery as you navigate through our
          captivating categories tailored to passionate sailors and adventurous
          souls. Each category opens a portal to a world of maritime wonders,
          sharing valuable insights, tips, and tales to enhance your sailboat
          odyssey.
        </p>

        <p>
          Dive into the waves of wisdom and stories that await in each category.
          Embark on a journey of learning, inspiration, and connection with the
          global community of sailing enthusiasts. Your maritime adventure
          begins here, with Nautical Nomad as your trusted guide. Cast off and
          explore!
        </p>
      </div>

      <div className="mt-2">
          <div className={` grid contact-page ${isMobile ? "grid-cols-1" : "grid-cols-2"}`}>
      
          <div className="form-section">
            <h2>Contact Us</h2>

            <label>Full Name</label>
            <input type="text" />

            <label>Email Address</label>
            <input type="email" />

            <label>Messages</label>
            <textarea />

            <button type="submit">Send</button>
          </div>
          <div className="image-section">
            <Image src={contactImage} alt="contact" />
          </div>
        </div>
      </div>
      <div className="mt-2 backToHome">
        <Link href="/">Back To Homepage</Link>
      </div>

      <div className="seprator mt-2"></div>
    </>
  );
};

export default ContactUs;
