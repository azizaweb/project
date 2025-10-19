export default function ProjectsPage({ Header, Footer, currentPage, setCurrentPage }) {
  const projects = [
    {
      id: 1,
      title: "Sample Project 1",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris."
    },
    {
      id: 2,
      title: "Sample Project 2",
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam."
    },
    {
      id: 3,
      title: "Sample Project 3",
      image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&h=600&fit=crop",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main className="max-w-6xl mx-auto px-8 py-16">
        <div className="mb-16">
          <h2 className="text-gray-400 text-sm tracking-wider mb-2">Our</h2>
          <h1 className="text-5xl font-bold">Projects</h1>
        </div>
        
        {projects.map((project, index) => (
          <div key={project.id} className="mb-16 flex gap-8">
            <div className="w-1/2">
              <img 
                src={project.image} 
                alt={project.title}
                className="w-full rounded-lg shadow-lg"
              />
            </div>
            <div className="w-1/2 flex flex-col justify-center">
              <h3 className="text-3xl font-bold mb-4">{project.title}</h3>
              <p className="text-gray-600 leading-relaxed mb-6">{project.description}</p>
              <button 
                className="text-sm tracking-wider hover:underline self-start"
                onClick={() => setCurrentPage('project-detail')}
              >
                VIEW MORE →
              </button>
            </div>
          </div>
        ))}

        <div className="flex justify-center items-center space-x-4 mt-12">
          <span className="text-2xl">0</span>
          <div className="flex space-x-2">
            <div className="w-2 h-2 rounded-full bg-black"></div>
            <div className="w-2 h-2 rounded-full bg-gray-300"></div>
            <div className="w-2 h-2 rounded-full bg-gray-300"></div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}