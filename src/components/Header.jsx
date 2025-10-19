export default function Header({ currentPage, setCurrentPage }) {
  return (
    <header className="bg-white py-6 px-8 border-b border-gray-200">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <div className="text-2xl font-light tracking-widest">
            <span className="font-serif">ИA</span>
            <div className="text-xs tracking-wider mt-1">DIGITAL PROJECT</div>
          </div>
        </div>
        <nav className="flex space-x-8 text-sm tracking-wide">
          <a href="#" className="text-gray-600 hover:text-black transition">MAIN</a>
          <a 
            href="#" 
            className={currentPage === 'gallery' ? 'text-black font-medium' : 'text-gray-600 hover:text-black transition'}
            onClick={(e) => { e.preventDefault(); setCurrentPage('gallery'); }}
          >
            GALLERY
          </a>
          <a 
            href="#" 
            className={currentPage === 'projects' ? 'text-black font-medium' : 'text-gray-600 hover:text-black transition'}
            onClick={(e) => { e.preventDefault(); setCurrentPage('projects'); }}
          >
            PROJECTS
          </a>
          <a href="#" className="text-gray-600 hover:text-black transition">CERTIFICATIONS</a>
          <a href="#" className="text-gray-600 hover:text-black transition">CONTACTS</a>
        </nav>
      </div>
    </header>
  );
}