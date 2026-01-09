import React from "react"
import { Link } from "react-router-dom"
import { CtaBlockData } from "../../../types/cms"

interface CtaBlockProps {
	data: CtaBlockData
}

export const CtaBlock: React.FC<CtaBlockProps> = ({ data }) => {
	const { text, buttonLabel, toSlug } = data

	return (
		<section className="py-12 bg-blue-50">
			<div className="container mx-auto px-4 sm:px-6 lg:px-8">
				<div className="max-w-2xl mx-auto text-center">
					<p className="text-lg text-gray-700 mb-6">{text}</p>
					<Link
						to={`/${toSlug}`}
						className="inline-block px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors cursor-pointer"
					>
						{buttonLabel}
					</Link>
				</div>
			</div>
		</section>
	)
}

