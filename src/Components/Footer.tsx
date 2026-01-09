import React from "react"
import { Link } from "react-router-dom"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import {
	faMapMarkerAlt,
	faPhone,
	faEnvelope,
	faFileAlt,
	faCheckCircle,
	faUserMd,
	faWheelchair,
	faUsers,
} from "@fortawesome/free-solid-svg-icons"

import logoWhite from "../Images/logo-white.png"
import { faFacebook as faFacebookBrand, faInstagram as faInstagramBrand, faYoutube as faYoutubeBrand } from "@fortawesome/free-brands-svg-icons"

const Footer: React.FC = () => {
	return (
		<footer className="bg-[#1a4d3a] text-white">
			{/* Banner Rosso Superiore */}
			<div className="bg-red-500/80 py-6">
				<div className="container mx-auto px-4 sm:px-6 lg:px-8">
					<div className="flex flex-col md:flex-row items-center justify-between gap-4">
						<div className="flex-1">
							<p className="text-white text-sm md:text-base leading-relaxed">
								la nostra attività si concretizza nel cambiamento personale e sociale di chi la pratica e di chi ne beneficia
							</p>
						</div>
						<Link
							to="/la-cooperativa"
							className="px-6 py-3 bg-white text-gray-900 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200 border border-gray-300 whitespace-nowrap cursor-pointer"
						>
							LA COOPERATIVA
						</Link>
					</div>
				</div>
			</div>

			{/* Sezione Principale */}
			<div className="py-12 bg-emerald-500/40">
				<div className="container mx-auto px-4 sm:px-6 lg:px-8">
					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-8">
						{/* Colonna 1: Logo e Informazioni Aziendali */}
						<div className="lg:col-span-1">
							<img src={logoWhite} alt="Logo Questa Città" className="h-16 mb-4" />
							<div className="space-y-2 text-sm text-gray-200">
								<p>Via Guardialto, 8 – 70024 Gravina in Puglia (BA)</p>
								<p>C. F / P. I.: 01041070721</p>
								<p className="mt-4">Reg. Imprese: Bari</p>
								<p>N. REA: BA - 123456</p>
								<p>Albo Cooperative: Sezione A</p>
								<p>Categoria: Cooperative Sociali</p>
								<p>Codice Unico: IT01041070721</p>
							</div>

							{/* Social Media Links */}
							<div className="mt-6 flex items-center gap-3 text-gray-200">
								<a
									href="https://facebook.com"
									target="_blank"
									rel="noopener noreferrer"
									className="hover:text-white transition-colors duration-200 cursor-pointer"
									aria-label="Facebook"
								>
									<FontAwesomeIcon icon={faFacebookBrand} className="text-xl" />
								</a>
								<span className="text-gray-400">|</span>
								<a
									href="https://instagram.com"
									target="_blank"
									rel="noopener noreferrer"
									className="hover:text-white transition-colors duration-200 cursor-pointer"
									aria-label="Instagram"
								>
									<FontAwesomeIcon icon={faInstagramBrand} className="text-xl" />
								</a>
								<span className="text-gray-400">|</span>
								<a
									href="https://youtube.com"
									target="_blank"
									rel="noopener noreferrer"
									className="hover:text-white transition-colors duration-200 cursor-pointer"
									aria-label="Youtube"
								>
									<FontAwesomeIcon icon={faYoutubeBrand} className="text-xl" />
								</a>
							</div>
						</div>

						{/* Colonna 2: Aree di Competenza */}
						<div>
							<h3 className="text-xl font-bold mb-4">Aree di competenza</h3>
							<div className="space-y-4">
								<div className="flex items-start gap-3">
									<div className="flex-shrink-0 mt-1">
										<FontAwesomeIcon icon={faUserMd} className="text-lg text-gray-300" />
									</div>
									<Link to="/area-psichiatria" className="text-gray-200 hover:text-white transition-colors duration-200 cursor-pointer">
										Area Psichiatria
									</Link>
								</div>
								<div className="flex items-start gap-3">
									<div className="flex-shrink-0 mt-1">
										<FontAwesomeIcon icon={faWheelchair} className="text-lg text-gray-300" />
									</div>
									<Link to="/area-disabilita" className="text-gray-200 hover:text-white transition-colors duration-200 cursor-pointer">
										Area Disabilità
									</Link>
								</div>
								<div className="flex items-start gap-3">
									<div className="flex-shrink-0 mt-1">
										<FontAwesomeIcon icon={faUsers} className="text-lg text-gray-300" />
									</div>
									<Link to="/area-minori" className="text-gray-200 hover:text-white transition-colors duration-200 cursor-pointer">
										Area Minori
									</Link>
								</div>
							</div>
						</div>

						{/* Colonna 3: Link Rapidi */}
						<div>
							<h3 className="text-xl font-bold mb-4">Link Rapidi</h3>
							<div className="space-y-3 text-sm">
								<Link to="/chi-siamo" className="block text-gray-200 hover:text-white transition-colors duration-200 cursor-pointer">
									Chi siamo
								</Link>
								<Link to="/vision-mission" className="block text-gray-200 hover:text-white transition-colors duration-200 cursor-pointer">
									Vision & Mission
								</Link>
								<Link to="/servizi-sedi" className="block text-gray-200 hover:text-white transition-colors duration-200 cursor-pointer">
									Servizi & Sedi
								</Link>
								<Link to="/progetti-attivi" className="block text-gray-200 hover:text-white transition-colors duration-200 cursor-pointer">
									Progetti
								</Link>
								<Link to="/comunicazione" className="block text-gray-200 hover:text-white transition-colors duration-200 cursor-pointer">
									Comunicazione
								</Link>
								<Link to="/lavora-con-noi" className="block text-gray-200 hover:text-white transition-colors duration-200 cursor-pointer">
									Lavora con noi
								</Link>
							</div>
						</div>

						{/* Colonna 4: Contatti */}
						<div>
							<h3 className="text-xl font-bold mb-4">Contatti</h3>
							<div className="space-y-3 text-sm text-gray-200">
								<div className="flex items-start gap-3">
									<FontAwesomeIcon icon={faMapMarkerAlt} className="text-lg text-gray-300 mt-1 flex-shrink-0" />
									<p>Via Guardialto, 8 – 70024 Gravina in Puglia (BA)</p>
								</div>
								<div className="flex items-start gap-3">
									<FontAwesomeIcon icon={faPhone} className="text-lg text-gray-300 mt-1 flex-shrink-0" />
									<a href="tel:+390803264570" className="hover:text-white transition-colors duration-200 cursor-pointer">
										+39 080 326 4570
									</a>
								</div>
								<div className="flex items-start gap-3">
									<FontAwesomeIcon icon={faEnvelope} className="text-lg text-gray-300 mt-1 flex-shrink-0" />
									<a href="mailto:info@questacitta.it" className="hover:text-white transition-colors duration-200 cursor-pointer">
										info@questacitta.it
									</a>
								</div>
								<div className="flex items-start gap-3">
									<FontAwesomeIcon icon={faEnvelope} className="text-lg text-gray-300 mt-1 flex-shrink-0" />
									<a href="mailto:pec@questacitta.it" className="hover:text-white transition-colors duration-200 cursor-pointer">
										pec@questacitta.it
									</a>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>

			{/* Sezione Documenti */}
			<div className="border-t border-gray-600 py-6 bg-emerald-500/40">
				<div className="container mx-auto px-4 sm:px-6 lg:px-8">
					<div className="flex flex-col md:flex-row items-center justify-between gap-4">
						<Link
							to="/privacy-policy"
							className="flex items-center gap-2 text-gray-200 hover:text-white transition-colors duration-200 cursor-pointer"
						>
							<FontAwesomeIcon icon={faFileAlt} className="text-sm" />
							<span className="text-sm">PRIVACY POLICY</span>
						</Link>
						<div className="flex items-center gap-4">
							<Link
								to="/nota-integrativa"
								className="flex items-center gap-2 text-gray-200 hover:text-white transition-colors duration-200 cursor-pointer"
							>
								<FontAwesomeIcon icon={faFileAlt} className="text-sm" />
								<span className="text-sm">NOTA INTEGRATIVA</span>
							</Link>
							<span className="text-gray-400">|</span>
							<Link
								to="/bilancio-sociale"
								className="flex items-center gap-2 text-gray-200 hover:text-white transition-colors duration-200 cursor-pointer"
							>
								<FontAwesomeIcon icon={faFileAlt} className="text-sm" />
								<span className="text-sm">IL BILANCIO SOCIALE</span>
							</Link>
						</div>
					</div>
				</div>
			</div>

			{/* Sezione Copyright */}
			<div className="border-t border-gray-600 py-6 bg-[#1a4d3a]">
				<div className="container mx-auto px-4 sm:px-6 lg:px-8">
					<div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-300">
						<div className="flex items-center gap-2">
							<FontAwesomeIcon icon={faCheckCircle} className="text-lg" />
							<span>
								© 2025 QUESTA CITTÀ - Cooperativa sociale - ONLUS - C. F / P. I.: 01041070721
							</span>
						</div>
						<div className="flex items-center gap-2">
							<span>credits</span>
						</div>
					</div>
				</div>
			</div>
		</footer>
	)
}

export default Footer
