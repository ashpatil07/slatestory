import React, { useEffect, useState } from "react";
import { useRouter } from 'next/router';
import SliderSection from "../../components/SliderSection/SliderSection";
// import AdventureLibrary from "../components/AdventureLibrary/AdventureLibrary";


import ArticleBottom from "../../components/ArticleBottom/ArticleBottom";
import BeginnerGuide1 from "../../Assests/BeginnerGuide1.jpg";
import BeginnerGuide2 from "../../Assests/BeginnerGuide2.jpg";
import BeginnerGuide3 from "../../Assests/BeginnerGuide3.jpg";
// import BeginnerGuide4 from "../Assests/BeginnerGuide4.jpg";
import PageHeading from "../../components/PageHeading";
import ImageCardSlider from "../../components/ImageCardSlider/ImageCardSlider";
import MainContent from "../../components/TableContent/MainContent";
import ai from "../../Assests/ai.jpg";

import Image from "next/image";
const Article = () => {
	const [isMobile, setIsMobile] = useState(false); // Default value
	const router = useRouter();
	const { title } = router.query as { title?: string };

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

	if (!title) return <p>Loading...</p>;

	return (
		<div>
			<SliderSection />

			<div className="heading-main mt-2">
				<h2>{title}</h2>

				<p>
					As you embark on your sailing adventure, one of the most important
					aspects of your boat is the protection it provides from the elements.
					A dodger and bimini are essential components that offer shelter from
					the sun, wind, and rain, allowing you and your family to enjoy your
					time on the water in comfort. In this article, we will guide you
					through the process of building a custom dodger and bimini for your
					boat, ensuring that it meets your specific needs and preferences.
				</p>
			</div>

			<div className="article--image">
				<Image src={ai} alt="bg" />
			</div>

			<div className="mt-2">
				{/* <AdventureLibrary
          title="Boat Modifications"
          backgroundImage={BoatModify}
          categoryLabel="Category"
          subcategoryLabel="/ Boat Modifications"
          paragraphs={[]}
          subsubcategoryLabel=""
        /> */}

				<MainContent />
			</div>

			<div className="stats-bar mt-2">
				<div className="stat-item">
					<svg
						width="32"
						height="32"
						viewBox="0 0 32 32"
						fill="none"
						xmlns="http://www.w3.org/2000/svg"
					>
						<path
							d="M30.6848 15.6962C30.6423 15.5988 29.6023 13.2925 27.2798 10.97C25.1248 8.8175 21.4223 6.25 15.9998 6.25C10.5773 6.25 6.87482 8.8175 4.71982 10.97C2.39732 13.2925 1.35732 15.595 1.31482 15.6962C1.27208 15.7923 1.25 15.8962 1.25 16.0012C1.25 16.1063 1.27208 16.2102 1.31482 16.3062C1.35732 16.4025 2.39732 18.7087 4.71982 21.0312C6.87482 23.1838 10.5773 25.75 15.9998 25.75C21.4223 25.75 25.1248 23.1838 27.2798 21.0312C29.6023 18.7087 30.6423 16.4062 30.6848 16.3062C30.7276 16.2102 30.7496 16.1063 30.7496 16.0012C30.7496 15.8962 30.7276 15.7923 30.6848 15.6962ZM15.9998 24.25C12.0773 24.25 8.65232 22.8225 5.81857 20.0088C4.63066 18.8282 3.62544 17.4771 2.83607 16C3.62522 14.5232 4.63047 13.1724 5.81857 11.9925C8.65232 9.1775 12.0773 7.75 15.9998 7.75C19.9223 7.75 23.3473 9.1775 26.1811 11.9925C27.3692 13.1724 28.3744 14.5232 29.1636 16C28.3673 17.5262 24.3748 24.25 15.9998 24.25ZM15.9998 10.25C14.8626 10.25 13.7509 10.5872 12.8053 11.219C11.8597 11.8509 11.1227 12.7489 10.6875 13.7996C10.2523 14.8502 10.1384 16.0064 10.3603 17.1218C10.5822 18.2372 11.1298 19.2617 11.934 20.0659C12.7381 20.87 13.7627 21.4177 14.878 21.6395C15.9934 21.8614 17.1496 21.7475 18.2002 21.3123C19.2509 20.8771 20.1489 20.1401 20.7808 19.1945C21.4126 18.2489 21.7498 17.1372 21.7498 16C21.7478 14.4756 21.1414 13.0142 20.0635 11.9363C18.9856 10.8584 17.5242 10.252 15.9998 10.25ZM15.9998 20.25C15.1592 20.25 14.3376 20.0007 13.6386 19.5337C12.9397 19.0668 12.395 18.403 12.0733 17.6264C11.7517 16.8498 11.6675 15.9953 11.8315 15.1709C11.9955 14.3464 12.4002 13.5892 12.9946 12.9948C13.589 12.4004 14.3463 11.9956 15.1707 11.8317C15.9951 11.6677 16.8496 11.7518 17.6262 12.0735C18.4028 12.3952 19.0666 12.9399 19.5336 13.6388C20.0006 14.3377 20.2498 15.1594 20.2498 16C20.2498 17.1272 19.802 18.2082 19.005 19.0052C18.208 19.8022 17.127 20.25 15.9998 20.25Z"
							fill="#1560A5"
						/>
					</svg>
					<span>12.1k Viewed</span>
				</div>
				<div className="stat-item">
					<svg
						width="32"
						height="32"
						viewBox="0 0 32 32"
						fill="none"
						xmlns="http://www.w3.org/2000/svg"
					>
						<path
							d="M22.25 4.25C19.625 4.25 17.3425 5.43375 16 7.4175C14.6575 5.43375 12.375 4.25 9.75 4.25C7.76159 4.25232 5.85528 5.04324 4.44926 6.44926C3.04324 7.85528 2.25232 9.76159 2.25 11.75C2.25 15.4 4.525 19.1987 9.0125 23.0387C11.0688 24.791 13.29 26.3399 15.645 27.6637C15.7541 27.7224 15.8761 27.7531 16 27.7531C16.1239 27.7531 16.2459 27.7224 16.355 27.6637C18.71 26.3399 20.9312 24.791 22.9875 23.0387C27.475 19.1987 29.75 15.4 29.75 11.75C29.7477 9.76159 28.9568 7.85528 27.5507 6.44926C26.1447 5.04324 24.2384 4.25232 22.25 4.25ZM16 26.1388C13.9487 24.955 3.75 18.715 3.75 11.75C3.75165 10.1592 4.38433 8.63405 5.50919 7.50919C6.63405 6.38433 8.15921 5.75165 9.75 5.75C12.285 5.75 14.4137 7.10375 15.3062 9.28375C15.3628 9.42131 15.4589 9.53896 15.5824 9.62176C15.7059 9.70457 15.8513 9.74877 16 9.74877C16.1487 9.74877 16.2941 9.70457 16.4176 9.62176C16.5411 9.53896 16.6372 9.42131 16.6938 9.28375C17.5863 7.10375 19.715 5.75 22.25 5.75C23.8408 5.75165 25.366 6.38433 26.4908 7.50919C27.6157 8.63405 28.2483 10.1592 28.25 11.75C28.25 18.715 18.0513 24.955 16 26.1388Z"
							fill="#1560A5"
						/>
					</svg>

					<span>8.7k Likes</span>
				</div>
				<div className="stat-item">
					<svg
						width="32"
						height="32"
						viewBox="0 0 32 32"
						fill="none"
						xmlns="http://www.w3.org/2000/svg"
					>
						<path
							d="M21.6959 8.01126C21.991 8.51776 22.4448 8.91288 22.9871 9.13551C23.5294 9.35813 24.13 9.39586 24.6959 9.24285C25.2618 9.08984 25.7615 8.75462 26.1177 8.28904C26.4739 7.82347 26.6668 7.25348 26.6665 6.66726C26.6663 6.25783 26.5718 5.85395 26.3904 5.48691C26.209 5.11988 25.9455 4.79955 25.6203 4.55076C25.2951 4.30196 24.917 4.13138 24.5153 4.05224C24.1136 3.9731 23.6991 3.98753 23.3038 4.09439C22.9086 4.20126 22.5433 4.3977 22.2362 4.66849C21.9291 4.93928 21.6885 5.27715 21.533 5.65591C21.3775 6.03466 21.3113 6.44414 21.3395 6.85259C21.3678 7.26105 21.4897 7.65752 21.6959 8.01126ZM21.6959 8.01126L10.3039 14.6566M10.3039 14.6566C10.0085 14.1505 9.55473 13.7558 9.01259 13.5334C8.47045 13.311 7.87016 13.2734 7.30451 13.4264C6.73886 13.5794 6.23934 13.9144 5.88317 14.3797C5.52699 14.845 5.33398 15.4146 5.33398 16.0006C5.33398 16.5866 5.52699 17.1562 5.88317 17.6215C6.23934 18.0868 6.73886 18.4218 7.30451 18.5748C7.87016 18.7278 8.47045 18.6902 9.01259 18.4678C9.55473 18.2454 10.0085 17.8507 10.3039 17.3446M10.3039 14.6566C10.5419 15.0645 10.6673 15.5283 10.6673 16.0006C10.6673 16.4729 10.5419 16.9367 10.3039 17.3446M10.3039 17.3446L21.6959 23.9899M21.6959 23.9899C21.8665 23.6766 22.0982 23.4007 22.3774 23.1786C22.6565 22.9564 22.9774 22.7926 23.3211 22.6967C23.6647 22.6008 24.0241 22.5748 24.3779 22.6203C24.7317 22.6658 25.0729 22.7819 25.3811 22.9616C25.6892 23.1413 25.9582 23.381 26.1721 23.6665C26.386 23.9521 26.5404 24.2776 26.6262 24.6239C26.712 24.9702 26.7275 25.3302 26.6716 25.6825C26.6158 26.0349 26.4898 26.3725 26.3012 26.6753C25.9344 27.2641 25.3525 27.6868 24.6791 27.8536C24.0058 28.0205 23.2939 27.9183 22.6946 27.5689C22.0953 27.2194 21.6557 26.6502 21.4693 25.982C21.2828 25.3138 21.3641 24.5992 21.6959 23.9899Z"
							stroke="#1560A5"
							stroke-linecap="round"
							stroke-linejoin="round"
						/>
					</svg>

					<span>Share this</span>
				</div>
			</div>

			<div className="seprator"></div>
			<SliderSection />

			<div className="seprator"></div>

			<div className="mt-2">
				<PageHeading
					showLinkText={true}
					title="In this Series"
					linkTo="/InthisSeries"
				/>
				<div className={` grid  ${isMobile ? "grid-cols-2" : " grid-cols-3  grid-row-6"}`}>

					<ArticleBottom
						showArticleCategory={false}
						image={BeginnerGuide1}
						title={"How to Create a Travel Journal of Your Sailing Adventure"}
						category={"Cruising Routes"}
						excerpt={
							"Capture your sailing adventure in a meaningful way and create memories that last a lifetime with our guide to creating a travel journal."
						}
						author={""}
						date={""}
					/>
					<ArticleBottom
						showArticleCategory={false}
						image={BeginnerGuide2}
						title={"The Impact of Climate Change on Marine Ecosystems"}
						category={"Cruising Routes"}
						excerpt={
							"Maintaining proper hatch covers is essential when sailing with your family. Our latest blog post provides a step-by-step guide on how to replace them."
						}
						author={""}
						date={""}
					/>
					<ArticleBottom
						showArticleCategory={false}
						image={BeginnerGuide3}
						title={"Sailing as a Form of Therapy for Couples: A Personal Story"}
						category={"Cruising Routes"}
						excerpt={
							"Sailing can be more than just a hobby – it can be a powerful form of therapy for couples, helping them reconnect, communicate, and grow together."
						}
						author={""}
						date={""}
					/>
					<ArticleBottom
						showArticleCategory={false}
						image={BeginnerGuide1}
						title={"How to Create a Travel Journal of Your Sailing Adventure"}
						category={"Cruising Routes"}
						excerpt={
							"Capture your sailing adventure in a meaningful way and create memories that last a lifetime with our guide to creating a travel journal."
						}
						author={""}
						date={""}
					/>
					<ArticleBottom
						showArticleCategory={false}
						image={BeginnerGuide2}
						title={"The Impact of Climate Change on Marine Ecosystems"}
						category={"Cruising Routes"}
						excerpt={
							"Maintaining proper hatch covers is essential when sailing with your family. Our latest blog post provides a step-by-step guide on how to replace them."
						}
						author={""}
						date={""}
					/>
					<ArticleBottom
						showArticleCategory={false}
						image={BeginnerGuide3}
						title={"Sailing as a Form of Therapy for Couples: A Personal Story"}
						category={"Cruising Routes"}
						excerpt={
							"Sailing can be more than just a hobby – it can be a powerful form of therapy for couples, helping them reconnect, communicate, and grow together."
						}
						author={""}
						date={""}
					/>

					<ArticleBottom
						showArticleCategory={false}
						image={BeginnerGuide1}
						title={"How to Create a Travel Journal of Your Sailing Adventure"}
						category={"Cruising Routes"}
						excerpt={
							"Capture your sailing adventure in a meaningful way and create memories that last a lifetime with our guide to creating a travel journal."
						}
						author={""}
						date={""}
					/>
					<ArticleBottom
						showArticleCategory={false}
						image={BeginnerGuide2}
						title={"The Impact of Climate Change on Marine Ecosystems"}
						category={"Cruising Routes"}
						excerpt={
							"Maintaining proper hatch covers is essential when sailing with your family. Our latest blog post provides a step-by-step guide on how to replace them."
						}
						author={""}
						date={""}
					/>
					<ArticleBottom
						showArticleCategory={false}
						image={BeginnerGuide3}
						title={"Sailing as a Form of Therapy for Couples: A Personal Story"}
						category={"Cruising Routes"}
						excerpt={
							"Sailing can be more than just a hobby – it can be a powerful form of therapy for couples, helping them reconnect, communicate, and grow together."
						}
						author={""}
						date={""}
					/>
				</div>
				<div className="mt-2">
					<PageHeading
						showLinkText={false}
						title="Explore Categories"
						linkTo="/ExploreCategories"
					/>

					<ImageCardSlider />
				</div>
				<div className="seprator mt-2"></div>
			</div>
		</div>
	);
};

export default Article;
