import React from "react";
// import "./Header.scss";
import logo from "../Assests/Logo.svg";
// import  SearchIcon  from "../Assests/search.svg";
// import Menu  from "../Assests/menu-burger.svg"
import Link from "next/link";
import Image from 'next/image';

const Header: React.FC = () => {
  return (
    <header className="header container">
    
      <div className="header__left">
        <Link href="/" className="header__logo-link">
          <Image src={logo} alt="Logo" className="header__logo" />
        </Link>
      </div>
      <div className="header__center">
        <div>
          <h1 className="header__title">The Nautical Nomad</h1>
          <p className="header__subtitle">Your Guide To A Life Untethered</p>
        </div>
      </div>

      <div className="header__right">
        <div className="search-bar">
          <input type="text" placeholder="Search..." />
          <span className="icon">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              width="20"
              height="20"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M10 18C14.4183 18 18 14.4183 18 10C18 5.58172 14.4183 2 10 2C5.58172 2 2 5.58172 2 10C2 14.4183 5.58172 18 10 18Z"
                stroke="currentColor"
                strokeWidth="2"
              />
              <path
                d="M22 22L15.5 15.5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </div>
      </div>
    </header>
  );
};

export default Header;
