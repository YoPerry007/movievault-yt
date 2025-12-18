import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Details from './pages/Details';

import Movies from './pages/Movies';
import TVShows from './pages/TVShows';
import Suggested from './pages/Suggested';
import Search from './pages/Search';

function App() {
  return (
    <Router>
      <div className="bg-mv-black min-h-screen text-white font-sans antialiased">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movie/:id" element={<Details />} />
          <Route path="/movies" element={<Movies />} />
          <Route path="/tv" element={<TVShows />} />
          <Route path="/suggested" element={<Suggested />} />
          <Route path="/search" element={<Search />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
