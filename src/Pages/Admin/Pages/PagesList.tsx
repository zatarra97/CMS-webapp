import React, { useState, useEffect } from "react"
import { Link, useNavigate } from "react-router-dom"
import { LoopBackPage } from "../../../types/cms"
import { getPages, createPage, updatePage, deletePage } from "../../../services/pageService"
import { toast } from "react-toastify"

const PagesList: React.FC = () => {
	const [pages, setPages] = useState<LoopBackPage[]>([])
	const [isLoading, setIsLoading] = useState(true)
	const [isCreating, setIsCreating] = useState(false)
	const [isCreatingPage, setIsCreatingPage] = useState(false)
	const [newPageTitle, setNewPageTitle] = useState("")
	const [newPageSlug, setNewPageSlug] = useState("")
	const navigate = useNavigate()

	useEffect(() => {
		loadPages()
	}, [])

	const loadPages = async () => {
		try {
			setIsLoading(true)
			const data = await getPages()
			setPages(data)
		} catch (error) {
			console.error("Errore nel caricamento delle pagine:", error)
			toast.error("Errore nel caricamento delle pagine")
		} finally {
			setIsLoading(false)
		}
	}

	const handleCreatePage = async () => {
		if (!newPageTitle.trim() || !newPageSlug.trim()) {
			toast.error("Inserisci titolo e slug")
			return
		}

		// Verifica slug univoco
		if (pages.some((p) => p.slug === newPageSlug.trim().toLowerCase())) {
			toast.error("Lo slug è già utilizzato")
			return
		}

		try {
			setIsCreatingPage(true)
			const page = await createPage({
				title: newPageTitle.trim(),
				slug: newPageSlug.trim().toLowerCase(),
				status: "draft",
			})
			toast.success("Pagina creata con successo!")
			setNewPageTitle("")
			setNewPageSlug("")
			setIsCreating(false)
			await loadPages() // Ricarica la lista
			navigate(`/admin/pages/${page.id}`)
		} catch (error: any) {
			console.error("Errore nella creazione della pagina:", error)
			toast.error(error.response?.data?.error?.message || "Errore nella creazione della pagina")
		} finally {
			setIsCreatingPage(false)
		}
	}

	const handleDeletePage = async (id: number) => {
		if (!confirm("Sei sicuro di voler eliminare questa pagina?")) {
			return
		}

		try {
			await deletePage(id)
			toast.success("Pagina eliminata con successo!")
			await loadPages() // Ricarica la lista
		} catch (error: any) {
			console.error("Errore nell'eliminazione della pagina:", error)
			toast.error(error.response?.data?.error?.message || "Errore nell'eliminazione della pagina")
		}
	}

	const handleToggleStatus = async (id: number) => {
		const page = pages.find((p) => p.id === id)
		if (!page) return

		const newStatus = page.status === "draft" ? "published" : "draft"
		try {
			await updatePage(id, { status: newStatus })
			toast.success(`Pagina ${newStatus === "published" ? "pubblicata" : "spostata in bozza"}!`)
			await loadPages() // Ricarica la lista
		} catch (error: any) {
			console.error("Errore nell'aggiornamento dello status:", error)
			toast.error(error.response?.data?.error?.message || "Errore nell'aggiornamento dello status")
		}
	}

	const handleExport = () => {
		const json = JSON.stringify(pages, null, 2)
		const blob = new Blob([json], { type: "application/json" })
		const url = URL.createObjectURL(blob)
		const a = document.createElement("a")
		a.href = url
		a.download = `cms-pages-${new Date().toISOString().split("T")[0]}.json`
		document.body.appendChild(a)
		a.click()
		document.body.removeChild(a)
		URL.revokeObjectURL(url)
		toast.success("Esportazione completata!")
	}

	return (
		<div className="min-h-screen bg-gray-50">
			<div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
				<div className="flex justify-between items-center mb-6">
					<h1 className="text-3xl font-bold text-gray-900">Gestione Pagine</h1>
					<div className="flex gap-2">
						<button
							onClick={handleExport}
							className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors cursor-pointer"
						>
							Esporta JSON
						</button>
						<button
							onClick={() => setIsCreating(true)}
							className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors cursor-pointer"
							disabled={isCreatingPage}
						>
							{isCreatingPage ? "Creazione..." : "+ Nuova Pagina"}
						</button>
					</div>
				</div>

				{isCreating && (
					<div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
						<h2 className="text-xl font-semibold mb-4">Crea Nuova Pagina</h2>
						<div className="space-y-4">
							<div>
								<label className="block text-sm font-medium text-gray-700 mb-1">Titolo</label>
								<input
									type="text"
									value={newPageTitle}
									onChange={(e) => setNewPageTitle(e.target.value)}
									className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
									placeholder="Es: Homepage"
								/>
							</div>
							<div>
								<label className="block text-sm font-medium text-gray-700 mb-1">Slug</label>
								<input
									type="text"
									value={newPageSlug}
									onChange={(e) => setNewPageSlug(e.target.value.toLowerCase().replace(/\s+/g, "-"))}
									className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
									placeholder="Es: homepage"
								/>
								<p className="mt-1 text-xs text-gray-500">Solo lettere minuscole, numeri e trattini</p>
							</div>
							<div className="flex gap-2">
								<button
									onClick={handleCreatePage}
									disabled={isCreatingPage}
									className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
								>
									{isCreatingPage ? "Creazione..." : "Crea"}
								</button>
								<button
									onClick={() => {
										setIsCreating(false)
										setNewPageTitle("")
										setNewPageSlug("")
									}}
									disabled={isCreatingPage}
									className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
								>
									Annulla
								</button>
							</div>
						</div>
					</div>
				)}

				<div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
					<table className="w-full">
						<thead className="bg-gray-50">
							<tr>
								<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Titolo</th>
								<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Slug</th>
								<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
								<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Blocchi</th>
								<th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Azioni</th>
							</tr>
						</thead>
						<tbody className="bg-white divide-y divide-gray-200">
							{isLoading ? (
								<tr>
									<td colSpan={5} className="px-6 py-8 text-center text-gray-500">
										Caricamento...
									</td>
								</tr>
							) : pages.length === 0 ? (
								<tr>
									<td colSpan={5} className="px-6 py-8 text-center text-gray-500">
										Nessuna pagina. Crea la prima pagina per iniziare.
									</td>
								</tr>
							) : (
								pages.map((page) => (
									<tr key={page.id} className="hover:bg-gray-50">
										<td className="px-6 py-4 whitespace-nowrap">
											<Link to={`/admin/pages/${page.id}`} className="text-blue-600 hover:underline font-medium cursor-pointer">
												{page.title}
											</Link>
										</td>
										<td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
											<Link to={`/${page.slug}`} target="_blank" className="text-gray-600 hover:text-blue-600 cursor-pointer">
												/{page.slug}
											</Link>
										</td>
										<td className="px-6 py-4 whitespace-nowrap">
											<button
												onClick={() => handleToggleStatus(page.id!)}
												className={`px-3 py-1 rounded-full text-xs font-medium cursor-pointer ${
													page.status === "published"
														? "bg-green-100 text-green-800"
														: "bg-yellow-100 text-yellow-800"
												}`}
											>
												{page.status === "published" ? "Pubblicata" : "Bozza"}
											</button>
										</td>
										<td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
											{page.blocks ? page.blocks.length : 0} blocchi
										</td>
										<td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
											<button
												onClick={() => handleDeletePage(page.id!)}
												className="text-red-600 hover:text-red-900 cursor-pointer"
											>
												Elimina
											</button>
										</td>
									</tr>
								))
							)}
						</tbody>
					</table>
				</div>
			</div>
		</div>
	)
}

export default PagesList

