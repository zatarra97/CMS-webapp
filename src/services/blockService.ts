import { getList, getItem, createItem, updateItem, deleteItem, getCount, getCountWhere, getListWithExactFilters } from "./api-utility"
import { LoopBackBlock, LoopBackBlockWithRelations } from "../types/cms"
import { LoopBackBlockCreateInput, LoopBackBlockUpdateInput } from "../schemas/cmsSchema"

const ENTITY_NAME = "blocks"

/**
 * Ottiene la lista di tutti i blocchi con filtri, paginazione e ordinamento
 */
export const getBlocks = async (
	filters: Record<string, any> = {},
	pagination: { limit?: number; skip?: number } = {},
	sortField: string | null = null
): Promise<LoopBackBlock[]> => {
	return await getList(ENTITY_NAME, filters, pagination, sortField)
}

/**
 * Ottiene un blocco specifico per ID
 */
export const getBlock = async (id: number): Promise<LoopBackBlockWithRelations> => {
	return await getItem(ENTITY_NAME, id)
}

/**
 * Ottiene tutti i blocchi di una pagina specifica
 */
export const getBlocksByPageId = async (pageId: number): Promise<LoopBackBlock[]> => {
	return await getListWithExactFilters(ENTITY_NAME, { pageId }, {}, {}, "order ASC")
}

/**
 * Crea un nuovo blocco
 */
export const createBlock = async (data: LoopBackBlockCreateInput): Promise<LoopBackBlock> => {
	return await createItem(ENTITY_NAME, data)
}

/**
 * Aggiorna un blocco esistente
 */
export const updateBlock = async (id: number, data: Partial<LoopBackBlockUpdateInput>): Promise<LoopBackBlock> => {
	return await updateItem(ENTITY_NAME, id, data)
}

/**
 * Elimina un blocco
 */
export const deleteBlock = async (id: number): Promise<void> => {
	return await deleteItem(ENTITY_NAME, id)
}

/**
 * Conta il numero totale di blocchi
 */
export const getBlocksCount = async (): Promise<number> => {
	return await getCount(ENTITY_NAME)
}

/**
 * Conta il numero di blocchi con filtri
 */
export const getBlocksCountWhere = async (where: Record<string, any> = {}): Promise<number> => {
	return await getCountWhere(ENTITY_NAME, where)
}
