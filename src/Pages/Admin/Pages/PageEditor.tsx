import React, { useState, useEffect } from "react"
import { useParams, useNavigate, Link } from "react-router-dom"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { LoopBackPage, LoopBackBlock, BlockType } from "../../../types/cms"
import { getPage, updatePage } from "../../../services/pageService"
import { getBlocksByPageId, createBlock, updateBlock, deleteBlock } from "../../../services/blockService"
import { BlockRenderer } from "../../../Components/CMS/BlockRenderer"
import { RichTextEditor } from "../../../Components/CMS/RichTextEditor"
import { loopBackPageSchema, blockDataSchema } from "../../../schemas/cmsSchema"
import { toast } from "react-toastify"

const LAYOUT_PREFERENCE_KEY = "cms_editor_layout_preference"

type LayoutPreference = "half" | "twoThirds"

const PageEditor: React.FC = () => {
	const { id } = useParams<{ id: string }>()
	const navigate = useNavigate()
	const [page, setPage] = useState<LoopBackPage | null>(null)
	const [blocks, setBlocks] = useState<LoopBackBlock[]>([])
	const [isLoading, setIsLoading] = useState(true)
	const [isSaving, setIsSaving] = useState(false)
	const [editingBlockId, setEditingBlockId] = useState<number | null>(null)
	const [showAddBlock, setShowAddBlock] = useState(false)
	const [layoutPreference, setLayoutPreference] = useState<LayoutPreference>(() => {
		const saved = localStorage.getItem(LAYOUT_PREFERENCE_KEY)
		return (saved === "twoThirds" ? "twoThirds" : "half") as LayoutPreference
	})

	const {
		register: registerPage,
		handleSubmit: handleSubmitPage,
		formState: { errors: pageErrors },
	} = useForm<{ title: string; slug: string; status: "draft" | "published" }>({
		resolver: zodResolver(loopBackPageSchema.pick({ title: true, slug: true, status: true })),
	})

	const {
		register: registerBlock,
		handleSubmit: handleSubmitBlock,
		reset: resetBlockForm,
		watch: watchBlock,
		setValue: setBlockValue,
		formState: { errors: blockErrors },
	} = useForm({
		resolver: zodResolver(blockDataSchema),
	})

	useEffect(() => {
		loadPageData()
	}, [id, navigate])

	const loadPageData = async () => {
		if (!id) {
			navigate("/admin/pages")
			return
		}

		try {
			setIsLoading(true)
			const pageId = parseInt(id, 10)
			if (isNaN(pageId)) {
				toast.error("ID pagina non valido")
				navigate("/admin/pages")
				return
			}

			const [pageData, blocksData] = await Promise.all([
				getPage(pageId),
				getBlocksByPageId(pageId),
			])

			setPage(pageData)
			setBlocks(blocksData)
			registerPage("title", { value: pageData.title })
			registerPage("slug", { value: pageData.slug })
			registerPage("status", { value: pageData.status })
		} catch (error: any) {
			console.error("Errore nel caricamento della pagina:", error)
			toast.error("Errore nel caricamento della pagina")
			navigate("/admin/pages")
		} finally {
			setIsLoading(false)
		}
	}

	const onPageSubmit = async (data: { title: string; slug: string; status: "draft" | "published" }) => {
		if (!page || !page.id) return

		try {
			setIsSaving(true)
			const updatedPage = await updatePage(page.id, data)
			setPage(updatedPage)
			toast.success("Pagina salvata con successo!")
		} catch (error: any) {
			console.error("Errore nel salvataggio della pagina:", error)
			toast.error(error.response?.data?.error?.message || "Errore nel salvataggio della pagina")
		} finally {
			setIsSaving(false)
		}
	}

	const onBlockSubmit = async (data: any) => {
		if (!page || !page.id || !editingBlockId) return

		// Trova il blocco corrente per ottenere pageId e type
		const currentBlock = blocks.find((b) => b.id === editingBlockId)
		if (!currentBlock) {
			toast.error("Blocco non trovato")
			return
		}

		try {
			setIsSaving(true)
			// Invia tutti i campi obbligatori: pageId, type e data
			const updatedBlock = await updateBlock(editingBlockId, {
				pageId: currentBlock.pageId,
				type: currentBlock.type,
				data,
			})
			setBlocks(blocks.map((b) => (b.id === editingBlockId ? updatedBlock : b)))
			setEditingBlockId(null)
			resetBlockForm()
			toast.success("Blocco salvato con successo!")
		} catch (error: any) {
			console.error("Errore nel salvataggio del blocco:", error)
			toast.error(error.response?.data?.error?.message || "Errore nel salvataggio del blocco")
		} finally {
			setIsSaving(false)
		}
	}

	const getDefaultBlockData = (type: BlockType): any => {
		switch (type) {
			case "hero":
				return {
					type: "hero",
					title: "",
					subtitle: "",
					align: "left",
					backgroundImageUrl: undefined,
				}
			case "gallery":
				return {
					type: "gallery",
					images: [],
					layout: "grid",
				}
			case "richText":
				return {
					type: "richText",
					content: "",
				}
			case "cta":
				return {
					type: "cta",
					text: "",
					buttonLabel: "",
					toSlug: "",
				}
			case "navigation":
				return {
					type: "navigation",
				}
			case "contact":
				return {
					type: "contact",
				}
		}
	}

	const handleAddBlock = async (type: BlockType) => {
		if (!page || !page.id) return

		try {
			setIsSaving(true)
			const maxOrder = blocks.length > 0 ? Math.max(...blocks.map((b) => b.order || 0)) : -1
			const newBlock = await createBlock({
				pageId: page.id,
				type,
				order: maxOrder + 1,
				data: getDefaultBlockData(type),
			})
			setBlocks([...blocks, newBlock])
			setShowAddBlock(false)
			if (newBlock.id) {
				setEditingBlockId(newBlock.id)
				resetBlockForm(newBlock.data)
			}
			toast.success("Blocco creato con successo!")
		} catch (error: any) {
			console.error("Errore nella creazione del blocco:", error)
			toast.error(error.response?.data?.error?.message || "Errore nella creazione del blocco")
		} finally {
			setIsSaving(false)
		}
	}

	const handleDeleteBlock = async (blockId: number) => {
		if (!confirm("Eliminare questo blocco?")) return

		try {
			setIsSaving(true)
			await deleteBlock(blockId)
			const filteredBlocks = blocks.filter((b) => b.id !== blockId)
			// Riordina gli ordini
			const reorderedBlocks = filteredBlocks.map((b, idx) => ({ ...b, order: idx }))
			// Aggiorna gli ordini sul backend
			await Promise.all(
				reorderedBlocks.map((b, idx) => {
					if (b.id && b.order !== idx) {
						return updateBlock(b.id, {
							pageId: b.pageId,
							type: b.type,
							order: idx,
							data: b.data,
						})
					}
					return Promise.resolve()
				})
			)
			setBlocks(reorderedBlocks)
			if (editingBlockId === blockId) {
				setEditingBlockId(null)
				resetBlockForm()
			}
			toast.success("Blocco eliminato con successo!")
		} catch (error: any) {
			console.error("Errore nell'eliminazione del blocco:", error)
			toast.error(error.response?.data?.error?.message || "Errore nell'eliminazione del blocco")
		} finally {
			setIsSaving(false)
		}
	}

	const handleMoveBlock = async (blockId: number, direction: "up" | "down") => {
		try {
			setIsSaving(true)
			const sortedBlocks = [...blocks].sort((a, b) => (a.order || 0) - (b.order || 0))
			const index = sortedBlocks.findIndex((b) => b.id === blockId)
			if (index === -1) return

			if (direction === "up" && index === 0) return
			if (direction === "down" && index === sortedBlocks.length - 1) return

			const newIndex = direction === "up" ? index - 1 : index + 1
			;[sortedBlocks[index], sortedBlocks[newIndex]] = [sortedBlocks[newIndex], sortedBlocks[index]]
			const reorderedBlocks = sortedBlocks.map((b, idx) => ({ ...b, order: idx }))
			
			// Aggiorna gli ordini sul backend
			await Promise.all(
				reorderedBlocks.map((b, idx) => {
					if (b.id && b.order !== idx) {
						return updateBlock(b.id, {
							pageId: b.pageId,
							type: b.type,
							order: idx,
							data: b.data,
						})
					}
					return Promise.resolve()
				})
			)
			
			setBlocks(reorderedBlocks)
			toast.success("Ordine blocchi aggiornato!")
		} catch (error: any) {
			console.error("Errore nello spostamento del blocco:", error)
			toast.error(error.response?.data?.error?.message || "Errore nello spostamento del blocco")
		} finally {
			setIsSaving(false)
		}
	}

	const startEditingBlock = (block: LoopBackBlock) => {
		if (!block.id) return
		setEditingBlockId(block.id)
		// Per la gallery, converti l'array images in JSON string per il textarea
		const formData: any = { ...block.data }
		if (block.type === "gallery" && "images" in formData && Array.isArray(formData.images)) {
			formData.images = JSON.stringify(formData.images, null, 2)
		}
		resetBlockForm(formData)
	}

	const toggleLayoutPreference = () => {
		const newPreference: LayoutPreference = layoutPreference === "half" ? "twoThirds" : "half"
		setLayoutPreference(newPreference)
		localStorage.setItem(LAYOUT_PREFERENCE_KEY, newPreference)
	}

	const blockType = watchBlock("type")

	if (isLoading) {
		return (
			<div className="min-h-screen bg-gray-50 flex items-center justify-center">
				<p className="text-gray-600">Caricamento...</p>
			</div>
		)
	}

	if (!page) {
		return (
			<div className="min-h-screen bg-gray-50 flex items-center justify-center">
				<p className="text-gray-600">Pagina non trovata</p>
			</div>
		)
	}

	const sortedBlocks = [...blocks].sort((a, b) => (a.order || 0) - (b.order || 0))

	return (
		<div className="min-h-screen bg-gray-50">
			<div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
				<div className="mb-6">
					<Link to="/admin/pages" className="text-blue-600 hover:underline mb-4 inline-block cursor-pointer">
						← Torna alla lista
					</Link>
					<h1 className="text-3xl font-bold text-gray-900 mt-4">Editor Pagina</h1>
				</div>

				<div
					className={`grid grid-cols-1 gap-6 ${
						layoutPreference === "twoThirds" ? "lg:grid-cols-3" : "lg:grid-cols-2"
					}`}
				>
					{/* Pannello Editor */}
					<div className={`space-y-6 ${layoutPreference === "twoThirds" ? "lg:col-span-1" : ""}`}>
						{/* Form Pagina */}
						<div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
							<h2 className="text-xl font-semibold mb-4">Informazioni Pagina</h2>
							<form onSubmit={handleSubmitPage(onPageSubmit)} className="space-y-4">
								<div>
									<label className="block text-sm font-medium text-gray-700 mb-1">Titolo</label>
									<input
										{...registerPage("title")}
										className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
									/>
									{pageErrors.title && <p className="text-red-600 text-sm mt-1">{pageErrors.title.message}</p>}
								</div>
								<div>
									<label className="block text-sm font-medium text-gray-700 mb-1">Slug</label>
									<input
										{...registerPage("slug")}
										className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
									/>
									{pageErrors.slug && <p className="text-red-600 text-sm mt-1">{pageErrors.slug.message}</p>}
								</div>
								<div>
									<label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
									<select {...registerPage("status")} className="w-full px-3 py-2 border border-gray-300 rounded-lg">
										<option value="draft">Bozza</option>
										<option value="published">Pubblicata</option>
									</select>
								</div>
								<button
									type="submit"
									disabled={isSaving}
									className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
								>
									{isSaving ? "Salvataggio..." : "Salva Pagina"}
								</button>
							</form>
						</div>

						{/* Gestione Blocchi */}
						<div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
							<div className="flex justify-between items-center mb-4">
								<h2 className="text-xl font-semibold">Blocchi</h2>
								<button
									onClick={() => setShowAddBlock(!showAddBlock)}
									disabled={isSaving}
									className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
								>
									+ Aggiungi Blocco
								</button>
							</div>

							{showAddBlock && (
								<div className="mb-4 p-4 bg-gray-50 rounded-lg">
									<p className="text-sm font-medium mb-2">Scegli tipo blocco:</p>
									<div className="grid grid-cols-2 gap-2">
										<button onClick={() => handleAddBlock("hero")} className="px-3 py-2 bg-white border rounded-lg hover:bg-gray-50 cursor-pointer">
											Hero
										</button>
										<button
											onClick={() => handleAddBlock("gallery")}
											className="px-3 py-2 bg-white border rounded-lg hover:bg-gray-50 cursor-pointer"
										>
											Gallery
										</button>
										<button
											onClick={() => handleAddBlock("richText")}
											className="px-3 py-2 bg-white border rounded-lg hover:bg-gray-50 cursor-pointer"
										>
											Rich Text
										</button>
										<button onClick={() => handleAddBlock("cta")} className="px-3 py-2 bg-white border rounded-lg hover:bg-gray-50 cursor-pointer">
											CTA
										</button>
										<button
											onClick={() => handleAddBlock("navigation")}
											className="px-3 py-2 bg-white border rounded-lg hover:bg-gray-50 cursor-pointer"
										>
											Navigation
										</button>
										<button
											onClick={() => handleAddBlock("contact")}
											className="px-3 py-2 bg-white border rounded-lg hover:bg-gray-50 cursor-pointer"
										>
											Contact
										</button>
									</div>
								</div>
							)}

							<div className="space-y-4">
								{sortedBlocks.map((block, index) => (
									<div key={block.id} className="border border-gray-200 rounded-lg p-4">
										<div className="flex justify-between items-start mb-2">
											<div>
												<p className="font-medium">{block.type}</p>
												<p className="text-sm text-gray-500">Ordine: {block.order}</p>
											</div>
											<div className="flex gap-2">
												<button
													onClick={() => block.id && handleMoveBlock(block.id, "up")}
													disabled={index === 0 || isSaving || !block.id}
													className="px-2 py-1 text-sm bg-gray-100 rounded disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed"
												>
													↑
												</button>
												<button
													onClick={() => block.id && handleMoveBlock(block.id, "down")}
													disabled={index === sortedBlocks.length - 1 || isSaving || !block.id}
													className="px-2 py-1 text-sm bg-gray-100 rounded disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed"
												>
													↓
												</button>
												<button
													onClick={() => startEditingBlock(block)}
													disabled={isSaving}
													className="px-2 py-1 text-sm bg-blue-100 rounded cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
												>
													Modifica
												</button>
												<button
													onClick={() => block.id && handleDeleteBlock(block.id)}
													disabled={isSaving || !block.id}
													className="px-2 py-1 text-sm bg-red-100 rounded cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
												>
													Elimina
												</button>
											</div>
										</div>
									</div>
								))}
							</div>
						</div>

						{/* Form Blocco */}
						{editingBlockId && (
							<div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
								<h2 className="text-xl font-semibold mb-4">Modifica Blocco</h2>
								<form onSubmit={handleSubmitBlock(onBlockSubmit)} className="space-y-4">
									<input type="hidden" {...registerBlock("type")} />

									{blockType === "hero" && (
										<>
											<div>
												<label className="block text-sm font-medium text-gray-700 mb-1">Titolo</label>
												<input {...registerBlock("title")} className="w-full px-3 py-2 border rounded-lg" />
												{"title" in blockErrors && blockErrors.title && (
													<p className="text-red-600 text-sm">{blockErrors.title.message as string}</p>
												)}
											</div>
											<div>
												<label className="block text-sm font-medium text-gray-700 mb-1">Sottotitolo</label>
												<input {...registerBlock("subtitle")} className="w-full px-3 py-2 border rounded-lg" />
												{"subtitle" in blockErrors && blockErrors.subtitle && (
													<p className="text-red-600 text-sm">{blockErrors.subtitle.message as string}</p>
												)}
											</div>
											<div>
												<label className="block text-sm font-medium text-gray-700 mb-1">Allineamento</label>
												<select {...registerBlock("align")} className="w-full px-3 py-2 border rounded-lg">
													<option value="left">Sinistra</option>
													<option value="center">Centro</option>
												</select>
											</div>
											<div>
												<label className="block text-sm font-medium text-gray-700 mb-1">URL Immagine Sfondo (opzionale)</label>
												<input {...registerBlock("backgroundImageUrl")} className="w-full px-3 py-2 border rounded-lg" />
											</div>
										</>
									)}

									{blockType === "gallery" && (
										<>
											<div>
												<label className="block text-sm font-medium text-gray-700 mb-1">Layout</label>
												<select {...registerBlock("layout")} className="w-full px-3 py-2 border rounded-lg">
													<option value="grid">Griglia</option>
													<option value="carousel">Carosello</option>
												</select>
											</div>
											<div>
												<label className="block text-sm font-medium text-gray-700 mb-1">Immagini (JSON array)</label>
												<textarea
													{...registerBlock("images", {
														setValueAs: (v) => {
															if (typeof v === "string") {
																try {
																	const parsed = JSON.parse(v)
																	return Array.isArray(parsed) ? parsed : []
																} catch {
																	return []
																}
															}
															return Array.isArray(v) ? v : []
														},
													})}
													className="w-full px-3 py-2 border rounded-lg font-mono text-sm"
													rows={8}
													placeholder='[{"url": "https://example.com/image1.jpg", "alt": "Descrizione immagine 1"}, {"url": "https://example.com/image2.jpg", "alt": "Descrizione immagine 2"}]'
												/>
												<p className="mt-1 text-xs text-gray-500">
													Formato JSON: array di oggetti con "url" e "alt"
												</p>
												{"images" in blockErrors && blockErrors.images && (
													<p className="text-red-600 text-sm mt-1">{blockErrors.images.message as string}</p>
												)}
											</div>
										</>
									)}

									{blockType === "richText" && (
										<div>
											<label className="block text-sm font-medium text-gray-700 mb-1">Contenuto</label>
											<RichTextEditor
												content={watchBlock("content") || ""}
												onChange={(html) => setBlockValue("content", html)}
											/>
											{"content" in blockErrors && blockErrors.content && (
												<p className="text-red-600 text-sm mt-1">{blockErrors.content.message as string}</p>
											)}
										</div>
									)}

									{blockType === "cta" && (
										<>
											<div>
												<label className="block text-sm font-medium text-gray-700 mb-1">Testo</label>
												<input {...registerBlock("text")} className="w-full px-3 py-2 border rounded-lg" />
												{"text" in blockErrors && blockErrors.text && (
													<p className="text-red-600 text-sm">{blockErrors.text.message as string}</p>
												)}
											</div>
											<div>
												<label className="block text-sm font-medium text-gray-700 mb-1">Etichetta Pulsante</label>
												<input {...registerBlock("buttonLabel")} className="w-full px-3 py-2 border rounded-lg" />
												{"buttonLabel" in blockErrors && blockErrors.buttonLabel && (
													<p className="text-red-600 text-sm">{blockErrors.buttonLabel.message as string}</p>
												)}
											</div>
											<div>
												<label className="block text-sm font-medium text-gray-700 mb-1">Slug Destinazione</label>
												<input {...registerBlock("toSlug")} className="w-full px-3 py-2 border rounded-lg" />
												{"toSlug" in blockErrors && blockErrors.toSlug && (
													<p className="text-red-600 text-sm">{blockErrors.toSlug.message as string}</p>
												)}
											</div>
										</>
									)}

									{blockType === "navigation" && (
										<div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
											<p className="text-sm text-blue-800">
												Questo blocco è statico e non richiede configurazione. Mostra automaticamente i link di navigazione principali.
											</p>
										</div>
									)}

									{blockType === "contact" && (
										<div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
											<p className="text-sm text-blue-800">
												Questo blocco è statico e non richiede configurazione. Mostra automaticamente il form di contatto, le informazioni di contatto e la mappa.
											</p>
										</div>
									)}

									<div className="flex gap-2">
										<button
											type="submit"
											disabled={isSaving}
											className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
										>
											{isSaving ? "Salvataggio..." : "Salva Blocco"}
										</button>
										<button
											type="button"
											onClick={() => {
												setEditingBlockId(null)
												resetBlockForm()
											}}
											disabled={isSaving}
											className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
										>
											Annulla
										</button>
									</div>
								</form>
							</div>
						)}
					</div>

					{/* Preview */}
					<div className={`bg-white rounded-lg shadow-sm border border-gray-200 p-6 ${layoutPreference === "twoThirds" ? "lg:col-span-2" : ""}`}>
						<div className="flex justify-between items-center mb-4">
							<h2 className="text-xl font-semibold">Anteprima</h2>
							<button
								onClick={toggleLayoutPreference}
								className="px-3 py-1.5 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors cursor-pointer"
								title="Cambia layout"
							>
								{layoutPreference === "half" ? "📐 2/3" : "📐 1/2"}
							</button>
						</div>
						<div className="border border-gray-200 rounded-lg overflow-hidden">
							{sortedBlocks.length === 0 ? (
								<div className="p-8 text-center text-gray-500">Nessun blocco. Aggiungi un blocco per vedere l'anteprima.</div>
							) : (
								sortedBlocks.map((block) => <BlockRenderer key={block.id} block={block} />)
							)}
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}

export default PageEditor

