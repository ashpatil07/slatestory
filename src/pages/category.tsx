import React, { useEffect, useState } from "react";
import AdventureLibrary from "../components/AdventureLibrary/AdventureLibrary";
import PopularArticle from "../components/PopularArticle/PopularArticle";
import BoatModify from "../Assests/boat-modify.jpg";
import CatergoryArticles from "../components/CatergoryArticles/CatergoryArticles";
import PageHeading from "../components/PageHeading";
import ImageCardSlider from "../components/ImageCardSlider/ImageCardSlider";
function Category() {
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
		<div className="latest_page">
			<AdventureLibrary
				title="Boat Modifications"
				backgroundImage={BoatModify.src}
				categoryLabel="Category"
				subcategoryLabel="/ Boat Modifications"
				paragraphs={[]}
				subsubcategoryLabel=""
			/>
			<div className={` grid ${isMobile ? "grid-cols-1" : "grid-cols-4"}`}>
				<div className={`${isMobile ? "order_2" : "flexOne"}`}>
					<PopularArticle />
				</div>
				<div className={` grid ${isMobile ? "col-span-0" : "col-span-3"}`}>
					{isMobile ?
						(
							<div className="grid grid-cols-2">
								<CatergoryArticles
									title="Boat Restoration Projects"
									image={BoatModify.src}
									articlesCount={28}
								/>
								<CatergoryArticles
									title="DIY Boat Projects "
									image={BoatModify.src}
									articlesCount={22}
								/>
								<CatergoryArticles
									title="Dinghy and Tender Options"
									image={BoatModify.src}
									articlesCount={22}
								/>
								<CatergoryArticles
									title="Electronics and Navigation Upgrades"
									image={BoatModify.src}
									articlesCount={22}
								/>
								<CatergoryArticles
									title="Engine Maintenance and Upgrades"
									image={BoatModify.src}
									articlesCount={22}
								/>

								<CatergoryArticles
									title="Interior Design and Organization"
									image={BoatModify.src}
									articlesCount={22}
								/>
								<CatergoryArticles
									title="Rigging and Sail Improvements"
									image={BoatModify.src}
									articlesCount={22}
								/>
								<CatergoryArticles
									title="Safety Equipment Upgrades"
									image={BoatModify.src}
									articlesCount={22}
								/>
							</div>
						)

						: (
							<>
								<div className="grid grid-cols-3">
									<CatergoryArticles
										title="Boat Restoration Projects"
										image={BoatModify.src}
										articlesCount={28}
									/>
									<CatergoryArticles
										title="DIY Boat Projects "
										image={BoatModify.src}
										articlesCount={22}
									/>
									<CatergoryArticles
										title="Dinghy and Tender Options"
										image={BoatModify.src}
										articlesCount={22}
									/>
								</div>
								<div className="grid grid-cols-1">
									<CatergoryArticles
										title="Electronics and Navigation Upgrades"
										image={BoatModify.src}
										articlesCount={22}
									/>
								</div>
								<div className="grid grid-cols-2">
									<CatergoryArticles
										title="Engine Maintenance and Upgrades"
										image={BoatModify.src}
										articlesCount={22}
									/>
									<CatergoryArticles
										title="Interior Design and Organization"
										image={BoatModify.src}
										articlesCount={22}
									/>
								</div>
								<div className="grid grid-cols-3">
									<CatergoryArticles
										title="Rigging and Sail Improvements"
										image={BoatModify.src}
										articlesCount={22}
									/>
									<CatergoryArticles
										title="Safety Equipment Upgrades"
										image={BoatModify.src}
										articlesCount={22}
									/>
									<CatergoryArticles
										title="Solar and Wind Power Systems"
										image={BoatModify.src}
										articlesCount={22}
									/>
								</div>
								<div className="flex_full">
									<div className="flexThree">
										<CatergoryArticles
											title="Water Makers and Desalination"
											image={BoatModify.src}
											articlesCount={22}
										/>
									</div>
								</div>
							</>
						)
					}
				</div>
			</div>
			<div className="mt-2">
				<PageHeading
					showLinkText={false}
					title="Top Categories"
					linkTo="/beginner"
				/>
				<ImageCardSlider />
			</div>
			<div className="seprator mt-2"></div>
		</div>
	);
}

export default Category;
