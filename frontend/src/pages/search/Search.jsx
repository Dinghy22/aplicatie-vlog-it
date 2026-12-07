import "./Search.css";
import Navbar from "../../components/navbar/Navbar.jsx";
import grup2 from "../../assets/grup2.png";
import { useState, useEffect, useCallback } from "react";
import LoadVlogs from "../../components/vlogs/LoadVlogs.jsx";


export default function SearchPage({ user, onLogout }) {
  const [vlogs, setVlogs] = useState([]);
  const [vlogsLoading, setVlogsLoading] = useState(true);
  const [vlogsError, setVlogsError] = useState("");
  const [likeError,setLikeError] = useState('');
  const [topVlogs, setTopVlogs] = useState([]);
  const [topLoading, setTopLoading] = useState(true);
  const [topError, setTopError] = useState("");

  const loadVlogs = useCallback(async () => {
    setVlogsLoading(true);
    setVlogsError("");

    try {
      const response = await fetch("/api/vlogs", {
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
  }, []);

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
    loadTopVlogs();
  }, [loadVlogs, loadTopVlogs]);

  return (
    <div className="search-page">
      <Navbar user={user} onLogout={onLogout} />
      <img className="decor decor-search" src={grup2} alt="" />

      <main className="search-content">
        <section className="search-vlogs" aria-labelledby="search-vlogs-title">
          <header className="search-vlogs-header">
            <h1 id="search-vlogs-title">VLOGURI IT</h1>
          </header>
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
              emptyMessage="Nu există încă postări."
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
