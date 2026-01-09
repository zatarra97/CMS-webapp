import React, { useEffect, useState } from "react"
import { useEditor, EditorContent } from "@tiptap/react"
import StarterKit from "@tiptap/starter-kit"
import Link from "@tiptap/extension-link"
import Underline from "@tiptap/extension-underline"
import Placeholder from "@tiptap/extension-placeholder"

interface RichTextEditorProps {
	content: string
	onChange: (html: string) => void
}

export const RichTextEditor: React.FC<RichTextEditorProps> = ({ content, onChange }) => {
	const [showLinkModal, setShowLinkModal] = useState(false)
	const [linkUrl, setLinkUrl] = useState("")
	const [isEditingLink, setIsEditingLink] = useState(false)

	const editor = useEditor({
		extensions: [
			StarterKit.configure({
				heading: {
					levels: [1, 2, 3, 4, 5, 6],
				},
			}),
			Link.configure({
				openOnClick: false,
				HTMLAttributes: {
					class: "cms-link",
				},
			}),
			Underline,
			Placeholder.configure({
				placeholder: "Inizia a scrivere...",
			}),
		],
		content,
		onUpdate: ({ editor }) => {
			onChange(editor.getHTML())
		},
		editorProps: {
			attributes: {
				class: "prose prose-lg max-w-none focus:outline-none min-h-[200px] px-4 py-3 cms-rich-text",
			},
		},
	})

	useEffect(() => {
		if (editor && content !== editor.getHTML()) {
			editor.commands.setContent(content)
		}
	}, [content, editor])

	if (!editor) {
		return null
	}

	return (
		<div className="border border-gray-300 rounded-lg overflow-hidden">
			{/* Toolbar */}
			<div className="border-b border-gray-200 bg-gray-50 p-2 flex flex-wrap gap-1">
				{/* Formattazione testo */}
				<button
					type="button"
					onClick={() => editor.chain().focus().toggleBold().run()}
					disabled={!editor.can().chain().focus().toggleBold().run()}
					className={`px-3 py-1.5 text-sm rounded hover:bg-gray-200 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
						editor.isActive("bold") ? "bg-gray-300" : ""
					}`}
					title="Grassetto"
				>
					<strong>B</strong>
				</button>
				<button
					type="button"
					onClick={() => editor.chain().focus().toggleItalic().run()}
					disabled={!editor.can().chain().focus().toggleItalic().run()}
					className={`px-3 py-1.5 text-sm rounded hover:bg-gray-200 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
						editor.isActive("italic") ? "bg-gray-300" : ""
					}`}
					title="Corsivo"
				>
					<em>I</em>
				</button>
				<button
					type="button"
					onClick={() => editor.chain().focus().toggleUnderline().run()}
					disabled={!editor.can().chain().focus().toggleUnderline().run()}
					className={`px-3 py-1.5 text-sm rounded hover:bg-gray-200 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
						editor.isActive("underline") ? "bg-gray-300" : ""
					}`}
					title="Sottolineato"
				>
					<u>U</u>
				</button>

				<div className="w-px h-6 bg-gray-300 mx-1" />

				{/* Heading */}
				<button
					type="button"
					onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
					className={`px-3 py-1.5 text-sm rounded hover:bg-gray-200 transition-colors cursor-pointer ${
						editor.isActive("heading", { level: 1 }) ? "bg-gray-300" : ""
					}`}
					title="Titolo 1"
				>
					H1
				</button>
				<button
					type="button"
					onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
					className={`px-3 py-1.5 text-sm rounded hover:bg-gray-200 transition-colors cursor-pointer ${
						editor.isActive("heading", { level: 2 }) ? "bg-gray-300" : ""
					}`}
					title="Titolo 2"
				>
					H2
				</button>
				<button
					type="button"
					onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
					className={`px-3 py-1.5 text-sm rounded hover:bg-gray-200 transition-colors cursor-pointer ${
						editor.isActive("heading", { level: 3 }) ? "bg-gray-300" : ""
					}`}
					title="Titolo 3"
				>
					H3
				</button>

				<div className="w-px h-6 bg-gray-300 mx-1" />

				{/* Liste */}
				<button
					type="button"
					onClick={() => editor.chain().focus().toggleBulletList().run()}
					className={`px-3 py-1.5 text-sm rounded hover:bg-gray-200 transition-colors cursor-pointer ${
						editor.isActive("bulletList") ? "bg-gray-300" : ""
					}`}
					title="Elenco puntato"
				>
					•
				</button>
				<button
					type="button"
					onClick={() => editor.chain().focus().toggleOrderedList().run()}
					className={`px-3 py-1.5 text-sm rounded hover:bg-gray-200 transition-colors cursor-pointer ${
						editor.isActive("orderedList") ? "bg-gray-300" : ""
					}`}
					title="Elenco numerato"
				>
					1.
				</button>

				<div className="w-px h-6 bg-gray-300 mx-1" />

				{/* Link */}
				{editor.isActive("link") ? (
					<>
						<button
							type="button"
							onClick={() => {
								setLinkUrl(editor.getAttributes("link").href || "")
								setIsEditingLink(true)
								setShowLinkModal(true)
							}}
							className="px-3 py-1.5 text-sm rounded hover:bg-gray-200 transition-colors cursor-pointer bg-gray-300"
							title="Modifica link"
						>
							🔗
						</button>
						<button
							type="button"
							onClick={() => editor.chain().focus().unsetLink().run()}
							className="px-3 py-1.5 text-sm rounded hover:bg-gray-200 transition-colors cursor-pointer"
							title="Rimuovi link"
						>
							🔗❌
						</button>
					</>
				) : (
					<button
						type="button"
						onClick={() => {
							setLinkUrl("")
							setIsEditingLink(false)
							setShowLinkModal(true)
						}}
						className="px-3 py-1.5 text-sm rounded hover:bg-gray-200 transition-colors cursor-pointer"
						title="Inserisci link"
					>
						🔗
					</button>
				)}

				<div className="w-px h-6 bg-gray-300 mx-1" />

				{/* Altro */}
				<button
					type="button"
					onClick={() => editor.chain().focus().toggleBlockquote().run()}
					className={`px-3 py-1.5 text-sm rounded hover:bg-gray-200 transition-colors cursor-pointer ${
						editor.isActive("blockquote") ? "bg-gray-300" : ""
					}`}
					title="Citazione"
				>
					"
				</button>
			</div>

			{/* Editor */}
			<EditorContent editor={editor} />

			{/* Link Modal */}
			{showLinkModal && (
				<div className="fixed inset-0 bg-black/20 backdrop-blur-md flex items-center justify-center z-50" onClick={() => setShowLinkModal(false)}>
					<div
						className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md mx-4"
						onClick={(e) => e.stopPropagation()}
					>
						<h3 className="text-lg font-semibold mb-4">{isEditingLink ? "Modifica Link" : "Inserisci Link"}</h3>
						<div className="space-y-4">
							<div>
								<label className="block text-sm font-medium text-gray-700 mb-1">URL</label>
								<input
									type="url"
									value={linkUrl}
									onChange={(e) => setLinkUrl(e.target.value)}
									className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
									placeholder="https://example.com"
									autoFocus
									onKeyDown={(e) => {
										if (e.key === "Enter") {
											e.preventDefault()
											handleLinkSubmit()
										}
										if (e.key === "Escape") {
											setShowLinkModal(false)
										}
									}}
								/>
							</div>
							<div className="flex gap-2 justify-end">
								<button
									type="button"
									onClick={() => {
										setShowLinkModal(false)
										setLinkUrl("")
									}}
									className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors cursor-pointer"
								>
									Annulla
								</button>
								{isEditingLink && (
									<button
										type="button"
										onClick={() => {
											editor.chain().focus().unsetLink().run()
											setShowLinkModal(false)
											setLinkUrl("")
										}}
										className="px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors cursor-pointer"
									>
										Rimuovi
									</button>
								)}
								<button
									type="button"
									onClick={handleLinkSubmit}
									className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors cursor-pointer"
								>
									{isEditingLink ? "Salva" : "Inserisci"}
								</button>
							</div>
						</div>
					</div>
				</div>
			)}
		</div>
	)

	function handleLinkSubmit() {
		if (linkUrl.trim()) {
			editor.chain().focus().setLink({ href: linkUrl.trim() }).run()
		}
		setShowLinkModal(false)
		setLinkUrl("")
		setIsEditingLink(false)
	}
}

