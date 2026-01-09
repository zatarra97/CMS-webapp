import React, { useState, useEffect } from "react"
import { HeroBlockData } from "../../../types/cms"

interface HeroBlockProps {
	data: HeroBlockData
}

export const HeroBlock: React.FC<HeroBlockProps> = ({ data }) => {
	const { title, subtitle, align, backgroundImageUrl } = data
	const [imageLoaded, setImageLoaded] = useState(false)
	const [imageError, setImageError] = useState(false)

	const alignmentClasses = {
		left: "text-left",
		center: "text-center",
	}

	// Verifica se l'immagine è caricata correttamente
	useEffect(() => {
		if (!backgroundImageUrl) {
			setImageLoaded(false)
			setImageError(false)
			return
		}

		const img = new Image()
		img.onload = () => {
			setImageLoaded(true)
			setImageError(false)
		}
		img.onerror = () => {
			setImageError(true)
			setImageLoaded(false)
		}
		img.src = backgroundImageUrl
	}, [backgroundImageUrl])

	const containerStyle = backgroundImageUrl && !imageError
		? {
				backgroundImage: `url(${backgroundImageUrl})`,
				backgroundSize: "cover",
				backgroundPosition: "center",
				backgroundRepeat: "no-repeat",
		  }
		: {}

	const hasValidBackground = backgroundImageUrl && imageLoaded && !imageError

	return (
		<section 
			className={`py-16 md:py-24 relative min-h-[400px] flex items-center ${hasValidBackground ? "" : "bg-gray-100"}`} 
			style={containerStyle}
		>
		{hasValidBackground && (
			<div className="absolute inset-0 bg-black/20 z-0" />
		)}
			<div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
				<div className={`w-full ${alignmentClasses[align]}`}>
					<h1 className={`text-4xl md:text-5xl font-bold mb-4 ${hasValidBackground ? "text-white drop-shadow-lg" : "text-gray-900"}`}>
						{title}
					</h1>
					<p className={`text-xl md:text-2xl ${hasValidBackground ? "text-gray-100 drop-shadow-md" : "text-gray-600"}`}>
						{subtitle}
					</p>
				</div>
			</div>
		</section>
	)
}

