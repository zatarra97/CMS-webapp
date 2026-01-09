import React, { useState, useEffect, useRef } from "react"
import { Link, useLocation } from "react-router-dom"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faChevronDown, faBars, faTimes, faEnvelope, faPhone, faFileAlt, faUser } from "@fortawesome/free-solid-svg-icons"
import { faFacebook, faInstagram, faYoutube } from "@fortawesome/free-brands-svg-icons"
import logo from "../Images/logo.png"

interface DropdownItem {
	label: string
	slug: string
}

interface NavItem {
	label: string
	slug?: string
	dropdown?: DropdownItem[]
}

const PublicNavbar: React.FC = () => {
	const location = useLocation()
	const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
	const [openDropdown, setOpenDropdown] = useState<string | null>(null)
	const [isTopBarVisible, setIsTopBarVisible] = useState(true)
	const dropdownRefs = useRef<{ [key: string]: HTMLDivElement | null }>({})

	// Voci di navigazione
	const navItems: NavItem[] = [
		{
			label: "Cooperativa",
			dropdown: [
				{ label: "Chi siamo", slug: "chi-siamo" },
				{ label: "Vision & Mission", slug: "vision-mission" },
				{ label: "Storia", slug: "storia" },
				{ label: "Soci", slug: "soci" },
			],
		},
		{
			label: "Aree di competenza",
			dropdown: [
				{ label: "Area Psichiatria", slug: "area-psichiatria" },
				{ label: "Area Disabilità", slug: "area-disabilita" },
				{ label: "Area Minori", slug: "area-minori" },
			],
		},
		{
			label: "Servizi & sedi",
			slug: "servizi-sedi",
		},
		{
			label: "Comunicazione",
			slug: "comunicazione",
		},
		{
			label: "Progetti",
			dropdown: [
				{ label: "Progetti Attivi", slug: "progetti-attivi" },
				{ label: "Progetti Conclusi", slug: "progetti-conclusi" },
				{ label: "Bandi e Gare", slug: "bandi-gare" },
			],
		},
	]

	// Chiudi dropdown quando si clicca fuori
	useEffect(() => {
		const handleClickOutside = (event: MouseEvent) => {
			Object.keys(dropdownRefs.current).forEach((key) => {
				if (dropdownRefs.current[key] && !dropdownRefs.current[key]?.contains(event.target as Node)) {
					setOpenDropdown(null)
				}
			})
		}

		document.addEventListener("mousedown", handleClickOutside)
		return () => {
			document.removeEventListener("mousedown", handleClickOutside)
		}
	}, [])

	// Chiudi dropdown quando cambia la route
	useEffect(() => {
		setOpenDropdown(null)
		setIsMobileMenuOpen(false)
	}, [location])

	// Gestione scroll per mostrare/nascondere la top bar
	useEffect(() => {
		const handleScroll = () => {
			const currentScrollY = window.scrollY
			
			// Mostra la top bar solo quando siamo in cima (scrollY = 0)
			if (currentScrollY === 0) {
				setIsTopBarVisible(true)
			} else {
				// Nascondi quando si inizia a scrollare
				setIsTopBarVisible(false)
			}
		}

		// Controlla la posizione iniziale
		handleScroll()
		
		window.addEventListener("scroll", handleScroll, { passive: true })
		return () => window.removeEventListener("scroll", handleScroll)
	}, [])

	const toggleDropdown = (label: string) => {
		setOpenDropdown(openDropdown === label ? null : label)
	}

	const isActive = (slug?: string) => {
		if (!slug) return false
		return location.pathname === `/${slug}`
	}

	return (
		<header className="w-full sticky top-0 z-50 bg-white shadow-sm border-b border-gray-200">
			{/* Top Bar - Visibile solo in cima */}
			<div
				className={`bg-emerald-500 text-white transition-all duration-300 ease-in-out ${
					isTopBarVisible ? "max-h-12 opacity-100" : "max-h-0 opacity-0 overflow-hidden"
				}`}
			>
				<div className="container mx-auto px-4 sm:px-6 lg:px-8">
					<div className="flex flex-wrap items-center justify-center gap-3 md:gap-4 py-2 text-sm">
						{/* Email */}
						<a
							href="mailto:info@questacitta.it"
							className="flex items-center gap-2 hover:text-gray-200 transition-colors duration-200 cursor-pointer"
						>
							<FontAwesomeIcon icon={faEnvelope} className="text-xs" />
							<span className="hidden sm:inline">info@questacitta.it</span>
						</a>
						<span className="text-white/60">|</span>

						{/* Telefono */}
						<a
							href="tel:+390803264570"
							className="flex items-center gap-2 hover:text-gray-200 transition-colors duration-200 cursor-pointer"
						>
							<FontAwesomeIcon icon={faPhone} className="text-xs" />
							<span>+39 080 326 4570</span>
						</a>
						<span className="text-white/60">|</span>

						{/* Facebook */}
						<a
							href="https://facebook.com"
							target="_blank"
							rel="noopener noreferrer"
							className="flex items-center gap-2 hover:text-gray-200 transition-colors duration-200 cursor-pointer"
							aria-label="Facebook"
						>
							<FontAwesomeIcon icon={faFacebook} className="text-sm" />
							<span className="hidden md:inline">Facebook</span>
						</a>
						<span className="text-white/60">|</span>

						{/* Instagram */}
						<a
							href="https://instagram.com"
							target="_blank"
							rel="noopener noreferrer"
							className="flex items-center gap-2 hover:text-gray-200 transition-colors duration-200 cursor-pointer"
							aria-label="Instagram"
						>
							<FontAwesomeIcon icon={faInstagram} className="text-sm" />
							<span className="hidden md:inline">Instagram</span>
						</a>
						<span className="text-white/60">|</span>

						{/* Youtube */}
						<a
							href="https://youtube.com"
							target="_blank"
							rel="noopener noreferrer"
							className="flex items-center gap-2 hover:text-gray-200 transition-colors duration-200 cursor-pointer"
							aria-label="Youtube"
						>
							<FontAwesomeIcon icon={faYoutube} className="text-sm" />
							<span className="hidden md:inline">Youtube</span>
						</a>
						<span className="text-white/60">|</span>

						{/* Obblighi di Pubblicità */}
						<Link
							to="/obblighi-pubblicita"
							className="flex items-center gap-2 hover:text-gray-200 transition-colors duration-200 cursor-pointer"
						>
							<FontAwesomeIcon icon={faFileAlt} className="text-xs" />
							<span className="hidden sm:inline">OBBLIGHI DI PUBBLICITA'</span>
						</Link>
						<span className="text-white/60">|</span>

						{/* Lavora con noi */}
						<Link
							to="/lavora-con-noi"
							className="flex items-center gap-2 hover:text-gray-200 transition-colors duration-200 cursor-pointer"
						>
							<FontAwesomeIcon icon={faUser} className="text-xs" />
							<span>LAVORA CON NOI</span>
						</Link>
					</div>
				</div>
			</div>

			{/* Main Navigation */}
			<nav className="container mx-auto px-4 sm:px-6 lg:px-8">
				<div className="flex items-center justify-between h-20">
					{/* Logo */}
					<Link to="/homepage" className="flex-shrink-0 cursor-pointer">
						<img src={logo} alt="Logo Questa Città" className="h-12 md:h-16" />
					</Link>

					{/* Desktop Navigation */}
					<div className="hidden lg:flex items-center gap-8 flex-1 justify-center">
						{navItems.map((item) => (
							<div key={item.label} className="relative" ref={(el) => { dropdownRefs.current[item.label] = el }}>
								{item.dropdown ? (
									<>
										<button
											onClick={() => toggleDropdown(item.label)}
											className={`flex items-center gap-1 px-3 py-2 text-gray-700 hover:text-[#1a4d3a] transition-colors duration-200 font-medium cursor-pointer ${
												item.dropdown.some((d) => isActive(d.slug)) ? "text-[#1a4d3a]" : ""
											}`}
										>
											{item.label}
											<FontAwesomeIcon
												icon={faChevronDown}
												className={`text-xs transition-transform duration-200 ${openDropdown === item.label ? "rotate-180" : ""}`}
											/>
										</button>
										{openDropdown === item.label && (
											<div className="absolute top-full left-0 mt-2 w-56 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
												{item.dropdown.map((dropdownItem) => (
													<Link
														key={dropdownItem.slug}
														to={`/${dropdownItem.slug}`}
														className={`block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#1a4d3a] transition-colors duration-200 cursor-pointer ${
															isActive(dropdownItem.slug) ? "bg-gray-50 text-[#1a4d3a] font-medium" : ""
														}`}
													>
														{dropdownItem.label}
													</Link>
												))}
											</div>
										)}
									</>
								) : (
									<Link
										to={`/${item.slug}`}
										className={`px-3 py-2 text-gray-700 hover:text-[#1a4d3a] transition-colors duration-200 font-medium cursor-pointer ${
											isActive(item.slug) ? "text-[#1a4d3a]" : ""
										}`}
									>
										{item.label}
									</Link>
								)}
							</div>
						))}
					</div>

					{/* Pulsante Contatti */}
					<div className="hidden lg:flex items-center">
						<Link
							to="/contatti"
							className="px-6 py-2.5 bg-[#1a4d3a] text-white rounded-lg font-semibold hover:bg-[#2a5d4a] transition-colors duration-200 cursor-pointer"
						>
							Contatti
						</Link>
					</div>

					{/* Mobile Menu Button */}
					<button
						onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
						className="lg:hidden p-2 text-gray-700 hover:text-[#1a4d3a] transition-colors duration-200 cursor-pointer"
						aria-label="Toggle menu"
					>
						<FontAwesomeIcon icon={isMobileMenuOpen ? faTimes : faBars} className="text-xl" />
					</button>
				</div>

				{/* Mobile Navigation */}
				{isMobileMenuOpen && (
					<div className="lg:hidden py-4 border-t border-gray-200">
						<div className="space-y-2">
							{navItems.map((item) => (
								<div key={item.label}>
									{item.dropdown ? (
										<>
											<button
												onClick={() => toggleDropdown(item.label)}
												className={`w-full flex items-center justify-between px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors duration-200 font-medium cursor-pointer ${
													openDropdown === item.label ? "bg-gray-50" : ""
												}`}
											>
												{item.label}
												<FontAwesomeIcon
													icon={faChevronDown}
													className={`text-xs transition-transform duration-200 ${openDropdown === item.label ? "rotate-180" : ""}`}
												/>
											</button>
											{openDropdown === item.label && (
												<div className="pl-4 mt-1 space-y-1">
													{item.dropdown.map((dropdownItem) => (
														<Link
															key={dropdownItem.slug}
															to={`/${dropdownItem.slug}`}
															className={`block px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-[#1a4d3a] rounded-lg transition-colors duration-200 cursor-pointer ${
																isActive(dropdownItem.slug) ? "bg-gray-50 text-[#1a4d3a] font-medium" : ""
															}`}
														>
															{dropdownItem.label}
														</Link>
													))}
												</div>
											)}
										</>
									) : (
										<Link
											to={`/${item.slug}`}
											className={`block px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors duration-200 font-medium cursor-pointer ${
												isActive(item.slug) ? "bg-gray-50 text-[#1a4d3a]" : ""
											}`}
										>
											{item.label}
										</Link>
									)}
								</div>
							))}
							<Link
								to="/contatti"
								className="block w-full mt-4 px-4 py-3 bg-[#1a4d3a] text-white text-center rounded-lg font-semibold hover:bg-[#2a5d4a] transition-colors duration-200 cursor-pointer"
							>
								Contatti
							</Link>
						</div>
					</div>
				)}
			</nav>
		</header>
	)
}

export default PublicNavbar
