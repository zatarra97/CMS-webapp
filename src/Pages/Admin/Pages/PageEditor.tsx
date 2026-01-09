import React, { useState, useEffect } from "react"
import { useParams, useNavigate, Link } from "react-router-dom"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Page, Block, BlockType } from "../../../types/cms"
import { loadPages, savePages, createBlock } from "../../../services/cmsStorage"
import { BlockRenderer } from "../../../Components/CMS/BlockRenderer"
import { RichTextEditor } from "../../../Components/CMS/RichTextEditor"
import { pageSchema, blockDataSchema } from "../../../schemas/cmsSchema"

const LAYOUT_PREFERENCE_KEY = "cms_editor_layout_preference"

type LayoutPreference = "half" | "twoThirds"

const PageEditor: React.FC = () => {
	const { id } = useParams<{ id: string }>()
	const navigate = useNavigate()
	const [page, setPage] = useState<Page | null>(null)
	const [editingBlockId, setEditingBlockId] = useState<string | null>(null)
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
		resolver: zodResolver(pageSchema.pick({ title: true, slug: true, status: true })),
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
		const pages = loadPages()
		const foundPage = pages.find((p) => p.id === id)
		if (!foundPage) {
			navigate("/admin/pages")
			return
		}
		setPage(foundPage)
		registerPage("title", { value: foundPage.title })
		registerPage("slug", { value: foundPage.slug })
		registerPage("status", { value: foundPage.status })
	}, [id, navigate, registerPage])

	const onPageSubmit = (data: { title: string; slug: string; status: "draft" | "published" }) => {
		if (!page) return

		const pages = loadPages()
		const updatedPages = pages.map((p) => (p.id === page.id ? { ...p, ...data } : p))
		savePages(updatedPages)
		setPage(updatedPages.find((p) => p.id === page.id) || page)
		alert("Pagina salvata!")
	}

	const onBlockSubmit = (data: any) => {
		if (!page || !editingBlockId) return

		const pages = loadPages()
		const updatedPages = pages.map((p) => {
			if (p.id !== page.id) return p
			return {
				...p,
				blocks: p.blocks.map((b) => (b.id === editingBlockId ? { ...b, data } : b)),
			}
		})
		savePages(updatedPages)
		setPage(updatedPages.find((p) => p.id === page.id) || page)
		setEditingBlockId(null)
		resetBlockForm()
		alert("Blocco salvato!")
	}

	const handleAddBlock = (type: BlockType) => {
		if (!page) return

		const newBlock = createBlock(type, page.blocks.length)
		const pages = loadPages()
		const updatedPages = pages.map((p) => (p.id === page.id ? { ...p, blocks: [...p.blocks, newBlock] } : p))
		savePages(updatedPages)
		setPage(updatedPages.find((p) => p.id === page.id) || page)
		setShowAddBlock(false)
		setEditingBlockId(newBlock.id)
		resetBlockForm(newBlock.data)
	}

	const handleDeleteBlock = (blockId: string) => {
		if (!page || !confirm("Eliminare questo blocco?")) return

		const pages = loadPages()
		const updatedPages = pages.map((p) => {
			if (p.id !== page.id) return p
			const filteredBlocks = p.blocks.filter((b) => b.id !== blockId)
			// Riordina gli ordini
			const reorderedBlocks = filteredBlocks.map((b, idx) => ({ ...b, order: idx }))
			return { ...p, blocks: reorderedBlocks }
		})
		savePages(updatedPages)
		setPage(updatedPages.find((p) => p.id === page.id) || page)
	}

	const handleMoveBlock = (blockId: string, direction: "up" | "down") => {
		if (!page) return

		const pages = loadPages()
		const updatedPages = pages.map((p) => {
			if (p.id !== page.id) return p
			const blocks = [...p.blocks].sort((a, b) => a.order - b.order)
			const index = blocks.findIndex((b) => b.id === blockId)
			if (index === -1) return p

			if (direction === "up" && index === 0) return p
			if (direction === "down" && index === blocks.length - 1) return p

			const newIndex = direction === "up" ? index - 1 : index + 1
			;[blocks[index], blocks[newIndex]] = [blocks[newIndex], blocks[index]]
			const reorderedBlocks = blocks.map((b, idx) => ({ ...b, order: idx }))
			return { ...p, blocks: reorderedBlocks }
		})
		savePages(updatedPages)
		setPage(updatedPages.find((p) => p.id === page.id) || page)
	}

	const startEditingBlock = (block: Block) => {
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

	if (!page) {
		return (
			<div className="min-h-screen bg-gray-50 flex items-center justify-center">
				<p className="text-gray-600">Caricamento...</p>
			</div>
		)
	}

	const sortedBlocks = [...page.blocks].sort((a, b) => a.order - b.order)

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
								<button type="submit" className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer">
									Salva Pagina
								</button>
							</form>
						</div>

						{/* Gestione Blocchi */}
						<div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
							<div className="flex justify-between items-center mb-4">
								<h2 className="text-xl font-semibold">Blocchi</h2>
								<button
									onClick={() => setShowAddBlock(!showAddBlock)}
									className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer"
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
													onClick={() => handleMoveBlock(block.id, "up")}
													disabled={index === 0}
													className="px-2 py-1 text-sm bg-gray-100 rounded disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed"
												>
													↑
												</button>
												<button
													onClick={() => handleMoveBlock(block.id, "down")}
													disabled={index === sortedBlocks.length - 1}
													className="px-2 py-1 text-sm bg-gray-100 rounded disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed"
												>
													↓
												</button>
												<button onClick={() => startEditingBlock(block)} className="px-2 py-1 text-sm bg-blue-100 rounded cursor-pointer">
													Modifica
												</button>
												<button onClick={() => handleDeleteBlock(block.id)} className="px-2 py-1 text-sm bg-red-100 rounded cursor-pointer">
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
										<button type="submit" className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer">
											Salva Blocco
										</button>
										<button
											type="button"
											onClick={() => {
												setEditingBlockId(null)
												resetBlockForm()
											}}
											className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 cursor-pointer"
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

