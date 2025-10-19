export default function GalleryPage({ Header, Footer, currentPage, setCurrentPage }) {
  const galleryImages = [
    "https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1600607687644-aac4c3eac7f4?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1600573472591-ee6b39e2a995?w=400&h=300&fit=crop"
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main className="max-w-7xl mx-auto px-8 py-16">
        <div className="mb-12">
          <h2 className="text-gray-400 text-sm tracking-wider mb-2">Photo</h2>
          <h1 className="text-5xl font-bold">Gallery</h1>
        </div>
        <div className="grid grid-cols-5 gap-4 mb-8">
          {galleryImages.map((img, index) => (
            <div key={index} className="aspect-square overflow-hidden rounded-lg bg-gray-200">
              <img 
                src={img} 
                alt={`Gallery ${index + 1}`}
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
              />
            </div>
          ))}
        </div>
        <div className="flex items-center justify-center space-x-6 text-sm text-gray-500">
          <span>0</span>
          <span className="text-gray-300">05</span>
          <button className="hover:text-black transition">←</button>
          <button className="hover:text-black transition">→</button>
        </div>
      </main>
      <Footer />
    </div>
  );
}