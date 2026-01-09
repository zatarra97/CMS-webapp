export type PageStatus = "draft" | "published"

export type BlockType = "hero" | "gallery" | "richText" | "cta" | "navigation" | "contact"

export interface HeroBlockData {
	type: "hero"
	title: string
	subtitle: string
	align: "left" | "center"
	backgroundImageUrl?: string
}

export interface GalleryBlockData {
	type: "gallery"
	images: Array<{
		url: string
		alt: string
	}>
	layout: "grid" | "carousel"
}

export interface RichTextBlockData {
	type: "richText"
	content: string
}

export interface CtaBlockData {
	type: "cta"
	text: string
	buttonLabel: string
	toSlug: string
}

export interface NavigationBlockData {
	type: "navigation"
}

export interface ContactBlockData {
	type: "contact"
}

export type BlockData = HeroBlockData | GalleryBlockData | RichTextBlockData | CtaBlockData | NavigationBlockData | ContactBlockData

export interface Block {
	id: string
	type: BlockType
	order: number
	data: BlockData
}

export interface Page {
	id: string
	slug: string
	title: string
	status: PageStatus
	blocks: Block[]
}

export interface CMSStorage {
	version: string
	pages: Page[]
}

