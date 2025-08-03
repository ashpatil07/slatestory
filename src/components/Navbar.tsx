import React, { useState, useRef, useEffect } from "react";
import Megamenu from "./Megamenu";
import RightArrow from "../Assests/rightArrow.svg";
import DownArrow from "../Assests/downarrow.svg";
import Menu from "../Assests/menu-burger.svg";
import Recommendation from "./Recommendation";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/router";
const Navbar: React.FC = () => {	

	const router = useRouter();
	const [openDropdown, setOpenDropdown] = useState<
		"category" | "recommendation" | null
	>(null);

	// const [categoryOpen, setCategoryOpen] = useState(false);
	const [isOpen, setIsOpen] = useState(false);

	const timeoutRef = useRef<NodeJS.Timeout | null>(null);
	const handleMouseEnter = (menu: "category" | "recommendation") => {
		if (timeoutRef.current) {
			clearTimeout(timeoutRef.current);
		}
		setOpenDropdown(menu);
	};

	const handleMouseLeave = () => {
		timeoutRef.current = setTimeout(() => {
			setOpenDropdown(null);
		}, 300); // 300ms delay before hiding
	};

	type recommendations = {
		label: string;
		url: string;
	};

	type categories = {
		label: string;
	};
	const categories = [
		{ label: "Boat Upgrades", url: "/category" },
		{ label: "Cruising Routes", url: "/category" },
		{ label: "Entertainment & Hobbies", url: "/category" },
		{ label: "Eco-Friendly Practices", url: "/category" },
		{ label: "Family Life At Boat", url: "/category" },
		{ label: "Finances & Budgeting", url: "/category" },
		{ label: "Health & Fitness at Sea", url: "/category" },
		{ label: "Personal Stories & Interviews", url: "/category" },
		{ label: "Sailing Basics", url: "/category" },
		{ label: "Sailing Techniques", url: "/category" },
	];

	const recommendations = [
		{ label: "Must Read", url: "/mustRead" },
		{ label: "Beginner Guide", url: "/beginnerGuidePage" },
		{ label: "Top Article", url: "/topArticlePage" },
		{ label: "Top Categories", url: "/topCatergoriesPage" },
	];
	const [openMenu, setOpenMenu] = useState<
		"category" | "recommendation" | null
	>(null);

	// const redirectToUrl = (url: string) => {		
	// 	router.push(url);
	// 	setIsOpen(false); // Close the sidebar after redirection
	// };

	const toggleMenu = (menu: "category" | "recommendation") => {
		setOpenMenu((prev) => (prev === menu ? null : menu));
	};
	const [isMobile, setIsMobile] = useState(false); // Default value

	useEffect(() => {
		const checkIsMobile = () => {
			setIsMobile(window.innerWidth < 640);
		};

		checkIsMobile(); // Initial check on mount

		window.addEventListener("resize", checkIsMobile);	

		return () => {
			window.removeEventListener("resize", checkIsMobile);			
		};
	}, []);

	useEffect(() => {

		const handleRouteChange = () => {
			setOpenDropdown(null); // Close dropdown on route change
		};

  		router.events.on('routeChangeStart', handleRouteChange);		

		return () => {			
			router.events.off('routeChangeStart', handleRouteChange);
		};

	}, [router.events]);
	// const [showSubMenu, setShowSubMenu] = useState(false);

	return (
		<div>
			{isMobile ? (
				<div>
					<button className="hamburger-btn" onClick={() => setIsOpen(true)}>
						<Image src={Menu} alt="Down Arrow" width={24} height={24} />
					</button>
					<div className={`sidebar ${isOpen ? "open" : ""}`}>
						<button className="close-btn" onClick={() => setIsOpen(false)}>✕</button>
						<nav className="categoryMenu">
							<Link href="/" onClick={() => setIsOpen(false)} className="categoryMenu-subheading">Home</Link>
							<div className="categoryMenu-section">
								<div className="categoryMenu-subheading" onClick={() => toggleMenu("category")}>
									Category{" "}
									<span className="categoryMenuarrow">
										{openMenu === "category" ?
											<Image src={DownArrow} alt="Down Arrow" width={8} height={14} /> :
											<Image src={RightArrow} alt="Right Arrow" width={8} height={14} />
										}
									</span>
								</div>
								{openMenu === "category" && (
									<ul className="categoryMenu-list">
										{categories.map((item, index) => (
											<li key={index} className="categoryMenu-item">
												<a href={item.url}>{item.label}</a>
											</li>
										))}
									</ul>
								)}
							</div>							
							<div className="categoryMenu-subheading" onClick={() => toggleMenu("recommendation")}>
								Recommendation{" "}
								<span className="categoryMenuarrow">
									{openMenu === "recommendation" ? (
										<Image src={DownArrow} alt="Down Arrow" width={8} height={14} />
									) : (
										<Image src={RightArrow} alt="Right Arrow" width={8} height={14} />
									)}
								</span>
							</div>
							{openMenu === "recommendation" && (
								<ul className="categoryMenu-list">
									{recommendations.map((item, index) => (
										<li key={index} className="categoryMenu-item">
											<a href={item.url}>{item.label}</a>
										</li>
									))}
								</ul>
							)}
						</nav>
					</div>
				</div>
			) : (
				<div>
					<nav className="navbar__container">
						<Link href="/" className="navbar__link">
							Home
						</Link>

						<div className="navbar__dropdown">
							<span
								onMouseEnter={() => handleMouseEnter("category")}
								onMouseLeave={() => handleMouseLeave()}
								className="has-mega"
							>
								Category{" "}
								<span className="arrow ml-2">
									<svg
										xmlns="http://www.w3.org/2000/svg"
										width="12"
										height="12"
										viewBox="0 0 15 15"
										fill="none"
									>
										<path
											d="M14 5L7.5 12L1 5"
											stroke="black"
											strokeLinecap="square"
										/>
									</svg>
								</span>
								{openDropdown === "category" && <Megamenu />}
							</span>
						</div>

						<div className="navbar__dropdown">
							<span
								className="has-mega"
								onMouseEnter={() => handleMouseEnter("recommendation")}
								onMouseLeave={() => handleMouseLeave()}
							>
								Recommendation{" "}
								<span className="arrow ml-2">
									<svg
										xmlns="http://www.w3.org/2000/svg"
										width="12"
										height="12"
										viewBox="0 0 15 15"
										fill="none"
									>
										<path
											d="M14 5L7.5 12L1 5"
											stroke="black"
											strokeLinecap="square"
										/>
									</svg>
								</span>
								{openDropdown === "recommendation" && <Recommendation />}
							</span>
						</div>
					</nav>
				</div>
			)}
		</div>
	);
};

export default Navbar;
