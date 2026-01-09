import React, { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import { Page } from "../../types/cms"
import { loadPages } from "../../services/cmsStorage"
import { BlockRenderer } from "../../Components/CMS/BlockRenderer"
import Footer from "../../Components/Footer"
import PublicNavbar from "../../Components/PublicNavbar"

const PageView: React.FC = () => {
	const { slug } = useParams<{ slug: string }>()
	const [page, setPage] = useState<Page | null>(null)
	const [notFound, setNotFound] = useState(false)

	useEffect(() => {
		if (!slug) {
			setNotFound(true)
			return
		}

		const pages = loadPages()
		const foundPage = pages.find((p) => p.slug === slug && p.status === "published")

		if (!foundPage) {
			setNotFound(true)
			return
		}

		setPage(foundPage)
	}, [slug])

	if (notFound) {
		return (
			<div className="min-h-screen bg-gray-50 flex flex-col">
				<PublicNavbar />
				<main className="flex-1 flex items-center justify-center">
					<div className="text-center">
						<h1 className="text-4xl font-bold text-gray-900 mb-4">404</h1>
						<p className="text-gray-600 mb-4">Pagina non trovata</p>
						<a href="/" className="text-blue-600 hover:underline cursor-pointer">
							Torna alla home
						</a>
					</div>
				</main>
				<Footer />
			</div>
		)
	}

	if (!page) {
		return (
			<div className="min-h-screen bg-gray-50 flex items-center justify-center">
				<p className="text-gray-600">Caricamento...</p>
			</div>
		)
	}

	const sortedBlocks = [...page.blocks].sort((a, b) => a.order - b.order)

	return (
		<div className="min-h-screen bg-white flex flex-col">
			<PublicNavbar />
			<main className="flex-1">
				{sortedBlocks.length === 0 ? (
					<div className="min-h-screen flex items-center justify-center">
						<div className="text-center">
							<h1 className="text-3xl font-bold text-gray-900 mb-2">{page.title}</h1>
							<p className="text-gray-600">Questa pagina non ha ancora contenuti.</p>
						</div>
					</div>
				) : (
					sortedBlocks.map((block) => <BlockRenderer key={block.id} block={block} />)
				)}
			</main>
			<Footer />
		</div>
	)
}

export default PageView

