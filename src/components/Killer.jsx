import axios from "axios";
import { useState, useEffect } from "react";

function Killer() {
  const [query, setQuery] = useState("");
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);       
  const [noResults, setNoResults] = useState(false);   
  const [theme, setTheme] = useState("light");          
  const [page, setPage] = useState(1);                  

  // Task 4: Apply theme class to body
  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  const searchImages = async (pageNum = 1) => {
    if (!query.trim()) return;
    setLoading(true);       // Task 1: show loading
    setNoResults(false);
    setImages([]);

    try {
      const response = await axios.get("https://api.unsplash.com/search/photos", {
        params: { query: query, per_page: 20, page: pageNum }, // Task 5: page param
        headers: { Authorization: `Client-ID ${import.meta.env.VITE_Naeem}` },
      });
      const results = response.data.results;
      setImages(results);
      setNoResults(results.length === 0); // Task 2: check if no results
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false); // Task 1: hide loading
    }
  };

  // Task 3: Enter Key Support
  const handleKeyDown = (e) => {
    if (e.key === "Enter") searchImages(page);
  };

  // Task 5: Next / Prev page
  const handleNextPage = () => {
    const next = page + 1;
    setPage(next);
    searchImages(next);
  };

  const handlePrevPage = () => {
    if (page <= 1) return;
    const prev = page - 1;
    setPage(prev);
    searchImages(prev);
  };

  return (
    <div className={`container ${theme}`}>
      {/* Decorative background blobs */}
      <div className="blob blob-1" />
      <div className="blob blob-2" />

      <header className="header">
        <div className="logo-row">
          <span className="logo-icon">✦</span>
          <h1 className="title">VISIO<span>HUNT</span></h1>
          <span className="logo-icon">✦</span>
        </div>
        <p className="subtitle">Discover the world through stunning imagery</p>

        {/* Task 4: Dark/Light Toggle */}
        <button
          className="theme-toggle"
          onClick={() => setTheme(theme === "light" ? "dark" : "light")}
          title="Toggle Theme"
        >
          {theme === "light" ? "🌙 Dark Mode" : "☀️ Light Mode"}
        </button>
      </header>

      <div className="search-box">
        <div className="input-wrapper">
          <span className="search-icon">⌕</span>
          <input
            type="text"
            placeholder="Search breathtaking images…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown} // Task 3: Enter key
          />
        </div>
        <button className="search-btn" onClick={() => { setPage(1); searchImages(1); }}>
          Search
        </button>
      </div>

      {/* Task 1: Loading State */}
      {loading && (
        <div className="loading-screen">
          <div className="spinner" />
          <p className="loading-text">Curating visuals for you…</p>
        </div>
      )}

      {/* Task 2: No Results */}
      {noResults && !loading && (
        <div className="no-results">
          <span className="no-results-icon">◎</span>
          <p>No images found</p>
          <span className="no-results-sub">Try a different keyword</span>
        </div>
      )}

      {/* Image Grid */}
      {!loading && images.length > 0 && (
        <>
          <div className="image-grid">
            {images.map((image, i) => (
              <div className="card" key={image.id} style={{ animationDelay: `${i * 40}ms` }}>
                <img src={image.urls.small} alt={image.alt_description || "image"} />
                <div className="card-overlay">
                  <span className="card-author">📷 {image.user.name}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Task 5: Pagination */}
          <div className="pagination">
            <button
              className="page-btn"
              onClick={handlePrevPage}
              disabled={page === 1}
            >
              ← Previous
            </button>
            <span className="page-indicator">Page {page}</span>
            <button className="page-btn" onClick={handleNextPage}>
              Next →
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Killer;