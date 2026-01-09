import React from "react"
import { Block, LoopBackBlock } from "../../types/cms"
import { HeroBlock } from "./blocks/HeroBlock"
import { GalleryBlock } from "./blocks/GalleryBlock"
import { RichTextBlock } from "./blocks/RichTextBlock"
import { CtaBlock } from "./blocks/CtaBlock"
import { NavigationBlock } from "./blocks/NavigationBlock"
import { ContactBlock } from "./blocks/ContactBlock"

interface BlockRendererProps {
	block: Block | LoopBackBlock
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
		case "navigation":
			return <NavigationBlock data={block.data as Block["data"] & { type: "navigation" }} />
		case "contact":
			return <ContactBlock data={block.data as Block["data"] & { type: "contact" }} />
		default:
			return null
	}
}

