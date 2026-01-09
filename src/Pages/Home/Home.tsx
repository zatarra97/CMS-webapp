import React from "react"

const Home: React.FC = () => {
	return (
		<div className="min-h-screen bg-gray-50 flex items-center justify-center">
			<div className="text-center">
				<h1 className="text-2xl font-semibold text-gray-900 mb-2">CMS Pages + Blocks</h1>
				<p className="text-gray-600">Vai a <a href="/admin/pages" className="text-blue-600 hover:underline cursor-pointer">/admin/pages</a> per gestire le pagine</p>
			</div>
		</div>
	)
}

export default Home
