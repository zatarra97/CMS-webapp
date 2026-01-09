import { Page, CMSStorage } from "../types/cms"
import { cmsStorageSchema, PageInput } from "../schemas/cmsSchema"

const STORAGE_KEY = "cms_pages_v1"
const CURRENT_VERSION = "1.0.0"

function generateId(): string {
	return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
}

function migrateStorage(data: unknown): CMSStorage {
	// Se non è un oggetto, inizializza
	if (!data || typeof data !== "object") {
		return {
			version: CURRENT_VERSION,
			pages: [],
		}
	}

	const storage = data as Partial<CMSStorage>

	// Se non ha version, assume versione 0 e migra
	if (!storage.version) {
		// Migrazione da versione 0 a 1
		if (Array.isArray(storage.pages)) {
			return {
				version: CURRENT_VERSION,
				pages: storage.pages.map((page) => ({
					...page,
					blocks: page.blocks || [],
				})),
			}
		}
		return {
			version: CURRENT_VERSION,
			pages: [],
		}
	}

	// Versione corrente, valida e restituisci
	const result = cmsStorageSchema.safeParse(storage)
	if (result.success) {
		return result.data
	}

	// Se la validazione fallisce, inizializza
	console.warn("Dati storage non validi, inizializzazione...", result.error)
	return {
		version: CURRENT_VERSION,
		pages: [],
	}
}

export function loadPages(): Page[] {
	try {
		const stored = localStorage.getItem(STORAGE_KEY)
		if (!stored) {
			return []
		}

		const parsed = JSON.parse(stored)
		const migrated = migrateStorage(parsed)
		return migrated.pages
	} catch (error) {
		console.error("Errore nel caricamento delle pagine:", error)
		return []
	}
}

export function savePages(pages: Page[]): void {
	try {
		const storage: CMSStorage = {
			version: CURRENT_VERSION,
			pages,
		}
		localStorage.setItem(STORAGE_KEY, JSON.stringify(storage))
	} catch (error) {
		console.error("Errore nel salvataggio delle pagine:", error)
		throw new Error("Impossibile salvare le pagine")
	}
}

export function createPage(title: string, slug: string): Page {
	const page: Page = {
		id: generateId(),
		slug,
		title,
		status: "draft",
		blocks: [],
	}
	return page
}

export function createBlock(type: Page["blocks"][0]["type"], order: number): Page["blocks"][0] {
	const baseBlock = {
		id: generateId(),
		type,
		order,
	}

	switch (type) {
		case "hero":
			return {
				...baseBlock,
				data: {
					type: "hero",
					title: "",
					subtitle: "",
					align: "left",
					backgroundImageUrl: undefined,
				},
			}
		case "gallery":
			return {
				...baseBlock,
				data: {
					type: "gallery",
					images: [],
					layout: "grid",
				},
			}
		case "richText":
			return {
				...baseBlock,
				data: {
					type: "richText",
					content: "",
				},
			}
		case "cta":
			return {
				...baseBlock,
				data: {
					type: "cta",
					text: "",
					buttonLabel: "",
					toSlug: "",
				},
			}
		case "navigation":
			return {
				...baseBlock,
				data: {
					type: "navigation",
				},
			}
		case "contact":
			return {
				...baseBlock,
				data: {
					type: "contact",
				},
			}
	}
}

export function exportPages(): string {
	const pages = loadPages()
	return JSON.stringify(pages, null, 2)
}

export function importPages(jsonString: string): { success: boolean; error?: string } {
	try {
		const parsed = JSON.parse(jsonString)
		if (!Array.isArray(parsed)) {
			return { success: false, error: "Il file deve contenere un array di pagine" }
		}

		// Valida ogni pagina
		const validatedPages: Page[] = []
		for (const page of parsed) {
			const result = cmsStorageSchema.shape.pages.element.safeParse(page)
			if (result.success) {
				validatedPages.push(result.data)
			} else {
				console.warn("Pagina non valida ignorata:", result.error)
			}
		}

		if (validatedPages.length === 0) {
			return { success: false, error: "Nessuna pagina valida trovata nel file" }
		}

		savePages(validatedPages)
		return { success: true }
	} catch (error) {
		return { success: false, error: error instanceof Error ? error.message : "Errore sconosciuto" }
	}
}

