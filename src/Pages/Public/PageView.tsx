import React, { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import { LoopBackPage, LoopBackBlock } from "../../types/cms"
import { getPublishedPageBySlug } from "../../services/pageService"
import { getBlocksByPageId } from "../../services/blockService"
import { BlockRenderer } from "../../Components/CMS/BlockRenderer"
import Footer from "../../Components/Footer"
import PublicNavbar from "../../Components/PublicNavbar"

const PageView: React.FC = () => {
	const { slug } = useParams<{ slug: string }>()
	const [page, setPage] = useState<LoopBackPage | null>(null)
	const [blocks, setBlocks] = useState<LoopBackBlock[]>([])
	const [isLoading, setIsLoading] = useState(true)
	const [notFound, setNotFound] = useState(false)

	useEffect(() => {
		loadPage()
	}, [slug])

	const loadPage = async () => {
		if (!slug) {
			setNotFound(true)
			setIsLoading(false)
			return
		}

		try {
			setIsLoading(true)
			// Carica solo pagine pubblicate
			const pageData = await getPublishedPageBySlug(slug)

			if (!pageData) {
				setNotFound(true)
				setIsLoading(false)
				return
			}

			setPage(pageData)

			// Carica i blocchi della pagina
			if (pageData.id) {
				const blocksData = await getBlocksByPageId(pageData.id)
				setBlocks(blocksData)
			} else {
				setBlocks([])
			}
		} catch (error) {
			console.error("Errore nel caricamento della pagina:", error)
			setNotFound(true)
		} finally {
			setIsLoading(false)
		}
	}

	if (isLoading) {
		return (
			<div className="min-h-screen bg-gray-50 flex items-center justify-center">
				<p className="text-gray-600">Caricamento...</p>
			</div>
		)
	}

	if (notFound || !page) {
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

	const sortedBlocks = [...blocks].sort((a, b) => (a.order || 0) - (b.order || 0))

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
					sortedBlocks.map((block) => <BlockRenderer key={block.id || `block-${block.order}`} block={block} />)
				)}
			</main>
			<Footer />
		</div>
	)
}

export default PageView

