import { getList, getItem, createItem, updateItem, deleteItem, getCount, getCountWhere, getListWithExactFilters } from "./api-utility"
import { LoopBackPage, LoopBackPageWithRelations } from "../types/cms"
import { LoopBackPageCreateInput, LoopBackPageUpdateInput } from "../schemas/cmsSchema"

const ENTITY_NAME = "pages"

/**
 * Ottiene la lista di tutte le pagine con filtri, paginazione e ordinamento
 */
export const getPages = async (
	filters: Record<string, any> = {},
	pagination: { limit?: number; skip?: number } = {},
	sortField: string | null = null
): Promise<LoopBackPage[]> => {
	return await getList(ENTITY_NAME, filters, pagination, sortField)
}

/**
 * Ottiene una pagina specifica per ID
 */
export const getPage = async (id: number): Promise<LoopBackPageWithRelations> => {
	return await getItem(ENTITY_NAME, id)
}

/**
 * Ottiene una pagina per slug
 */
export const getPageBySlug = async (slug: string): Promise<LoopBackPageWithRelations | null> => {
	const pages = await getListWithExactFilters(ENTITY_NAME, { slug }, {}, {})
	return pages.length > 0 ? (pages[0] as LoopBackPageWithRelations) : null
}

/**
 * Ottiene una pagina pubblicata per slug (solo per visualizzazione pubblica)
 */
export const getPublishedPageBySlug = async (slug: string): Promise<LoopBackPageWithRelations | null> => {
	const pages = await getListWithExactFilters(ENTITY_NAME, { slug, status: "published" }, {}, {})
	return pages.length > 0 ? (pages[0] as LoopBackPageWithRelations) : null
}

/**
 * Crea una nuova pagina
 */
export const createPage = async (data: LoopBackPageCreateInput): Promise<LoopBackPage> => {
	return await createItem(ENTITY_NAME, data)
}

/**
 * Aggiorna una pagina esistente
 */
export const updatePage = async (id: number, data: Partial<LoopBackPageUpdateInput>): Promise<LoopBackPage> => {
	return await updateItem(ENTITY_NAME, id, data)
}

/**
 * Elimina una pagina
 */
export const deletePage = async (id: number): Promise<void> => {
	return await deleteItem(ENTITY_NAME, id)
}

/**
 * Conta il numero totale di pagine
 */
export const getPagesCount = async (): Promise<number> => {
	return await getCount(ENTITY_NAME)
}

/**
 * Conta il numero di pagine con filtri
 */
export const getPagesCountWhere = async (where: Record<string, any> = {}): Promise<number> => {
	return await getCountWhere(ENTITY_NAME, where)
}
