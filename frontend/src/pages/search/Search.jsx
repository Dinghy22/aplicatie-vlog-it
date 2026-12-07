import "./Search.css";
import Navbar from "../../components/navbar/Navbar.jsx";
import grup2 from "../../assets/grup2.png";
import { useState, useEffect, useCallback } from "react";
import LoadVlogs from "../../components/vlogs/LoadVlogs.jsx";

function parseTags(text) {
  return [...new Set(text
    .split(",")
    .map(tag => tag.trim())
    .filter(tag => tag !== ""))];
}

export default function SearchPage({ user, onLogout }) {
  const [vlogs, setVlogs] = useState([]);
  const [vlogsLoading, setVlogsLoading] = useState(true);
  const [vlogsError, setVlogsError] = useState("");
  const [likeError,setLikeError] = useState('');
  const [topVlogs, setTopVlogs] = useState([]);
  const [topLoading, setTopLoading] = useState(true);
  const [topError, setTopError] = useState("");
  const [availableTags, setAvailableTags] = useState([]);
  const [tagSearch, setTagSearch] = useState("");
  const [tagsLoading, setTagsLoading] = useState(true);
  const [tagsError, setTagsError] = useState("");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const selectedTags = parseTags(tagSearch);

  function toggleTag(tag) {
    setTagSearch(currentSearch => {
      const currentTags = parseTags(currentSearch);
      const nextTags = currentTags.includes(tag)
        ? currentTags.filter(currentTag => currentTag !== tag)
        : [...currentTags, tag];

      return nextTags.join(", ");
    });
  }

  const loadVlogs = useCallback(async () => {
    setVlogsLoading(true);
    setVlogsError("");

    try {
      const tags = parseTags(tagSearch);

      const params = new URLSearchParams();

      for (const tag of tags) {
        params.append("tags", tag);
      }

      const query = params.toString();
      const url = query ? `/api/vlogs?${query}` : "/api/vlogs";

      const response = await fetch(url, {
        method: "GET",
        credentials: "include"
      });

      if (!response.ok) {
        const responseText = await response.text();
        setVlogsError(responseText);
        setVlogs([]);
        return;
      }

      const responseData = await response.json();
      setVlogs(responseData);
    } catch {
      setVlogsError("Nu am putut încărca postările. Încearcă din nou.");
      setVlogs([]);
    } finally {
      setVlogsLoading(false);
    }
  }, [tagSearch]);

  const loadTopVlogs = useCallback(async () => {
    setTopLoading(true);
    setTopError("");

    try {
      const response = await fetch("/api/vlogs/top", {
        method: "GET",
        credentials: "include"
      });

      if (!response.ok) {
        const responseText = await response.text();
        setTopError(responseText);
        setTopVlogs([]);
        return;
      }

      const responseData = await response.json();
      setTopVlogs(responseData);
    } catch {
      setTopError("Nu am putut încărca clasamentul. Încearcă din nou.");
      setTopVlogs([]);
    } finally {
      setTopLoading(false);
    }
  }, []);

  const findTags = useCallback(async () => {
    setTagsLoading(true);
    setTagsError("");

    try {
      const response = await fetch("/api/tags", {
        method: "GET",
        credentials: "include"
      });

      if (!response.ok) {
        const responseText = await response.text();
        setTagsError(responseText);
        setAvailableTags([]);
        return;
      }

      const responseData = await response.json();
      setAvailableTags(responseData);
    } catch {
      setTagsError("Nu am putut încărca tagurile. Încearcă din nou.");
      setAvailableTags([]);
    } finally {
      setTagsLoading(false);
    }
  }, []);

  const handleLike = useCallback(async (vlog) =>{
    setLikeError("")
    try{
    const response = await fetch(`/api/vlogs/${vlog._id}/like`, {
  method: vlog.isLiked ? "DELETE" : "PUT",
  credentials: "include",
  });
  
  if(!response.ok){
    const response_text = await response.text();
    setLikeError(response_text);
    return;
  }
    const response_json = await response.json();
    setVlogs(listaActula => listaActula.map(postare => {
      if (postare._id === vlog._id){
        return {
          ...postare,
          likesCount : response_json.likesCount,
          isLiked: response_json.isLiked
        }
        
      }
      
     
      return postare;
      
    }));
  await loadTopVlogs();
}
catch(error){
  setLikeError("nu am putut comunica cu server ul. incearca din nou")

}
 
  }, [loadTopVlogs]);

  useEffect(() => {
    loadVlogs();
  }, [loadVlogs]);

  useEffect(() => {
    loadTopVlogs();
  }, [loadTopVlogs]);

  useEffect(() => {
    findTags();
  }, [findTags]);

  return (
    <div className="search-page">
      <Navbar user={user} onLogout={onLogout} />
      <img className="decor decor-search" src={grup2} alt="" />

      <main className="search-content">
        <div className="search-toolbar" role="search" aria-label="Căutare vloguri după taguri">
          <div className="search-bar">
            <input
              type="search"
              placeholder="Search"
              aria-label="Caută vloguri după taguri separate prin virgulă"
              value={tagSearch}
              onChange={e => setTagSearch(e.target.value)}
            />
            <svg className="search-bar-icon" viewBox="0 0 32 32" fill="none" aria-hidden="true">
              <circle cx="13" cy="13" r="8" stroke="currentColor" strokeWidth="3" />
              <path d="m19 19 10 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            </svg>
          </div>
        </div>

        <section className="search-vlogs" aria-labelledby="search-vlogs-title">
          <header className="search-vlogs-header">
            <div className="search-vlogs-heading">
              <h1 id="search-vlogs-title">VLOGURI IT</h1>
              <button
                type="button"
                className="search-filters-toggle"
                aria-expanded={filtersOpen}
                aria-controls="search-filters-panel"
                onClick={() => setFiltersOpen(open => !open)}
              >
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M3 5h18l-7 8v6l-4 2v-8L3 5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
                </svg>
                <span>Filters</span>
                {selectedTags.length > 0 && (
                  <span className="search-filters-count">{selectedTags.length}</span>
                )}
              </button>
            </div>
          </header>

          {filtersOpen && (
            <div id="search-filters-panel" className="search-filters-panel" role="region" aria-label="Filtre după taguri">
              {tagsLoading ? (
                <p className="search-filters-message" role="status">Se încarcă tagurile…</p>
              ) : tagsError ? (
                <p className="search-filters-message" role="alert">{tagsError}</p>
              ) : availableTags.length === 0 ? (
                <p className="search-filters-message">Nu am găsit taguri.</p>
              ) : (
                <ul className="search-filter-options" aria-label="Taguri disponibile">
                  {availableTags.map(tag => (
                    <li key={tag}>
                      <button
                        type="button"
                        className="search-filter-option"
                        aria-pressed={selectedTags.includes(tag)}
                        onClick={() => toggleTag(tag)}
                      >
                        <span>{tag}</span>
                        {selectedTags.includes(tag) && <span aria-hidden="true">✓</span>}
                      </button>
                    </li>
                  ))}
                </ul>
              )}

              <div className="search-filters-footer">
                <span>Taguri selectate: {selectedTags.length}</span>
                <button
                  type="button"
                  className="search-clear-filters"
                  disabled={selectedTags.length === 0}
                  onClick={() => setTagSearch("")}
                >Șterge filtrele</button>
              </div>
            </div>
          )}
             {likeError && (
              <p className="vlogs-empty" role="alert">
                   {likeError}
                </p>
              )}
          {vlogsLoading ? (
            <p className="vlogs-empty">Se încarcă postările…</p>
          ) : vlogsError ? (
            <p className="vlogs-empty" role="alert">{vlogsError}</p>
          ) : (
            <LoadVlogs
              vlogs={vlogs}
              emptyMessage={selectedTags.length > 0
                ? "Nu am găsit postări pentru tagurile introduse."
                : "Nu există încă postări."}
              canLike={Boolean(user)}
              showTags={true}
              onLike={handleLike}
            />
          )}
        </section>

        <aside className="search-top" aria-labelledby="search-top-title">
          <header className="search-top-header">
            <h2 id="search-top-title">MOST LIKED</h2>
          </header>

          {topLoading ? (
            <p className="vlogs-empty" role="status">Se încarcă clasamentul…</p>
          ) : topError ? (
            <p className="vlogs-empty" role="alert">{topError}</p>
          ) : (
            <LoadVlogs
              vlogs={topVlogs}
              emptyMessage="Nu există încă postări în clasament."
              showTags={true}
              canLike={false}
            />
          )}
        </aside>
      </main>
    </div>
  );
}
