import React from "react"
import DOMPurify from "dompurify"
import { RichTextBlockData } from "../../../types/cms"

interface RichTextBlockProps {
	data: RichTextBlockData
}

export const RichTextBlock: React.FC<RichTextBlockProps> = ({ data }) => {
	const { content } = data

	const sanitizedContent = DOMPurify.sanitize(content, {
		ALLOWED_TAGS: ["p", "br", "strong", "em", "u", "h1", "h2", "h3", "h4", "h5", "h6", "ul", "ol", "li", "a", "blockquote"],
		ALLOWED_ATTR: ["href", "target", "rel", "class"],
	})

	// Aggiungi la classe cms-link a tutti i link dopo la sanitizzazione
	const processedContent = sanitizedContent.replace(/<a\s+([^>]*?)>/gi, (match, attrs) => {
		// Se non ha già la classe cms-link
		if (!attrs.includes('cms-link')) {
			// Se non ha già una classe, aggiungila
			if (!attrs.includes('class=')) {
				return `<a class="cms-link" ${attrs}>`
			}
			// Se ha già una classe, aggiungi cms-link
			return match.replace(/class="([^"]*)"/, 'class="$1 cms-link"')
		}
		// Se ha già cms-link, lascia com'è
		return match
	})

	return (
		<section className="py-12 bg-white">
			<div className="container mx-auto px-4 sm:px-6 lg:px-8">
				<div className="max-w-3xl mx-auto prose prose-lg cms-rich-text">
					<div dangerouslySetInnerHTML={{ __html: processedContent }} />
				</div>
			</div>
		</section>
	)
}

