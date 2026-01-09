import React from "react"
import { Block } from "../../types/cms"
import { HeroBlock } from "./blocks/HeroBlock"
import { GalleryBlock } from "./blocks/GalleryBlock"
import { RichTextBlock } from "./blocks/RichTextBlock"
import { CtaBlock } from "./blocks/CtaBlock"

interface BlockRendererProps {
	block: Block
}

export const BlockRenderer: React.FC<BlockRendererProps> = ({ block }) => {
	switch (block.type) {
		case "hero":
			return <HeroBlock data={block.data as Block["data"] & { type: "hero" }} />
		case "gallery":
			return <GalleryBlock data={block.data as Block["data"] & { type: "gallery" }} />
		case "richText":
			return <RichTextBlock data={block.data as Block["data"] & { type: "richText" }} />
		case "cta":
			return <CtaBlock data={block.data as Block["data"] & { type: "cta" }} />
		default:
			return null
	}
}

