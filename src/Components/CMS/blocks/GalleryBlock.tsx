import React from "react"
import { GalleryBlockData } from "../../../types/cms"

interface GalleryBlockProps {
	data: GalleryBlockData
}

export const GalleryBlock: React.FC<GalleryBlockProps> = ({ data }) => {
	const { images, layout } = data

	if (images.length === 0) {
		return (
			<section className="py-12 bg-white">
				<div className="container mx-auto px-4 sm:px-6 lg:px-8">
					<p className="text-gray-500 text-center">Nessuna immagine nella galleria</p>
				</div>
			</section>
		)
	}

	if (layout === "grid") {
		return (
			<section className="py-12 bg-white">
				<div className="container mx-auto px-4 sm:px-6 lg:px-8">
					<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
						{images.map((image, index) => (
							<div key={index} className="relative aspect-square overflow-hidden rounded-lg">
								<img src={image.url} alt={image.alt || `Immagine ${index + 1}`} className="w-full h-full object-cover" />
							</div>
						))}
					</div>
				</div>
			</section>
		)
	}

	// Carousel layout (placeholder per implementazione futura)
	return (
		<section className="py-12 bg-white">
			<div className="container mx-auto px-4 sm:px-6 lg:px-8">
				<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
					{images.map((image, index) => (
						<div key={index} className="relative aspect-square overflow-hidden rounded-lg">
							<img src={image.url} alt={image.alt || `Immagine ${index + 1}`} className="w-full h-full object-cover" />
						</div>
					))}
				</div>
			</div>
		</section>
	)
}

