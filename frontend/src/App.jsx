import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';

import Header from './components/Header.jsx';

// Pages
import LandingPage from './pages/LandingPage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import ContactPage from './pages/ContactPage.jsx';
import HomePage from './pages/HomePage.jsx';
import PostPage from './pages/PostPage.jsx';
import NewPostPage from './pages/NewPostPage.jsx';
import EditPostPage from './pages/EditPostPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';

function App() {
  return (
    <BrowserRouter>
      <Header />

      <main className="main">
        <Routes>

          {/* Basic pages */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />

          {/* Blog (posts list) */}
          <Route path="/blog" element={<HomePage />} />

          {/* CRUD routes */}
          <Route path="/posts/new" element={<NewPostPage />} />
          <Route path="/posts/:id" element={<PostPage />} />
          <Route path="/posts/:id/edit" element={<EditPostPage />} />

          {/* Fallback route */}
          <Route path="*" element={<NotFoundPage />} />

        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;