import React, { useEffect, useState } from "react";
import white from "../Assests/white-logo.svg"
import Facebook from "../Assests/facebook.svg"
import Twitter from "../Assests/twitter.svg"
import Instagram  from "../Assests/instagram.svg"
import Linkedin  from "../Assests/linkedin.svg"
import Link from "next/link";
import Image from "next/image";
const Footer: React.FC = () => {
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
    <footer className="footer">
      <div className="footer__container">
        {/* Brand Section */}
        <div className="footer__section footer__brand">
          <h3 className="footer__title">The Nautical Nomad</h3>
          <p className="footer__text">
            The Nautical Nomad – your essential guide to embracing the sea, seeking adventure,
            and living a life untethered.
          </p>
          <div className="footer__section footer__logo foot-desk">
            <Image src={white} alt="Nautical Logo" />
          </div>
        </div>

        {/* Information Links */}
        <div className="grid grid-information">
          <div className="footer__section footer__info">
            <h4 className="footer__subtitle">Information</h4>
            <ul className="footer__list">
              <li><Link href="/AboutUs">About Us</Link></li>
              <li><Link href="/ContactUs">Contact Us</Link></li>
              <li><Link href="#">Terms of Service</Link></li>
              <li><Link href="#">Privacy Policy</Link></li>
            </ul>
          </div>

          <div className="footer__section footer__resource">
            <h4 className="footer__subtitle">Resource</h4>
            <ul className="footer__list">
              <li><a href="#">Contact Us</a></li>
              <li><a href="#">Careers</a></li>
              <li><a href="#">Blog</a></li>
              <li><a href="#">Newsroom</a></li>
            </ul>
          </div>

          {/* Social Media Links */}
          <div className="footer__section footer__social">
            <h4 className="footer__subtitle">Social Media</h4>

            <ul className="footer__list footer__socialnet ">
              <li>
                {isMobile ? <Link href="" >
                 <Image src={Facebook} alt="Nautical Logo" />
                
                 </Link> : <a href="#">Facebook</a>}
              </li>
              <li>  {isMobile ? <Link href="" >   <Image src={Linkedin} alt="Linkedin" />  </Link> : <a href="#">Linkedin</a>}</li>
              <li> {isMobile ? <Link href="" >   <Image src={Instagram} alt=" Instagram" /> </Link> : <a href="#">Instagram</a>}</li>
              <li> {isMobile ? <Link href="" >   <Image src={Twitter} alt="Twitter " />  </Link> : <a href="#">Twitter</a>}</li>
            </ul>
          </div>
        </div>

        {/* Logo */}
        {isMobile ? (
          <div className="policy">

            <div>
              <Link href="" >Terms of Service</Link>
            </div>
            <div>
              <Link href="" >Privacy Policy</Link>
            </div>
            <div>
              <Link href="" >Security</Link>
            </div>
          </div>
        ) :
          <div className="footer__section footer__logo">
            <Image src={white} alt="Nautical Logo" />
          </div>
        }

      </div>

      {/* Bottom Copyright */}
      <div className="footer__bottom">
        &copy; 2023 The Nautical Nomad. All rights reserved.
      </div>
    </footer >
  );
};

export default Footer;
