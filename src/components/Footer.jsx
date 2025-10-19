export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12 px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-4 gap-8">
        <div>
          <div className="text-2xl font-light tracking-widest mb-6">
            <span className="font-serif">ИA</span>
            <div className="text-xs tracking-wider mt-1">DIGITAL PROJECT</div>
          </div>
        </div>
        <div>
          <h3 className="font-semibold mb-4 text-sm">Information</h3>
          <ul className="space-y-2 text-sm text-gray-400">
            <li><a href="#" className="hover:text-white transition">Main</a></li>
            <li><a href="#" className="hover:text-white transition">Gallery</a></li>
            <li><a href="#" className="hover:text-white transition">Projects</a></li>
            <li><a href="#" className="hover:text-white transition">Certifications</a></li>
            <li><a href="#" className="hover:text-white transition">Contacts</a></li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold mb-4 text-sm">Contacts</h3>
          <div className="space-y-3 text-sm text-gray-400">
            <p>1234 Sample Street<br/>Austin Texas 78704</p>
            <p>512.333.2222</p>
            <p>sampleemail@gmail.com</p>
          </div>
        </div>
        <div>
          <h3 className="font-semibold mb-4 text-sm">Social Media</h3>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-gray-300 transition">f</a>
            <a href="#" className="hover:text-gray-300 transition">🐦</a>
            <a href="#" className="hover:text-gray-300 transition">in</a>
            <a href="#" className="hover:text-gray-300 transition">P</a>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-12 pt-6 border-t border-gray-800 text-center text-xs text-gray-500">
        © 2025 All Rights Reserved.
      </div>
    </footer>
  );
}