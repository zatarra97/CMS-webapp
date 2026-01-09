import React, { useEffect } from "react"
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import "./App.css"
import { AuthProvider } from "./contexts/AuthContext"
import NotFound from "./Pages/NotFound/NotFound"
import Home from "./Pages/Home/Home"
import Login from "./Pages/Login/Login"
import ProtectedRoute from "./Components/ProtectedRoute"
import ScrollToTop from "./Components/ScrollToTop"
import PagesList from "./Pages/Admin/Pages/PagesList"
import PageEditor from "./Pages/Admin/Pages/PageEditor"
import PageView from "./Pages/Public/PageView"
import { loadPages, savePages } from "./services/cmsStorage"

// Usa il base URL fornito da Vite (corrisponde al base path configurato in vite.config.js)
// import.meta.env.BASE_URL è sempre una stringa che termina con '/'
// Es: '/' per root, '/my-rent/' per repository progetto
const basename = import.meta.env.BASE_URL

// Inizializza dati seed se non esistono
function initializeSeedData() {
	const existingPages = loadPages()
	if (existingPages.length > 0) {
		return // Dati già presenti
	}

	const seedPages = [
		{
			id: `seed-${Date.now()}-1`,
			slug: "homepage",
			title: "Homepage",
			status: "published" as const,
			blocks: [
				{
					id: `seed-block-${Date.now()}-1`,
					type: "hero" as const,
					order: 0,
					data: {
						type: "hero" as const,
						title: "Benvenuto nel nostro sito",
						subtitle: "Scopri le nostre fantastiche offerte",
						align: "center" as const,
					},
				},
				{
					id: `seed-block-${Date.now()}-2`,
					type: "richText" as const,
					order: 1,
					data: {
						type: "richText" as const,
						content: "<p>Questo è un esempio di contenuto ricco. Puoi utilizzare <strong>HTML</strong> per formattare il testo.</p><p>Inizia a creare le tue pagine personalizzate!</p>",
					},
				},
				{
					id: `seed-block-${Date.now()}-3`,
					type: "cta" as const,
					order: 2,
					data: {
						type: "cta" as const,
						text: "Scopri di più su di noi",
						buttonLabel: "Chi Siamo",
						toSlug: "chi-siamo",
					},
				},
			],
		},
		{
			id: `seed-${Date.now()}-2`,
			slug: "chi-siamo",
			title: "Chi Siamo",
			status: "published" as const,
			blocks: [
				{
					id: `seed-block-${Date.now()}-4`,
					type: "hero" as const,
					order: 0,
					data: {
						type: "hero" as const,
						title: "Chi Siamo",
						subtitle: "La nostra storia e i nostri valori",
						align: "left" as const,
					},
				},
				{
					id: `seed-block-${Date.now()}-5`,
					type: "richText" as const,
					order: 1,
					data: {
						type: "richText" as const,
						content: "<h2>La Nostra Storia</h2><p>Siamo un'azienda innovativa con una lunga tradizione di eccellenza. Fondata con l'obiettivo di offrire soluzioni di qualità ai nostri clienti.</p><h2>I Nostri Valori</h2><ul><li>Qualità</li><li>Innovazione</li><li>Trasparenza</li></ul>",
					},
				},
			],
		},
	]

	savePages(seedPages)
}

const App: React.FC = () => {
	useEffect(() => {
		initializeSeedData()
	}, [])

	return (
		<AuthProvider>
			<Router basename={basename}>
				<Routes>
					<Route path="/login" element={<Login />} />
					<Route
						path="/"
						element={
							<ProtectedRoute>
								<Home />
							</ProtectedRoute>
						}
					/>
					<Route
						path="/admin/pages"
						element={
							<ProtectedRoute>
								<PagesList />
							</ProtectedRoute>
						}
					/>
					<Route
						path="/admin/pages/:id"
						element={
							<ProtectedRoute>
								<PageEditor />
							</ProtectedRoute>
						}
					/>
					<Route path="/:slug" element={<PageView />} />
					<Route path="*" element={<NotFound />} />
				</Routes>
				<ScrollToTop />
			</Router>
		</AuthProvider>
	)
}

export default App
