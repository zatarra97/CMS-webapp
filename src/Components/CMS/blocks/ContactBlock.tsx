import React, { useState } from "react"
import { ContactBlockData } from "../../../types/cms"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import {
	faMapMarkerAlt,
	faPhone,
	faFax,
	faEnvelope,
	faEnvelopeCircleCheck,
} from "@fortawesome/free-solid-svg-icons"

interface ContactBlockProps {
	data: ContactBlockData
}

export const ContactBlock: React.FC<ContactBlockProps> = () => {
	const [formData, setFormData] = useState({
		nome: "",
		email: "",
		telefono: "",
		servizi: "",
		messaggio: "",
		privacy: false,
	})

	const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
		const { name, value } = e.target
		setFormData((prev) => ({ ...prev, [name]: value }))
	}

	const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		setFormData((prev) => ({ ...prev, privacy: e.target.checked }))
	}

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault()
		// Per ora non gestiamo il submit
		console.log("Form submitted:", formData)
	}

	// Embed Google Maps - Via Guardialto, 8, Gravina in Puglia
	const mapEmbedUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3018.5!2d16.4194!3d40.8194!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x133f0b8b8b8b8b8b%3A0x8b8b8b8b8b8b8b8b!2sVia%20Guardialto%2C%208%2C%2070024%20Gravina%20in%20Puglia%20BA!5e0!3m2!1sit!2sit!4v1234567890123!5m2!1sit!2sit"

	return (
		<section className="py-16 md:py-24 bg-gray-50">
			<div className="container mx-auto">
				{/* Header */}
				<div className="mb-12 text-center">
					<h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">SOCIETÀ COOPERATIVA SOCIALE</h2>
					<h1 className="text-4xl md:text-5xl font-bold text-[#1a4d3a]">QUESTA CITTÀ</h1>
				</div>

				{/* Sezione Form e Contatti */}
				<div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-12 px-4 sm:px-6 lg:px-8">
					{/* Informazioni di Contatto */}
					<div className="space-y-6">
						<div className="space-y-4">
							<div className="flex items-start gap-4">
								<div className="flex-shrink-0 mt-1">
									<FontAwesomeIcon icon={faMapMarkerAlt} className="text-lg lg:text-2xl text-[#1a4d3a]" />
								</div>
								<div>
									<p className="text-gray-700 text-base lg:text-lg">Via Guardialto, 8 - 70024 Gravina in Puglia (BA)</p>
								</div>
							</div>

							<div className="flex items-start gap-4">
								<div className="flex-shrink-0 mt-1">
									<FontAwesomeIcon icon={faPhone} className="text-lg lg:text-2xl text-[#1a4d3a]" />
								</div>
								<div>
									<a href="tel:+390803264570" className="text-gray-700 text-base lg:text-lg hover:text-[#1a4d3a] transition-colors duration-200 cursor-pointer">
										+39 080 3264570
									</a>
								</div>
							</div>

							<div className="flex items-start gap-4">
								<div className="flex-shrink-0 mt-1">
									<FontAwesomeIcon icon={faFax} className="text-lg lg:text-2xl text-[#1a4d3a]" />
								</div>
								<div>
									<a href="tel:+390803264570" className="text-gray-700 text-base lg:text-lg hover:text-[#1a4d3a] transition-colors duration-200 cursor-pointer">
										+39 080 3264570
									</a>
								</div>
							</div>

							<div className="flex items-start gap-4">
								<div className="flex-shrink-0 mt-1">
									<FontAwesomeIcon icon={faEnvelope} className="text-lg lg:text-2xl text-[#1a4d3a]" />
								</div>
								<div>
									<a href="mailto:info@questacitta.it" className="text-gray-700 text-base lg:text-lg hover:text-[#1a4d3a] transition-colors duration-200 cursor-pointer">
										info@questacitta.it
									</a>
								</div>
							</div>

							<div className="flex items-start gap-4">
								<div className="flex-shrink-0 mt-1">
									<FontAwesomeIcon icon={faEnvelopeCircleCheck} className="text-lg lg:text-2xl text-[#1a4d3a]" />
								</div>
								<div>
									<a href="mailto:info@pec.questacitta.it" className="text-gray-700 text-base lg:text-lg hover:text-[#1a4d3a] transition-colors duration-200 cursor-pointer">
										info@pec.questacitta.it
									</a>
								</div>
							</div>
						</div>
					</div>

					{/* Form di Contatto */}
					<div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
						<form onSubmit={handleSubmit} className="space-y-6">
							{/* Nome e Cognome */}
							<div>
								<label htmlFor="nome" className="block text-sm font-semibold text-gray-700 mb-2">
									Nome e Cognome <span className="text-red-500">*</span>
								</label>
								<input
									type="text"
									id="nome"
									name="nome"
									value={formData.nome}
									onChange={handleInputChange}
									required
									className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1a4d3a] focus:border-[#1a4d3a] transition-colors duration-200"
									placeholder="Inserisci nome e cognome"
								/>
							</div>

							{/* Email */}
							<div>
								<label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
									E-Mail <span className="text-red-500">*</span>
								</label>
								<input
									type="email"
									id="email"
									name="email"
									value={formData.email}
									onChange={handleInputChange}
									required
									className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1a4d3a] focus:border-[#1a4d3a] transition-colors duration-200"
									placeholder="inserisci@email.it"
								/>
							</div>

							{/* Telefono */}
							<div>
								<label htmlFor="telefono" className="block text-sm font-semibold text-gray-700 mb-2">
									Telefono
								</label>
								<input
									type="tel"
									id="telefono"
									name="telefono"
									value={formData.telefono}
									onChange={handleInputChange}
									className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1a4d3a] focus:border-[#1a4d3a] transition-colors duration-200"
									placeholder="+39 123 456 7890"
								/>
							</div>

							{/* Informazioni sui Servizi */}
							<div>
								<label htmlFor="servizi" className="block text-sm font-semibold text-gray-700 mb-2">
									Informazioni sui servizi <span className="text-red-500">*</span>
								</label>
								<select
									id="servizi"
									name="servizi"
									value={formData.servizi}
									onChange={handleInputChange}
									required
									className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1a4d3a] focus:border-[#1a4d3a] transition-colors duration-200 bg-white"
								>
									<option value="">Seleziona un servizio</option>
									<option value="area-psichiatria">Area Psichiatria</option>
									<option value="area-disabilita">Area Disabilità</option>
									<option value="area-minori">Area Minori</option>
									<option value="generale">Informazioni Generali</option>
								</select>
							</div>

							{/* Messaggio */}
							<div>
								<label htmlFor="messaggio" className="block text-sm font-semibold text-gray-700 mb-2">
									Scrivi il tuo messaggio qui <span className="text-red-500">*</span>
								</label>
								<textarea
									id="messaggio"
									name="messaggio"
									value={formData.messaggio}
									onChange={handleInputChange}
									required
									rows={5}
									className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1a4d3a] focus:border-[#1a4d3a] transition-colors duration-200 resize-none"
									placeholder="Scrivi qui il tuo messaggio..."
								/>
							</div>

							{/* Privacy Policy */}
							<div className="flex items-start gap-3">
								<input
									type="checkbox"
									id="privacy"
									name="privacy"
									checked={formData.privacy}
									onChange={handleCheckboxChange}
									required
									className="mt-1 h-4 w-4 text-[#1a4d3a] border-gray-300 rounded focus:ring-[#1a4d3a] cursor-pointer"
								/>
								<label htmlFor="privacy" className="text-sm text-gray-600">
									Selezionando la casella presti il tuo consenso al trattamento dei tuoi dati personali. Per ulteriori info in
									merito visualizza la pagina{" "}
									<a href="/privacy-policy" className="text-[#1a4d3a] hover:underline cursor-pointer">
										Privacy Policy
									</a>
									.
								</label>
							</div>

							{/* Submit Button */}
							<button
								type="submit"
								className="w-full px-6 py-4 bg-[#1a4d3a] text-white font-semibold rounded-lg hover:bg-[#2a5d4a] transition-colors duration-200 cursor-pointer shadow-md hover:shadow-lg"
							>
								INVIA
							</button>
						</form>
					</div>
				</div>

				{/* Mappa */}
				<div className="rounded-xl overflow-hidden lg:shadow-lg lg:mx-8">
					<iframe
						title="Mappa Questa Città"
						src={mapEmbedUrl}
						width="100%"
						height="500"
						style={{ border: 0 }}
						allowFullScreen
						loading="lazy"
						referrerPolicy="no-referrer-when-downgrade"
						className="w-full"
					/>
				</div>
			</div>
		</section>
	)
}
