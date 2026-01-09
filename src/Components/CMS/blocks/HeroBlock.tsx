import React from "react"
import { HeroBlockData } from "../../../types/cms"

interface HeroBlockProps {
	data: HeroBlockData
}

export const HeroBlock: React.FC<HeroBlockProps> = ({ data }) => {
	const { title, subtitle, align, backgroundImageUrl } = data

	const alignmentClasses = {
		left: "text-left",
		center: "text-center",
	}

	const containerStyle = backgroundImageUrl
		? {
				backgroundImage: `url(${backgroundImageUrl})`,
				backgroundSize: "cover",
				backgroundPosition: "center",
		  }
		: {}

	return (
		<section className={`py-16 md:py-24 relative ${backgroundImageUrl ? "" : "bg-gray-50"}`} style={containerStyle}>
			{backgroundImageUrl && <div className="absolute inset-0 bg-black bg-opacity-40 z-0" />}
			<div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
				<div className={`max-w-3xl ${alignmentClasses[align]}`}>
					<h1 className={`text-4xl md:text-5xl font-bold mb-4 ${backgroundImageUrl ? "text-white" : "text-gray-900"}`}>
						{title}
					</h1>
					<p className={`text-xl md:text-2xl ${backgroundImageUrl ? "text-gray-200" : "text-gray-600"}`}>{subtitle}</p>
				</div>
			</div>
		</section>
	)
}

