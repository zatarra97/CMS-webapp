import React, { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import { NavigationBlockData } from "../../../types/cms"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faEye, faFileAlt, faUsers, faLightbulb, faArrowRight } from "@fortawesome/free-solid-svg-icons"

interface NavigationBlockProps {
	data: NavigationBlockData
}

// Link statici predefiniti
const staticLinks = [
	{
		title: "Chi siamo",
		slug: "chi-siamo",
		icon: faEye,
		imageUrl: "https://questacitta.it/wp-content/uploads/2021/03/ARL_andria-5.jpg",
	},
	{
		title: "Vision & Mission",
		slug: "vision-mission",
		icon: faFileAlt,
		imageUrl: "https://questacitta.it/wp-content/uploads/2021/03/ARL_andria-9-768x512.jpg",
	},
	{
		title: "Soci",
		slug: "soci",
		icon: faUsers,
		imageUrl: "https://questacitta.it/wp-content/uploads/2019/12/thomas-drouault-IBUcu_9vXJc-unsplash-768x513.jpg",
	},
]

export const NavigationBlock: React.FC<NavigationBlockProps> = () => {
	const [loadedImages, setLoadedImages] = useState<Set<number>>(new Set())
	const [imageErrors, setImageErrors] = useState<Set<number>>(new Set())

	// Verifica il caricamento delle immagini
	useEffect(() => {
		staticLinks.forEach((link, index) => {
			if (link.imageUrl) {
				const img = new Image()
				img.onload = () => {
					setLoadedImages((prev) => new Set(prev).add(index))
				}
				img.onerror = () => {
					setImageErrors((prev) => new Set(prev).add(index))
				}
				img.src = link.imageUrl
			}
		})
	}, [])

	return (
		<section className="py-16 md:py-24 bg-gray-100">
			<div className="container mx-auto px-4 sm:px-6 lg:px-8">
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
					{staticLinks.map((link, index) => {
						const hasValidImage = link.imageUrl && loadedImages.has(index) && !imageErrors.has(index)

						return (
							<Link
								key={index}
								to={`/${link.slug}`}
								className="group relative block overflow-hidden rounded-xl bg-white shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
							>
								{/* Immagine di sfondo */}
								<div className="relative h-64 overflow-hidden">
									{hasValidImage ? (
										<>
											<div
												className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
												style={{
													backgroundImage: `url(${link.imageUrl})`,
												}}
											/>
											<div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
										</>
									) : (
										<div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-600" />
									)}

									{/* Overlay hover */}
									<div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
										<span className="text-white text-lg font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center gap-2">
											<FontAwesomeIcon icon={faArrowRight} className="text-sm" />
											Visualizza ora
										</span>
									</div>
								</div>

								{/* Box bianco con contenuto */}
								<div className="p-6 bg-white">
									<div className="flex items-center gap-3">
										<div className="flex-shrink-0 w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
											<FontAwesomeIcon icon={link.icon} className="text-lg" />
										</div>
										<h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors duration-300">
											{link.title}
										</h3>
									</div>
								</div>
							</Link>
						)
					})}
				</div>
			</div>
		</section>
	)
}
