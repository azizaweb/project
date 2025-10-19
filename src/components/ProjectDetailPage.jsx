export default function ProjectDetailPage({ Header, Footer, currentPage, setCurrentPage }) {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main className="max-w-6xl mx-auto px-8 py-16">
        <div className="mb-12">
          <h2 className="text-gray-400 text-sm tracking-wider mb-2">Sample</h2>
          <h1 className="text-5xl font-bold">Project 1</h1>
        </div>
        
        <div className="mb-12">
          <img 
            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&h=600&fit=crop" 
            alt="Project Detail"
            className="w-full rounded-lg shadow-lg"
          />
        </div>

        <div className="grid grid-cols-2 gap-8 mb-12">
          <div>
            <img 
              src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=600&h=400&fit=crop" 
              alt="Project Detail 2"
              className="w-full rounded-lg shadow-lg"
            />
          </div>
          <div className="flex flex-col justify-center">
            <p className="text-gray-700 leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8 mb-12">
          {[1, 2].map((plan) => (
            <div key={plan} className="bg-white p-8 rounded-lg shadow">
              <svg viewBox="0 0 400 300" className="w-full">
                <path d="M 50 50 L 350 50 L 300 150 L 250 150 L 250 100 L 150 100 L 150 150 L 100 150 Z" 
                      fill="none" stroke="#000" strokeWidth="2"/>
                <text x="200" y="120" textAnchor="middle" className="text-xs">FLOOR PLAN {plan}</text>
                <circle cx="80" cy="80" r="15" fill="#e5e7eb"/>
                <circle cx="320" cy="80" r="15" fill="#e5e7eb"/>
              </svg>
            </div>
          ))}
        </div>

        <div className="flex justify-center space-x-4 mb-8">
          <button 
            onClick={() => setCurrentPage('projects')}
            className="px-6 py-2 border border-gray-300 rounded hover:bg-gray-100 transition"
          >
            ← Back to Projects
          </button>
        </div>
      </main>
      <Footer />
    </div>
  );
}