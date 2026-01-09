import { z } from "zod"

export const heroBlockDataSchema = z.object({
	type: z.literal("hero"),
	title: z.string().min(1, "Il titolo è obbligatorio"),
	subtitle: z.string().min(1, "Il sottotitolo è obbligatorio"),
	align: z.enum(["left", "center"]),
	backgroundImageUrl: z.string().url("URL non valido").optional().or(z.literal("")),
})

export const galleryBlockDataSchema = z.object({
	type: z.literal("gallery"),
	images: z
		.array(
			z.object({
				url: z.string().url("URL non valido"),
				alt: z.string(),
			})
		)
		.min(1, "Aggiungi almeno un'immagine"),
	layout: z.enum(["grid", "carousel"]),
})

export const richTextBlockDataSchema = z.object({
	type: z.literal("richText"),
	content: z.string().min(1, "Il contenuto è obbligatorio"),
})

export const ctaBlockDataSchema = z.object({
	type: z.literal("cta"),
	text: z.string().min(1, "Il testo è obbligatorio"),
	buttonLabel: z.string().min(1, "L'etichetta del pulsante è obbligatoria"),
	toSlug: z.string().min(1, "Lo slug di destinazione è obbligatorio"),
})

export const navigationBlockDataSchema = z.object({
	type: z.literal("navigation"),
})

export const contactBlockDataSchema = z.object({
	type: z.literal("contact"),
})

export const blockDataSchema = z.discriminatedUnion("type", [
	heroBlockDataSchema,
	galleryBlockDataSchema,
	richTextBlockDataSchema,
	ctaBlockDataSchema,
	navigationBlockDataSchema,
	contactBlockDataSchema,
])

export const blockSchema = z.object({
	id: z.string(),
	type: z.enum(["hero", "gallery", "richText", "cta", "navigation", "contact"]),
	order: z.number().int().min(0),
	data: blockDataSchema,
})

export const pageSchema = z.object({
	id: z.string(),
	slug: z.string().min(1, "Lo slug è obbligatorio").regex(/^[a-z0-9-]+$/, "Lo slug può contenere solo lettere minuscole, numeri e trattini"),
	title: z.string().min(1, "Il titolo è obbligatorio"),
	status: z.enum(["draft", "published"]),
	blocks: z.array(blockSchema),
})

export const cmsStorageSchema = z.object({
	version: z.string(),
	pages: z.array(pageSchema),
})

export type HeroBlockDataInput = z.infer<typeof heroBlockDataSchema>
export type GalleryBlockDataInput = z.infer<typeof galleryBlockDataSchema>
export type RichTextBlockDataInput = z.infer<typeof richTextBlockDataSchema>
export type CtaBlockDataInput = z.infer<typeof ctaBlockDataSchema>
export type NavigationBlockDataInput = z.infer<typeof navigationBlockDataSchema>
export type ContactBlockDataInput = z.infer<typeof contactBlockDataSchema>
export type BlockDataInput = z.infer<typeof blockDataSchema>
export type PageInput = z.infer<typeof pageSchema>
export type CMSStorageInput = z.infer<typeof cmsStorageSchema>

