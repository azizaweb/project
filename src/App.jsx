import { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import GalleryPage from './components/GalleryPage';
import ProjectsPage from './components/ProjectsPage';
import ProjectDetailPage from './components/ProjectDetailPage';

function App() {
  const [currentPage, setCurrentPage] = useState('gallery');

  return (
    <div>
      {currentPage === 'gallery' && (
        <GalleryPage 
          Header={Header} 
          Footer={Footer}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
        />
      )}
      {currentPage === 'projects' && (
        <ProjectsPage 
          Header={Header} 
          Footer={Footer}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
        />
      )}
      {currentPage === 'project-detail' && (
        <ProjectDetailPage 
          Header={Header} 
          Footer={Footer}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
        />
      )}
    </div>
  );
}

export default App;