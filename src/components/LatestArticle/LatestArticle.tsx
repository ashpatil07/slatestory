import React from "react";
import Link from "next/link";
import la0 from "../../Assests/lt0.png";
import la1 from "../../Assests/lt1.png";
import la2 from "../../Assests/lt2.jpg";
import la3 from "../../Assests/lt3.jpg";
import la4 from "../../Assests/lt4.jpg";
import type { StaticImageData } from "next/image";
import Image from "next/image";
type Article = {
	id: number;
	image: string | StaticImageData;
	category: string;
	title: string;
	excerpt: string;
	author: string;
	date: string;
};

const mainArticle: Article = {
	id: 0,
	image: la0,
	category: "Boat Upgrades",
	title: "Building a Custom Dining Table",
	excerpt:
		"As you embark on your sailing adventure with your family, one of the most important aspects of your new life on the water is creating a comfortable and functional living space...",
	author: "Tom Hill",
	date: "31 July 2023",
};

const sideArticles: Article[] = [
	{
		id: 1,
		image: la1,
		category: "Cruising Routes",
		title: "Navigating the British Virgin Islands by Sail",
		excerpt:
			"Discover the beauty and adventure of sailing the British Virgin Islands with this comprehensive guide...",
		author: "Tom Hill",
		date: "31 July 2023",
	},
	{
		id: 2,
		image: la2,
		category: "Entertainment & Hobbies",
		title: "The Best Art Supplies for Your Boat",
		excerpt:
			"Discover the best art supplies to bring on your boat and create beautiful masterpieces...",
		author: "Tom Hill",
		date: "31 July 2023",
	},
	{
		id: 3,
		image: la3,
		category: "Eco-Friendly Practices",
		title: "The Impact of Climate Change on Marine Ecosystems",
		excerpt:
			"Discover the devastating effects of climate change on marine ecosystems and how we can protect them...",
		author: "Tom Hill",
		date: "31 July 2023",
	},
	{
		id: 4,
		image: la4,
		category: "Family Life at Boat",
		title: "Balancing Work and Sailing: A Success Story",
		excerpt:
			"Discover how one family successfully balanced work and sailing, and learn valuable strategies...",
		author: "Tom Hill",
		date: "31 July 2023",
	},
];

const LatestArticle = () => {
	return (
		<div className="latest-article">
			<div className="latest-article__content">
				<div className="main-article">
					<Image
						src={

							typeof mainArticle.image === "string"
								? mainArticle.image
								: mainArticle.image.src
						}
						alt={mainArticle.title}
						width={600} // choose appropriate size
						height={400}
					/>
					<Link href="/category"><p className="category">{mainArticle.category}</p></Link>
					<Link href={"/article/" + mainArticle.title.toLowerCase().replace(/\s+/g, "-")} className="sideHeading">
						{mainArticle.title}
					</Link>
					<p className="excerpt">{mainArticle.excerpt}</p>
					<div className="footerEnded">
						<span>{`${mainArticle.author} - ${mainArticle.date}`}</span>
						<Link href={"/article/" + mainArticle.title.toLowerCase().replace(/\s+/g, "-")}>Read Article</Link>
					</div>
				</div>

				<div className="side-articles grid grid-cols-2 grid-rows-2">
					{sideArticles.map((article) => (
						<div className="side-article" key={article.id}>
							<Image
								src={
									typeof article.image === "string"
										? article.image
										: article.image.src
								}
								alt={article.title}
								width={600} // choose appropriate size
								height={400}
							/>
							<Link href="/category"><p className="category">{article.category}</p></Link>
							<Link href={"/article/" + article.title.toLowerCase().replace(/\s+/g, "-")} className="sideHeading">
								{article.title}
							</Link>

							<p className="excerpt">{article.excerpt}</p>
							<div className="footerEnded">
								<span>{`${article.author} - ${article.date}`}</span>
								<Link href={"/article/" + article.title.toLowerCase().replace(/\s+/g, "-")}>Read Article</Link>
							</div>
						</div>
					))}
				</div>
			</div>
		</div>
	);
};

export default LatestArticle;
